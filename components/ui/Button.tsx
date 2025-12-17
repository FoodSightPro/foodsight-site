import Link from "next/link";

type Variant = "primary" | "secondary";
type Props = {
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
};

export default function Button({
  href,
  onClick,
  variant = "primary",
  children,
  className = "",
  type = "button",
}: Props) {
  const base =
    "inline-flex items-center justify-center rounded-md px-4 py-3 text-sm font-semibold transition-colors";
  const styles =
    variant === "primary"
      ? "bg-[#D62828] text-white hover:opacity-95"
      : "border border-[#E5E7EB] bg-transparent text-zinc-900 hover:bg-zinc-50";

  if (href) {
    return (
      <Link href={href} className={`${base} ${styles} ${className}`}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </button>
  );
}