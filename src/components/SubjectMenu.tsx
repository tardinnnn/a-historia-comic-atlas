import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { DisciplineId } from "@/data/chronos";

const OPTIONS: [DisciplineId, string, string][] = [
  ["historia", "🏛️", "História"], ["sociologia", "👥", "Sociologia"], ["arqueologia", "🗝️", "Arqueologia"],
  ["filosofia", "🧠", "Filosofia"], ["ri", "🌐", "Relações Internacionais"], ["letras", "📖", "Estudos Literários"],
  ["geografia", "🗺️", "Geografia"], ["servico", "🖤", "Serviço Social"], ["antropologia", "🗿", "Antropologia"],
  ["politica", "⚖️", "Ciência Política"],
];

/** Menu "Matéria" no topo: escolhe a matéria exibida nas análises de cada tema. */
export function SubjectMenu() {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState<DisciplineId>("historia");
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);
  const pick = (id: DisciplineId) => {
    setSel(id); setOpen(false);
    window.dispatchEvent(new CustomEvent("chronos:materia", { detail: id }));
  };
  const cur = OPTIONS.find((o) => o[0] === sel)!;
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className="flex items-center gap-2 rounded-sm px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/90 transition hover:bg-accent">
        Matéria <span className="hidden normal-case tracking-normal text-era md:inline">· {cur[2]}</span>
        <ChevronDown className={`h-3.5 w-3.5 text-era transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul className="absolute left-0 top-full z-50 mt-2 w-64 rounded-md border border-era/40 bg-background py-2 shadow-2xl">
          {OPTIONS.map(([id, icon, name]) => (
            <li key={id}>
              <button onClick={() => pick(id)}
                className={`flex w-full gap-3 px-4 py-2 text-left text-sm transition hover:bg-accent ${id === sel ? "text-era" : ""}`}>
                <span>{icon}</span>{name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
