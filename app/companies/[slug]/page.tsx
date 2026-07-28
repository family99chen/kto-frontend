import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { PatentMatchList } from "@/components/PatentMatchList";
import { getCompany, getMatchesForCompany } from "@/lib/api";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const company = await getCompany(slug);
  return {
    title: company?.name ?? "Company",
  };
}

export default async function CompanyDetailPage({ params }: Props) {
  const { slug } = await params;
  const company = await getCompany(slug);
  if (!company) notFound();

  const matches = await getMatchesForCompany(company.id);

  return (
    <PageShell>
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_360px]">
        <article className="animate-fade-up min-w-0">
          <Link
            href="/companies"
            className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            ← Companies
          </Link>
          <h1 className="mt-5 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            {company.name}
          </h1>
          <p className="mt-4 text-sm tracking-wide text-accent">
            {company.categories.join(" · ")}
          </p>
          <p className="mt-8 text-[1.05rem] leading-relaxed text-ink-soft">
            {company.intro}
          </p>

          <dl className="mt-10 space-y-4 border-t border-line pt-8 text-sm">
            {company.website_url && (
              <div>
                <dt className="text-muted">Website</dt>
                <dd className="mt-1">
                  <a
                    href={company.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline-offset-4 hover:underline"
                  >
                    {company.website_url.replace(/^https?:\/\//, "")}
                  </a>
                </dd>
              </div>
            )}
            {company.address && (
              <div>
                <dt className="text-muted">Address</dt>
                <dd className="mt-1 text-ink-soft">{company.address}</dd>
              </div>
            )}
            {company.contact_name && (
              <div>
                <dt className="text-muted">Contact</dt>
                <dd className="mt-1 text-ink-soft">{company.contact_name}</dd>
              </div>
            )}
            {(company.email || company.phone) && (
              <div>
                <dt className="text-muted">Direct line</dt>
                <dd className="mt-1 text-ink-soft">
                  {[company.email, company.phone].filter(Boolean).join(" · ")}
                </dd>
              </div>
            )}
          </dl>

          <div className="mt-10">
            <button
              type="button"
              disabled
              className="h-11 bg-ink/40 px-6 text-sm tracking-wide text-white"
              title="Available when API is connected"
            >
              Express interest
            </button>
            <p className="mt-2 text-xs text-muted">
              Introductions will be handled via the backend API.
            </p>
          </div>
        </article>

        <aside className="animate-fade-up stagger-2 lg:sticky lg:top-8 lg:self-start">
          <p className="text-sm tracking-[0.18em] text-muted uppercase">
            Relevant patents
          </p>
          <h2 className="mt-2 font-serif text-2xl text-ink">
            Research opportunities
          </h2>
          <p className="mt-2 text-sm text-muted">
            Patents scored against this company&apos;s sector and focus.
          </p>
          <div className="mt-4 border-t border-line">
            <PatentMatchList matches={matches} />
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
