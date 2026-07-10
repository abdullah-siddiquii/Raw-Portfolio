"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <span className="font-mono text-xs uppercase tracking-widest text-accent-soft">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">
        {title}
      </h2>
    </motion.div>
  );
}
