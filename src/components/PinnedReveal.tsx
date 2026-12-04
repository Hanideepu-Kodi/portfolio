import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { InView } from "./InView";

const CARD_JITTER = [
  { rotate: -2.5, y: 10 },
  { rotate: 2, y: -10 },
  { rotate: -1.5, y: 8 },
  { rotate: 2.8, y: -6 },
  { rotate: -2, y: 10 },
];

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

function PlainStack({
  header,
  cards,
  footer,
  cardsClassName,
}: {
  header?: ReactNode;
  cards: ReactNode[];
  footer: ReactNode;
  cardsClassName?: string;
}) {
  return (
    <>
      {header}
      <div className={cardsClassName}>
        {cards.map((card, i) => (
          <InView key={i} delay={i * 0.08}>
            {card}
          </InView>
        ))}
      </div>
      <InView delay={0.2}>{footer}</InView>
    </>
  );
}

function StickySequence({
  header,
  cards,
  footer,
  cardsClassName,
  cardsPhase,
}: {
  header?: ReactNode;
  cards: ReactNode[];
  footer: ReactNode;
  cardsClassName?: string;
  cardsPhase: number;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrapperRef, offset: ["start start", "end end"] });
  const extensionVh = 50 + cards.length * 10;

  return (
    <div ref={wrapperRef} style={{ height: `${100 + extensionVh}vh` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center">
        {header}
        <div className={cardsClassName}>
          {cards.map((card, i) => (
            <JitterCard key={i} progress={scrollYProgress} index={i} total={cards.length} cardsPhase={cardsPhase}>
              {card}
            </JitterCard>
          ))}
        </div>
        <FadeBlock progress={scrollYProgress} start={cardsPhase} end={1}>
          {footer}
        </FadeBlock>
      </div>
    </div>
  );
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

  if (reduceMotion) {
    return (
      <div className={className}>
        <PlainStack header={header} cards={cards} footer={footer} cardsClassName={cardsClassName} />
      </div>
    );
  }

  return (
    <>
      <div className={`lg:hidden ${className ?? ""}`}>
        <PlainStack header={header} cards={cards} footer={footer} cardsClassName={cardsClassName} />
      </div>
      <div className={`hidden lg:block ${className ?? ""}`}>
        <StickySequence header={header} cards={cards} footer={footer} cardsClassName={cardsClassName} cardsPhase={cardsPhase} />
      </div>
    </>
  );
}
