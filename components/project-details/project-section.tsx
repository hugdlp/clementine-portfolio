"use client";

import { motion } from "framer-motion";
import { Download, ExternalLink } from "lucide-react";
import ProjectMedia from "./project-media";
import ProjectTitle from "./project-title";
import type { ProjectSectionData } from "@/data/ProjectsDetailsData";
import { fileLabel, linkLabel, safeHref } from "@/lib/content";
import { VideoEmbed } from "../ui/video-embed";
import { RichText } from "../ui/rich-text";

interface Props {
  section: ProjectSectionData;
  index: number;
}

/**
 * Un livrable de design (tableur, flowchart, carte, prototype…).
 * Texte de contexte au-dessus, document en pleine largeur en dessous :
 * un document de game design doit pouvoir se lire, pas être recadré.
 */
export default function ProjectSection({ section, index }: Props) {
  const formattedNumber = String(index + 1).padStart(2, "0");
  const links = section.links.filter((l) => safeHref(l));
  const files = section.files.filter((f) => safeHref(f));

  return (
    <article
      className="flex flex-col gap-8"
      aria-labelledby={section.title ? `section-${index}-title` : undefined}
    >
      {/* Number line */}
      <motion.div
        className="flex items-center gap-6"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
      >
        <span className="text-white/80 text-lg font-medium">
          {formattedNumber}
        </span>
        <div className="flex-1 h-px bg-linear-to-r from-[#e4c46c] to-transparent" />
      </motion.div>

      <motion.div
        className="grid lg:grid-cols-[1fr_auto] gap-6 items-end"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <div className="space-y-4 max-w-3xl">
          {section.kind && (
            <p className="text-xs uppercase tracking-widest text-[#e4c46c]">
              {section.kind}
            </p>
          )}
          {section.title && (
            <ProjectTitle id={`section-${index}-title`} title={section.title} />
          )}
          <RichText
            text={section.text}
            className="text-gray-400 leading-relaxed"
          />
        </div>

        {(links.length > 0 || files.length > 0) && (
          <div className="flex flex-wrap gap-3 lg:justify-end">
            {links.map((link) => (
              <a
                key={link}
                href={safeHref(link)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 border border-[#e4c46c] rounded-lg text-[#e4c46c] hover:bg-[#e4c46c] hover:text-black transition"
              >
                {linkLabel(link)}
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            ))}
            {files.map((file) => (
              <a
                key={file}
                href={safeHref(file)}
                download
                className="inline-flex items-center gap-2 px-5 py-2 bg-[#151515] border border-[#2a2a2a] rounded-lg hover:border-[#e4c46c] transition"
              >
                <Download size={16} aria-hidden="true" />
                {fileLabel(file)}
              </a>
            ))}
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
      >
        {section.videoUrl && (
          <VideoEmbed
            url={section.videoUrl}
            title={section.title || "Video"}
            className="mb-6"
          />
        )}
        <ProjectMedia section={section} />
      </motion.div>
    </article>
  );
}
