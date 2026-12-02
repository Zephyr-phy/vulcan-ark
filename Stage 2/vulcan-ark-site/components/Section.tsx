import { cn } from "./cn";

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-20", className)}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          {eyebrow ? (
            <p className="text-xs tracking-[0.22em] uppercase text-muted">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-ink">
            {title}
          </h2>
          {lead ? (
            <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
              {lead}
            </p>
          ) : null}
        </div>
        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </section>
  );
}
