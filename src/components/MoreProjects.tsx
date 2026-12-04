import { useEffect, useRef, useState } from "react";
import { moreProjects } from "../data/content";
import { InView } from "./InView";

export function MoreProjects() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(cards.indexOf(visible.target as HTMLElement));
      },
      { root: track, threshold: [0.5, 0.75, 1] },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  function scrollByCard(dir: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[0] as HTMLElement | undefined;
    const amount = (card?.offsetWidth ?? 280) + 20;
    track.scrollBy({ left: dir * amount, behavior: "smooth" });
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") scrollByCard(1);
    if (e.key === "ArrowLeft") scrollByCard(-1);
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <InView className="flex items-end justify-between gap-6">
        <div>
          <h2 className="mono text-xs uppercase tracking-[0.2em] text-terracotta">More projects</h2>
          <p className="mt-3 text-sm text-muted">Smaller builds, side quests, and one terminal RPG.</p>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button
            aria-label="Previous project"
            onClick={() => scrollByCard(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-slate transition-colors hover:border-terracotta hover:text-terracotta"
          >
            ←
          </button>
          <button
            aria-label="Next project"
            onClick={() => scrollByCard(1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-slate transition-colors hover:border-terracotta hover:text-terracotta"
          >
            →
          </button>
        </div>
      </InView>

      <div
        ref={trackRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {moreProjects.map((project, i) => {
          const card = (
            <div
              className={`flex h-full flex-col justify-between rounded-xl border p-5 transition-all duration-300 ${
                active === i ? "border-terracotta/40 bg-terracotta-soft" : "border-line bg-canvas"
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-semibold text-ink">{project.name}</h3>
                  <span className="mono text-[11px] text-muted">{project.timeframe}</span>
                </div>
                <p className="mt-3 text-sm text-muted">{project.description}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="mono rounded-full border border-line px-2 py-0.5 text-[10px] text-slate">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          );

          return (
            <div key={project.name} className="w-72 shrink-0 snap-center sm:w-80">
              {project.href ? (
                <a href={project.href} target="_blank" rel="noreferrer" className="block h-full">
                  {card}
                </a>
              ) : (
                card
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
