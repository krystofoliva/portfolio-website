import { skills } from "@/lib/content";

const groups: Array<{ label: string; items: string[] }> = [
  { label: "Languages", items: skills.languages },
  { label: "Frameworks", items: skills.frameworks },
  { label: "Tools & DevOps", items: skills.tools },
];

export function Skills() {
  return (
    <div className="space-y-5">
      {groups.map((group) => (
        <div key={group.label}>
          <p className="mb-2 text-sm text-[color:var(--color-muted)]">{group.label}</p>
          <ul className="flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <li
                key={item}
                className="rounded-md border border-[color:var(--color-border)] px-2 py-0.5 font-mono text-xs text-[color:var(--color-foreground)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
