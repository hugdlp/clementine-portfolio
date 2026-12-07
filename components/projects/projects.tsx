"use client";
import { ProjectsData } from "@/data/ProjectsData";
import ProjectCard from "./project-card";
import { motion } from "framer-motion";
import { SectionTitle } from "../ui/section-title";
import Image from "next/image";
import { site } from "@/lib/content";

export default function Projects() {
  if (ProjectsData.length === 0) return null;
  return (
    <section
      id="projects"
      className="relative flex flex-col gap-8 flex-wrap md:py-56 scroll-mt-20"
    >
      <SectionTitle
        title={site.projectsTitle}
        description={site.projectsIntro}
      />
      {/* Image SVG en haut à droite avec taille adaptative */}
      <div className="lg:block absolute hidden -top-80 right-0 w-32 h-32 md:w-96 md:h-full">
        <Image
          src="/vector-projects.svg"
          alt=""
          aria-hidden="true"
          fill
          sizes="384px"
          className="object-contain h-full w-full"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-2 gap-6 grid-cols-1 xl:px-25 px-4 max-w-7xl mx-auto w-full"
      >
        {/* Le premier projet (le plus fort) est mis en vedette */}
        {ProjectsData.map((project, index) => (
          <ProjectCard
            key={project.link}
            {...project}
            featured={index === 0 && ProjectsData.length % 2 === 1}
          />
        ))}
      </motion.div>
    </section>
  );
}
