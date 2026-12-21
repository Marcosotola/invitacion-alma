import type { Metadata } from "next";
import { Suspense } from "react";
import GuestInvitation from "@/components/GuestInvitation";
import { texts, wedding } from "@/config/wedding";

export const metadata: Metadata = {
  title: `${wedding.shortNames} · ${texts.en.htmlTitle}`,
  description: texts.en.ogDescription,
  openGraph: { title: `${wedding.shortNames} · ${texts.en.htmlTitle}`, description: texts.en.ogDescription, images: ["/img/invitacion.jpg"] },
};

async function Guest({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <GuestInvitation id={id} lang="en" />;
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="flex min-h-dvh items-center justify-center font-script text-3xl">{texts.en.loading}</div>}>
      <Guest params={params} />
    </Suspense>
  );
}
