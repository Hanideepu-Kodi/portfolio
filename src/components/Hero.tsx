import { useEffect, useRef, useState } from "react";
import { animate, motion, motionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { profile, skillNodes, floatingNode } from "../data/content";
import { MaskedLines, RevealUp, WordReveal } from "./MaskedLines";

const BOUNCE = [0.34, 1.5, 0.64, 1] as const;
const EASE = [0.16, 1, 0.3, 1] as const;
const allNodes = [...skillNodes, floatingNode];

const AVOID_RADIUS = 110;
const AVOID_STRENGTH = 34;

function useHoverAvoid(reduceMotion: boolean | null) {
  const offsets = useRef(allNodes.map(() => ({ x: motionValue(0), y: motionValue(0) }))).current;

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    allNodes.forEach((node, i) => {
      const nx = (node.x / 100) * rect.width;
      const ny = (node.y / 100) * rect.height;
      const dx = nx - px;
      const dy = ny - py;
      const dist = Math.hypot(dx, dy) || 1;
      const inRange = dist < AVOID_RADIUS;
      const push = inRange ? (1 - dist / AVOID_RADIUS) * AVOID_STRENGTH : 0;
      const targetX = inRange ? (dx / dist) * push : 0;
      const targetY = inRange ? (dy / dist) * push : 0;
      animate(offsets[i].x, targetX, { type: "spring", stiffness: 300, damping: 22 });
      animate(offsets[i].y, targetY, { type: "spring", stiffness: 300, damping: 22 });
    });
  }

  function handlePointerLeave() {
    offsets.forEach(({ x, y }) => {
      animate(x, 0, { type: "spring", stiffness: 260, damping: 24 });
      animate(y, 0, { type: "spring", stiffness: 260, damping: 24 });
    });
  }

  return { offsets, handlePointerMove, handlePointerLeave };
}

function useContainerSize(ref: React.RefObject<HTMLElement | null>) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ width: el.clientWidth, height: el.clientHeight });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return size;
}

type Offset = { x: MotionValue<number>; y: MotionValue<number> };

function ConnectorSegment({
  from,
  to,
  offFrom,
  offTo,
  size,
  dashed = false,
  delay = 0,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  offFrom: Offset;
  offTo: Offset;
  size: { width: number; height: number };
  dashed?: boolean;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  const baseFrom = { x: (from.x / 100) * size.width, y: (from.y / 100) * size.height };
  const baseTo = { x: (to.x / 100) * size.width, y: (to.y / 100) * size.height };

  const x1 = useTransform(offFrom.x, (v) => baseFrom.x + v);
  const y1 = useTransform(offFrom.y, (v) => baseFrom.y + v);
  const x2 = useTransform(offTo.x, (v) => baseTo.x + v);
  const y2 = useTransform(offTo.y, (v) => baseTo.y + v);

  const length = useTransform([x1, y1, x2, y2], (latest: number[]) => {
    const [a, b, c, d] = latest;
    return Math.hypot(c - a, d - b);
  });
  const angle = useTransform([x1, y1, x2, y2], (latest: number[]) => {
    const [a, b, c, d] = latest;
    return (Math.atan2(d - b, c - a) * 180) / Math.PI;
  });

  if (!size.width) return null;

  return (
    <motion.div
      className="absolute origin-left"
      style={{
        left: x1,
        top: y1,
        width: length,
        height: dashed ? 1 : 2,
        rotate: angle,
        background: dashed ? "transparent" : "var(--color-terracotta)",
        borderTop: dashed ? "1.5px dashed var(--color-slate)" : undefined,
        opacity: dashed ? 0.45 : 0.85,
      }}
      initial={reduceMotion ? false : { scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    />
  );
}

function Constellation({ offsets, size }: { offsets: Offset[]; size: { width: number; height: number } }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
      {skillNodes.slice(0, -1).map((node, i) => (
        <ConnectorSegment
          key={node.id}
          from={node}
          to={skillNodes[i + 1]}
          offFrom={offsets[i]}
          offTo={offsets[i + 1]}
          size={size}
          delay={0.3 + i * 0.1}
        />
      ))}
      <ConnectorSegment
        from={floatingNode}
        to={skillNodes[4]}
        offFrom={offsets[skillNodes.length]}
        offTo={offsets[4]}
        size={size}
        dashed
        delay={0.7}
      />

      {skillNodes.map((node, i) => (
        <div
          key={node.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
        >
          <motion.div
            style={{ x: offsets[i].x, y: offsets[i].y }}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.5 + i * 0.12, ease: BOUNCE }}
          >
            <span className="mx-auto block h-3 w-3 rounded-full bg-terracotta shadow-[0_0_0_4px_var(--color-terracotta-soft)]" />
            <span className="mono mt-3 block whitespace-nowrap text-xs text-slate">{node.label}</span>
          </motion.div>
        </div>
      ))}

      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
        style={{ left: `${floatingNode.x}%`, top: `${floatingNode.y}%` }}
      >
        <motion.div
          style={{ x: offsets[skillNodes.length].x, y: offsets[skillNodes.length].y }}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.1 }}
        >
          <span className="mx-auto block h-2.5 w-2.5 rounded-full border border-slate/40" />
          <span className="mono mt-3 block whitespace-nowrap text-xs text-muted">{floatingNode.label}</span>
        </motion.div>
      </div>
    </div>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { offsets, handlePointerMove, handlePointerLeave } = useHoverAvoid(reduceMotion);
  const sectionRef = useRef<HTMLElement>(null);
  const size = useContainerSize(sectionRef);

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[640px] overflow-hidden px-6 pb-24 pt-20 text-center sm:min-h-[720px] sm:pt-28"
    >
      <div className="blob blob-a h-[420px] w-[420px] -left-24 top-[8%]" aria-hidden="true" />
      <div className="blob blob-b h-[380px] w-[380px] -right-20 top-[4%]" aria-hidden="true" />
      <Constellation offsets={offsets} size={size} />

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
