import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";
import { PageShell } from "@/components/PageShell";
import { getCompanies, getCompanyCategories } from "@/lib/api";

type Props = {
  searchParams: Promise<{ q?: string; category?: string }>;
};

export const metadata = {
  title: "Companies",
};

export default async function CompaniesPage({ searchParams }: Props) {
  const params = await searchParams;
  const [list, categories] = await Promise.all([
    getCompanies(params),
    Promise.resolve(getCompanyCategories()),
  ]);

  return (
    <PageShell>
      <div className="animate-fade-up max-w-2xl">
        <p className="text-sm tracking-[0.18em] text-muted uppercase">
          Industry
        </p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Companies
        </h1>
        <p className="mt-4 text-lg text-muted">
          Browse science-park companies and discover relevant university
          patents.
        </p>
      </div>

      <form
        className="mt-10 flex flex-col gap-4 border-y border-line py-6 sm:flex-row sm:items-end"
        action="/companies"
      >
        <label className="flex flex-1 flex-col gap-2 text-sm text-muted">
          Search
          <input
            name="q"
            defaultValue={params.q ?? ""}
            placeholder="Company name or focus"
            className="h-11 border border-line-strong bg-paper-elevated px-3 text-ink outline-none ring-accent/30 focus:ring-2"
          />
        </label>
        <label className="flex w-full flex-col gap-2 text-sm text-muted sm:w-72">
          Category
          <select
            name="category"
            defaultValue={params.category ?? ""}
            className="h-11 border border-line-strong bg-paper-elevated px-3 text-ink outline-none ring-accent/30 focus:ring-2"
          >
            <option value="">All sectors</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="h-11 bg-ink px-6 text-sm font-medium tracking-wide text-white transition-colors hover:bg-ink-soft"
        >
          Apply
        </button>
      </form>

      <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <Link
          href="/companies"
          className={
            !params.category
              ? "text-accent underline underline-offset-4"
              : "text-ink-soft underline-offset-4 hover:underline"
          }
        >
          All
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat}
            href={`/companies?category=${encodeURIComponent(cat)}`}
            className={
              params.category === cat
                ? "text-accent underline underline-offset-4"
                : "text-ink-soft underline-offset-4 hover:underline"
            }
          >
            {cat}
          </Link>
        ))}
      </div>

      <p className="mt-10 text-sm text-muted">
        {list.length} compan{list.length === 1 ? "y" : "ies"}
      </p>

      {list.length === 0 ? (
        <EmptyState
          title="No companies found"
          description="Try another sector or clear the search."
        />
      ) : (
        <ul className="mt-4 divide-y divide-line border-t border-line">
          {list.map((company, index) => (
            <li
              key={company.id}
              className={`py-7 animate-fade-up stagger-${Math.min(index + 1, 4)}`}
            >
              <Link
                href={`/companies/${company.slug}`}
                className="font-serif text-2xl tracking-tight text-ink transition-colors hover:text-accent"
              >
                {company.name}
              </Link>
              <p className="mt-2 text-sm text-muted">
                {company.categories.join(" · ")}
              </p>
              <p className="mt-3 max-w-3xl text-muted">{company.intro}</p>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
