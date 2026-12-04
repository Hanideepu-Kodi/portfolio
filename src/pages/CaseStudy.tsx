import { Link, Navigate, useParams } from "react-router-dom";
import { caseStudies } from "../data/content";
import { InView } from "../components/InView";
import { DeviceFrame } from "../components/mocks/DeviceFrame";
import { KodocMock, SalesDrMock, KodiLLMMock } from "../components/mocks/ProjectMocks";

const mocks: Record<string, React.ReactNode> = {
  kodoc: <KodocMock />,
  salesdoc: <SalesDrMock />,
  kodillm: <KodiLLMMock />,
};

export default function CaseStudy() {
  const { slug } = useParams();
  const study = caseStudies.find((c) => c.slug === slug);

  if (!study) return <Navigate to="/" replace />;

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <Link to="/#work" className="text-sm font-medium text-slate hover:text-ink">
        ← Back to work
      </Link>

      <InView className="mt-6">
        <p className="mono text-xs uppercase tracking-[0.2em] text-terracotta">{study.kicker}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{study.title}</h1>
        <p className="mt-2 text-sm text-muted">{study.timeframe}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {study.tech.map((t) => (
            <span key={t} className="mono rounded-full border border-line px-2 py-0.5 text-[11px] text-slate">
              {t}
            </span>
          ))}
        </div>
      </InView>

      <InView delay={0.1} className="mt-10">
        <DeviceFrame raised={study.slug !== "kodoc"}>{mocks[study.slug]}</DeviceFrame>
      </InView>

      <div className="mt-12 space-y-10 text-base leading-relaxed text-ink">
        <InView>
          <h2 className="text-lg font-semibold">The problem</h2>
          <p className="mt-2 text-muted">{study.problem}</p>
        </InView>

        <InView>
          <h2 className="text-lg font-semibold">My role</h2>
          <p className="mt-2 text-muted">{study.role}</p>
        </InView>

        <InView>
          <h2 className="text-lg font-semibold">The key decision</h2>
          <p className="mt-2 text-muted">{study.decision}</p>
        </InView>

        <InView>
          <h2 className="text-lg font-semibold">What shipped</h2>
          <ul className="mt-3 space-y-3 text-muted">
            {study.result.map((r) => (
              <li key={r} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </InView>

        {study.link && (
          <InView>
            <a
              href={study.link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-block text-sm font-medium text-ink underline-offset-4 hover:underline"
            >
              {study.link.label} →
            </a>
          </InView>
        )}
      </div>
    </article>
  );
}
