"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const colorMap: Record<string, string> = {
  accent: "border-accent/30 bg-accent/10 text-accent-soft",
  teal: "border-teal/30 bg-teal/10 text-teal",
  amber: "border-amber/30 bg-amber/10 text-amber",
  rose: "border-rose/30 bg-rose/10 text-rose",
};

export default function Skills() {
  return (
    <section id="skills" className="relative bg-bg py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="02 — stack" title="Tools I reach for" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: gi * 0.08, ease: "easeOut" }}
              className="rounded-xl border border-border bg-surface p-6"
            >
              <span className="font-mono text-xs text-faint">
                // {group.category}
              </span>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: gi * 0.08 + i * 0.04 }}
                    whileHover={{ y: -2 }}
                    className={`rounded-md border px-3 py-1.5 font-mono text-[13px] ${colorMap[group.color]}`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
