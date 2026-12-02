import { outputs } from "@/content/site";
import { Section } from "@/components/Section";
import { Card, CardBody } from "@/components/Card";
import { Button } from "@/components/Button";

export default function OutputsPage() {
  return (
    <main>
      <Section
        eyebrow="Outputs"
        title="Evidence, prototypes, and documentation"
        lead="A place to attach PDFs, demo videos, GitHub links, and evaluation-ready materials."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {outputs.map((o) => (
            <Card key={o.title}>
              <CardBody>
                <div className="flex items-center justify-between">
                  <div className="text-xs tracking-[0.22em] uppercase text-muted">{o.tag}</div>
                  <div className="h-2 w-2 rounded-full bg-gold-2/70" />
                </div>
                <h3 className="mt-3 text-lg font-semibold text-ink">{o.title}</h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">{o.body}</p>
                <div className="mt-5 flex gap-3">
                  <Button href="/contact" variant="secondary">Request access</Button>
                  <Button href="/system" variant="ghost">See system</Button>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  );
}
