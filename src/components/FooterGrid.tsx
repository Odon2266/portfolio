import { EXPERIENCE, PROFILE, type Locale } from "@/data/portfolio";

interface FooterGridProps {
  lang: Locale;
  dict: {
    aboutTitle: string;
    aboutText: string;
    experienceTitle: string;
    contactTitle: string;
    contactHeadline: string;
    contactBtn: string;
  };
}

export function FooterGrid({ lang, dict }: FooterGridProps) {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-8 pb-20">
      <div className="grid grid-cols-1 gap-8 border-t border-neutral-200 pt-10 md:grid-cols-3">
        <div id="about">
          <h2 className="text-sm font-semibold text-neutral-900">
            {dict.aboutTitle}
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-neutral-600">
            {dict.aboutText}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-neutral-900">
            {dict.experienceTitle}
          </h2>
          <ul className="mt-3 space-y-3 border-l border-neutral-200 pl-4">
            {EXPERIENCE.map((item) => (
              <li key={`${item.period}-${item.org}`} className="relative">
                <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-neutral-400" />
                <p className="text-xs font-semibold text-neutral-900">
                  {item.role[lang]}
                </p>
                <p className="text-[11px] text-neutral-500">
                  {item.org} · {item.period}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div id="contact">
          <h2 className="text-sm font-semibold text-neutral-900">
            {dict.contactTitle}
          </h2>
          <p className="mt-3 text-xl font-semibold tracking-tight text-neutral-900">
            {dict.contactHeadline}
          </p>
          <div className="mt-4 flex flex-col items-start gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="rounded-md bg-neutral-900 px-4 py-2 text-xs font-medium text-white hover:bg-neutral-800"
            >
              {dict.contactBtn}
            </a>
            <div className="flex gap-4 text-xs text-neutral-600">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-neutral-900"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-neutral-900"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}