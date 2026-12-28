import { NextResponse } from "next/server";
import { rateLimit, getIP } from "@/lib/rate-limit";
import { validResetCode, RESET_CODE_PRICE } from "@/lib/reset-codes";

/** POST /api/eos/reset-code { code } → { valid, code, amountNaira } for the Reset 3.0 form. */
export async function POST(req: Request) {
  const { allowed } = rateLimit(getIP(req), "payment");
  if (!allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  try {
    const { code } = await req.json();
    const valid = validResetCode(code);
    return NextResponse.json(valid ? { valid: true, code: valid, amountNaira: RESET_CODE_PRICE } : { valid: false });
  } catch {
    return NextResponse.json({ valid: false }, { status: 400 });
  }
}
