import { Wordmark } from "@/components/wordmark";
import "./account.css";

export const dynamic = "force-dynamic";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="account-screen">
      <header><div className="wrap account-head">
        <Wordmark />
        <span className="demo-label">Modo demostración · 18+</span>
      </div></header>
      <main className="account-main" id="contenido" tabIndex={-1}>{children}</main>
    </div>
  );
}
