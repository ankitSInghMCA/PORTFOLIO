import { Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { navLinks, personalInfo } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href) => (e) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
          <div>
            <a
              href="#home"
              onClick={scrollTo("#home")}
              className="inline-flex items-center gap-2 text-lg font-bold text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 text-accent ring-1 ring-accent/30">
                AS
              </span>
              {personalInfo.name}
            </a>
            <p className="mt-3 text-sm text-white/50">{personalInfo.title}</p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/60">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={scrollTo(link.href)}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-accent/40 hover:text-accent"
            >
              <FaLinkedin size={17} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Mail size={17} />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          &copy; {year} {personalInfo.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
