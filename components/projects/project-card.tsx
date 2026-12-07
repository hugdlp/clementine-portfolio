"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  wideImage?: string;
  link: string;
  role?: string;
  tags?: string[];
  featured?: boolean;
}

/**
 * Carte projet : titre, rôle, genres et pitch visibles sans survol
 * (un recruteur sur mobile ne survole rien).
 */
export default function ProjectCard({
  title,
  description,
  image,
  wideImage,
  link,
  role,
  tags = [],
  featured = false,
}: ProjectCardProps) {
  return (
    <Link
      href={link}
      className={`group relative flex flex-col rounded-xl overflow-hidden border border-white/10 hover:border-[#e4c46c] bg-[#141414] transition-colors ${featured ? "md:col-span-2" : ""}`}
    >
      {/* Image */}
      <div
        className={`relative w-full overflow-hidden ${featured ? "aspect-video md:aspect-[21/9]" : "aspect-video"}`}
      >
        {(featured ? wideImage || image : image) && (
          <Image
            src={featured ? wideImage || image : image}
            alt=""
            fill
            sizes={
              featured
                ? "(max-width: 768px) 100vw, 1200px"
                : "(max-width: 768px) 100vw, 50vw"
            }
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {tags.length > 0 && (
          <ul className="absolute top-3 left-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="px-2.5 py-1 text-xs rounded-full bg-black/70 text-[#e4c46c] backdrop-blur-sm"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2 p-5 flex-1">
        <h3
          className={`text-white font-semibold ${featured ? "text-2xl md:text-3xl" : "text-xl"}`}
        >
          {title}
        </h3>
        {role && <p className="text-sm text-[#e4c46c]">{role}</p>}
        {description && (
          <p className="text-white/70 text-sm leading-relaxed">{description}</p>
        )}
        <span className="mt-auto pt-3 inline-flex items-center gap-2 text-sm text-white group-hover:text-[#e4c46c] transition-colors">
          View case study
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
