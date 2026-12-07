"use client";

import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { stripQuery } from "@/lib/content";
import MediaCarousel from "../ui/media-carousel";
import MediaLightbox from "../ui/media-lightbox";

interface ProjectMediaProps {
  section: {
    title?: string;
    images?: string[];
    files?: string[];
  };
}

export default function ProjectMedia({ section }: ProjectMediaProps) {
  const images = section.images ?? [];

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;

      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, closeLightbox, handlePrev, handleNext]);

  // Pas d'image mais un PDF (ex. mise en page) : on l'affiche directement,
  // pour que le travail soit visible sans téléchargement.
  const pdf = section?.files?.find(
    (f) => /\.pdf$/i.test(stripQuery(f)) && f.startsWith("/"),
  );
  if (!images.length && pdf) {
    return (
      <div className="hidden md:block w-full h-[80vh] rounded-xl overflow-hidden border border-[#2a2a2a] bg-[#141414]">
        <iframe
          src={`${pdf}#view=FitH`}
          title={section.title || "PDF document"}
          className="w-full h-full"
          loading="lazy"
        />
      </div>
    );
  }

  if (!images.length) return null;

  return (
    <>
      <MediaCarousel
        images={images}
        title={section.title}
        onImageClick={openLightbox}
      />

      {/* Portail vers <body> : sinon la lightbox reste prisonnière du bloc animé
          (transform) et passe sous d'autres éléments fixes. */}
      {lightboxOpen &&
        createPortal(
          <MediaLightbox
            images={images}
            title={section.title}
            index={lightboxIndex}
            onClose={closeLightbox}
            onPrev={handlePrev}
            onNext={handleNext}
          />,
          document.body,
        )}
    </>
  );
}
