import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-col">
      <section className="relative flex min-h-[100svh] flex-col hero-atmosphere text-white">
        <SiteHeader variant="hero" />
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pb-20 pt-24">
          <p className="animate-fade-up text-sm tracking-[0.22em] text-white/55 uppercase">
            Knowledge Transfer
          </p>
          <h1 className="animate-fade-up stagger-1 mt-5 font-serif text-5xl leading-[1.1] tracking-tight sm:text-6xl md:text-7xl">
            KTO Match
          </h1>
          <p className="animate-fade-up stagger-2 mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
            Match research IP with industry partners — patents as the shared
            language between scholars and companies.
          </p>
          <div className="animate-fade-up stagger-3 mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/researchers"
              className="inline-flex h-12 items-center justify-center bg-white px-7 text-sm font-medium tracking-wide text-ink transition-colors hover:bg-accent-soft"
            >
              For Researchers
            </Link>
            <Link
              href="/companies"
              className="inline-flex h-12 items-center justify-center border border-white/35 px-7 text-sm font-medium tracking-wide text-white transition-colors hover:border-white hover:bg-white/5"
            >
              For Companies
            </Link>
          </div>
          <Link
            href="/patents"
            className="animate-fade-in stagger-4 mt-8 w-fit text-sm text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Explore the patent portfolio
          </Link>
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/20 to-transparent"
          aria-hidden
        />
      </section>
      <SiteFooter />
    </div>
  );
}
