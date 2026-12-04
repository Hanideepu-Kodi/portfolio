import { introPills } from "../data/content";
import { InView } from "./InView";
import { WordReveal } from "./MaskedLines";

export function Intro() {
  return (
    <section className="mx-auto max-w-3xl px-6 pb-16 text-center sm:pb-24">
      <InView>
        <p className="mono text-xs uppercase tracking-[0.2em] text-terracotta">A bit about the work</p>
      </InView>
      <p className="mt-6 text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl">
        <WordReveal text="Every system has a story. I make sure it ships, and keeps running." />
      </p>
      <InView delay={0.2} className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {introPills.map((pill) => (
          <span
            key={pill}
            className="mono rounded-full border border-line px-4 py-2 text-xs uppercase tracking-wide text-slate"
          >
            {pill}
          </span>
        ))}
      </InView>
    </section>
  );
}
