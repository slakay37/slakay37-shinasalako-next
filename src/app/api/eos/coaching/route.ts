import { Resend } from "resend";
import { rateLimit, getIP } from "@/lib/rate-limit";
import { NextResponse } from "next/server";
import { coachingQuestions, scoreBand } from "@/lib/data/coaching-application";

const resend = new Resend(process.env.RESEND_API_KEY);

const esc = (v: unknown) =>
  String(v ?? "")
    .slice(0, 4000)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/\n/g, "<br>");

export async function POST(req: Request) {
  const { allowed } = rateLimit(getIP(req));
  if (!allowed) {
    return NextResponse.json({ error: "Too many requests. Please try again in a minute." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const { name, email, business, challenge, type } = body;
    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }
    const isCoaching = type === "1:1 Founder Coaching";
    const first = esc(String(name).split(" ")[0]);

    let scoreHtml = "";
    let subjectTag = esc(type);
    if (isCoaching) {
      const answers: { id: string; option: number }[] = Array.isArray(body.answers) ? body.answers : [];
      let score = 0;
      const rows = coachingQuestions.map((q) => {
        const a = answers.find((x) => x.id === q.id);
        const opt = a && Number.isInteger(a.option) ? q.options[a.option] : undefined;
        if (opt) score += opt.points;
        return `<p><strong>${esc(q.label)}</strong><br>${opt ? `${esc(opt.label)} (${opt.points})` : "Not answered"}</p>`;
      });
      const band = scoreBand(score);
      subjectTag = `${score}/15, ${band.split(":")[0]}`;
      scoreHtml = `
        <p style="font-size:16px"><strong>Score: ${score} / 15. ${esc(band)}</strong></p>
        ${rows.join("")}
        <p><strong>Weakest system:</strong> ${esc(body.weakest)}</p>
        <p><strong>Biggest thing in the way:</strong><br>${esc(challenge)}</p>
        <p><strong>Three months from now:</strong><br>${esc(body.outcome)}</p>
        <p><strong>Anything else:</strong><br>${esc(body.other) || "None"}</p>
      `;
    }

    await resend.emails.send({
      from: "Shina Salako <hello@shinasalako.com>",
      to: [String(email)],
      subject: isCoaching ? "I've received your coaching application" : "We've received your enquiry",
      html: isCoaching
        ? `
        <p>Hi ${first},</p>
        <p>Thank you for applying for 1:1 Founder Coaching. I read every application myself. If it looks like a fit, we'll be in touch within two business days to arrange a short call. There's nothing to pay until we've both agreed it's right.</p>
        <p>If you haven't taken the Founder Diagnostic yet, take it before we talk. It gives us both a clear starting point.</p>
        <p><a href="https://shinasalako.com/entrepreneur-os/diagnostic">Take the Founder Diagnostic</a></p>
        <p>Shina</p>
      `
        : `
        <p>Hi ${first},</p>
        <p>Thank you for getting in touch about a ${esc(type)}. We'll respond within two business days.</p>
        <p>Shina Salako</p>
      `,
    });

    await resend.emails.send({
      from: "Shina Salako Website <hello@shinasalako.com>",
      to: [process.env.RESEND_TO_EMAIL || "enquiries@salcomms.com"],
      subject: `New ${esc(type)} application: ${esc(name)} (${subjectTag})`,
      html: `
        <p><strong>Name:</strong> ${esc(name)}</p>
        <p><strong>Email:</strong> ${esc(email)}</p>
        ${body.whatsapp ? `<p><strong>WhatsApp:</strong> ${esc(body.whatsapp)}</p>` : ""}
        <p><strong>Business:</strong> ${esc(business)}</p>
        <p><strong>Type:</strong> ${esc(type)}</p>
        ${isCoaching ? scoreHtml : `<p><strong>Details:</strong><br>${esc(challenge)}</p>`}
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
