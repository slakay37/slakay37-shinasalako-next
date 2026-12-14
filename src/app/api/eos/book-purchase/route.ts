import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, reference, product, amount, phone = "", address = "" } = await req.json();
    const esc = (v: unknown) =>
      String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
    const hasEbook = String(product).includes("eBook");
    const hasPrint = String(product).includes("Paperback");
    if (!name || !email || !reference) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    await resend.emails.send({
      from: `Shina Salako <${process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev"}>`,
      to: [email],
      subject: `Your order confirmed \u2014 The Entrepreneur OS ${product}`,
      html: `
        <p>Hi ${name},</p>
        <p>Thank you for purchasing <strong>The Entrepreneur Operating System \u2014 ${product}</strong>.</p>
        <p><strong>Payment reference:</strong> ${reference}</p>
        <p><strong>Amount paid:</strong> \u20a6${Number(amount).toLocaleString()}</p>
        ${hasEbook ? `<p>Your eBook will be delivered to this email within the next few minutes.</p>` : ""}
        ${hasPrint ? `<p>Your paperback will be dispatched within 1-2 business days to: ${esc(address)}</p>` : ""}
        <p>If you have not taken the Founder Diagnostic yet, it is the perfect companion to the book.</p>
        <p><a href="https://shinasalako.com/entrepreneur-os/diagnostic">Take the diagnostic</a></p>
        <p>\u2014 Shina Salako</p>
      `,
    });

    await resend.emails.send({
      from: `Shina Salako Website <${process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev"}>`,
      to: [process.env.RESEND_TO_EMAIL || "enquiries@salcomms.com"],
      subject: `New EOS book purchase \u2014 ${name} \u2014 ${product}`,
      html: `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Product:</strong> ${product}</p>
        <p><strong>Amount:</strong> \u20a6${Number(amount).toLocaleString()}</p>
        <p><strong>Reference:</strong> ${reference}</p>
        ${hasPrint ? `<p><strong>Phone:</strong> ${esc(phone)}</p><p><strong>Delivery address:</strong> ${esc(address)}</p>` : ""}
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
