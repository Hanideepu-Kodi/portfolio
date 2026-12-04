import { Link } from "react-router-dom";
import { pipelineStages } from "../data/content";
import { InView } from "./InView";
import { ScallopDivider } from "./ScallopDivider";

const offsets = ["sm:translate-y-0", "sm:translate-y-10", "sm:translate-y-4", "sm:translate-y-14"];

export function InsideKodoc() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <InView>
        <h2 className="mono text-xs uppercase tracking-[0.2em] text-terracotta">Inside Kodoc</h2>
        <p className="mt-4 max-w-xl text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          How a document goes from upload to a result you can search for.
        </p>
      </InView>

      <div className="mt-16 grid gap-5 sm:grid-cols-4">
        {pipelineStages.map((stage, i) => (
          <InView key={stage.label} delay={i * 0.08} className={offsets[i]}>
            <div className="rounded-2xl bg-terracotta p-6 text-white">
              <span className="mono text-xs text-white/70">{String(i + 1).padStart(2, "0")}</span>
              <ScallopDivider className="mt-3 h-2 w-full text-white/40" />
              <h3 className="mt-4 text-xl font-semibold">{stage.label}</h3>
              <p className="mt-2 text-sm text-white/80">{stage.detail}</p>
            </div>
          </InView>
        ))}
      </div>

      <InView delay={0.2}>
        <Link
          to="/work/kodoc"
          className="mt-14 inline-block text-sm font-medium text-ink underline-offset-4 hover:underline"
        >
          Read the full Kodoc case study →
        </Link>
      </InView>
    </section>
  );
}
