"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { profile } from "@/lib/data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", message: "" });

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${form.name || "your site"}`
  )}&body=${encodeURIComponent(form.message)}`;

  return (
    <section id="contact" className="relative bg-bg py-28">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_30px_80px_-40px_rgba(0,0,0,0.7)]"
        >
          <div className="flex items-center gap-2 border-b border-border bg-surface2 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-rose/70" />
            <span className="h-3 w-3 rounded-full bg-amber/70" />
            <span className="h-3 w-3 rounded-full bg-teal/70" />
            <span className="ml-3 font-mono text-xs text-muted">contact.sh</span>
          </div>

          <div className="p-8">
            <p className="font-mono text-sm text-teal">
              $ send-message --to={profile.name.split(" ")[0].toLowerCase()}
            </p>
            <h2 className="mt-4 font-display text-2xl font-semibold text-ink sm:text-3xl">
              Let's build something.
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted">
              Have a role, a project, or just want to talk shop? My inbox is open.
            </p>

            <form
              className="mt-8 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = mailtoHref;
              }}
            >
              <div>
                <label htmlFor="name" className="font-mono text-xs text-faint">
                  --name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jordan Lee"
                  className="mt-1.5 w-full rounded-md border border-border bg-surface2 px-4 py-3 font-mono text-sm text-ink placeholder:text-faint focus:border-accent/50"
                />
              </div>
              <div>
                <label htmlFor="message" className="font-mono text-xs text-faint">
                  --message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="I'd love to talk about..."
                  className="mt-1.5 w-full resize-none rounded-md border border-border bg-surface2 px-4 py-3 font-mono text-sm text-ink placeholder:text-faint focus:border-accent/50"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-mono text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" />
                  Run command
                </button>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 font-mono text-sm text-muted hover:text-accent-soft"
                >
                  <Mail className="h-4 w-4" />
                  {profile.email}
                </a>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
