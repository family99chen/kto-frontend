export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="border-y border-line py-16 text-center animate-fade-in">
      <p className="font-serif text-2xl text-ink">{title}</p>
      <p className="mx-auto mt-3 max-w-md text-muted">{description}</p>
    </div>
  );
}
