import Link from "next/link";

const nav = [
  { href: "/patents", label: "Patents" },
  { href: "/researchers", label: "Researchers" },
  { href: "/companies", label: "Companies" },
];

export function SiteHeader({ variant = "default" }: { variant?: "default" | "hero" }) {
  const onHero = variant === "hero";

  return (
    <header
      className={
        onHero
          ? "absolute inset-x-0 top-0 z-20"
          : "border-b border-line bg-paper-elevated/90 backdrop-blur-sm"
      }
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className={`font-serif text-xl tracking-tight ${
            onHero ? "text-white" : "text-ink"
          }`}
        >
          KTO Match
        </Link>
        <nav className="flex items-center gap-7 text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                onHero
                  ? "text-white/75 transition-colors hover:text-white"
                  : "text-muted transition-colors hover:text-ink"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
