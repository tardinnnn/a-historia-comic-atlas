import { CHAPTERS } from "@/data/timeline";

/** Barra lateral fixa e sempre visível para trocar de capítulo; mostra o nome ao passar o mouse. */
export function ChapterSideNav() {
  return (
    <nav aria-label="Capítulos" className="group fixed left-0 top-1/2 z-[55] -translate-y-1/2">
      <ul className="flex flex-col gap-1 rounded-r-md border border-l-0 border-border bg-background/80 py-2 backdrop-blur">
        <li>
          <a href="/#topo" className="flex items-center gap-3 px-3 py-1.5 hover:text-era">
            <span className="w-5 text-center font-mono text-xs text-muted-foreground">⌂</span>
            <span className="hidden whitespace-nowrap pr-2 text-sm group-hover:inline">Início</span>
          </a>
        </li>
        {CHAPTERS.map((c) => (
          <li key={c.id}>
            <a href={`/#cap-${c.id}`} title={c.title} className="flex items-center gap-3 px-3 py-1.5 hover:text-era">
              <span className="w-5 text-center font-mono text-xs text-era">{c.id}</span>
              <span className="hidden whitespace-nowrap pr-2 font-display text-base group-hover:inline">{c.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
