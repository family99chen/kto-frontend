import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";
import { PageShell } from "@/components/PageShell";
import { getResearcherPatents, getResearchers } from "@/lib/api";

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export const metadata = {
  title: "Researchers",
};

export default async function ResearchersPage({ searchParams }: Props) {
  const params = await searchParams;
  const list = await getResearchers(params);

  const withCounts = await Promise.all(
    list.map(async (researcher) => ({
      researcher,
      patents: await getResearcherPatents(researcher.id),
    })),
  );

  return (
    <PageShell>
      <div className="animate-fade-up max-w-2xl">
        <p className="text-sm tracking-[0.18em] text-muted uppercase">
          Faculty
        </p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Researchers
        </h1>
        <p className="mt-4 text-lg text-muted">
          Explore inventors, their patent portfolios, and recommended industry
          partners.
        </p>
      </div>

      <form
        className="mt-10 flex flex-col gap-4 border-y border-line py-6 sm:flex-row sm:items-end"
        action="/researchers"
      >
        <label className="flex flex-1 flex-col gap-2 text-sm text-muted">
          Search
          <input
            name="q"
            defaultValue={params.q ?? ""}
            placeholder="Name or department"
            className="h-11 border border-line-strong bg-paper-elevated px-3 text-ink outline-none ring-accent/30 focus:ring-2"
          />
        </label>
        <button
          type="submit"
          className="h-11 bg-ink px-6 text-sm font-medium tracking-wide text-white transition-colors hover:bg-ink-soft"
        >
          Search
        </button>
      </form>

      <p className="mt-10 text-sm text-muted">
        {withCounts.length} researcher{withCounts.length === 1 ? "" : "s"}
      </p>

      {withCounts.length === 0 ? (
        <EmptyState
          title="No researchers found"
          description="Try another name or clear the search."
        />
      ) : (
        <ul className="mt-4 divide-y divide-line border-t border-line">
          {withCounts.map(({ researcher, patents }, index) => (
            <li
              key={researcher.id}
              className={`py-7 animate-fade-up stagger-${Math.min(index + 1, 4)}`}
            >
              <Link
                href={`/researchers/${researcher.id}`}
                className="font-serif text-2xl tracking-tight text-ink transition-colors hover:text-accent"
              >
                {researcher.name}
              </Link>
              <p className="mt-2 text-muted">
                {[researcher.title, researcher.department]
                  .filter(Boolean)
                  .join(" · ") || "CityU faculty inventor"}
              </p>
              <p className="mt-3 text-sm text-ink-soft">
                {patents.length} patent{patents.length === 1 ? "" : "s"}
                {patents[0] ? ` · Featured: ${patents[0].title}` : ""}
              </p>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
