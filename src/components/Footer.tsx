import { profile } from "../data/content";
import { InView } from "./InView";

const ringText = "SAY HELLO • SAY HELLO • SAY HELLO • SAY HELLO • ";

function RingBadge() {
  const id = "ring-badge-path";
  return (
    <a
      href={`mailto:${profile.email}`}
      aria-label={`Email ${profile.email}`}
      className="plane-wrap relative flex h-32 w-32 shrink-0 items-center justify-center"
    >
      <svg viewBox="0 0 160 160" className="ring-spin absolute inset-0 h-full w-full">
        <defs>
          <path id={id} d="M 80,80 m -62,0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0" />
        </defs>
        <text className="mono" fill="var(--color-terracotta)" fontSize="10.5" letterSpacing="2">
          <textPath href={`#${id}`}>{ringText}</textPath>
        </text>
      </svg>
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-terracotta text-canvas">
        <span className="plane-float inline-block text-xl">➤</span>
      </span>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-charcoal pt-16 text-white">
      <p
        aria-hidden="true"
        className="pointer-events-none select-none text-center text-[22vw] font-bold leading-none tracking-tighter text-terracotta/90 sm:text-[18vw]"
        style={{ marginBottom: "-0.12em" }}
      >
        {profile.name.split(" ")[0].toLowerCase()}.
      </p>

      <div className="relative mx-auto max-w-4xl px-6 pb-16 pt-10 text-center">
        <InView>
          <p className="mono text-xs uppercase tracking-[0.2em] text-terracotta">Get in touch</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-5xl">
            Have a problem worth <span className="text-terracotta">automating?</span>
          </h2>
        </InView>

        <InView delay={0.15} className="mt-10 flex justify-center">
          <RingBadge />
        </InView>

        <InView delay={0.25} className="mt-8">
          <a href={`mailto:${profile.email}`} className="text-lg text-white/80 hover:text-white">
            {profile.email}
          </a>
        </InView>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pb-10">
        <div className="flex flex-col gap-6 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-6">
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-white">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
              LinkedIn
            </a>
          </div>
          <span>{profile.location}</span>
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </div>
      </div>
    </footer>
  );
}
