import type { ComponentType, SVGAttributes } from "react";

type IconLinkProps = {
  href: string;
  label: string;
  icon: ComponentType<SVGAttributes<SVGSVGElement>>;
  external?: boolean;
  download?: boolean;
};

export function IconLink({
  href,
  label,
  icon: Icon,
  external = true,
  download = false,
}: IconLinkProps) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const downloadProps = download ? { download: "" } : {};

  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex items-center gap-1.5 text-sm text-[color:var(--color-muted)] transition-colors hover:text-[color:var(--color-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-accent)]"
      {...externalProps}
      {...downloadProps}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
