import { Github, Linkedin, Twitter } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 font-mono text-xs text-faint sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name} — built with Next.js
        </p>
        <div className="flex items-center gap-4">
          <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-accent-soft">
            <Github className="h-4 w-4" />
          </a>
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-accent-soft">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href={profile.social.twitter} target="_blank" rel="noreferrer" aria-label="Twitter" className="hover:text-accent-soft">
            <Twitter className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
