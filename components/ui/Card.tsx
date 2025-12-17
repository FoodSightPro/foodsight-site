export default function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-xl border border-[#E5E7EB] bg-white p-6 ${className}`}>
      {children}
    </div>
  );
}