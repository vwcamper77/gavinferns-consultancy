import { NextResponse } from "next/server";

export function proxy() {
  const response = NextResponse.next();
  // Pages are public, but they do not need a wildcard CORS policy.
  response.headers.delete("Access-Control-Allow-Origin");
  response.headers.delete("Access-Control-Allow-Methods");
  response.headers.delete("Access-Control-Allow-Headers");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|pdf|zip|txt)$).*)"],
};
