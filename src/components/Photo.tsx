import Image from "next/image";
import { Blossom } from "./Envelope";

// Foto que ocupa todo su contenedor (que debe ser "relative" y tener tamaño).
// Si todavía no hay archivo (src vacío), muestra el espacio reservado.
export default function Photo({
  src,
  label,
  sizes,
}: {
  src: string;
  label: string;
  sizes: string;
}) {
  if (src) return <Image src={src} alt={label} fill sizes={sizes} className="object-cover" />;
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-[#dbe2ea] p-2 text-center text-ink/75">
      <Blossom className="h-6 w-6 shrink-0" />
      <span className="text-sm leading-tight">{label}</span>
    </div>
  );
}
