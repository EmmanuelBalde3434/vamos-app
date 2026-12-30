import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, accessHref, hasCurrentAcceptance } from "@/domain/access";

export function proxy(request: NextRequest) {
  if (hasCurrentAcceptance(request.cookies.get(ACCESS_COOKIE)?.value)) return NextResponse.next();
  const original = request.nextUrl.pathname + request.nextUrl.search;
  const response = NextResponse.redirect(new URL(accessHref(original), request.url));
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = { matcher: ["/", "/explorar", "/perfil/:slug*", "/sistema", "/mi-cuenta", "/mensajes", "/reservaciones", "/iniciar-sesion", "/registro", "/recuperar-contrasena"] };
