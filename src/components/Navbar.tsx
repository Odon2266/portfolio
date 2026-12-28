import Link from "next/link";
import { PROFILE, type Locale } from "@/data/portfolio";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface NavbarProps {
  lang: Locale;
  labels: {
    home: string;
    projects: string;
    about: string;
    contact: string;
    github: string;
  };
}

export function Navbar({ lang, labels }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200/80 bg-[#f7f7f5]/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href={`/${lang}`}
          className="text-xs font-semibold tracking-[0.16em] text-neutral-900 uppercase"
        >
          {PROFILE.shortName}
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-neutral-600 md:flex">
          <Link href={`/${lang}`} className="hover:text-neutral-900">
            {labels.home}
          </Link>
          <Link href={`/${lang}#projects`} className="hover:text-neutral-900">
            {labels.projects}
          </Link>
          <Link href={`/${lang}#about`} className="hover:text-neutral-900">
            {labels.about}
          </Link>
          <Link href={`/${lang}#contact`} className="hover:text-neutral-900">
            {labels.contact}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher currentLang={lang} />
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-neutral-300 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-900 transition hover:border-neutral-900"
          >
            {labels.github}
          </a>
        </div>
      </div>
    </header>
  );
}