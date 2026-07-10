"use client";

import { motion } from "framer-motion";
import { about, stats } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function About() {
  return (
    <section id="about" className="relative bg-bg py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="01 — about" title="Who's writing this code" />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={container}
          className="mt-12 grid gap-12 lg:grid-cols-[1.3fr_1fr]"
        >
          <motion.div variants={item} className="space-y-5">
            {about.bio.map((para, i) => (
              <p key={i} className="text-[15px] leading-relaxed text-muted">
                {para}
              </p>
            ))}
          </motion.div>

          <motion.div
            variants={item}
            className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col justify-center bg-surface p-6 transition-colors hover:bg-surface2"
              >
                <span className="font-display text-3xl font-semibold text-ink">
                  {s.value}
                </span>
                <span className="mt-1 font-mono text-xs text-faint">
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
