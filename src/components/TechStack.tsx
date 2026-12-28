import { TECH_STACK } from "@/data/portfolio";
import { TechIcon } from "./TechIcon";

export function TechStack({ title }: { title: string }) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-6">
      <h2 className="text-sm font-semibold text-neutral-900">{title}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {TECH_STACK.map((tech) => (
          <span
            key={tech}
            className="inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700"
          >
            <TechIcon name={tech} />
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
}