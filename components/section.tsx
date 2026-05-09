import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-[color:var(--color-border)] py-12">
      <h2
        id={`${id}-heading`}
        className="mb-6 font-mono text-xs uppercase tracking-[0.12em] text-[color:var(--color-muted)]"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
