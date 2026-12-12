import { NextResponse } from "next/server";
import { rateLimit, getIP } from "@/lib/rate-limit";
import { beyondYouPrice } from "@/lib/beyond-you-credit";

/** POST /api/eos/beyond-you-price { email } → { amountNaira, credit } for the button label. */
export async function POST(req: Request) {
  const { allowed } = rateLimit(getIP(req), "payment");
  if (!allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  try {
    const { email } = await req.json();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }
    return NextResponse.json(await beyondYouPrice(String(email)));
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
