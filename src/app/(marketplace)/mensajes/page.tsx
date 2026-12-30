import { profiles } from "@/demo/profiles";
import { Inbox } from "@/features/conversation";

export const metadata = { title: "Mensajes" };

export default function MessagesPage() {
  return <section className="wrap inner-page messages-page">
    <h1>Mensajes</h1>
    <Inbox people={profiles} />
  </section>;
}
