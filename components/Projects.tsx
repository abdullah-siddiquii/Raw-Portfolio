"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="relative bg-bg py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="03 — work" title="Things I've shipped" />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.1, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent/40"
            >
              <div
                className={`relative flex h-40 items-center justify-between bg-gradient-to-br ${project.gradient} border-b border-border px-6`}
              >
                <span className="font-mono text-5xl font-semibold text-ink/10 transition-colors group-hover:text-ink/20">
                  {project.slug}
                </span>
                <span className="absolute right-5 top-5 font-mono text-xs text-faint">
                  {project.featured ? "★ featured" : ""}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="text-faint transition-colors hover:text-accent-soft"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="text-faint transition-colors hover:text-accent-soft"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-border bg-surface2 px-2 py-1 font-mono text-[11px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
