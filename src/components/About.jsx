import {
  Code2,
  Lightbulb,
  MessagesSquare,
  MonitorSmartphone,
  PenTool,
  Users,
} from "lucide-react";
import Reveal from "./Reveal";
import { aboutHighlights, personalInfo } from "../data/portfolioData";

const icons = [Code2, Lightbulb, MessagesSquare, MonitorSmartphone, PenTool, Users];

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">About Me</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Turning ideas into
            <span className="text-gradient"> intuitive interfaces</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal className="glass rounded-3xl p-8 sm:p-10">
            <p className="text-lg leading-relaxed text-white/70">
              {personalInfo.intro}
            </p>
            <p className="mt-5 text-base leading-relaxed text-white/60">
              As a <span className="font-semibold text-white">Frontend Developer</span>, I
              build dynamic, user-friendly interfaces with React.js, JavaScript, HTML, and
              CSS — from API integration to performance optimization and responsive layouts.
              As a <span className="font-semibold text-white">UI/UX Developer</span>, I design
              user-centered experiences through wireframes, prototypes, and interactive
              layouts, always keeping usability and accessibility at the core of what I build.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              <span className="rounded-full bg-white/5 px-4 py-1.5 text-sm text-white/60 ring-1 ring-white/10">
                📍 {personalInfo.location}
              </span>
              <span className="rounded-full bg-accent/10 px-4 py-1.5 text-sm text-accent ring-1 ring-accent/20">
                Frontend &amp; UI/UX
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {aboutHighlights.map((item, index) => {
              const Icon = icons[index % icons.length];
              return (
                <Reveal
                  key={item.title}
                  delay={index * 80}
                  className="group glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    {item.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
