import { motion, AnimatePresence } from "framer-motion";
import {
  Landmark, Users, Shovel, Brain, Globe2, BookOpen, Map, HeartHandshake, Fingerprint, Scale, Building2,
} from "lucide-react";
import { DISCIPLINES, type DisciplineId, type Era } from "@/data/chronos";

export const LENS_ICONS: Record<DisciplineId, typeof Landmark> = {
  historia: Landmark, sociologia: Users, arqueologia: Shovel, filosofia: Brain, ri: Globe2,
  letras: BookOpen, geografia: Map, servico: HeartHandshake, antropologia: Fingerprint,
  politica: Scale, urbana: Building2,
};

type Props = { era: Era; active: Set<DisciplineId>; onToggle: (id: DisciplineId) => void; onAll: (on: boolean) => void };

export function DisciplineLensPanel({ era, active, onToggle, onAll }: Props) {
  return (
    <aside className="holo flex max-h-[calc(100vh-11rem)] w-full flex-col rounded-md lg:w-[380px]">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-era">Lentes disciplinares · {active.size}/11</p>
        <div className="flex gap-2 font-mono text-[10px] uppercase">
          <button onClick={() => onAll(true)} className="text-muted-foreground hover:text-foreground">Todas</button>
          <button onClick={() => onAll(false)} className="text-muted-foreground hover:text-foreground">Nenhuma</button>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 border-b border-border p-3">
        {DISCIPLINES.map((d) => {
          const Icon = LENS_ICONS[d.id];
          const on = active.has(d.id);
          return (
            <button key={d.id} onClick={() => onToggle(d.id)} title={d.focus} aria-pressed={on}
              className={`flex items-center gap-1.5 rounded-sm border px-2 py-1 text-xs transition ${on ? "border-era bg-era/15 text-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>
              <Icon className="h-3.5 w-3.5" /> {d.name}
            </button>
          );
        })}
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto p-3">
        <AnimatePresence initial={false}>
          {DISCIPLINES.filter((d) => active.has(d.id)).map((d) => {
            const Icon = LENS_ICONS[d.id];
            return (
              <motion.div key={era.id + d.id} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                className="rounded-sm border border-border bg-secondary p-3">
                <div className="mb-1 flex items-center gap-2 text-era">
                  <Icon className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase tracking-wider">{d.name}</span>
                </div>
                <p className="text-sm leading-relaxed text-foreground/90">{era.lenses[d.id]}</p>
              </motion.div>
            );
          })}
        </AnimatePresence>
        {active.size === 0 && <p className="p-4 text-center text-sm text-muted-foreground">Ative uma lente para analisar este cenário.</p>}
      </div>
    </aside>
  );
}
