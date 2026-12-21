import { NextResponse } from "next/server";
import { getProduct } from "@/lib/registry";
import { rateLimit, getIP } from "@/lib/rate-limit";
import { randomUUID } from "crypto";
import { countResetSeatsSold, RESET_CAPACITY } from "@/lib/reset-seats";
import { CHALLENGE_PRODUCT_ID, CHALLENGE_SALES_CLOSE, CHALLENGE_CLARITY_CREDIT, hasChallengeCredit } from "@/lib/challenge";
import { BEYOND_YOU_PRODUCT_ID, BEYOND_YOU_TEAM_PRODUCT_ID, BEYOND_YOU_SALES_CLOSE, TEAM_MAX, beyondYouPrice, founderTeamStatus } from "@/lib/beyond-you-credit";

/**
 * POST /api/checkout/initialize
 * 
 * Creates a Paystack transaction server-side.
 * The client sends only: { productId, email, name, metadata? }
 * The server looks up the price from the registry — never trusts client amount.
 * Returns: { accessCode, reference, amount } for the Paystack popup.
 */
export async function POST(req: Request) {
  // Rate limit
  const { allowed } = rateLimit(getIP(req), "payment");
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  try {
    const { productId, email, name, metadata = {} } = await req.json();

    // Validate inputs
    if (!productId || !email || !name) {
      return NextResponse.json(
        { error: "Missing required fields: productId, email, name" },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Look up product — price comes from server, never client
    const product = getProduct(productId);
    if (!product) {
      return NextResponse.json(
        { error: "Invalid product" },
        { status: 400 }
      );
    }

    // Reset 3.0 has 80 seats: stop selling once they are gone.
    if (product.id === "reset-3-ticket") {
      try {
        if ((await countResetSeatsSold(true)) >= RESET_CAPACITY) {
          return NextResponse.json({ error: "Sorry, Reset 3.0 is sold out." }, { status: 409 });
        }
      } catch (err) {
        console.error("Seat check failed:", err);
        return NextResponse.json({ error: "Could not check seats. Please try again in a minute." }, { status: 503 });
      }
    }

    // Beyond You: closed once the cohort starts; CLARITY credit worked out here, never by the client.
    let amountNaira = product.amountNaira;
    const serverMeta: Record<string, string> = {};
    if (product.id === BEYOND_YOU_PRODUCT_ID) {
      if (Date.now() >= BEYOND_YOU_SALES_CLOSE.getTime()) {
        return NextResponse.json({ error: "Payments for this cohort have closed." }, { status: 409 });
      }
      const price = await beyondYouPrice(email);
      amountNaira = price.amountNaira;
      serverMeta.creditType = price.creditType ?? "none";
      serverMeta.clarityCredit = price.creditType === "clarity" ? "yes" : "no";
    }
    // Team place: the founder must have paid, and each founder can bring up to TEAM_MAX people.
    if (product.id === BEYOND_YOU_TEAM_PRODUCT_ID) {
      if (Date.now() >= BEYOND_YOU_SALES_CLOSE.getTime()) {
        return NextResponse.json({ error: "Payments for this cohort have closed." }, { status: 409 });
      }
      const founderEmail = String((metadata as Record<string, unknown>).founderEmail || "").trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(founderEmail)) {
        return NextResponse.json({ error: "Please enter the email the founder used to book." }, { status: 400 });
      }
      if (founderEmail === String(email).trim().toLowerCase()) {
        return NextResponse.json({ error: "Use your own email, not the founder's." }, { status: 400 });
      }
      try {
        const { founderPaid, teamCount } = await founderTeamStatus(founderEmail);
        if (!founderPaid) {
          return NextResponse.json({ error: "We couldn't find a paid Beyond You place for that founder email. The founder books first." }, { status: 409 });
        }
        if (teamCount >= TEAM_MAX) {
          return NextResponse.json({ error: `That founder already has ${TEAM_MAX} team places, the most we allow.` }, { status: 409 });
        }
      } catch (err) {
        console.error("Team check failed:", err);
        return NextResponse.json({ error: "Could not check the founder's place. Please try again in a minute." }, { status: 503 });
      }
      serverMeta.founderEmail = founderEmail;
    }

    // Founder Systems Challenge: closed after the last joining day.
    if (product.id === CHALLENGE_PRODUCT_ID && Date.now() >= CHALLENGE_SALES_CLOSE.getTime()) {
      return NextResponse.json({ error: "Joining for this challenge has closed." }, { status: 409 });
    }
    // CLARITY call: challenge members' ₦5,000 fee comes off, once.
    if (product.id === "eos-clarity" && (await hasChallengeCredit(email))) {
      amountNaira = product.amountNaira - CHALLENGE_CLARITY_CREDIT;
      serverMeta.challengeCredit = "yes";
    }

    // Generate a unique reference
    const reference = `SS-${productId.toUpperCase()}-${randomUUID().split("-")[0].toUpperCase()}-${Date.now()}`;

    // Initialize transaction with Paystack API
    const paystackRes = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        amount: amountNaira * 100, // convert to kobo
        reference,
        currency: "NGN",
        // productId and server-worked fields come last so client metadata can't overwrite them.
        metadata: {
          name,
          product: product.name,
          ...metadata,
          productId: product.id,
          ...serverMeta,
        },
      }),
    });

    if (!paystackRes.ok) {
      const error = await paystackRes.json();
      console.error("Paystack initialize error:", error);
      return NextResponse.json(
        { error: "Failed to initialize payment" },
        { status: 502 }
      );
    }

    const { data } = await paystackRes.json();

    return NextResponse.json({
      accessCode: data.access_code,
      reference: data.reference,
      amount: amountNaira,
      productName: product.name,
    });

  } catch (error) {
    console.error("Checkout initialize error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
