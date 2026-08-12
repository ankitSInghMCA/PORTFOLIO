import { Atom, FileCode2, Folder, FolderOpen } from "lucide-react";

const CODE_LINES = [
  [
    { t: "import", c: "text-purple-300" },
    { t: " React ", c: "text-slate-200" },
    { t: "from", c: "text-purple-300" },
    { t: ' "react"', c: "text-emerald-300" },
    { t: ";", c: "text-white/40" },
  ],
  [],
  [
    { t: "const", c: "text-purple-300" },
    { t: " developer ", c: "text-slate-200" },
    { t: "= {", c: "text-white/40" },
  ],
  [
    { t: "  name", c: "text-sky-300" },
    { t: ": ", c: "text-white/40" },
    { t: '"Ankit Singh"', c: "text-emerald-300" },
    { t: ",", c: "text-white/40" },
  ],
  [
    { t: "  role", c: "text-sky-300" },
    { t: ": ", c: "text-white/40" },
    { t: '"Frontend Developer"', c: "text-emerald-300" },
    { t: ",", c: "text-white/40" },
  ],
  [
    { t: "  skills", c: "text-sky-300" },
    { t: ": [", c: "text-white/40" },
  ],
  [{ t: '    "React.js"', c: "text-emerald-300" }, { t: ",", c: "text-white/40" }],
  [{ t: '    "JavaScript"', c: "text-emerald-300" }, { t: ",", c: "text-white/40" }],
  [{ t: '    "Tailwind CSS"', c: "text-emerald-300" }],
  [{ t: "  ],", c: "text-white/40" }],
  [{ t: "};", c: "text-white/40" }],
  [],
  [
    { t: "export default function", c: "text-purple-300" },
    { t: " Portfolio", c: "text-sky-300" },
    { t: "() {", c: "text-white/40" },
  ],
  [
    { t: "  return", c: "text-purple-300" },
    { t: " (", c: "text-white/40" },
  ],
  [
    { t: "    <Hero", c: "text-accent" },
    { t: " developer", c: "text-sky-300" },
    { t: "={developer} ", c: "text-white/40" },
    { t: "/>", c: "text-accent" },
  ],
  [{ t: "  );", c: "text-white/40" }],
  [{ t: "}", c: "text-white/40" }],
];

export default function HeroCodeMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[420px] sm:max-w-[480px] lg:mx-0 lg:max-w-[600px]">
      {/* Ambient glow behind the laptop */}
      <div className="glow absolute inset-x-4 top-0 bottom-10 rounded-[3rem] opacity-60" />

      {/* MacBook */}
      <div className="animate-float relative mx-auto" style={{ animationDuration: "7s" }}>
        {/* Screen bezel */}
        <div className="relative rounded-t-[1.2rem] bg-gradient-to-b from-[#3a3a3f] via-[#1e1e22] to-[#111114] p-[9px] shadow-[0_45px_70px_-20px_rgba(0,0,0,0.75)] ring-1 ring-white/10 sm:p-[11px]">
          {/* top edge highlight */}
          <div className="absolute inset-x-3 top-0 h-px bg-white/20" />

          {/* camera notch */}
          <div className="absolute left-1/2 top-1.5 flex -translate-x-1/2 items-center justify-center sm:top-2">
            <span className="h-1.5 w-1.5 rounded-full bg-black ring-1 ring-white/10" />
          </div>

          {/* Screen / editor */}
          <div className="overflow-hidden rounded-md bg-[#0b0d10] ring-1 ring-white/5">
            {/* Title bar */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-[#111317] px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex items-center gap-1.5 rounded-t-md border-t border-x border-white/10 bg-white/[0.06] px-2.5 py-1">
                <Atom size={12} className="text-accent" />
                <span className="text-[10px] font-medium text-white/80 sm:text-[11px]">
                  Portfolio.jsx
                </span>
              </div>
            </div>

            {/* Body: sidebar + code */}
            <div className="flex">
              {/* File explorer */}
              <div className="hidden w-[90px] flex-shrink-0 border-r border-white/10 bg-[#0d0f13] px-2 py-2.5 sm:block sm:w-[104px]">
                <div className="flex items-center gap-1 text-[9px] font-medium text-white/40 sm:text-[10px]">
                  <FolderOpen size={11} className="text-white/40" />
                  <span>src</span>
                </div>
                <div className="mt-1.5 ml-2.5 space-y-1.5">
                  <div className="flex items-center gap-1 text-[9px] text-white/35 sm:text-[10px]">
                    <Folder size={10} />
                    <span className="truncate">components</span>
                  </div>
                  <div className="ml-3 flex items-center gap-1 text-[9px] text-white/35 sm:text-[10px]">
                    <FileCode2 size={10} />
                    <span className="truncate">Hero.jsx</span>
                  </div>
                  <div className="flex items-center gap-1 rounded bg-accent/10 px-1 py-0.5 text-[9px] font-medium text-accent sm:text-[10px]">
                    <FileCode2 size={10} />
                    <span className="truncate">Portfolio.jsx</span>
                  </div>
                  <div className="flex items-center gap-1 text-[9px] text-white/35 sm:text-[10px]">
                    <FileCode2 size={10} />
                    <span className="truncate">App.jsx</span>
                  </div>
                </div>
              </div>

              {/* Code */}
              <div className="min-w-0 flex-1 overflow-hidden px-1 py-2.5 font-mono">
                {CODE_LINES.map((tokens, i) => (
                  <div
                    key={i}
                    className="code-line flex px-2 text-[10px] leading-[1.6] sm:text-[11.5px]"
                    style={{ animationDelay: `${0.4 + i * 0.08}s` }}
                  >
                    <span className="mr-3 w-4 flex-shrink-0 select-none text-right text-white/25">
                      {i + 1}
                    </span>
                    <span className="whitespace-pre">
                      {tokens.length === 0 ? (
                        " "
                      ) : (
                        tokens.map((tok, j) => (
                          <span key={j} className={tok.c}>
                            {tok.t}
                          </span>
                        ))
                      )}
                      {i === CODE_LINES.length - 1 && (
                        <span className="blink-cursor ml-0.5 inline-block h-3 w-[2px] -translate-y-0.5 bg-accent align-middle" />
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Terminal */}
            <div className="border-t border-white/10 bg-[#0a0c0f] px-3 py-2">
              <div className="mb-1 flex items-center gap-1.5 text-[8px] font-semibold uppercase tracking-wider text-white/30 sm:text-[9px]">
                <span className="inline-block h-1.5 w-1.5 rotate-45 bg-accent" />
                Terminal
              </div>
              <p className="font-mono text-[9.5px] leading-relaxed text-white/50 sm:text-[10.5px]">
                <span className="text-accent">$</span> npm run dev
              </p>
              <p className="font-mono text-[9.5px] leading-relaxed text-emerald-300/80 sm:text-[10.5px]">
                &gt; Local:{" "}
                <span className="text-white/60">http://localhost:5173</span>
              </p>
              <p className="font-mono text-[9.5px] leading-relaxed text-white/50 sm:text-[10.5px]">
                <span className="text-accent">$</span>
                <span className="blink-cursor ml-1 inline-block h-2.5 w-[2px] -translate-y-0.5 bg-white/60 align-middle" />
              </p>
            </div>
          </div>
        </div>

        {/* Base / keyboard deck */}
        <div
          className="relative mx-auto h-3 w-[108%] -translate-x-[3.7%] bg-gradient-to-b from-[#4a4a50] via-[#2b2b30] to-[#16161a] shadow-[0_25px_40px_-12px_rgba(0,0,0,0.65)]"
          style={{ clipPath: "polygon(3% 0%, 97% 0%, 100% 100%, 0% 100%)" }}
        >
          <div className="absolute inset-x-0 top-0 h-px bg-white/15" />
          <div className="absolute left-1/2 top-0 h-[3px] w-16 -translate-x-1/2 rounded-b-md bg-black/50" />
        </div>

        {/* Light pad glow beneath the laptop */}
        <div className="mx-auto -mt-2 h-8 w-[70%] rounded-full bg-accent/40 blur-2xl" />
      </div>
    </div>
  );
}
