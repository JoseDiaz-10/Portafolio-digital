import type { ExperienceEntry } from "../../data/portfolio";

interface ExperienceEntryRowProps {
  entry: ExperienceEntry;
}

export function ExperienceEntryRow({ entry }: ExperienceEntryRowProps) {
  return (
    <article className="relative grid grid-cols-1 gap-2 py-8 pl-8 md:grid-cols-12 md:gap-6">
      <span
        aria-hidden="true"
        className="absolute left-0 top-9 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg"
      />
      <p className="text-sm tabular-nums text-muted md:col-span-3">{entry.period ?? ""}</p>
      <div className="md:col-span-4">
        <h3 className="text-lg font-medium text-fg">{entry.role}</h3>
        <p className="text-sm text-muted">{entry.company}</p>
      </div>
      <p className="text-base leading-relaxed text-muted md:col-span-5 md:max-w-[44ch]">
        {entry.summary}
      </p>
    </article>
  );
}
