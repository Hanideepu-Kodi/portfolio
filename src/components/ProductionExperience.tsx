import { Link } from "react-router-dom";
import { caseStudies, salesDrAggregate, salesDrStats } from "../data/content";
import { InView } from "./InView";

const salesDr = caseStudies.find((c) => c.slug === "salesdoc")!;
const offsets = ["sm:translate-y-0", "sm:translate-y-6", "sm:translate-y-0"];

export function ProductionExperience() {
  return (
    <section id="experience" className="bg-charcoal py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <InView>
          <p className="mono text-xs uppercase tracking-[0.2em] text-terracotta">Production experience</p>
          <h2 className="mt-4 max-w-2xl text-2xl font-semibold sm:text-3xl">
            {salesDr.title} — {salesDr.kicker}
          </h2>
          <p className="mt-2 text-sm text-white/50">{salesDr.timeframe}</p>
          <p className="mt-5 max-w-xl text-white/70">{salesDr.summary}</p>
        </InView>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {salesDrStats.map((stat, i) => (
            <InView key={stat.label} delay={i * 0.1} className={offsets[i]}>
              <div className="rounded-2xl bg-terracotta p-6">
                <div className="text-3xl font-bold sm:text-4xl">{stat.value}</div>
                <div className="mt-3 border-t border-white/25 pt-3 text-sm text-white/85">{stat.label}</div>
              </div>
            </InView>
          ))}
        </div>

        <InView delay={0.2} className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 sm:grid-cols-4">
          {salesDrAggregate.map((stat) => (
            <div key={stat.label}>
              <div className="mono text-2xl font-semibold text-white sm:text-3xl">{stat.value}</div>
              <div className="mt-1 text-xs text-white/50">{stat.label}</div>
            </div>
          ))}
        </InView>

        <InView delay={0.3}>
          <Link
            to={`/work/${salesDr.slug}`}
            className="mt-12 inline-block text-sm font-medium text-white underline-offset-4 hover:underline"
          >
            Read the full case study →
          </Link>
        </InView>
      </div>
    </section>
  );
}
