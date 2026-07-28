export function MetaPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center text-xs tracking-wide text-muted">
      {children}
    </span>
  );
}

export function MetaRow({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      {items.map((item, i) => (
        <span key={i} className="inline-flex items-center gap-3">
          {i > 0 && <span className="h-3 w-px bg-line-strong" aria-hidden />}
          <MetaPill>{item}</MetaPill>
        </span>
      ))}
    </div>
  );
}
