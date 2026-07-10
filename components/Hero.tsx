"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Twitter } from "lucide-react";
import { profile } from "@/lib/data";

const codeLines = [
  { indent: 0, text: "const developer = {" },
  { indent: 1, text: `name: "${profile.name}",` },
  { indent: 1, text: `role: "${profile.role}",` },
  { indent: 1, text: `location: "${profile.location}",` },
  { indent: 1, text: "focus: [\"performance\", \"DX\", \"clean architecture\"]," },
  { indent: 1, text: "available: true," },
  { indent: 0, text: "};" },
];

function useTypewriter(lines: typeof codeLines, active: boolean) {
  const [rendered, setRendered] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!active) return;
    let li = 0;
    let ci = 0;
    let current = "";
    const out: string[] = [];
    setRendered([]);
    setDone(false);

    const interval = setInterval(() => {
      if (li >= lines.length) {
        clearInterval(interval);
        setDone(true);
        return;
      }
      const line = lines[li];
      if (ci < line.text.length) {
        current += line.text[ci];
        ci++;
        setRendered([...out, current]);
      } else {
        out.push(current);
        current = "";
        ci = 0;
        li++;
        setRendered([...out]);
      }
    }, 18);

    return () => clearInterval(interval);
  }, [active]);

  return { rendered, done };
}

export default function Hero() {
  const { rendered, done } = useTypewriter(codeLines, true);

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-bg pt-24"
    >
      {/* ambient glow blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[8%] top-[15%] h-72 w-72 rounded-full bg-accent/25 blur-[110px] animate-blob" />
        <div className="absolute right-[10%] top-[35%] h-72 w-72 rounded-full bg-amber/15 blur-[110px] animate-blob [animation-delay:4s]" />
        <div className="absolute bottom-[5%] left-[35%] h-64 w-64 rounded-full bg-teal/10 blur-[110px] animate-blob [animation-delay:8s]" />
      </div>
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        {/* left: intro copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
            {profile.availability}
          </span>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            Building software
            <br />
            that feels <span className="text-gradient">inevitable.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-md bg-accent px-5 py-3 font-mono text-sm font-medium text-white shadow-[0_0_0_1px_rgba(110,86,207,0.4)] transition-transform hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_rgba(110,86,207,0.6)]"
            >
              View work
            </a>
            <a
              href={profile.resumeUrl}
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 font-mono text-sm text-ink transition-colors hover:border-accent/50 hover:text-accent-soft"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5">
            {[
              { icon: Github, href: profile.social.github, label: "GitHub" },
              { icon: Linkedin, href: profile.social.linkedin, label: "LinkedIn" },
              { icon: Twitter, href: profile.social.twitter, label: "Twitter" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="text-faint transition-colors hover:text-accent-soft"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* right: editor mockup */}
        <motion.div
          initial={{ opacity: 0, y: 24, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
            {/* title bar */}
            <div className="flex items-center gap-2 border-b border-border bg-surface2 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-rose/70" />
              <span className="h-3 w-3 rounded-full bg-amber/70" />
              <span className="h-3 w-3 rounded-full bg-teal/70" />
              <span className="ml-3 font-mono text-xs text-muted">profile.ts</span>
            </div>
            {/* code body */}
            <div className="grid grid-cols-[2.5rem_1fr] gap-0 p-5 font-mono text-[13px] leading-7 sm:text-sm">
              <div className="select-none text-right text-faint">
                {codeLines.map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <div className="text-ink">
                {codeLines.map((line, i) => {
                  const text = rendered[i] ?? "";
                  const isCurrentlyTyping = i === rendered.length - 1 && !done;
                  return (
                    <div key={i} style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
                      <ColorizedLine text={text} />
                      {isCurrentlyTyping && (
                        <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-accent-soft animate-blink" />
                      )}
                    </div>
                  );
                })}
                {done && (
                  <span className="inline-block h-4 w-[2px] translate-y-0.5 bg-accent-soft animate-blink" />
                )}
              </div>
            </div>
          </div>

          {/* floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.4 }}
            className="absolute -bottom-5 -left-5 hidden rounded-lg border border-border bg-surface px-4 py-2 font-mono text-xs text-teal shadow-lg sm:block"
          >
            ✓ build passing
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-faint hover:text-accent-soft"
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}

// naive syntax-highlight: strings in amber, keys in accent, keywords in accent-soft
function ColorizedLine({ text }: { text: string }) {
  const parts = text.split(/("(?:[^"\\]|\\.)*")/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('"') ? (
          <span key={i} className="text-amber">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}
