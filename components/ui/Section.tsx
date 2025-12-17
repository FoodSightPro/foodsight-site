import Container from "@/components/layout/Container";

export default function Section({
  children,
  variant = "white",
}: {
  children: React.ReactNode;
  variant?: "white" | "soft";
}) {
  const bg = variant === "soft" ? "bg-[#F9FAFB]" : "bg-white";
  return (
    <section className={`${bg} border-t border-[#E5E7EB]`}>
      <Container>
        <div className="py-24">{children}</div>
      </Container>
    </section>
  );
}