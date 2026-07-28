import Link from "next/link";
import { MatchReasons } from "@/components/MatchReasons";
import { MetaRow } from "@/components/MetaPill";
import { trlLabel } from "@/lib/utils/patent";
import type { PatentMatch } from "@/lib/types";

export function PatentMatchList({ matches }: { matches: PatentMatch[] }) {
  if (matches.length === 0) {
    return (
      <p className="text-sm text-muted">
        No relevant patents matched this company profile yet.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line">
      {matches.map((match, index) => (
        <li
          key={match.patent.id}
          className={`py-5 animate-fade-up stagger-${Math.min(index + 1, 4)}`}
        >
          <div className="flex items-baseline justify-between gap-4">
            <Link
              href={`/patents/${match.patent.slug}`}
              className="font-serif text-xl text-ink transition-colors hover:text-accent"
            >
              {match.patent.title}
            </Link>
            <span className="shrink-0 text-sm tabular-nums text-accent">
              {match.score}%
            </span>
          </div>
          <div className="mt-2">
            <MetaRow
              items={[
                trlLabel(match.patent.trl_score),
                match.patent.ip_status,
                match.inventors.map((i) => i.name).join(", ") || "Inventors TBD",
              ].filter(Boolean)}
            />
          </div>
          {match.inventors.length > 0 && (
            <p className="mt-2 text-sm text-muted">
              Researchers:{" "}
              {match.inventors.map((inv, i) => (
                <span key={inv.id}>
                  {i > 0 && ", "}
                  <Link
                    href={`/researchers/${inv.id}`}
                    className="text-ink-soft underline-offset-2 hover:underline"
                  >
                    {inv.name}
                  </Link>
                </span>
              ))}
            </p>
          )}
          <MatchReasons reasons={match.reasons} />
        </li>
      ))}
    </ul>
  );
}
