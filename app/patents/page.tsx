import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";
import { MetaRow } from "@/components/MetaPill";
import { PageShell } from "@/components/PageShell";
import { getAllKeywords, getPatents } from "@/lib/api";
import { excerpt, trlLabel } from "@/lib/utils/patent";

type Props = {
  searchParams: Promise<{
    q?: string;
    keyword?: string;
    trl?: string;
    ip_status?: string;
  }>;
};

export const metadata = {
  title: "Patents",
};

export default async function PatentsPage({ searchParams }: Props) {
  const params = await searchParams;
  const [list, keywords] = await Promise.all([
    getPatents(params),
    Promise.resolve(getAllKeywords()),
  ]);

  const featuredKeywords = keywords.slice(0, 18);

  return (
    <PageShell>
      <div className="animate-fade-up max-w-2xl">
        <p className="text-sm tracking-[0.18em] text-muted uppercase">
          Portfolio
        </p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Patents
        </h1>
        <p className="mt-4 text-lg text-muted">
          Discover research IP and follow the match path to industry partners.
        </p>
      </div>

      <form
        className="mt-10 flex flex-col gap-4 border-y border-line py-6 sm:flex-row sm:items-end"
        action="/patents"
      >
        <label className="flex flex-1 flex-col gap-2 text-sm text-muted">
          Search
          <input
            name="q"
            defaultValue={params.q ?? ""}
            placeholder="Title, keyword, or application area"
            className="h-11 border border-line-strong bg-paper-elevated px-3 text-ink outline-none ring-accent/30 focus:ring-2"
          />
        </label>
        <label className="flex w-full flex-col gap-2 text-sm text-muted sm:w-40">
          TRL
          <select
            name="trl"
            defaultValue={params.trl ?? ""}
            className="h-11 border border-line-strong bg-paper-elevated px-3 text-ink outline-none ring-accent/30 focus:ring-2"
          >
            <option value="">Any</option>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <option key={n} value={n}>
                TRL {n}
              </option>
            ))}
          </select>
        </label>
        <label className="flex w-full flex-col gap-2 text-sm text-muted sm:w-48">
          IP status
          <select
            name="ip_status"
            defaultValue={params.ip_status ?? ""}
            className="h-11 border border-line-strong bg-paper-elevated px-3 text-ink outline-none ring-accent/30 focus:ring-2"
          >
            <option value="">Any</option>
            <option value="Patent granted">Patent granted</option>
            <option value="Patent filed">Patent filed</option>
            <option value="Knowhow">Knowhow</option>
          </select>
        </label>
        {params.keyword && (
          <input type="hidden" name="keyword" value={params.keyword} />
        )}
        <button
          type="submit"
          className="h-11 bg-ink px-6 text-sm font-medium tracking-wide text-white transition-colors hover:bg-ink-soft"
        >
          Apply
        </button>
      </form>

      <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="text-muted">Keywords</span>
        {featuredKeywords.map((kw) => {
          const active = params.keyword === kw;
          const href = active
            ? `/patents?${new URLSearchParams(
                Object.fromEntries(
                  Object.entries(params).filter(
                    ([k, v]) => k !== "keyword" && v,
                  ) as [string, string][],
                ),
              ).toString()}`
            : `/patents?${new URLSearchParams({
                ...Object.fromEntries(
                  Object.entries(params).filter(([, v]) => Boolean(v)) as [
                    string,
                    string,
                  ][],
                ),
                keyword: kw,
              }).toString()}`;
          return (
            <Link
              key={kw}
              href={href || "/patents"}
              className={
                active
                  ? "text-accent underline underline-offset-4"
                  : "text-ink-soft underline-offset-4 hover:underline"
              }
            >
              {kw}
            </Link>
          );
        })}
      </div>

      <p className="mt-10 text-sm text-muted">
        {list.length} technolog{list.length === 1 ? "y" : "ies"}
      </p>

      {list.length === 0 ? (
        <EmptyState
          title="No patents found"
          description="Try a broader keyword or clear the TRL / IP filters."
        />
      ) : (
        <ul className="mt-4 divide-y divide-line border-t border-line">
          {list.map((patent, index) => (
            <li
              key={patent.id}
              className={`py-7 animate-fade-up stagger-${Math.min(index + 1, 4)}`}
            >
              <Link
                href={`/patents/${patent.slug}`}
                className="font-serif text-2xl tracking-tight text-ink transition-colors hover:text-accent"
              >
                {patent.title}
              </Link>
              <div className="mt-3">
                <MetaRow
                  items={[
                    trlLabel(patent.trl_score),
                    patent.ip_status,
                    patent.idf ? `IDF ${patent.idf}` : null,
                  ].filter(Boolean)}
                />
              </div>
              <p className="mt-3 max-w-3xl text-muted">
                {excerpt(patent.description)}
              </p>
              <p className="mt-3 text-sm text-ink-soft/80">
                {patent.keywords.slice(0, 5).join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
