import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ProjectDetails } from "@/data/ProjectsDetailsData";

function NavCard({
  project,
  direction,
}: {
  project: ProjectDetails;
  direction: "prev" | "next";
}) {
  const image = project.cardImage || project.heroMedia;
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group relative flex-1 h-40 rounded-xl overflow-hidden border border-white/10 hover:border-[#e4c46c] transition ${direction === "next" ? "text-right" : ""}`}
    >
      {image && (
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 bg-black/70 group-hover:bg-black/60 transition" />
      <div
        className={`relative h-full flex flex-col justify-center p-6 ${direction === "next" ? "items-end" : "items-start"}`}
      >
        <span className="flex items-center gap-2 text-sm text-gray-300">
          {direction === "prev" && <ArrowLeft size={16} aria-hidden="true" />}
          {direction === "prev" ? "Previous project" : "Next project"}
          {direction === "next" && <ArrowRight size={16} aria-hidden="true" />}
        </span>
        <span className="text-2xl font-semibold text-[#e4c46c]">
          {project.title}
        </span>
      </div>
    </Link>
  );
}

/** Garde le recruteur dans le portfolio au lieu de le laisser repartir. */
export default function ProjectNav({
  prev,
  next,
}: {
  prev?: ProjectDetails;
  next?: ProjectDetails;
}) {
  if (!prev && !next) return null;
  return (
    <nav
      aria-label="More projects"
      className="max-w-6xl mx-auto px-4 xl:px-0 flex flex-col md:flex-row gap-4"
    >
      {prev && <NavCard project={prev} direction="prev" />}
      {next && <NavCard project={next} direction="next" />}
    </nav>
  );
}
