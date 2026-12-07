"use client";

import Image from "next/image";
import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

interface MediaLightboxProps {
  images: string[];
  title?: string;
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function MediaLightbox({
  images,
  title = "Project",
  index,
  onClose,
  onPrev,
  onNext,
}: MediaLightboxProps) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} – image ${index + 1} of ${images.length}`}
      className="fixed inset-0 z-110 bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full h-[80vh] sm:h-[85vh] max-w-6xl flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <TransformWrapper
          key={index}
          initialScale={1}
          minScale={1}
          maxScale={4}
          wheel={{ step: 0.2 }}
          doubleClick={{ mode: "zoomIn" }}
          pinch={{ step: 5 }}
        >
          <TransformComponent
            wrapperClass="!w-full !h-full"
            contentClass="!w-full !h-full flex items-center justify-center"
          >
            <Image
              src={images[index]}
              alt={`${title} – image ${index + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </TransformComponent>
        </TransformWrapper>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          autoFocus
          className="absolute top-4 right-4 text-white bg-black/50 p-2 rounded-full hover:bg-black/70 transition"
        >
          <X size={22} aria-hidden="true" />
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/50 p-3 rounded-full hover:bg-primary transition"
            >
              <ChevronLeft size={24} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onNext}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/50 p-3 rounded-full hover:bg-primary transition"
            >
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          </>
        )}

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white bg-black/50 px-3 py-1 rounded-full text-sm">
          {index + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}
