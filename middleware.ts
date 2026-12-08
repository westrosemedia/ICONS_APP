import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const EXACT: Record<string, string> = {
  "/mastermind": "/",
  "/influence": "/",
  "/hot-and-viral": "/",
  "/the-loaded-grid": "/",
  "/grow-like-you-mean-it": "/",
  "/courses/grow-like-you-mean-it": "/",
  "/packages": "/icon",
  "/how-it-works": "/apply",
  "/quiz": "/",
  "/hot&rich": "/hot-and-rich",
  "/contact-us": "/contact",
};

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const dest =
    EXACT[path] ||
    (path === "/book/immersion" || path.startsWith("/book/immersion/") ? "/icon" : undefined);
  if (!dest) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = dest;
  return NextResponse.redirect(url, 301);
}

export const config = {
  matcher: [
    "/mastermind",
    "/influence",
    "/hot-and-viral",
    "/the-loaded-grid",
    "/grow-like-you-mean-it",
    "/courses/grow-like-you-mean-it",
    "/packages",
    "/how-it-works",
    "/quiz",
    "/book/immersion",
    "/book/immersion/:path*",
    "/hot&rich",
    "/contact-us",
  ],
};
