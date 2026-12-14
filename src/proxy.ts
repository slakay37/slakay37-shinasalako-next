import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySiteDownload } from "@/lib/site-download";

// Paid downloads in public/dl/ are only served with a valid, unexpired signed link.
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (verifySiteDownload(pathname, searchParams.get("e"), searchParams.get("s"))) {
    const res = NextResponse.next();
    res.headers.set("Content-Disposition", `attachment; filename="${pathname.split("/").pop()}"`);
    res.headers.set("Cache-Control", "private, no-store");
    res.headers.set("X-Robots-Tag", "noindex");
    return res;
  }
  return new NextResponse(
    "This download link has expired or isn't valid. Reply to your order email and we'll send you a new one.",
    { status: 403, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } }
  );
}

export const config = {
  matcher: "/dl/:path*",
};
