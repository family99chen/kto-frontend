import Link from "next/link";
import { notFound } from "next/navigation";
import { CompanyMatchList } from "@/components/CompanyMatchList";
import { MetaRow } from "@/components/MetaPill";
import { PageShell } from "@/components/PageShell";
import {
  getMatchesForResearcher,
  getResearcher,
  getResearcherPatents,
} from "@/lib/api";
import { excerpt, trlLabel } from "@/lib/utils/patent";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const researcher = await getResearcher(Number(id));
  return {
    title: researcher?.name ?? "Researcher",
  };
}

export default async function ResearcherDetailPage({ params }: Props) {
  const { id } = await params;
  const researcherId = Number(id);
  if (Number.isNaN(researcherId)) notFound();

  const researcher = await getResearcher(researcherId);
  if (!researcher) notFound();

  const [patents, matches] = await Promise.all([
    getResearcherPatents(researcher.id),
    getMatchesForResearcher(researcher.id),
  ]);

  return (
    <PageShell>
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="animate-fade-up min-w-0">
          <Link
            href="/researchers"
            className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            ← Researchers
          </Link>
          <h1 className="mt-5 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            {researcher.name}
          </h1>
          <p className="mt-4 text-lg text-muted">
            {[researcher.title, researcher.department]
              .filter(Boolean)
              .join(" · ")}
          </p>
          {researcher.person_url && (
            <a
              href={researcher.person_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm text-accent underline-offset-4 hover:underline"
            >
              Scholar profile
            </a>
          )}

          <section className="mt-12">
            <h2 className="font-serif text-2xl text-ink">Patent portfolio</h2>
            <ul className="mt-4 divide-y divide-line border-t border-line">
              {patents.map((patent) => (
                <li key={patent.id} className="py-6">
                  <Link
                    href={`/patents/${patent.slug}`}
                    className="font-serif text-xl text-ink transition-colors hover:text-accent"
                  >
                    {patent.title}
                  </Link>
                  <div className="mt-2">
                    <MetaRow
                      items={[
                        trlLabel(patent.trl_score),
                        patent.ip_status,
                      ].filter(Boolean)}
                    />
                  </div>
                  <p className="mt-3 text-muted">{excerpt(patent.description)}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="animate-fade-up stagger-2 lg:sticky lg:top-8 lg:self-start">
          <p className="text-sm tracking-[0.18em] text-muted uppercase">
            Recommended partners
          </p>
          <h2 className="mt-2 font-serif text-2xl text-ink">Companies</h2>
          <p className="mt-2 text-sm text-muted">
            Aggregated from matches across this researcher&apos;s patents.
          </p>
          <div className="mt-4 border-t border-line">
            <CompanyMatchList matches={matches} />
          </div>
          <button
            type="button"
            disabled
            className="mt-8 h-11 w-full bg-ink/40 text-sm tracking-wide text-white"
            title="Available when API is connected"
          >
            Express interest
          </button>
        </aside>
      </div>
    </PageShell>
  );
}
