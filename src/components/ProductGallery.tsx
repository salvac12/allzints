"use client";

import { useRef, useState } from "react";
import Image from "next/image";

export interface GalleryImage {
  src: string;
  alt: string;
}

interface ProductGalleryProps {
  images: GalleryImage[];
  /** Etiqueta superpuesta (p. ej. "Agotado"). */
  badge?: string | null;
}

// Galería de la ficha de producto: se pasa de una foto a otra deslizando con
// el dedo, con las flechas o tocando las miniaturas.
export default function ProductGallery({ images, badge }: ProductGalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const several = images.length > 1;

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = (i + images.length) % images.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
  };

  // El índice activo se deduce de la posición del scroll (sirve para dedo,
  // flechas y miniaturas por igual).
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  return (
    <div>
      <div className="relative aspect-square rounded-card overflow-hidden shadow-lg bg-white">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="flex h-full overflow-x-auto snap-x snap-mandatory scrollbar-none"
        >
          {images.map((img, i) => (
            <div key={img.src} className="relative h-full w-full shrink-0 snap-center">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={i === 0}
              />
            </div>
          ))}
        </div>

        {badge && (
          <div className="pointer-events-none absolute inset-0 bg-dark/40 flex items-center justify-center">
            <span className="bg-white text-texto text-lg px-6 py-2 rounded-full font-medium">
              {badge}
            </span>
          </div>
        )}

        {several && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-cream/90 text-texto shadow flex items-center justify-center hover:bg-white transition-colors"
            >
              <Chevron direction="left" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Foto siguiente"
              className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-cream/90 text-texto shadow flex items-center justify-center hover:bg-white transition-colors"
            >
              <Chevron direction="right" />
            </button>
          </>
        )}
      </div>

      {several && (
        <div className="mt-4 flex gap-3">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ver foto ${i + 1} de ${images.length}`}
              aria-current={i === index}
              className={`relative h-20 w-20 rounded-card overflow-hidden bg-white transition-all ${
                i === index
                  ? "ring-2 ring-terracotta"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={img.src}
                alt=""
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className="w-5 h-5"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d={direction === "left" ? "M15.75 19.5 8.25 12l7.5-7.5" : "m8.25 4.5 7.5 7.5-7.5 7.5"}
      />
    </svg>
  );
}
