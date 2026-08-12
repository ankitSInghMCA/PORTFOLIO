import { Briefcase, CalendarDays, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Experience</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Where I've <span className="text-gradient">made an impact</span>
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-white/10 to-transparent sm:left-[31px]" />

          <div className="space-y-10">
            {experience.map((job, index) => (
              <Reveal key={job.company} delay={index * 120} className="relative pl-16 sm:pl-20">
                <span className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent ring-1 ring-accent/30 sm:h-16 sm:w-16">
                  <Briefcase size={24} />
                </span>

                <div className="glass rounded-2xl p-6 transition-all duration-300 hover:border-accent/30 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-white">{job.role}</h3>
                      <p className="mt-1 text-base font-medium text-accent">
                        {job.company}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-sm text-white/50">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        {job.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={14} />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {job.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-white/60"
                      >
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
