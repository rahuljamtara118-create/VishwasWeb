"use client";
import Link from "next/link";
import { usePalette } from "@/lib/palette";
import { resourceHref, type Resource } from "@/lib/resources";

/**
 * Renders a single Resource link. In "portal" mode it opens the external portal
 * in a new tab; in "dashboard" mode it routes internally (same tab). The calling
 * UI never has to know which — that's decided centrally in lib/resources.ts.
 */
export default function ResourceItem({
  resource, onNavigate, style, hover,
}: { resource: Resource; onNavigate: () => void; style: React.CSSProperties; hover?: boolean }) {
  const p = usePalette();
  const href = resourceHref(resource);
  // Relative paths (e.g. /downloads) route internally; absolute URLs open the
  // external portal in a new tab.
  const isInternal = href.startsWith("/");

  const hoverProps = hover
    ? {
        onMouseOver: (e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.background = p.bandBg; },
        onMouseOut: (e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.background = "transparent"; },
      }
    : {};

  if (!isInternal) {
    return (
      <a role="menuitem" href={href} target="_blank" rel="noopener noreferrer" onClick={onNavigate} style={style} {...hoverProps}>
        {resource.label}
      </a>
    );
  }
  return (
    <Link role="menuitem" href={href} onClick={onNavigate} style={style} {...hoverProps}>
      {resource.label}
    </Link>
  );
}
