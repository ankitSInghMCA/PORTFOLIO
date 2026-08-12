import {
  ArrowDown,
  ArrowRight,
  Briefcase,
  Code2,
  Download,
  Layers,
  Mail,
  Rocket,
} from "lucide-react";
import { personalInfo, projects, skills } from "../data/portfolioData";
import HeroCodeMockup from "./HeroCodeMockup";

const STATS = [
  { icon: Briefcase, value: "2.5+", label: "Years Experience" },
  { icon: Code2, value: String(projects.length), label: "Projects Delivered" },
  { icon: Layers, value: String(skills.length), label: "Technical Skills" },
  { icon: Rocket, value: "Always", label: "Learning & Growing" },
];

const SPARK_DOTS = [
  { top: "14%", left: "58%", size: 6, delay: "0s" },
  { top: "8%", left: "92%", size: 4, delay: "0.6s" },
  { top: "38%", left: "97%", size: 5, delay: "1.2s" },
  { top: "62%", left: "88%", size: 4, delay: "1.8s" },
  { top: "78%", left: "60%", size: 5, delay: "2.4s" },
  { top: "30%", left: "52%", size: 3, delay: "0.9s" },
];

export default function Hero() {
  const scrollTo = (href) => (e) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 grid-backdrop [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_40%,transparent_100%)]" />
      <div
        className="dot-field absolute inset-y-0 right-0 w-full opacity-70 [mask-image:radial-gradient(ellipse_60%_60%_at_78%_38%,#000_0%,transparent_75%)] sm:w-3/5"
        aria-hidden="true"
      />
      <div className="glow absolute -top-32 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full opacity-40" />
      <div className="glow absolute bottom-0 right-0 h-72 w-72 rounded-full opacity-20" />

      {/* Scattered accent sparks */}
      {SPARK_DOTS.map((dot, i) => (
        <span
          key={i}
          className="twinkle absolute hidden rounded-[2px] bg-accent shadow-[0_0_10px_2px_rgba(34,211,238,0.6)] sm:block"
          style={{
            top: dot.top,
            left: dot.left,
            width: dot.size,
            height: dot.size,
            transform: "rotate(45deg)",
            animationDelay: dot.delay,
          }}
          aria-hidden="true"
        />
      ))}

      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1fr_1.05fr]">
          {/* Copy */}
          <div className="animate-fade-in text-center lg:text-left">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white/70 lg:mx-0">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Open to new opportunities
            </div>

            <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Hi, I'm{" "}
              <span className="text-gradient block sm:inline">Ankit Singh</span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-lg font-medium text-white/70 lg:mx-0">
              <span className="text-white">Frontend Developer</span>
              <span className="mx-2 text-accent">/</span>
              <span className="text-white">UI/UX Developer</span>
            </p>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/60 lg:mx-0">
              {personalInfo.intro}
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="#projects"
                onClick={scrollTo("#projects")}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-accent-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.45)] sm:w-auto"
              >
                View Projects
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <a
                href="#contact"
                onClick={scrollTo("#contact")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-white/30 hover:bg-white/10 sm:w-auto"
              >
                <Mail size={16} />
                Contact Me
              </a>
              <a
                href={personalInfo.resumeUrl}
                download
                className="inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white/70 underline-offset-4 transition-colors duration-300 hover:text-white hover:underline sm:w-auto"
              >
                <Download size={16} />
                Download CV
              </a>
            </div>
          </div>

          {/* Visual */}
          <HeroCodeMockup />
        </div>

        {/* Stats bar */}
        <div className="glass animate-fade-in mt-16 grid grid-cols-2 gap-6 rounded-3xl p-6 sm:grid-cols-4 sm:gap-4 sm:p-7">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent ring-1 ring-accent/25">
                <Icon size={18} />
              </span>
              <div>
                <p className="text-xl font-extrabold text-white sm:text-2xl">
                  {value}
                </p>
                <p className="text-xs font-medium text-white/50 sm:text-sm">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#about"
        onClick={scrollTo("#about")}
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 transition-colors hover:text-white/70 sm:flex"
        aria-label="Scroll to about section"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </a>
    </section>
  );
}
