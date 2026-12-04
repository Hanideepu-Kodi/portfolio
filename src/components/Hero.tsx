import { motion, useReducedMotion } from "framer-motion";
import { profile, skillNodes, floatingNode } from "../data/content";
import { MaskedLines, RevealUp, WordReveal } from "./MaskedLines";

const BOUNCE = [0.34, 1.5, 0.64, 1] as const;
const pathPoints = skillNodes.map((n) => `${n.x},${n.y}`).join(" ");

function Constellation() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <motion.polyline
          points={pathPoints}
          fill="none"
          stroke="var(--color-terracotta)"
          strokeWidth="0.15"
          vectorEffect="non-scaling-stroke"
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.5 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        />
        <line
          x1={floatingNode.x}
          y1={floatingNode.y}
          x2={skillNodes[4].x}
          y2={skillNodes[4].y}
          stroke="var(--color-slate)"
          strokeOpacity="0.2"
          strokeDasharray="1.2 1.2"
          strokeWidth="0.12"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {skillNodes.map((node, i) => (
        <motion.div
          key={node.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.5 + i * 0.12, ease: BOUNCE }}
        >
          <span className="mx-auto block h-3 w-3 rounded-full bg-terracotta shadow-[0_0_0_4px_var(--color-terracotta-soft)]" />
          <span className="mono mt-3 block whitespace-nowrap text-xs text-slate">{node.label}</span>
        </motion.div>
      ))}

      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
        style={{ left: `${floatingNode.x}%`, top: `${floatingNode.y}%` }}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.1 }}
      >
        <span className="mx-auto block h-2.5 w-2.5 rounded-full border border-slate/40" />
        <span className="mono mt-3 block whitespace-nowrap text-xs text-muted">{floatingNode.label}</span>
      </motion.div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-[640px] overflow-hidden px-6 pb-24 pt-20 text-center sm:min-h-[720px] sm:pt-28">
      <div className="blob blob-a h-[420px] w-[420px] -left-24 top-[8%]" aria-hidden="true" />
      <div className="blob blob-b h-[380px] w-[380px] -right-20 top-[4%]" aria-hidden="true" />
      <Constellation />

      <div className="relative z-10 mx-auto max-w-2xl">
        <RevealUp delay={0}>
          <p className="mono text-xs uppercase tracking-[0.2em] text-slate">{profile.role}</p>
        </RevealUp>

        <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          <MaskedLines
            lines={["I build AI tools and"]}
            className="text-ink"
          />
          <MaskedLines
            lines={["automate real workflows."]}
            baseDelay={0.27}
            className="text-terracotta"
          />
        </h1>

        <p className="mx-auto mt-6 max-w-md text-base text-muted sm:text-lg">
          <WordReveal text={`Software engineer · ${profile.location}`} baseDelay={0.6} />
        </p>

        <RevealUp delay={0.75} className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#work"
            className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-terracotta"
          >
            View selected work
          </a>
          <a href="#about" className="text-sm font-medium text-slate underline-offset-4 hover:underline">
            About &amp; contact
          </a>
        </RevealUp>
      </div>

      <RevealUp delay={1.1} className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="mono text-[10px] uppercase tracking-[0.3em] text-muted">Scroll</span>
        <span className="h-10 w-px bg-line" />
      </RevealUp>
    </section>
  );
}
