import type { Experience } from "@/lib/content";

export function ExperienceItem({ item }: { item: Experience }) {
  return (
    <article className="mb-8 last:mb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-medium text-[color:var(--color-foreground)]">
          {item.company}
          <span className="text-[color:var(--color-muted)]"> · {item.role}</span>
        </h3>
        <span className="font-mono text-xs text-[color:var(--color-muted)]">
          {item.start} – {item.end}
        </span>
      </div>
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
