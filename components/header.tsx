import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-[color:var(--color-border)] bg-[color:var(--color-background)]/80 backdrop-blur">
      <a
        href="#main"
        className="absolute left-2 top-2 -translate-y-12 rounded-md bg-[color:var(--color-foreground)] px-3 py-1.5 text-sm text-[color:var(--color-background)] transition-transform focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          aria-label="Back to top"
          className="rounded-sm font-mono text-sm font-medium text-[color:var(--color-foreground)] transition-colors hover:text-[color:var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-accent)]"
        >
          KO
        </a>
        <ThemeToggle />
      </div>
    </header>
  );
}
