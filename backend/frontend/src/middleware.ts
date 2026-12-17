import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ACCESS_TOKEN_COOKIE = "ssa_access_token";
const PUBLIC_PATHS = ["/login"];

export function middleware(request: NextRequest) {
  // IISNode proxy'si üzerinden gelen isteklerde request.nextUrl.pathname
  // veya request.url "named pipe" adresleri barındırabiliyor (örn. //pipe/...).
  // Bu nedenle güvenilir olan IIS'in gönderdiği gerçek adres başlıklarını kontrol ediyoruz.
  const iisPath = request.headers.get("x-original-url") || request.headers.get("x-rewrite-url");
  
  let pathname = request.nextUrl.pathname;
  if (iisPath) {
    pathname = iisPath.split('?')[0];
  } else if (pathname.includes("/pipe/")) {
    pathname = pathname.split("/pipe/").pop() || "/";
    if (!pathname.startsWith("/")) pathname = "/" + pathname;
  }

  const hasToken = Boolean(request.cookies.get(ACCESS_TOKEN_COOKIE)?.value);
  const isPublicPath = PUBLIC_PATHS.some((p) => pathname.startsWith(p));

  // Yönlendirmeleri yaparken de named pipe hatasından kaçınmak için
  // Host başlığını manuel olarak alıp mutlak URL oluşturuyoruz.
  const host = request.headers.get("host") || "admin.startstopaku.com.tr";
  // IIS arkasında genellikle x-forwarded-proto https olur
  const protocol = request.headers.get("x-forwarded-proto") || "https";
  const baseUrl = `${protocol}://${host}`;

  if (!hasToken && !isPublicPath) {
    const loginUrl = new URL("/login", baseUrl);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (hasToken && isPublicPath) {
    return NextResponse.redirect(new URL("/dashboard", baseUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|api/|favicon.ico).*)"],
};
