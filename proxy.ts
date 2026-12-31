import { NextRequest, NextResponse } from "next/server";
import { isLegacyTerminalRetired, isRetiredTerminalApi } from "@/lib/legacyTerminal";

const destinations: Record<string, string> = {
  "/surface-dispatch": "https://feed.digdug.do/",
  "/legacy-terminal": "https://old.digdug.do/",
};

export function proxy(request: NextRequest) {
  if (isRetiredTerminalApi(request.nextUrl.pathname) && isLegacyTerminalRetired()) {
    return NextResponse.json(
      {
        ok: false,
        error: "legacy_terminal_retired",
        message: "The Legacy Terminal is archived. Move your account to Flatverse Passport at https://www.digdug.do/#enrollment",
      },
      { status: 410, headers: { "Cache-Control": "no-store" } },
    );
  }

  const path = request.nextUrl.pathname.replace(/\/$/, "");
  const destination = destinations[path];
  if (!destination) return NextResponse.next();
  const url = new URL(destination);
  url.search = request.nextUrl.search;
  return NextResponse.redirect(url, 307);
}

export const config = { matcher: ["/surface-dispatch", "/legacy-terminal", "/api/:path*"] };
