import { brand, modules } from "@/content/site";
import { Section } from "@/components/Section";
import { Card, CardBody } from "@/components/Card";
import { Button } from "@/components/Button";

export default function SystemPage() {
  return (
    <main>
      <Section
        eyebrow="System overview"
        title="Vulcan-ark modules and how they connect"
        lead="A clear, modular architecture: each part can be adopted gradually, while still contributing to a shared operational picture."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {modules.map((m) => (
            <Card key={m.title}>
              <CardBody>
                <p className="text-xs tracking-[0.22em] uppercase text-muted">{m.eyebrow}</p>
                <h3 className="mt-3 text-lg font-semibold text-ink">{m.title}</h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">{m.body}</p>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Card>
            <CardBody>
              <div className="text-xs tracking-[0.22em] uppercase text-muted">Integration</div>
              <h3 className="mt-3 text-lg font-semibold text-ink">Designed for existing workflows</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                We prioritize interoperability with incident command practices: clear markers, auditable events, and simple export/reporting.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-ink/80">
                <li>• Map layers are readable at a glance</li>
                <li>• Alerts are ranked by actionability</li>
                <li>• Offline-first design where possible</li>
              </ul>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <div className="text-xs tracking-[0.22em] uppercase text-muted">Safety</div>
              <h3 className="mt-3 text-lg font-semibold text-ink">Fail-safe behaviors</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                When signals degrade, the system becomes simpler—not noisier. We avoid overconfidence and provide explicit uncertainty.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-ink/80">
                <li>• Graceful degradation</li>
                <li>• Clear confidence indicators</li>
                <li>• Human-in-the-loop decisions</li>
              </ul>
            </CardBody>
          </Card>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-bg px-6 py-6">
          <div>
            <div className="font-semibold text-ink">{brand.ctaPrimary}</div>
            <div className="text-sm text-muted mt-1">
              Tell us your scenario (building type, team size, constraints). We’ll tailor a demo.
            </div>
          </div>
          <div className="flex gap-3">
            <Button href="/contact" variant="primary">Contact</Button>
            <Button href="/outputs" variant="secondary">Outputs</Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
