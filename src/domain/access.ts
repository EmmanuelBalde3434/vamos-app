export const TERMS_VERSION = "demo-1.1";
export const ACCESS_COOKIE = "vamos_acceso";
export const ACCESS_MAX_AGE = 180 * 24 * 60 * 60;

export type AccessAcceptance = {
  adult: true;
  termsVersion: string;
  acceptedAt: string;
};

export function createAcceptance(now = new Date()): AccessAcceptance {
  return { adult: true, termsVersion: TERMS_VERSION, acceptedAt: now.toISOString() };
}

export function hasCurrentAcceptance(value?: string, now = new Date()) {
  if (!value) return false;
  try {
    const acceptance = JSON.parse(value) as Partial<AccessAcceptance> | null;
    if (acceptance?.adult !== true || acceptance.termsVersion !== TERMS_VERSION || typeof acceptance.acceptedAt !== "string") return false;
    const acceptedAt = Date.parse(acceptance.acceptedAt);
    const age = now.valueOf() - acceptedAt;
    return age >= 0 && age < ACCESS_MAX_AGE * 1_000;
  } catch {
    return false;
  }
}

const returnOrigin = "https://vamos.invalid";

export function accessDestination(value: unknown, allowAccount = true) {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || /[\\\u0000-\u0020]/.test(value)) return "/";
  try {
    const url = new URL(value, returnOrigin);
    const marketRoute = /^\/(?:explorar|sistema|mi-cuenta|mensajes|reservaciones|perfil\/[a-z0-9-]+)?\/?$/.test(url.pathname);
    const accountRoute = allowAccount && /^\/(?:iniciar-sesion|registro|recuperar-contrasena)$/.test(url.pathname);
    if (url.origin !== returnOrigin || url.pathname.startsWith("//") || !(marketRoute || accountRoute)) return "/";
    return url.pathname + url.search + url.hash;
  } catch {
    return "/";
  }
}

export function accessHref(destination: unknown, state?: "salir" | "incompleto" | "version") {
  const params = new URLSearchParams();
  const returnTo = accessDestination(destination);
  if (returnTo !== "/") params.set("continuar", returnTo);
  if (state) params.set("estado", state);
  return params.size ? "/acceso?" + params.toString() : "/acceso";
}

export function legalHref(slug: string, destination?: string) {
  const returnTo = accessDestination(destination);
  const suffix = returnTo === "/" ? "" : "?" + new URLSearchParams({ continuar: returnTo });
  return "/legal/" + slug + suffix;
}

export function marketDestination(value: unknown) {
  return accessDestination(value, false);
}

export function accountHref(route: "iniciar-sesion" | "registro" | "recuperar-contrasena", origin: unknown) {
  const destination = marketDestination(origin);
  return "/" + route + (destination === "/" ? "" : "?" + new URLSearchParams({ continuar: destination }));
}
