import type { Education } from "@/lib/content";

export function EducationItem({ item }: { item: Education }) {
  return (
    <article className="mb-6 last:mb-0">
      <h3 className="font-medium text-[color:var(--color-foreground)]">{item.institution}</h3>
      <p className="mt-0.5 text-sm text-[color:var(--color-muted)]">{item.program}</p>
      <ul className="mt-3 space-y-2 text-[color:var(--color-foreground)]">
        {item.bullets.map((bullet, i) => (
          <li key={i} className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-[color:var(--color-muted)]">
            {bullet}
          </li>
        ))}
      </ul>
    </article>
  );
}
