import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { IconLink } from "@/components/icon-link";
import { profile } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--color-border)] py-8">
      <div className="flex flex-wrap items-center justify-between gap-y-3 text-sm text-[color:var(--color-muted)]">
        <p>© {new Date().getFullYear()} Krystof Oliva</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <IconLink href={profile.links.github} label="GitHub" icon={GithubIcon} />
          <IconLink href={profile.links.linkedin} label="LinkedIn" icon={LinkedinIcon} />
          <IconLink href={`mailto:${profile.links.email}`} label="Email" icon={Mail} external={false} />
        </div>
      </div>
    </footer>
  );
}
