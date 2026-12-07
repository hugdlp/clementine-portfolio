"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Info, Lightbulb, Target, Trophy } from "lucide-react";
import type { ReactNode } from "react";
import { SectionTitle } from "../ui/project-section-title";
import type { ProjectDetails } from "@/data/ProjectsDetailsData";
import { InlineText, RichText } from "../ui/rich-text";

function Block({
  title,
  icon,
  children,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-2">
        <span className="text-[#f0d784]">{icon}</span>
        {title}
      </h3>
      <div className="text-gray-400 leading-relaxed">{children}</div>
    </div>
  );
}

/**
 * Vue d'ensemble façon « case study » : contexte → défi → résultat → apprentissages,
 * avec les contributions personnelles mises en avant à droite.
 * Chaque bloc vide est masqué.
 */
export default function ProjectOverview({
  project,
}: {
  project: ProjectDetails;
}) {
  const contributions = project.contributions;

  return (
    <section className="max-w-6xl mx-auto px-4 md:px-10 xl:px-0 py-16">
      <div
        className={`grid gap-12 ${contributions.length ? "lg:grid-cols-[1fr_380px]" : ""}`}
      >
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <SectionTitle
            title="About the project"
            icon={
              <Info className="w-6 h-6 text-[#f0d784]" aria-hidden="true" />
            }
          />
          <RichText
            text={project.description}
            className="text-gray-300 text-lg leading-relaxed max-w-3xl"
          />

          {project.challenge && (
            <Block
              title="The challenge"
              icon={<Target size={18} aria-hidden="true" />}
            >
              <RichText text={project.challenge} />
            </Block>
          )}
          {project.outcome && (
            <Block
              title="The result"
              icon={<Trophy size={18} aria-hidden="true" />}
            >
              <RichText text={project.outcome} />
            </Block>
          )}
          {project.learnings && (
            <Block
              title="What I learned"
              icon={<Lightbulb size={18} aria-hidden="true" />}
            >
              <RichText text={project.learnings} />
            </Block>
          )}
        </motion.div>

        {contributions.length > 0 && (
          <motion.aside
            className="lg:sticky lg:top-8 self-start bg-[#151515] border-2 border-[#f0d784]/60 rounded-2xl p-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            aria-labelledby="contributions-title"
          >
            <h2
              id="contributions-title"
              className="text-xl font-semibold text-[#f0d784] mb-4"
            >
              My contributions
            </h2>
            <ul className="space-y-3">
              {contributions.map((item, i) => (
                <li key={i} className="flex gap-3 text-gray-200 leading-snug">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#f0d784]"
                    aria-hidden="true"
                  />
                  <span>
                    <InlineText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </motion.aside>
        )}
      </div>
    </section>
  );
}
