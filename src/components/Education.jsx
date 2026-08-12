import { GraduationCap, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { education } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Education</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Academic <span className="text-gradient">background</span>
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-white/10 to-transparent sm:left-[31px]" />

          <div className="space-y-8">
            {education.map((item, index) => (
              <Reveal
                key={item.degree}
                delay={index * 100}
                className="relative pl-16 sm:pl-20"
              >
                <span className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent ring-1 ring-accent/30 sm:h-16 sm:w-16">
                  <GraduationCap size={24} />
                </span>

                <div className="glass rounded-2xl p-6 transition-all duration-300 hover:border-accent/30 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-white">{item.degree}</h3>
                      <p className="mt-1 text-sm font-medium text-accent">
                        {item.institution}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-sm text-white/50">
                      <span className="font-semibold text-white/70">{item.duration}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={13} />
                        {item.location}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
