import { Wordmark } from "@/components/wordmark";
import "./account.css";

export const dynamic = "force-dynamic";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="account-screen">
      <header><div className="wrap account-head">
        <Wordmark />
        <p className="access-notice">
          <strong>Acceso anticipado · 18+</strong>
          <span>Simulación sin envío de correos. Usa datos y claves ficticios.</span>
        </p>
      </div></header>
      <main className="account-main" id="contenido" tabIndex={-1}>{children}</main>
    </div>
  );
}
