import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * Resend Inbound Email Webhook
 * Receives emails sent to hello@shinasalako.com
 * and forwards them to slakay37@gmail.com
 */
export async function POST(req: Request) {
  try {
    const event = await req.json();

    if (event.type !== "email.received") {
      return NextResponse.json({ received: true });
    }

    const { data } = event;
    const emailId = data?.email_id;
    const from = data?.from;
    const to = data?.to?.[0];
    const subject = data?.subject;
    const receivedFor = data?.received_for?.[0] || to;

    // Only forward emails sent to hello@shinasalako.com
    const targetAddresses = ["hello@shinasalako.com"];
    const isForUs = targetAddresses.some(
      (addr) =>
        to?.toLowerCase().includes(addr) ||
        receivedFor?.toLowerCase().includes(addr)
    );

    if (!isForUs) {
      return NextResponse.json({ received: true });
    }

    // Fetch full email content from Resend API
    let emailBody = "<p>No email body available.</p>";
    try {
      const emailRes = await fetch(
        `https://api.resend.com/emails/${emailId}/content`,
        {
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          },
        }
      );
      if (emailRes.ok) {
        const emailContent = await emailRes.json();
        emailBody = emailContent.html || emailContent.text || emailBody;
      }
    } catch (err) {
      console.error("Failed to fetch email content:", err);
    }

    // Forward to Shina's Gmail
    await resend.emails.send({
      from: `Forwarded <${process.env.RESEND_FROM_EMAIL || "hello@shinasalako.com"}>`,
      to: ["slakay37@gmail.com"],
      replyTo: from,
      subject: `[Forwarded] ${subject}`,
      html: `
        <div style="background:#f5f5f5;padding:12px;border-radius:6px;margin-bottom:16px;font-family:Arial,sans-serif;font-size:13px;color:#555;">
          <strong>From:</strong> ${from}<br/>
          <strong>To:</strong> ${to}<br/>
          <strong>Subject:</strong> ${subject}<br/>
          <strong>Note:</strong> Reply to this email to respond directly to the sender.
        </div>
        ${emailBody}
      `,
    });

    console.log(`Forwarded email from ${from} to slakay37@gmail.com`);
    return NextResponse.json({ received: true });

  } catch (error) {
    console.error("Email receive webhook error:", error);
    return NextResponse.json({ received: true });
  }
}
