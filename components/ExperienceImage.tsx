"use client";

import { ImageOff } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface ExperienceImageProps {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
}

// Rellena su contenedor (que debe ser relative) y, si la foto no carga,
// muestra un aviso en su lugar.
export default function ExperienceImage({
  src,
  alt,
  sizes,
  preload = false,
}: ExperienceImageProps) {
  // Se guarda la URL que falló, no un booleano, para reintentar si cambia src.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={`${alt} (imagen no disponible)`}
        className="flex h-full flex-col items-center justify-center gap-2 bg-slate-100 text-slate-500"
      >
        <ImageOff aria-hidden="true" className="h-10 w-10" strokeWidth={1.5} />
        <span className="text-sm font-medium">Imagen no disponible</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      preload={preload}
      sizes={sizes}
      className="object-cover"
      onError={() => setFailedSrc(src)}
    />
  );
}
