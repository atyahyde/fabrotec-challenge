"use client";

import { useState } from "react";

interface Props {
  images: string[];
  title: string;
}

export default function ImageCarousel({ images, title }: Props) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(new Set());

  const markLoaded = (i: number) => setLoaded((prev) => new Set(prev).add(i));

  return (
    <div className="space-y-3">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
        {!loaded.has(active) && (
          <div className="absolute inset-0 skeleton-shimmer" />
        )}
        <img
          src={images[active]}
          alt={`${title} - ${active + 1}`}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            loaded.has(active) ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => markLoaded(active)}
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-colors ${
                i === active
                  ? "border-accent"
                  : "border-border hover:border-muted-foreground"
              }`}
            >
              <img
                src={src}
                alt={`${title} thumbnail ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
