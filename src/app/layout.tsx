import type { Metadata } from "next";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "./globals.css";
import "./public-pages.css";
import { brand } from "@/domain/config";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VAMOS_SITE_URL ?? "http://localhost:3000"),
  title: { default: "¿Vamos? · Planes en compañía", template: "%s · ¿Vamos?" },
  description: "Encuentra compañía para planes presenciales en México o en línea. " + brand.slogan,
  robots: { index: false, follow: false },
  openGraph: {
    title: "¿Vamos? · Planes en compañía",
    description: brand.slogan,
    locale: "es_MX",
    type: "website",
    siteName: brand.name,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        {children}
      </body>
    </html>
  );
}
