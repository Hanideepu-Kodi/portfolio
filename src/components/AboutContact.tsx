import { education, profile } from "../data/content";
import { InView } from "./InView";

export function AboutContact() {
  return (
    <section id="about" className="border-t border-line bg-terracotta-soft/40">
      <div className="mx-auto max-w-4xl px-6 py-20 sm:py-28">
        <InView>
          <h2 className="mono text-xs uppercase tracking-[0.2em] text-terracotta">About</h2>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink sm:text-2xl">
            I'm {profile.name}, a software engineer who likes owning things end to end — the
            product, the infrastructure it runs on, and the automation that keeps it running.
            Most of what's on this page started as a problem I ran into myself, or one I was the
            only engineer on.
          </p>
        </InView>

        <InView delay={0.1} className="mt-10 rounded-xl border border-line bg-canvas p-6">
          <h3 className="font-semibold text-ink">{education.school}</h3>
          <p className="text-sm text-muted">{education.degree}</p>
          <p className="mt-1 text-sm text-muted">{education.dates}</p>
          <p className="mt-2 text-sm text-muted">{education.detail}</p>
        </InView>

        <InView delay={0.2} className="mt-12 flex flex-wrap items-center gap-6" >
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-terracotta"
          >
            {profile.email}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-sm font-medium text-slate hover:text-ink">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-sm font-medium text-slate hover:text-ink">
            GitHub
          </a>
        </InView>
      </div>
    </section>
  );
}
