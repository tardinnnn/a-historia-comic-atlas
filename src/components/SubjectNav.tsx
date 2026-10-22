import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { DISCIPLINES, type DisciplineId } from "@/data/chronos";
import { LENS_ICONS } from "@/components/DisciplineLensPanel";

type Props = { current: Set<DisciplineId>; onEnter: (id: DisciplineId) => void };

export function SubjectNav({ current, onEnter }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} aria-label="Abrir matérias" className="rounded-full p-2 transition hover:bg-accent">
        <Menu className="h-5 w-5 text-era" />
      </button>
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-scrim/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.nav aria-label="Matérias" className="holo fixed inset-y-0 left-0 z-50 flex w-72 flex-col"
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }}>
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-era">Matérias</p>
                <button onClick={() => setOpen(false)} aria-label="Fechar" className="rounded-full p-1.5 hover:bg-accent"><X className="h-4 w-4" /></button>
              </div>
              <ul className="flex-1 overflow-y-auto py-2">
                {DISCIPLINES.map((d) => {
                  const Icon = LENS_ICONS[d.id];
                  const on = current.size === 1 && current.has(d.id);
                  return (
                    <li key={d.id}>
                      <button onClick={() => { onEnter(d.id); setOpen(false); }}
                        className={`flex w-full items-start gap-3 border-l-2 px-5 py-3 text-left transition hover:bg-accent ${on ? "border-era text-era" : "border-transparent"}`}>
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-era" />
                        <span>
                          <span className="block font-display text-lg leading-tight">{d.name}</span>
                          <span className="block text-xs text-muted-foreground">{d.focus}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
