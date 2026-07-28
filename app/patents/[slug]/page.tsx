import Link from "next/link";
import { notFound } from "next/navigation";
import { CompanyMatchList } from "@/components/CompanyMatchList";
import { MetaRow } from "@/components/MetaPill";
import { PageShell } from "@/components/PageShell";
import {
  getMatchesForPatent,
  getPatent,
  getPatentInventors,
} from "@/lib/api";
import { parsePatentDescription, trlLabel } from "@/lib/utils/patent";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const patent = await getPatent(slug);
  return {
    title: patent?.title ?? "Patent",
  };
}

export default async function PatentDetailPage({ params }: Props) {
  const { slug } = await params;
  const patent = await getPatent(slug);
  if (!patent) notFound();

  const [inventors, matches] = await Promise.all([
    getPatentInventors(patent.id),
    getMatchesForPatent(patent.id),
  ]);
  const sections = parsePatentDescription(patent.description);

  return (
    <PageShell>
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article className="animate-fade-up min-w-0">
          <Link
            href="/patents"
            className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            ← Patents
          </Link>
          <h1 className="mt-5 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            {patent.title}
          </h1>
          <div className="mt-5">
            <MetaRow
              items={[
                trlLabel(patent.trl_score),
                patent.ip_status,
                patent.idf ? `IDF ${patent.idf}` : null,
              ].filter(Boolean)}
            />
          </div>

          {inventors.length > 0 && (
            <p className="mt-6 text-muted">
              Inventors{" "}
              <span className="text-ink">
                {inventors.map((inv, i) => (
                  <span key={inv.id}>
                    {i > 0 && " · "}
                    <Link
                      href={`/researchers/${inv.id}`}
                      className="underline-offset-4 hover:underline"
                    >
                      {inv.name}
                    </Link>
                  </span>
                ))}
              </span>
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-ink-soft">
            {patent.keywords.map((kw) => (
              <Link
                key={kw}
                href={`/patents?keyword=${encodeURIComponent(kw)}`}
                className="underline-offset-4 hover:underline"
              >
                {kw}
              </Link>
            ))}
          </div>

          <div className="mt-12 space-y-10">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-2xl text-ink">
                  {section.heading}
                </h2>
                <p className="mt-3 whitespace-pre-wrap text-[1.05rem] leading-relaxed text-ink-soft/95">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 border-t border-line pt-8">
            <button
              type="button"
              disabled
              className="h-11 bg-ink/40 px-6 text-sm tracking-wide text-white"
              title="Available when API is connected"
            >
              Express interest
            </button>
            <p className="mt-2 text-xs text-muted">
              Contact flow will connect to the backend API.
            </p>
          </div>
        </article>

        <aside className="animate-fade-up stagger-2 lg:sticky lg:top-8 lg:self-start">
          <p className="text-sm tracking-[0.18em] text-muted uppercase">
            Matched companies
          </p>
          <h2 className="mt-2 font-serif text-2xl text-ink">
            Industry partners
          </h2>
          <p className="mt-2 text-sm text-muted">
            Ranked by sector and keyword overlap with this patent.
          </p>
          <div className="mt-4 border-t border-line">
            <CompanyMatchList matches={matches} />
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
