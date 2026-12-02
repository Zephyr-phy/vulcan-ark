import { Section } from "@/components/Section";
import { Card, CardBody } from "@/components/Card";
import { team, values } from "@/content/site";

export default function TeamPage() {
  return (
    <main>
      <Section
        eyebrow="Team"
        title="Clear ownership, fast iteration"
        lead="This page is intentionally template-like: replace placeholders with real names and responsibilities."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {team.map((t, idx) => (
            <Card key={idx}>
              <CardBody>
                <div className="text-xs tracking-[0.22em] uppercase text-muted">{t.role}</div>
                <div className="mt-2 text-lg font-semibold text-ink">{t.name}</div>
                <div className="mt-3 text-sm text-muted leading-relaxed">{t.focus}</div>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="mt-12 border-t border-line pt-10">
          <div className="text-xs tracking-[0.22em] uppercase text-muted">Working principles</div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {values.slice(0,4).map((v) => (
              <Card key={v.title}>
                <CardBody>
                  <div className="text-lg font-semibold text-ink">{v.title}</div>
                  <div className="mt-3 text-sm text-muted leading-relaxed">{v.body}</div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </main>
  );
}
