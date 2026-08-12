import {
  SiBootstrap,
  SiCss,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import Reveal from "./Reveal";
import { skills } from "../data/portfolioData";

const iconMap = {
  "React.js": { Icon: SiReact, color: "#61DAFB" },
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  HTML: { Icon: SiHtml5, color: "#E34F26" },
  CSS: { Icon: SiCss, color: "#264DE4" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#38BDF8" },
  Bootstrap: { Icon: SiBootstrap, color: "#7952B3" },
  Java: { Icon: FaJava, color: "#E76F00" },
  SQL: { Icon: SiMysql, color: "#4479A1" },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="glow absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Technical Skills</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Tools I build <span className="text-gradient">experiences</span> with
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {skills.map((skill, index) => {
            const entry = iconMap[skill.name];
            const Icon = entry?.Icon;
            return (
              <Reveal
                key={skill.name}
                delay={index * 60}
                className="group glass flex flex-col items-center gap-4 rounded-2xl px-6 py-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/30"
              >
                {Icon && (
                  <Icon
                    size={40}
                    style={{ color: entry.color }}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                )}
                <span className="text-sm font-semibold text-white/80">
                  {skill.name}
                </span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
