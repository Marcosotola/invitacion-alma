import type { Metadata } from "next";
import InvitationGate from "@/components/InvitationGate";
import { texts, wedding } from "@/config/wedding";

export const metadata: Metadata = {
  title: `${wedding.shortNames} · ${texts.en.htmlTitle}`,
  description: texts.en.ogDescription,
  openGraph: { title: `${wedding.shortNames} · ${texts.en.htmlTitle}`, description: texts.en.ogDescription, images: ["/img/invitacion.jpg"] },
};

// Invitación genérica en inglés. Las personalizadas están en /en/i/[id].
export default function HomeEn() {
  return <InvitationGate lang="en" />;
}
