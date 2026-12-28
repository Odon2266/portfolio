import Link from "next/link";
import type { Locale } from "@/data/portfolio";

export interface HeroDict {
  greeting: string;
  headline: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  status: string;
}

export function Hero({
  lang,
  dict,
}: {
  lang: Locale;
  dict: HeroDict;
}) {
  return (
    <section
      id="home"
      className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-6 pt-12 pb-8 md:grid-cols-[1.2fr_0.8fr]"
    >
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          {dict.greeting}
          <br />
          {dict.headline}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600">
          {dict.subtitle}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href={`/${lang}#projects`}
            className="rounded-md bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            {dict.ctaPrimary}
          </Link>
          <Link
            href={`/${lang}#contact`}
            className="rounded-md border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-800 transition hover:bg-neutral-50"
          >
            {dict.ctaSecondary}
          </Link>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-3">
        <div className="relative h-56 w-56 overflow-hidden rounded-full border border-neutral-200 bg-neutral-200 shadow-sm sm:h-64 sm:w-64">
          <img
            src="/photo_cv.png"
            alt="Odon Fidinjanaharisoa"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-700">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {dict.status}
        </span>
      </div>
    </section>
  );
}