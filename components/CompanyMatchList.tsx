import Link from "next/link";
import { MatchReasons } from "@/components/MatchReasons";
import type { CompanyMatch } from "@/lib/types";

export function CompanyMatchList({ matches }: { matches: CompanyMatch[] }) {
  if (matches.length === 0) {
    return (
      <p className="text-sm text-muted">
        No strong company matches yet for this patent profile.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line">
      {matches.map((match, index) => (
        <li
          key={match.company.id}
          className={`py-5 animate-fade-up stagger-${Math.min(index + 1, 4)}`}
        >
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <Link
                href={`/companies/${match.company.slug}`}
                className="font-serif text-xl text-ink transition-colors hover:text-accent"
              >
                {match.company.name}
              </Link>
              <p className="mt-1 text-sm text-muted">{match.company.category}</p>
            </div>
            <span className="shrink-0 text-sm tabular-nums text-accent">
              {match.score}%
            </span>
          </div>
          <p className="mt-2 line-clamp-2 text-sm text-ink-soft/90">
            {match.company.intro}
          </p>
          <MatchReasons reasons={match.reasons} />
        </li>
      ))}
    </ul>
  );
}
