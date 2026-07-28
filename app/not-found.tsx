import Link from "next/link";
import { PageShell } from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <div className="py-20 text-center animate-fade-up">
        <h1 className="font-serif text-4xl text-ink">Page not found</h1>
        <p className="mt-4 text-muted">
          This record is not in the current portfolio view.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center bg-ink px-6 text-sm tracking-wide text-white hover:bg-ink-soft"
        >
          Back to KTO Match
        </Link>
      </div>
    </PageShell>
  );
}
