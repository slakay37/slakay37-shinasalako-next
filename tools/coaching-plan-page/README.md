# Coaching plan page kit

Builds a private, one-page plan for each 1:1 Founder Coaching applicant, to walk through on the short fit call.

## For each applicant

1. Gather the intake:
   - their application answers (biggest thing in the way, what's different in three months, weakest system)
   - their Beyond You workbook pages 1, 6, 9 and 10 (prize, Decision Map, diagnostic scores, 90-day plan)
   - notes from the fit call, with their exact words where possible
   - the numbers they shared: team size, revenue or fees, what's overdue, what they've turned down
2. Copy `intake/sample-bright-steps.json` to `intake/<first-last>.json` and replace every value. Delete `"sample": true`.
3. Run `python3 build.py intake/<first-last>.json`.
4. Check it: `python3 check_deck.py out/<first-last>/index.html --price '₦750,000' --name '<Full Name>' --name '<Company>'` must print PASS.
5. Host it privately (noindex) and share the link on the call.

## Rules the page keeps

- ₦750,000 appears once, in the offer box. Elsewhere only derived numbers (about ₦8,300 a day).
- Every line about the founder comes from their own words or numbers. Anything estimated (the week split) is labelled as an estimate.
- No client testimonials. Proof is the founder's own Beyond You results plus Shina's own experience.
- No Guinness name. No em dashes.
