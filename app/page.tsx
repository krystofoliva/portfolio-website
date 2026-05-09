import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-semibold">Krystof Oliva</h1>
        <ThemeToggle />
      </div>
      <p className="mt-2 text-[color:var(--color-muted)]">
        Full-Stack Software Engineer · Prague
      </p>
    </main>
  );
}
