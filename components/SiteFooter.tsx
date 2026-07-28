import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-paper-elevated">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-serif text-base text-ink">KTO Match</p>
        <p>Patent-mediated collaboration for researchers and industry.</p>
        <div className="flex gap-5">
          <Link href="/patents" className="hover:text-ink">
            Patents
          </Link>
          <Link href="/researchers" className="hover:text-ink">
            Researchers
          </Link>
          <Link href="/companies" className="hover:text-ink">
            Companies
          </Link>
        </div>
      </div>
    </footer>
  );
}
