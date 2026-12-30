import "../(cuenta)/account.css";
import "./community.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export const dynamic = "force-dynamic";

export default function MarketplaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="contenido" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  );
}
