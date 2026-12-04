import { useEffect, useRef, type ReactNode } from "react";
import { motion, motionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { InView } from "./InView";

const CARD_JITTER = [
  { rotate: -2.5, y: 10 },
  { rotate: 2, y: -10 },
  { rotate: -1.5, y: 8 },
  { rotate: 2.8, y: -6 },
  { rotate: -2, y: 10 },
];

const WHEEL_DISTANCE = 2000;

function JitterCard({
  progress,
  index,
  total,
  cardsPhase,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  cardsPhase: number;
  children: ReactNode;
}) {
  const jitter = CARD_JITTER[index % CARD_JITTER.length];
  const start = (index / total) * cardsPhase;
  const end = ((index + 0.8) / total) * cardsPhase;

  const opacity = useTransform(progress, [start, end], [0, 1]);
  const scale = useTransform(progress, [start, end], [0.86, 1]);
  const rotate = useTransform(progress, [start, end], [jitter.rotate * 3, jitter.rotate]);
  const y = useTransform(progress, [start, end], [28 + jitter.y, jitter.y]);

  return (
    <motion.div style={{ opacity, scale, rotate, y }}>
      {children}
    </motion.div>
  );
}

function FadeBlock({
  progress,
  start,
  end,
  children,
}: {
  progress: MotionValue<number>;
  start: number;
  end: number;
  children: ReactNode;
}) {
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [16, 0]);
  return <motion.div style={{ opacity, y }}>{children}</motion.div>;
}

function usePinnedProgress(containerRef: React.RefObject<HTMLDivElement | null>, disabled: boolean) {
  const progress = useRef(motionValue(0)).current;

  useEffect(() => {
    if (disabled) return;

    function onWheel(e: WheelEvent) {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const fullyCovers = rect.top <= 1 && rect.bottom >= window.innerHeight - 1;
      if (!fullyCovers) return;

      const p = progress.get();
      if (e.deltaY > 0 && p < 1) {
        e.preventDefault();
        progress.set(Math.min(1, p + e.deltaY / WHEEL_DISTANCE));
      } else if (e.deltaY < 0 && p > 0) {
        e.preventDefault();
        progress.set(Math.max(0, p + e.deltaY / WHEEL_DISTANCE));
      }
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [containerRef, disabled, progress]);

  return progress;
}

export function PinnedReveal({
  header,
  cards,
  footer,
  cardsClassName,
  cardsPhase = 0.72,
  className,
}: {
  header?: ReactNode;
  cards: ReactNode[];
  footer: ReactNode;
  cardsClassName?: string;
  cardsPhase?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const progress = usePinnedProgress(containerRef, !!reduceMotion);

  if (reduceMotion) {
    return (
      <div className={className}>
        {header}
        <div className={cardsClassName}>
          {cards.map((card, i) => (
            <InView key={i} delay={i * 0.08}>
              {card}
            </InView>
          ))}
        </div>
        <InView delay={0.2}>{footer}</InView>
      </div>
    );
  }

  return (
    <>
      <div className={`lg:hidden ${className ?? ""}`}>
        {header}
        <div className={cardsClassName}>
          {cards.map((card, i) => (
            <InView key={i} delay={i * 0.08}>
              {card}
            </InView>
          ))}
        </div>
        <InView delay={0.2}>{footer}</InView>
      </div>

      <div
        ref={containerRef}
        className={`hidden min-h-screen lg:flex lg:flex-col lg:justify-center ${className ?? ""}`}
      >
        {header}
        <div className={cardsClassName}>
          {cards.map((card, i) => (
            <JitterCard key={i} progress={progress} index={i} total={cards.length} cardsPhase={cardsPhase}>
              {card}
            </JitterCard>
          ))}
        </div>
        <FadeBlock progress={progress} start={cardsPhase} end={1}>
          {footer}
        </FadeBlock>
      </div>
    </>
  );
}
