import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, ACCESS_MAX_AGE, accessHref, createAcceptance, accessDestination, TERMS_VERSION } from "@/domain/access";

function returnTo(path: string) {
  return new NextResponse(null, {
    status: 303,
    headers: { Location: path, "Cache-Control": "private, no-store" },
  });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const siteOrigin = host ? request.nextUrl.protocol + "//" + host.toLowerCase() : request.nextUrl.origin;
  if (origin && origin !== siteOrigin) return new Response("Envía la confirmación desde la página de acceso.", { status: 403 });

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return returnTo(accessHref("/", "incompleto"));
  }

  const destination = accessDestination(data.get("continuar"));
  if (data.get("version") !== TERMS_VERSION) {
    return returnTo(accessHref(destination, "version"));
  }
  if (data.get("adulto") !== "si" || data.get("terminos") !== "si") {
    return returnTo(accessHref(destination, "incompleto"));
  }

  const response = returnTo(destination);
  response.cookies.set(ACCESS_COOKIE, JSON.stringify(createAcceptance()), {
    httpOnly: true,
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
    path: "/",
    maxAge: ACCESS_MAX_AGE,
  });
  return response;
}
