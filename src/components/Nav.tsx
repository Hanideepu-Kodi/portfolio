import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { profile } from "../data/content";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
];

export function Nav() {
  const location = useLocation();
  const onHome = location.pathname === "/";

  return (
    <motion.header
      initial={{ opacity: 0, y: -10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 border-b border-line/80 bg-canvas/85 backdrop-blur"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="shrink-0 font-semibold tracking-tight text-ink">
          Hanideepu Kodi
        </Link>
        <div className="flex min-w-0 items-center gap-1 overflow-x-auto text-sm text-slate sm:gap-2">
          {links.map((link) =>
            onHome ? (
              <a
                key={link.label}
                href={link.href}
                className="shrink-0 rounded-full px-3 py-2 transition-colors hover:bg-terracotta-soft hover:text-ink sm:px-4"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className="shrink-0 rounded-full px-3 py-2 transition-colors hover:bg-terracotta-soft hover:text-ink sm:px-4"
              >
                {link.label}
              </Link>
            ),
          )}
        </div>
        <a
          href="/#work"
          className="group flex shrink-0 items-center gap-2 rounded-full bg-ink py-1.5 pl-4 pr-1.5 text-sm font-medium text-canvas transition-colors hover:bg-terracotta"
        >
          <span className="hidden sm:inline">View work</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-terracotta text-canvas transition-transform group-hover:translate-x-0.5 group-hover:bg-canvas group-hover:text-terracotta">
            →
          </span>
        </a>
      </nav>
      <span className="sr-only">{profile.name} — {profile.role}</span>
    </motion.header>
  );
}
