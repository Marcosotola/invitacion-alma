import { Suspense } from "react";
import GuestInvitation from "@/components/GuestInvitation";

async function Guest({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <GuestInvitation id={id} lang="es" />;
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="flex min-h-dvh items-center justify-center font-script text-3xl">Cargando…</div>}>
      <Guest params={params} />
    </Suspense>
  );
}
