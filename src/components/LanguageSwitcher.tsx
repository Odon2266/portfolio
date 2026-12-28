"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/data/portfolio";

function SwitcherInner({ currentLang }: { currentLang: Locale }) {
  const pathname = usePathname();

  const switchTo = (target: Locale) => {
    if (!pathname) return `/${target}`;
    const segments = pathname.split("/").filter(Boolean);
    if (segments[0] === "en" || segments[0] === "fr") {
      segments[0] = target;
      return `/${segments.join("/")}`;
    }
    return `/${target}`;
  };

  return (
    <div className="flex items-center rounded-full border border-neutral-200 bg-neutral-50 p-0.5 text-xs font-medium">
      <Link
        href={switchTo("en")}
        className={`rounded-full px-2.5 py-1 transition ${
          currentLang === "en"
            ? "bg-neutral-900 text-white"
            : "text-neutral-600 hover:text-neutral-900"
        }`}
      >
        EN
      </Link>
      <Link
        href={switchTo("fr")}
        className={`rounded-full px-2.5 py-1 transition ${
          currentLang === "fr"
            ? "bg-neutral-900 text-white"
            : "text-neutral-600 hover:text-neutral-900"
        }`}
      >
        FR
      </Link>
    </div>
  );
}

export function LanguageSwitcher({ currentLang }: { currentLang: Locale }) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center rounded-full border border-neutral-200 bg-neutral-50 p-0.5 text-xs font-medium">
          <span className="rounded-full bg-neutral-900 px-2.5 py-1 text-white">
            {currentLang.toUpperCase()}
          </span>
        </div>
      }
    >
      <SwitcherInner currentLang={currentLang} />
    </Suspense>
  );
}