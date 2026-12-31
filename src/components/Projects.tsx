"use client";

import { useEffect, useState } from "react";
import { PROJECTS, type Locale } from "@/data/portfolio";

interface LightboxState {
  title: string;
  images: string[];
  index: number;
}

export function Projects({
  lang,
  title,
  ctaLabel,
}: {
  lang: Locale;
  title: string;
  ctaLabel: string;
}) {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const notDeployedLabel = lang === "fr" ? "Non déployé" : "Not deployed yet";

  useEffect(() => {
    if (!lightbox) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightbox(null);
      } else if (event.key === "ArrowRight") {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.images.length }
            : null
        );
      } else if (event.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.images.length) % prev.images.length,
              }
            : null
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-10">
      <h2 className="text-sm font-semibold text-neutral-900">{title}</h2>
      <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
        {PROJECTS.map((project, idx) => {
          const gallery = project.images?.length
            ? project.images
            : project.image
              ? [project.image]
              : [];

          const extraCount = gallery.length > 4 ? gallery.length - 4 : 0;

          return (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5 hover:border-neutral-300"
            >
              <div>
                {/* Mini preview style maquette (cliquable pour agrandir) */}
                <div className="overflow-hidden rounded-lg border border-neutral-200 bg-[#f9f9f8]">
                  <div className="flex items-center gap-1.5 border-b border-neutral-200 bg-neutral-100 px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-neutral-300" />
                    <span className="h-2 w-2 rounded-full bg-neutral-300" />
                    <span className="h-2 w-2 rounded-full bg-neutral-300" />
                    <span className="ml-2 truncate font-mono text-[10px] text-neutral-500">
                      0{idx + 1} · {project.id}
                    </span>
                  </div>

                  {gallery.length > 0 ? (
                    <div className="space-y-1.5 p-2">
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            title: project.title[lang],
                            images: gallery,
                            index: 0,
                          })
                        }
                        className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded border border-neutral-200 bg-neutral-100"
                      >
                        <img
                          src={gallery[0]}
                          alt={project.title[lang]}
                          className="h-full w-full object-cover object-top transition duration-200 group-hover:scale-[1.02]"
                        />
                      </button>

                      {gallery.length > 1 && (
                        <div className="grid grid-cols-4 gap-1">
                          {gallery.slice(0, 4).map((src, i) => {
                            const isLastWithMore = i === 3 && extraCount > 0;
                            return (
                              <button
                                key={src}
                                type="button"
                                onClick={() =>
                                  setLightbox({
                                    title: project.title[lang],
                                    images: gallery,
                                    index: i,
                                  })
                                }
                                className="relative aspect-video cursor-zoom-in overflow-hidden rounded border border-neutral-200 bg-neutral-100 transition hover:border-neutral-400"
                              >
                                <img
                                  src={src}
                                  alt={`${project.title[lang]} ${i + 1}`}
                                  className="h-full w-full object-cover object-top"
                                />
                                {isLastWithMore && (
                                  <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-[11px] font-semibold text-white">
                                    +{extraCount}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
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
          );
        })}
      </div>

      {/* Modale plein écran (Lightbox) */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-5xl flex-col gap-3"
          >
            <div className="flex items-center justify-between text-white">
              <div className="text-xs font-semibold tracking-wider uppercase">
                {lightbox.title}{" "}
                <span className="ml-2 font-mono text-neutral-300">
                  {lightbox.index + 1} / {lightbox.images.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="rounded-md border border-white/20 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/10"
              >
                {lang === "fr" ? "Fermer" : "Close"} ✕
              </button>
            </div>

            <div className="relative flex items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-neutral-950">
              <img
                src={lightbox.images[lightbox.index]}
                alt={`${lightbox.title} ${lightbox.index + 1}`}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label={
                      lang === "fr" ? "Image précédente" : "Previous image"
                    }
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.images.length) %
                                prev.images.length,
                            }
                          : null
                      )
                    }
                    className="absolute left-3 rounded-full bg-black/60 px-3 py-2 text-sm text-white hover:bg-black/80"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label={
                      lang === "fr" ? "Image suivante" : "Next image"
                    }
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.images.length,
                            }
                          : null
                      )
                    }
                    className="absolute right-3 rounded-full bg-black/60 px-3 py-2 text-sm text-white hover:bg-black/80"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            {lightbox.images.length > 1 && (
              <div className="flex justify-center gap-2 overflow-x-auto pb-1">
                {lightbox.images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() =>
                      setLightbox((prev) => (prev ? { ...prev, index: i } : null))
                    }
                    className={`h-12 w-20 overflow-hidden rounded border transition ${
                      i === lightbox.index
                        ? "border-white ring-2 ring-white/50"
                        : "border-white/20 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${lightbox.title} miniature ${i + 1}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}