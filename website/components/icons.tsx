/*
  The handful of icons this site needs, inline and drawn on a 24px grid with
  square caps, so they sit next to the pixel type instead of on top of it.
  Aurora's site pulls lucide in for this; a dozen paths are not a dependency.
*/
import type { ReactNode } from "react";

type IconProps = {
  className?: string;
};

const base = "h-5 w-5";

function Glyph({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="square"
      strokeLinejoin="miter"
      shapeRendering="crispEdges"
      className={className ?? base}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function GamepadIcon({ className }: IconProps) {
  return (
    <Glyph className={className}>
      <path d="M6 11h4M8 9v4" />
      <path d="M15 10h.01M18 13h.01" />
      <path d="M7.5 6h9a4.5 4.5 0 0 1 4.4 3.6l1 6a3 3 0 0 1-5.3 2.4L15 16H9l-1.6 2a3 3 0 0 1-5.3-2.4l1-6A4.5 4.5 0 0 1 7.5 6Z" />
    </Glyph>
  );
}

export function MonitorIcon({ className }: IconProps) {
  return (
    <Glyph className={className}>
      <path d="M3 4h18v12H3z" />
      <path d="M8 20h8M12 16v4" />
    </Glyph>
  );
}

export function TvIcon({ className }: IconProps) {
  return (
    <Glyph className={className}>
      <path d="M3 7h18v13H3z" />
      <path d="m7 7-3-3M17 7l3-3" />
      <path d="M8 12h8v4H8z" />
    </Glyph>
  );
}

export function CpuIcon({ className }: IconProps) {
  return (
    <Glyph className={className}>
      <path d="M6 6h12v12H6z" />
      <path d="M10 10h4v4h-4z" />
      <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
    </Glyph>
  );
}

export function CartridgeIcon({ className }: IconProps) {
  return (
    <Glyph className={className}>
      <path d="M5 3h14v18H5z" />
      <path d="M8 3v6h8V3" />
      <path d="M8 13h8v5H8z" />
    </Glyph>
  );
}

export function ShieldIcon({ className }: IconProps) {
  return (
    <Glyph className={className}>
      <path d="m12 3 7 3v5c0 4-2.9 7.6-7 9-4.1-1.4-7-5-7-9V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </Glyph>
  );
}

export function TerminalIcon({ className }: IconProps) {
  return (
    <Glyph className={className}>
      <path d="M3 4h18v16H3z" />
      <path d="m7 9 3 3-3 3M13 15h4" />
    </Glyph>
  );
}

export function LayersIcon({ className }: IconProps) {
  return (
    <Glyph className={className}>
      <path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z" />
      <path d="m4 12.5 8 4.5 8-4.5M4 17l8 4.5 8-4.5" />
    </Glyph>
  );
}

export function GithubIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className ?? base} aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85l-.01 2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <Glyph className={className}>
      <path d="M4 12h13M13 6l6 6-6 6" />
    </Glyph>
  );
}

export function ArrowDownIcon({ className }: IconProps) {
  return (
    <Glyph className={className}>
      <path d="M12 4v13M6 13l6 6 6-6" />
    </Glyph>
  );
}

export function DownloadIcon({ className }: IconProps) {
  return (
    <Glyph className={className}>
      <path d="M12 3v11M8 10l4 4 4-4" />
      <path d="M4 17v4h16v-4" />
    </Glyph>
  );
}

export function CrossIcon({ className }: IconProps) {
  return (
    <Glyph className={className}>
      <path d="M3 3h18v18H3z" />
      <path d="m8 8 8 8M16 8l-8 8" />
    </Glyph>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <Glyph className={className}>
      <path d="M12 5v14M5 12h14" />
    </Glyph>
  );
}
