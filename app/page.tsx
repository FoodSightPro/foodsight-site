import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/layout/Container";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="bg-white">
        <Container>
          <div className="py-20 grid gap-10 md:grid-cols-2 items-center">
            <div>
              <h1 className="text-5xl font-extrabold tracking-tight leading-tight">
                Turn food cost into profit you can prove.
              </h1>

              <p className="mt-5 text-lg text-zinc-600">
                FoodSight Pro gives operators a clear view of recoverable losses across
                inventory, prep, and margin drift — translated directly into dollars.
              </p>

              <div className="mt-7 flex gap-3">
                <Button href="/contact">Book a Demo</Button>
                <Button href="/how-it-works" variant="secondary">
                  Learn How It Works
                </Button>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 text-xs text-zinc-600">
                {[
                  "Multi-location ready",
                  "Operator-built",
                  "Privacy-first",
                  "POS-optional architecture",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border bg-zinc-50 p-6">
              <div className="text-sm font-semibold">
                Owner Dashboard (Preview)
              </div>

              <div className="mt-4 grid gap-4">
                <Card>
                  <div className="text-xs text-zinc-500">
                    Monthly bleed exposed
                  </div>
                  <div className="text-3xl font-extrabold mt-1">
                    $18,942.17
                  </div>
                </Card>

                <Card>
                  <div className="text-xs text-zinc-500">Top drivers</div>
                  <ul className="mt-2 list-disc pl-5 text-sm text-zinc-700">
                    <li>Waste</li>
                    <li>Over-prep</li>
                    <li>Recipe / portion drift</li>
                    <li>Untracked comps</li>
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* PROBLEM */}
      <Section variant="soft">
        <SectionHeader
          title="Where profit quietly leaks"
          subtitle="Most margin loss doesn’t come from one big mistake — it compounds from daily execution gaps."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[
            "Over-prepping that turns into waste",
            "Recipe and portion drift across shifts",
            "Inventory aging that goes unnoticed",
            "Vendor price creep without visibility",
            "Untracked comps and write-offs",
          ].map((item) => (
            <Card key={item}>{item}</Card>
          ))}
        </div>
      </Section>
    </main>
  );
}