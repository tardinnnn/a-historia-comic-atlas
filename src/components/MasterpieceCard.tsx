import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { DISCIPLINES, type Work } from "@/data/chronos";
import { LENS_ICONS } from "./DisciplineLensPanel";

export function MasterpieceCard({ work, onOpen }: { work: Work; onOpen: () => void }) {
  return (
    <motion.button whileHover={{ y: -4 }} onClick={onOpen}
      className="holo group w-64 shrink-0 rounded-md p-4 text-left">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-era">{work.kind} · {work.year}</p>
      <h3 className="mt-2 font-display text-2xl leading-tight">{work.title}</h3>
      <p className="text-xs text-muted-foreground">{work.author}</p>
      <p className="mt-2 line-clamp-2 text-sm text-foreground/80">{work.summary}</p>
      <span className="mt-3 inline-block font-mono text-[10px] uppercase text-era opacity-70 group-hover:opacity-100">Abrir análise →</span>
    </motion.button>
  );
}

export function MasterpieceModal({ work, onClose }: { work: Work | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {work && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div onClick={(e) => e.stopPropagation()} initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }}
            className="holo max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-md p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-era">{work.kind} · {work.year}</p>
                <h2 className="font-display text-4xl">{work.title}</h2>
                <p className="text-muted-foreground">{work.author}</p>
              </div>
              <button onClick={onClose} aria-label="Fechar" className="text-muted-foreground hover:text-foreground"><X /></button>
            </div>
            <p className="mt-4 text-foreground/90">{work.summary}</p>
            <a href={work.link} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-era hover:underline">
              Ver a obra e a fonte <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {DISCIPLINES.filter((d) => work.analysis[d.id]).map((d) => {
                const Icon = LENS_ICONS[d.id];
                return (
                  <div key={d.id} className="rounded-sm border border-border bg-secondary p-3">
                    <div className="mb-1 flex items-center gap-2 text-era"><Icon className="h-4 w-4" />
                      <span className="font-mono text-[11px] uppercase">{d.name}</span></div>
                    <p className="text-sm">{work.analysis[d.id]}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
