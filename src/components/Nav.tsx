import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "../data/content";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
];

export function Nav() {
  const location = useLocation();
  const onHome = location.pathname === "/";
  const [open, setOpen] = useState(false);

  function NavLink({
    label,
    href,
    className,
    onClick,
  }: {
    label: string;
    href: string;
    className: string;
    onClick?: () => void;
  }) {
    return onHome ? (
      <a href={href} className={className} onClick={onClick}>
        {label}
      </a>
    ) : (
      <Link to={href} className={className} onClick={onClick}>
        {label}
      </Link>
    );
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 border-b border-line/80 bg-canvas/85 backdrop-blur"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="shrink-0 font-semibold tracking-tight text-ink" onClick={() => setOpen(false)}>
          Hanideepu Kodi
        </Link>

        <div className="hidden items-center gap-2 text-sm text-slate sm:flex">
          {links.map((link) => (
            <NavLink
              key={link.label}
              {...link}
              className="rounded-full px-4 py-2 transition-colors hover:bg-terracotta-soft hover:text-ink"
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="/#work"
            className="group hidden items-center gap-2 rounded-full bg-ink py-1.5 pl-4 pr-1.5 text-sm font-medium text-canvas transition-colors hover:bg-terracotta sm:flex"
          >
            View work
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-terracotta text-canvas transition-transform group-hover:translate-x-0.5 group-hover:bg-canvas group-hover:text-terracotta">
              →
            </span>
          </a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink sm:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 block h-0.5 w-4 rounded-full bg-ink transition-transform duration-200 ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[10px] block h-0.5 w-4 rounded-full bg-ink transition-transform duration-200 ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full border-t border-line bg-canvas shadow-lg sm:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {links.map((link) => (
                <NavLink
                  key={link.label}
                  {...link}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base text-ink transition-colors hover:bg-terracotta-soft"
                />
              ))}
              <a
                href="/#work"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-medium text-canvas"
              >
                View selected work →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <span className="sr-only">
        {profile.name} — {profile.role}
      </span>
    </motion.header>
  );
}
