"use client";

import {
  ArrowLeft,
  Clock,
  ExternalLink,
  Flag,
  Monitor,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { InfoCard } from "../ui/info-cards";
import type { ProjectDetails } from "@/data/ProjectsDetailsData";
import { safeHref, splitTags, videoEmbedUrl } from "@/lib/content";
import { VideoEmbed } from "../ui/video-embed";
import { InlineText } from "../ui/rich-text";

/**
 * En-tête de la page projet : tout ce qu'un recruteur doit voir en 10 secondes
 * (titre, genres, rôle, équipe, durée, outils, lien pour jouer).
 */
export default function ProjectHero({ project }: { project: ProjectDetails }) {
  const tags = splitTags(project.subtitle);
  const facts = [
    { label: "Team size", value: project.teamSize, icon: Users },
    { label: "Duration", value: project.duration, icon: Clock },
    { label: "Platform", value: project.platform, icon: Monitor },
    { label: "Status", value: project.status, icon: Flag },
  ].filter((f) => !!f.value);
  const playLinks = project.playLinks.filter((l) => safeHref(l.url));
  // Une bande-annonce / vidéo de gameplay remplace l'image en haut de page
  const hasVideo = !!videoEmbedUrl(project.videoUrl);

  return (
    <section className="relative bg-[#0e0e0e] text-white px-4 md:px-10 pt-16 pb-8 overflow-hidden">
      {/* Background Gradient Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15),transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-primary transition mb-6"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          All projects
        </Link>

        {/* Media */}
        {hasVideo ? (
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <VideoEmbed
              url={project.videoUrl}
              title={`${project.title} – video`}
            />
          </motion.div>
        ) : (
          <motion.div
            className="relative w-full aspect-video max-h-[70vh] rounded-2xl overflow-hidden mb-10 shadow-lg bg-[#141414]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {project.heroMedia ? (
              <Image
                src={project.heroMedia}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1152px) 100vw, 1152px"
                className="object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                {project.title}
              </div>
            )}
          </motion.div>
        )}

        {/* Title + tags */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="md:text-6xl text-4xl font-semibold text-[#e4c46c] mb-4">
            {project.title}
          </h1>

          {tags.length > 0 && (
            <ul className="flex flex-wrap gap-2 mb-6" aria-label="Genres">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="px-3 py-1 text-sm rounded-full border border-[#e4c46c]/40 text-[#e4c46c]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {project.role && (
            <p className="text-lg md:text-xl text-white mb-8">
              <span className="text-gray-400">My role · </span>
              <InlineText text={project.role} />
            </p>
          )}
        </motion.div>

        {/* Fiche technique */}
        {facts.length > 0 && (
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {facts.map(({ label, value, icon: Icon }) => (
              <InfoCard
                key={label}
                label={label}
                value={value}
                icon={<Icon size={20} aria-hidden="true" />}
              />
            ))}
          </motion.div>
        )}

        {/* Outils + boutons pour jouer */}
        <motion.div
          className="flex flex-col md:flex-row md:items-center justify-between gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {project.tools.length > 0 && (
            <ul
              className="flex flex-wrap gap-2 select-none"
              aria-label="Tools & technologies"
            >
              {project.tools.map((tool) => (
                <li
                  key={tool}
                  className="px-4 py-2 bg-[#141414] border border-[#2a2a2a] rounded-xl text-sm text-gray-300"
                >
                  {tool}
                </li>
              ))}
            </ul>
          )}

          {playLinks.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {playLinks.map((link) => (
                <a
                  key={link.url}
                  href={safeHref(link.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-thirdary text-black font-semibold hover:scale-105 transition-transform"
                >
                  {link.label}
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
