import { Resend } from "resend";
import { NextResponse } from "next/server";
import { addToEmailList, escapeHtml } from "@/lib/email/list";
import { rateLimit, getIP } from "@/lib/rate-limit";
import { validateEmail } from "@/lib/validation";
import { getFreeResource } from "@/lib/data/free-resources";
import {
  RESOURCE_SEQUENCE_DAYS,
  resourceFirstStep,
  resourceSequenceFooter,
  resourceSharedEmails,
} from "@/lib/data/resource-sequence";

const DAY_MS = 24 * 60 * 60 * 1000;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const REPLY_TO = process.env.RESEND_REPLY_TO || "hello@shinasalako.com";
const SITE = "https://shinasalako.com";

/**
 * POST /api/free/<slug>  { name, email }
 * Emails the free resource, saves the person to the Founder brand list
 * and lets Shina know who downloaded it.
 */
export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { allowed } = rateLimit(getIP(req), "default");
  if (!allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const { slug } = await params;
  const resource = getFreeResource(slug);
  if (!resource) return NextResponse.json({ error: "Not found" }, { status: 404 });

  try {
    const { name, email } = await req.json();
    if (!name || !email || !validateEmail(String(email))) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const safeName = escapeHtml(String(name).trim().slice(0, 100));
    const firstName = escapeHtml(String(name).trim().split(/\s+/)[0] || "there");

    const listResult = await addToEmailList(cleanEmail, String(name));

    await Promise.allSettled([
      resend.emails.send({
        from: `Shina Salako <${FROM}>`,
        to: [cleanEmail],
        replyTo: REPLY_TO,
        subject: `Your free copy: ${resource.name}`,
        html: `
          <p>Hi ${firstName},</p>
          <p>Here is your copy of <strong>${resource.name}</strong>.</p>
          <p><a href="${SITE}${resource.pdf}">Download it (PDF)</a></p>
          <p>Print it or fill it in on screen, and put it to work this week. Small, steady changes are how a business starts to work beyond you.</p>
          <p>${resource.system} is one of the five systems in my book, <em>The Entrepreneur Operating System</em>. If you want to know which of the five is holding your business back, take the free Founder Diagnostic. It's 15 questions, about 12 minutes, and your result comes straight to your inbox.</p>
          <p><a href="${SITE}/entrepreneur-os/diagnostic">Take the Founder Diagnostic</a></p>
          <p>Reply and tell me how it goes. I read every reply.</p>
          <p>Shina</p>
        `,
      }),
      resend.emails.send({
        from: `Shina Salako Website <${FROM}>`,
        to: [process.env.RESEND_TO_EMAIL || "hello@shinasalako.com"],
        replyTo: cleanEmail,
        subject: `Free ${resource.keyword} download: ${safeName}`,
        html: `
          <p><strong>Resource:</strong> ${resource.name}<br>
             <strong>Name:</strong> ${safeName}<br>
             <strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
        `,
      }),
    ]);

    // Follow-up emails: a first step for this resource, then (for people new to
    // the list) the shared emails towards the diagnostic, CLARITY and Beyond You.
    const fill = (html: string) =>
      html
        .replace(/\{\{name\}\}/g, firstName)
        .replace(/\{\{resource\}\}/g, resource.name)
        .replace(/\{\{link\}\}/g, `${SITE}${resource.pdf}`);
    const followUps = [
      resourceFirstStep[resource.slug],
      ...(listResult === "existing" ? [] : resourceSharedEmails),
    ].filter(Boolean);
    // Sent one at a time: Resend allows only a few requests a second.
    for (const [i, item] of followUps.entries()) {
      for (let attempt = 0; attempt < 3; attempt++) {
        await sleep(600 * (attempt + 1));
        const { error } = await resend.emails.send({
          from: `Shina Salako <${FROM}>`,
          to: [cleanEmail],
          replyTo: REPLY_TO,
          subject: item.subject,
          html: fill(item.body) + resourceSequenceFooter,
          scheduledAt: new Date(Date.now() + RESOURCE_SEQUENCE_DAYS[i] * DAY_MS).toISOString(),
        });
        if (!error) break;
        console.error("Follow-up schedule error:", error);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Free resource error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
