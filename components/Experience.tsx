"use client";

import { motion } from "framer-motion";
import { GitCommitHorizontal } from "lucide-react";
import { experience } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative bg-bg py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="04 — log" title="git log --author=me" />

        <div className="relative mt-14 ml-3 border-l border-border sm:ml-6">
          {experience.map((role, i) => (
            <motion.div
              key={role.hash}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="relative py-8 pl-8 sm:pl-12"
            >
              <span className="absolute -left-[9px] top-9 flex h-4 w-4 items-center justify-center rounded-full border-2 border-bg bg-accent">
                <GitCommitHorizontal className="h-3 w-3 text-white" strokeWidth={3} />
              </span>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xs">
                <span className="text-amber">{role.hash}</span>
                <span className="text-faint">on</span>
                <span className="rounded bg-surface2 px-1.5 py-0.5 text-teal">
                  {role.branch}
                </span>
                <span className="text-faint">· {role.period}</span>
              </div>

              <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                {role.role} <span className="text-muted">@ {role.company}</span>
              </h3>

              <ul className="mt-3 space-y-1.5">
                {role.points.map((point, pi) => (
                  <li key={pi} className="flex gap-2 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
