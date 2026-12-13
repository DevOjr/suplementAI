"use client";

/**
 * Galeria de mídia do produto: todo o material coletado do anúncio do
 * vendedor, com vídeos primeiro e fotos em seguida. Miniaturas clicáveis
 * trocam o item principal; vídeo toca com controles, sem autoplay com som.
 */

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ProductMedia } from "@/types/supplement";

interface ProductGalleryProps {
  media: ProductMedia[];
  alt: string;
  badge?: string;
}

export function ProductGallery({ media, alt, badge }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);
  const touchX = useRef<number | null>(null);
  const current = media[Math.min(selected, media.length - 1)];
  const go = (delta: number) =>
    setSelected((value) => (value + delta + media.length) % media.length);

  return (
    <div className="space-y-3">
      <div
        className="relative aspect-square w-full touch-pan-y overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-b from-slate-50 to-white shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)]"
        onTouchStart={(event) => {
          touchX.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (touchX.current === null || media.length < 2) return;
          const delta = event.changedTouches[0].clientX - touchX.current;
          if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {current?.type === "video" ? (
          <video
            key={current.src}
            src={current.src}
            poster={current.poster}
            controls
            playsInline
            preload="metadata"
            className="h-full w-full object-contain"
            aria-label={`Vídeo de ${alt}`}
          />
        ) : current ? (
          <Image
            key={current.src}
            src={current.src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-10"
            priority
          />
        ) : null}
        {badge ? (
          <Badge variant="warning" className="absolute left-4 top-4">
            {badge}
          </Badge>
        ) : null}
        {media.length > 1 ? (
          <>
            <button
              type="button"
              aria-label="Foto anterior"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow transition hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Próxima foto"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow transition hover:bg-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-slate-950/60 px-2 py-0.5 text-xs font-semibold tabular-nums text-white">
              {selected + 1}/{media.length}
            </span>
          </>
        ) : null}
      </div>

      {media.length > 1 ? (
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          role="listbox"
          aria-label="Fotos e vídeos do produto"
        >
          {media.map((item, index) => (
            <button
              key={`${item.src}-${index}`}
              type="button"
              role="option"
              aria-selected={index === selected}
              aria-label={
                item.type === "video"
                  ? `Vídeo do produto`
                  : `Foto ${index + 1} de ${media.length}`
              }
              onClick={() => setSelected(index)}
              className={cn(
                "relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border bg-white transition",
                index === selected
                  ? "border-[#2F64D6] ring-2 ring-[#2F64D6]/30"
                  : "border-slate-200 hover:border-slate-300",
              )}
            >
              {item.type === "video" ? (
                <>
                  {item.poster ? (
                    <Image
                      src={item.poster}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-contain p-1"
                    />
                  ) : null}
                  <span className="absolute inset-0 flex items-center justify-center bg-slate-950/25 text-white">
                    <Play className="h-5 w-5 fill-current" />
                  </span>
                </>
              ) : (
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-contain p-1"
                />
              )}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
