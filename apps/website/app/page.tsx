import { brand, modules, values, proof, roadmap } from "@/content/site";
import { Section } from "@/components/Section";
import { Card, CardBody } from "@/components/Card";
import { Button } from "@/components/Button";
import { ArrowRight, Shield, Map, Radar, Satellite } from "lucide-react";

function Hero() {
  return (
    <section className="noise relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 bg-gradient-to-br from-lake/10 via-bg to-bg" />
      <div className="absolute -top-32 -right-40 h-[520px] w-[520px] rounded-full bg-lake/12 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full bg-gold/18 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.22em] uppercase text-muted">
              FONS-MAD · Fireground Rescue
            </p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl leading-[1.05] text-ink">
              {brand.tagline}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-muted leading-relaxed max-w-xl">
              {brand.shortBlurb}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" variant="primary">
                {brand.ctaPrimary} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button href="/system" variant="secondary">
                {brand.ctaSecondary}
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:flex sm:gap-6 text-xs text-muted">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-gold-2" /> Safety-first design
              </div>
              <div className="flex items-center gap-2">
                <Map className="h-4 w-4 text-gold-2" /> Multi-modal map
              </div>
              <div className="flex items-center gap-2">
                <Radar className="h-4 w-4 text-gold-2" /> Wide-area sensing
              </div>
              <div className="flex items-center gap-2">
                <Satellite className="h-4 w-4 text-gold-2" /> UGV/UAV support
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="bg-white/60">
              <CardBody>
                <div className="text-xs uppercase tracking-[0.22em] text-muted">
                  Evaluator snapshot
                </div>
                <div className="mt-4 grid gap-3">
                  {proof.map((p) => (
                    <div key={p.label} className="flex items-center justify-between rounded-2xl border border-line bg-bg px-4 py-3">
                      <span className="text-sm text-ink">{p.label}</span>
                      <span className="text-xs text-muted">{p.value}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-sm text-muted leading-relaxed">
                  Designed to support incident command decisions while remaining usable in the field: minimal, calm, and evidence-driven.
                </p>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main>
      <Hero />

      <Section
        id="system"
        eyebrow="What we build"
        title="A modular system that turns sensor signals into actionable decisions"
        lead="Vulcan-ark connects the map, the responder, and the robotic edge—so teams can move faster without losing safety margins."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {modules.map((m) => (
            <Card key={m.title}>
              <CardBody>
                <p className="text-xs tracking-[0.22em] uppercase text-muted">{m.eyebrow}</p>
                <h3 className="mt-3 text-lg font-semibold text-ink">{m.title}</h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">{m.body}</p>
                <ul className="mt-5 space-y-2 text-sm text-ink/80">
                  {m.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-2/70" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Design principles"
        title="Business-ready, but built for humans under pressure"
        lead="We aim for a calm interface, clear roles, and reliability-first engineering—without the “elitist” tone."
        className="border-t border-line"
      >
        <div className="grid gap-5 md:grid-cols-2">
          {values.map((v) => (
            <Card key={v.title}>
              <CardBody>
                <h3 className="text-lg font-semibold text-ink">{v.title}</h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">{v.body}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Roadmap"
        title="From Stage 2 prototypes to pilot deployments"
        lead="Clear milestones help evaluators, partners, and responders understand what we will deliver—and when."
        className="border-t border-line"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {roadmap.map((r) => (
            <Card key={r.phase}>
              <CardBody>
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[0.22em] uppercase text-muted">{r.phase}</span>
                  <span className="h-2 w-2 rounded-full bg-gold-2/70" />
                </div>
                <h3 className="mt-3 text-lg font-semibold text-ink">{r.title}</h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">{r.body}</p>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-lake/5 px-6 py-6">
          <div>
            <div className="font-semibold text-ink">Want to review our deliverables?</div>
            <div className="text-sm text-muted mt-1">
              We can share a one-page architecture brief, validation plan, and risk & safety notes.
            </div>
          </div>
          <div className="flex gap-3">
            <Button href="/outputs" variant="secondary">Outputs</Button>
            <Button href="/contact" variant="primary">Contact</Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
