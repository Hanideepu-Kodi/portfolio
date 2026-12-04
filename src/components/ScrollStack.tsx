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
  const end = (index + 0.75) / total;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [48, -(index * stepUp)]);

  return (
    <motion.div style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}

function StickyStack({
  items,
  stepUp,
  className,
  vhPerItem,
}: {
  items: ReactNode[];
  stepUp: number;
  className?: string;
  vhPerItem: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} style={{ height: `${100 + items.length * vhPerItem}vh` }} className="relative">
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

function PlainStack({ items, className }: { items: ReactNode[]; className?: string }) {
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

export function ScrollStack({
  items,
  stepUp = 18,
  className,
  vhPerItem = 20,
}: {
  items: ReactNode[];
  stepUp?: number;
  className?: string;
  vhPerItem?: number;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <PlainStack items={items} className={className} />;
  }

  return (
    <>
      <div className="lg:hidden">
        <PlainStack items={items} className={className} />
      </div>
      <div className="hidden lg:block">
        <StickyStack items={items} stepUp={stepUp} className={className} vhPerItem={vhPerItem} />
      </div>
    </>
  );
}
