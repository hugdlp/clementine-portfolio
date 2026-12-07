"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MediaCarouselProps {
  images: string[];
  title?: string;
  onImageClick: (index: number) => void;
}

export default function MediaCarousel({
  images,
  title = "Project",
  onImageClick,
}: MediaCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);

  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());

    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <div className="w-full relative">
      <div className="overflow-hidden rounded-xl" ref={emblaRef}>
        <div className="flex">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative flex-[0_0_100%] min-w-0 aspect-4/3 sm:aspect-video group cursor-zoom-in bg-[#141414] border border-[#2a2a2a] rounded-xl"
              onClick={() => onImageClick(index)}
            >
              <Image
                src={img}
                alt={`${title} – image ${index + 1}`}
                fill
                sizes="(max-width: 1152px) 100vw, 1152px"
                className="object-contain p-2"
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-xl">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onImageClick(index);
                  }}
                  aria-label={`Enlarge image ${index + 1}`}
                  className="px-4 py-2 bg-primary text-black rounded-md text-sm font-medium hover:bg-primary/80 transition"
                >
                  Zoom in
                </button>
              </div>
              {/* Indice visible en permanence (pas de survol sur mobile) */}
              <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-md pointer-events-none">
                Click to zoom
              </div>
            </div>
          ))}
        </div>
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous image"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 sm:p-3 rounded-full z-10 hover:bg-primary transition"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next image"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 sm:p-3 rounded-full z-10 hover:bg-primary transition"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>

          <div className="flex justify-center gap-2 mt-4">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => emblaApi?.scrollTo(idx)}
                aria-label={`Go to image ${idx + 1}`}
                aria-current={idx === selectedIndex ? "true" : undefined}
                className={`w-3 h-3 rounded-full transition ${
                  idx === selectedIndex ? "bg-primary scale-125" : "bg-gray-400"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
