import { useState } from "react";
import { PanelLeftOpen, PanelLeftClose } from "lucide-react";
import { CHAPTERS } from "@/data/timeline";

/** Navegação lateral fixa, disponível em todas as telas, para alternar entre capítulos. */
export function ChapterSideNav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Fechar navegação" : "Abrir navegação"}
        className="fixed left-3 top-1/2 z-[60] -translate-y-1/2 rounded-md border border-border bg-background/70 p-2 text-muted-foreground backdrop-blur hover:text-foreground"
      >
        {open ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
      </button>
      <nav
        className={`fixed left-0 top-16 bottom-0 z-[55] w-64 overflow-y-auto border-r border-border bg-background/90 px-5 py-6 backdrop-blur transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Navegar</p>
        <a href="/#topo" onClick={() => setOpen(false)} className="mt-3 block py-1 text-sm hover:text-era">Abertura</a>
        <ul className="mt-4 space-y-4">
          {CHAPTERS.map((c) => (
            <li key={c.id}>
              <a href={`/#cap-${c.id}`} onClick={() => setOpen(false)} className="block hover:text-era">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-era">Capítulo {c.id}</span>
                <span className="block font-display text-lg leading-tight">{c.title}</span>
              </a>
              <div className="mt-1 flex gap-3 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                <a href={`/#cap-${c.id}`} onClick={() => setOpen(false)} className="hover:text-foreground">Introdução</a>
                <a href={`/#cap-${c.id}-fim`} onClick={() => setOpen(false)} className="hover:text-foreground">Conclusão</a>
              </div>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
