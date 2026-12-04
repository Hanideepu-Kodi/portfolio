import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { caseStudies } from "../data/content";
import { InView } from "./InView";
import { DeviceFrame } from "./mocks/DeviceFrame";
import { KodocMock, KodiLLMMock } from "./mocks/ProjectMocks";

const featured = caseStudies.filter((c) => c.slug === "kodoc" || c.slug === "kodillm");
const mocks: Record<string, React.ReactNode> = {
  kodoc: <KodocMock />,
  kodillm: <KodiLLMMock />,
};

export function SelectedWork() {
  const [active, setActive] = useState(featured[0].slug);
  const current = featured.find((c) => c.slug === active)!;

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <InView>
        <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-terracotta">Selected work</h2>
      </InView>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div className="space-y-3">
          {featured.map((project) => (
            <button
              key={project.slug}
              onClick={() => setActive(project.slug)}
              className={`block w-full rounded-xl border px-5 py-4 text-left transition-colors ${
                active === project.slug
                  ? "border-terracotta/40 bg-terracotta-soft"
                  : "border-line hover:border-slate/30"
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-lg font-semibold text-ink">{project.title}</span>
                <span className="mono text-xs text-muted">{project.kicker}</span>
              </div>
              <p className="mt-1 text-sm text-muted">{project.outcome}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="mono rounded-full border border-line px-2 py-0.5 text-[11px] text-slate">
                    {t}
                  </span>
                ))}
              </div>
            </button>
          ))}
          <Link
            to={`/work/${current.slug}`}
            className="inline-block text-sm font-medium text-ink underline-offset-4 hover:underline"
          >
            Read the {current.title} case study →
          </Link>
        </div>

        <InView delay={0.1}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ clipPath: "inset(50%)" }}
              animate={{ clipPath: "inset(0%)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <DeviceFrame>{mocks[active]}</DeviceFrame>
            </motion.div>
          </AnimatePresence>
        </InView>
      </div>
    </section>
  );
}
