import { NextResponse } from "next/server";
import { countResetSeatsSold, RESET_CAPACITY } from "@/lib/reset-seats";

/** GET /api/eos/reset-seats → { capacity, left } */
export async function GET() {
  try {
    const sold = await countResetSeatsSold();
    return NextResponse.json({ capacity: RESET_CAPACITY, left: Math.max(0, RESET_CAPACITY - sold) });
  } catch (error) {
    console.error("Reset seats error:", error);
    return NextResponse.json({ capacity: RESET_CAPACITY, left: null });
  }
}
