import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { animate, motion, motionValue } from "framer-motion";
import { profile } from "../data/content";
import { InView } from "./InView";

const ringText = "SAY HELLO • SAY HELLO • SAY HELLO • SAY HELLO • ";
const WAKE_RADIUS = 140;
const IDLE_DELAY = 700;
const CHASE_SPRING = { type: "spring", stiffness: 520, damping: 32, mass: 0.6 } as const;

function FlyingArrowBadge() {
  const badgeRef = useRef<HTMLAnchorElement>(null);
  const awake = useRef(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const chaseX = useRef(motionValue(0)).current;
  const chaseY = useRef(motionValue(0)).current;
  const chaseOpacity = useRef(motionValue(0)).current;
  const restOpacity = useRef(motionValue(1)).current;

  useEffect(() => {
    function wake(x: number, y: number) {
      awake.current = true;
      chaseX.set(x);
      chaseY.set(y);
      animate(chaseOpacity, 1, { duration: 0.2 });
      animate(restOpacity, 0, { duration: 0.2 });
    }

    function park() {
      awake.current = false;
      animate(chaseOpacity, 0, { duration: 0.35 });
      animate(restOpacity, 1, { duration: 0.35 });
    }

    function scheduleIdle() {
      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(park, IDLE_DELAY);
    }

    function onMove(e: PointerEvent) {
      const el = badgeRef.current;
      if (!el) return;

      if (!awake.current) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
        if (dist > WAKE_RADIUS) return;
        wake(e.clientX, e.clientY);
      }

      animate(chaseX, e.clientX, CHASE_SPRING);
      animate(chaseY, e.clientY, CHASE_SPRING);
      scheduleIdle();
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [chaseOpacity, chaseX, chaseY, restOpacity]);

  return (
    <>
      <a
        ref={badgeRef}
        href={`mailto:${profile.email}`}
        aria-label={`Email ${profile.email}`}
        className="relative flex h-32 w-32 shrink-0 items-center justify-center"
      >
        <svg viewBox="0 0 160 160" className="ring-spin absolute inset-0 h-full w-full">
          <defs>
            <path id="ring-badge-path" d="M 80,80 m -62,0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0" />
          </defs>
          <text className="mono" fill="var(--color-terracotta)" fontSize="10.5" letterSpacing="2">
            <textPath href="#ring-badge-path">{ringText}</textPath>
          </text>
        </svg>
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-terracotta text-canvas">
          <motion.span style={{ opacity: restOpacity }} className="inline-block -rotate-45 text-xl">
            ➤
          </motion.span>
        </span>
      </a>

      {createPortal(
        <motion.span
          aria-hidden="true"
          style={{ left: 0, top: 0, x: chaseX, y: chaseY, opacity: chaseOpacity }}
          className="pointer-events-none fixed z-50"
        >
          <span className="block -translate-x-1/2 -translate-y-1/2 -rotate-45 text-2xl text-terracotta">
            ➤
          </span>
        </motion.span>,
        document.body,
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-charcoal pt-16 text-white">
      <p
        aria-hidden="true"
        className="pointer-events-none select-none text-center text-[22vw] font-bold leading-none tracking-tighter text-terracotta/90 sm:text-[18vw]"
        style={{ marginBottom: "-0.12em" }}
      >
        {profile.name.split(" ")[0].toLowerCase()}.
      </p>

      <div className="relative mx-auto max-w-4xl px-6 pb-16 pt-10 text-center">
        <InView>
          <p className="mono text-xs uppercase tracking-[0.2em] text-terracotta">Get in touch</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-5xl">
            Have a problem worth <span className="text-terracotta">automating?</span>
          </h2>
        </InView>

        <InView delay={0.15} className="mt-10 flex justify-center">
          <FlyingArrowBadge />
        </InView>

        <InView delay={0.25} className="mt-8">
          <a href={`mailto:${profile.email}`} className="text-lg text-white/80 hover:text-white">
            {profile.email}
          </a>
        </InView>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pb-10">
        <div className="flex flex-col gap-6 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-6">
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-white">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
              LinkedIn
            </a>
          </div>
          <span>{profile.location}</span>
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </div>
      </div>
    </footer>
  );
}
