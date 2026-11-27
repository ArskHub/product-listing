"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductGalleryProps {
  images: string[];
  title: string;
}

export function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex] ?? images[0];

  if (!active) {
    return <div className="aspect-square rounded-2xl bg-slate-100" />;
  }

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100">
        <Image
          key={active}
          src={active}
          alt={`${title}, image ${activeIndex + 1} of ${images.length}`}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-contain p-6 mix-blend-multiply"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {images.length > 1 && (
        <ul className="flex gap-3 overflow-x-auto p-0.5" aria-label="Product images">
          {images.map((src, index) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1}`}
                aria-pressed={index === activeIndex}
                className={`relative block size-18 overflow-hidden rounded-lg border-2 bg-slate-100 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:size-20 ${
                  index === activeIndex ? "border-blue-600" : "border-transparent hover:border-slate-300"
                }`}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-contain p-1.5 mix-blend-multiply" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
