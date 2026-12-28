import type { ReactNode } from "react";

const ICON_CLASS = "h-3.5 w-3.5 shrink-0";

const ICONS: Record<string, ReactNode> = {
  JavaScript: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} fill="currentColor" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <path
        d="M10.8 17.2c.3.5.7.9 1.3.9.5 0 .8-.2.8-.8v-5.6h1.6v5.7c0 1.6-.9 2.3-2.3 2.3-1.2 0-2-.6-2.4-1.4l1-1.1zm5.4-.2c.4.6.9 1 1.7 1 .7 0 1.2-.3 1.2-.8 0-.6-.4-.8-1.4-1.2l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.5l-1.3.8c-.3-.5-.7-.8-1.4-.8-.6 0-1 .4-1 .8 0 .6.4.8 1.3 1.2l.5.2c1.6.7 2.5 1.4 2.5 3 0 1.7-1.3 2.7-3.1 2.7-1.7 0-2.8-.8-3.3-1.9l1.4-.5z"
        fill="#171717"
      />
    </svg>
  ),
  Python: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <path
        d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 10s2.2 3.9 2.2 3.9h1.3v-1.9s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S16.1 2 11.9 2zm-2.1 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z"
        fill="#3776AB"
      />
      <path
        d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5s2.5.3 2.5-3.7-2.2-3.9-2.2-3.9h-1.3v1.9s.1 2.2-2.2 2.2H8.5s-2.1 0-2.1 2v3.7S7.9 22 12.1 22zm2.1-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z"
        fill="#FFD43B"
      />
    </svg>
  ),
  React: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} fill="none" stroke="#0EA5E9" strokeWidth="1.7" aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)" />
    </svg>
  ),
  "Next.js": (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#171717" />
      <path d="M9.3 8.2v7.6M9.3 8.2l7.1 9.6" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M15.4 8.2v5.4" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  "Tailwind CSS": (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} fill="#06B6D4" aria-hidden="true">
      <path d="M12 6.5c-2.6 0-4.2 1.3-4.9 3.9 1-1.3 2.1-1.8 3.4-1.5.7.2 1.2.7 1.8 1.3.9.9 2 2 4.3 2 2.6 0 4.2-1.3 4.9-3.9-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.2-.7-1.8-1.3-.9-.9-2-2-4.3-2zM7.1 12.3c-2.6 0-4.2 1.3-4.9 3.9 1-1.3 2.1-1.8 3.4-1.5.7.2 1.2.7 1.8 1.3.9.9 2 2 4.3 2 2.6 0 4.2-1.3 4.9-3.9-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.2-.7-1.8-1.3-.9-.9-2-2-4.3-2z" />
    </svg>
  ),
  Django: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#092E20" />
      <path d="M11 6h2.2v12H11V6zm4.2 4.2h2.2v4.6c0 2.1-1 3.2-2.7 3.8l-1-1.7c1-.3 1.5-.9 1.5-2.1v-4.6zM6.5 11.4c1.3 0 2.1.6 2.5 1.5V6h2.2v11.8H9v-.9c-.4.6-1.2 1.1-2.5 1.1-1.8 0-3-1.3-3-3.3s1.2-3.3 3-3.3z" fill="#44B78B" />
    </svg>
  ),
  "Express.js": (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} fill="none" stroke="#404040" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 17L12 7M12 17L4 7M13 17l7-10M20 17l-4.2-5.4" strokeLinecap="round" />
    </svg>
  ),
  NestJS: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} fill="#E0234E" aria-hidden="true">
      <path d="M12 2.5c5.2 0 9.5 4.3 9.5 9.5 0 2.2-.8 4.3-2.1 5.9l-2.6-2.9c.7-.8 1.2-1.8 1.2-3 0-2.5-2-4.5-4.5-4.5h-2v10.5H6V6.5h4.5c.5-2.3 2.5-4 5-4h-3.5z" />
    </svg>
  ),
  PostgreSQL: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} fill="#336791" aria-hidden="true">
      <path d="M12 3c-4.5 0-7.5 2.4-7.5 6.3 0 2.4 1 4.4 1.6 6.2.5 1.5.5 3.6 1.5 4.6 1 .9 2.3.5 3.1-.5.6-.7.8-1.6 1.3-1.6s.7.9 1.3 1.6c.8 1 2.1 1.4 3.1.5 1-1 1-3.1 1.5-4.6.6-1.8 1.6-3.8 1.6-6.2C19.5 5.4 16.5 3 12 3z" />
    </svg>
  ),
  MySQL: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} fill="#00758F" aria-hidden="true">
      <path d="M4.5 16.5c2.2-1.2 4.3-3.6 5.6-6.7 1.1-2.5 2.7-4.8 5.8-5.3 1.9-.3 3.7.4 4.6 1.7-1.6-.4-3.1.1-4.1 1.3-1.4 1.6-2.1 4.3-3.6 6.8-1.7 2.8-4.2 4.2-6.6 3.5l-.6-1.3z" />
    </svg>
  ),
  Docker: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} fill="#2496ED" aria-hidden="true">
      <path d="M13.5 7.5h2.2v2.2h-2.2V7.5zm-2.8 0h2.2v2.2h-2.2V7.5zm-2.8 0h2.2v2.2H7.9V7.5zm0 2.8h2.2v2.2H7.9v-2.2zm2.8 0h2.2v2.2h-2.2v-2.2zm2.8 0h2.2v2.2h-2.2v-2.2zm2.8 0h2.2v2.2h-2.2v-2.2zM3 13.8c-.2 3.8 2.4 6.7 7.4 6.7 4.9 0 8.5-2.2 10.2-6.1.9.1 1.8-.2 2.4-.9-.8-.5-1.7-.6-2.5-.3-.2-.8-.8-1.5-1.6-1.9-.3.9-.2 1.9.2 2.7H3z" />
    </svg>
  ),
  Tailscale: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} fill="#171717" aria-hidden="true">
      <circle cx="6.5" cy="6.5" r="2.1" />
      <circle cx="12" cy="6.5" r="2.1" />
      <circle cx="17.5" cy="6.5" r="2.1" opacity="0.4" />
      <circle cx="6.5" cy="12" r="2.1" />
      <circle cx="12" cy="12" r="2.1" />
      <circle cx="17.5" cy="12" r="2.1" />
      <circle cx="6.5" cy="17.5" r="2.1" opacity="0.4" />
      <circle cx="12" cy="17.5" r="2.1" />
      <circle cx="17.5" cy="17.5" r="2.1" opacity="0.4" />
    </svg>
  ),
};

export function TechIcon({ name }: { name: string }) {
  return (
    ICONS[name] ?? (
      <span className="h-2 w-2 shrink-0 rounded-full bg-neutral-400" aria-hidden="true" />
    )
  );
}