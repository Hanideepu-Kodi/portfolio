import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { InView } from "./InView";

function StackItem({
  index,
  total,
  progress,
  stepUp,
  children,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  stepUp: number;
  children: ReactNode;
}) {
  const start = index / total;
  const end = (index + 0.6) / total;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [48, -(index * stepUp)]);

  return (
    <motion.div style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}

export function ScrollStack({
  items,
  stepUp = 18,
  className,
  vhPerItem = 38,
}: {
  items: ReactNode[];
  stepUp?: number;
  className?: string;
  vhPerItem?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.45"] });

  if (reduceMotion) {
    return (
      <div className={className}>
        {items.map((item, i) => (
          <InView key={i} delay={i * 0.08}>
            {item}
          </InView>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} style={{ minHeight: `${100 + items.length * vhPerItem}vh` }} className="relative">
      <div className={`sticky top-28 ${className ?? ""}`}>
        {items.map((item, i) => (
          <StackItem key={i} index={i} total={items.length} progress={scrollYProgress} stepUp={stepUp}>
            {item}
          </StackItem>
        ))}
      </div>
    </div>
  );
}
