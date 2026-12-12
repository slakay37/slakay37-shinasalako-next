/**
 * Beyond You joining email: link, timetable and how to prepare.
 * Set JOINING.link to the Zoom / Google Meet link when it's ready. Until then
 * nothing is sent; once it's set, founders who pay get this email straight after
 * their confirmation, and everyone who paid earlier is sent it in one batch.
 */
import { NEXT_COHORT, beyondYouDays } from "@/lib/data/beyond-you";

export const JOINING: { link: string | null; passcode: string | null } = {
  link: null, // e.g. "https://us06web.zoom.us/j/..."
  passcode: null,
};

export const SESSION_TIME = "7pm to 9pm (Lagos time)";
const SESSION_DATES = ["Thursday 11 March", "Friday 12 March", "Saturday 13 March"];

export const joiningSubject = "Beyond You starts Thursday: your joining link and timetable";

/** {{name}} is replaced with the founder's escaped first name. */
export function joiningEmailHtml(): string {
  const link = JOINING.link ?? "{{LINK}}";
  const days = beyondYouDays
    .map(
      (d, i) =>
        `<li><strong>${SESSION_DATES[i]}, ${SESSION_TIME}</strong><br>${d.label}: ${d.title}</li>`
    )
    .join("");

  return `
    <p>Hi {{name}},</p>
    <p>Beyond You starts on <strong>Thursday 11 March at 7pm</strong>. Here is everything you need for the three evenings.</p>

    <p><strong>Your joining link (the same for all three sessions):</strong><br>
       <a href="${link}">${link}</a>${JOINING.passcode ? `<br>Passcode: ${JOINING.passcode}` : ""}</p>
    <p>Please join from 6.50pm so we start on time. Use a laptop if you can, with your camera on. We'll be working, not just listening.</p>

    <p><strong>The timetable</strong></p>
    <ul>${days}</ul>

    <p><strong>Before Thursday, please get these ready:</strong></p>
    <ul>
      <li>Your Founder Diagnostic score. If you haven't taken it yet, it takes 12 minutes: <a href="https://shinasalako.com/entrepreneur-os/diagnostic">take the diagnostic</a>.</li>
      <li>Your sales and main costs for the last three months, even if they're rough.</li>
      <li>A list of the things only you can do in the business right now: every approval, call and decision that waits for you.</li>
      <li>A notebook, and a quiet room for two hours each evening.</li>
    </ul>

    <p>Tell your team and family you're unavailable from 7pm to 9pm on those three evenings. This is time to work on the business, not in it.</p>
    <p>If anything is unclear, just reply to this email.</p>
    <p>See you on Thursday,<br>Shina</p>
  `;
}
