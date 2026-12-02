import { Section } from "@/components/Section";
import { Card, CardBody } from "@/components/Card";
import { Button } from "@/components/Button";
import { contact } from "@/content/site";

export default function ContactPage() {
  return (
    <main>
      <Section
        eyebrow="Contact"
        title="Talk to the team"
        lead="We prefer low-friction, written-first communication. Send a message and we’ll reply with the most relevant materials."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardBody>
              <div className="text-xs tracking-[0.22em] uppercase text-muted">Email</div>
              <div className="mt-2 text-lg font-semibold text-ink">{contact.email}</div>
              <div className="mt-4 text-sm text-muted leading-relaxed">
                Include: your role, scenario, constraints (e.g., smoke density / building type), and what you want to evaluate.
              </div>
              <div className="mt-6 flex gap-3">
                <Button href={"mailto:" + contact.email} variant="primary">Email us</Button>
                <Button href="/outputs" variant="secondary">Outputs</Button>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <div className="text-xs tracking-[0.22em] uppercase text-muted">Message template</div>
              <pre className="mt-4 whitespace-pre-wrap rounded-2xl border border-line bg-bg p-4 text-sm text-ink/80">
{`Subject: Vulcan-ark demo request

Hi Vulcan-ark team,
I’m [name], [role/organization]. We want to evaluate Vulcan-ark for [scenario].
Constraints: [environment / visibility / comms / GPS availability]
What we care about most: [safety / mapping / sensing / robotics / procurement]

Best,
[name]`}
              </pre>
            </CardBody>
          </Card>
        </div>
      </Section>
    </main>
  );
}
