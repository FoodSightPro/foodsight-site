export default function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
      {subtitle ? (
        <p className="mt-3 text-base leading-relaxed text-zinc-600">{subtitle}</p>
      ) : null}
    </div>
  );
}