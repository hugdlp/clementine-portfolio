"use client";
import { GameButton } from "../ui/GameButton";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/content";

export const CtaSection = () => {
  return (
    <section className="relative py-32 md:px-6 px-4">
      {/* Image SVG en bas à gauche */}
      <div className="absolute md:bottom-0 -bottom-35 left-0 w-72 h-full md:w-96 md:h-full">
        <Image
          src="/vector-cta-section.svg"
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 768px) 288px, 384px"
          className="object-contain"
        />
      </div>

      <div className="container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-linear-to-br from-[#1a1a1a] to-[#0d0d0d] border-2 border-[#f0d784] rounded-3xl md:p-16 p-10 max-w-4xl mx-auto overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="font-medium text-3xl md:text-5xl mb-6 text-primary-gradient leading-tight">
              {site.ctaTitle}
            </h2>
            {site.ctaText && (
              <p className="md:text-xl text-lg text-[#f2f2f2] mb-10 max-w-2xl mx-auto">
                {site.ctaText}
              </p>
            )}
            <Link href="/contact">
              <GameButton as="span" variant="withIcon" size="medium">
                {site.ctaButton}
              </GameButton>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
