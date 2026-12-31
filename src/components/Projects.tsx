import { PROJECTS, type Locale } from "@/data/portfolio";

export function Projects({
  lang,
  title,
  ctaLabel,
}: {
  lang: Locale;
  title: string;
  ctaLabel: string;
}) {
  const notDeployedLabel = lang === "fr" ? "Non déployé" : "Not deployed yet";

  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-10">
      <h2 className="text-sm font-semibold text-neutral-900">{title}</h2>
      <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
        {PROJECTS.map((project, idx) => (
          <article
            key={project.id}
            className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5 hover:border-neutral-300"
          >
            <div>
              {/* Mini preview style maquette (prête pour capture d'écran) */}
              <div className="overflow-hidden rounded-lg border border-neutral-200 bg-[#f9f9f8]">
                <div className="flex items-center gap-1.5 border-b border-neutral-200 bg-neutral-100 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-neutral-300" />
                  <span className="h-2 w-2 rounded-full bg-neutral-300" />
                  <span className="h-2 w-2 rounded-full bg-neutral-300" />
                  <span className="ml-2 truncate font-mono text-[10px] text-neutral-500">
                    0{idx + 1} · {project.id}
                  </span>
                </div>

                {project.image ? (
                  <div className="aspect-video w-full overflow-hidden bg-neutral-100">
                    <img
                      src={project.image}
                      alt={project.title[lang]}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="p-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-white px-2 py-0.5 text-[10px] font-medium text-neutral-700 ring-1 ring-neutral-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-3 space-y-1.5">
                      <div className="h-2 w-4/5 rounded bg-neutral-200" />
                      <div className="h-2 w-3/5 rounded bg-neutral-200/80" />
                    </div>
                  </div>
                )}
              </div>

              <h3 className="mt-4 text-xs font-semibold tracking-wider text-neutral-900 uppercase">
                {project.title[lang]}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                {project.description[lang]}
              </p>
            </div>

            {project.liveUrl ? (
              <div className="mt-5 flex items-center justify-between gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-900 hover:underline"
                >
                  {ctaLabel} ↗
                </a>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-neutral-500 hover:text-neutral-900"
                  >
                    GitHub
                  </a>
                )}
              </div>
            ) : (
              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-[11px] font-medium text-neutral-400">
                  {notDeployedLabel}
                </span>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-neutral-500 hover:text-neutral-900"
                  >
                    GitHub
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}