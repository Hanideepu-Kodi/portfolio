import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;
const BOUNCE = [0.34, 1.5, 0.64, 1] as const;

export function MaskedLines({
  lines,
  baseDelay = 0.15,
  stagger = 0.12,
  className,
}: {
  lines: string[];
  baseDelay?: number;
  stagger?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={line} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={reduceMotion ? false : { y: "105%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 1,
              ease: EASE,
              delay: baseDelay + i * stagger,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function WordReveal({
  text,
  baseDelay = 0,
  stagger = 0.045,
  className,
}: {
  text: string;
  baseDelay?: number;
  stagger?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="mr-[0.28em] inline-block"
          initial={reduceMotion ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, ease: EASE, delay: baseDelay + i * stagger }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

export function RevealUp({
  children,
  delay = 0,
  className,
  bounce = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  bounce?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { y: 8, opacity: 0, filter: "blur(12px)" }}
      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.2, ease: bounce ? BOUNCE : "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
