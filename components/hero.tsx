import { Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { IconLink } from "@/components/icon-link";
import { profile } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="py-12">
      <h1
        id="hero-heading"
        className="font-semibold tracking-tight text-[color:var(--color-foreground)]"
        style={{ fontSize: "clamp(2.25rem, 6vw, 3rem)", lineHeight: 1.1 }}
      >
        {profile.name}
      </h1>
      <p className="mt-2 text-[color:var(--color-muted)]">
        {profile.role} · {profile.location}
      </p>
      <p className="mt-6 max-w-prose text-[color:var(--color-foreground)]">{profile.summary}</p>
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
        <IconLink href={profile.links.github} label="GitHub" icon={GithubIcon} />
        <IconLink href={profile.links.linkedin} label="LinkedIn" icon={LinkedinIcon} />
        <IconLink href={`mailto:${profile.links.email}`} label="Email" icon={Mail} external={false} />
        <IconLink href={profile.links.cv} label="Download CV" icon={Download} external={false} download />
      </div>
    </section>
  );
}
