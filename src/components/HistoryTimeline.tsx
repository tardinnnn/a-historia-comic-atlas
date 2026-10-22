import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { CHAPTERS, TIMELINE, formatYear, type TimelineEvent } from "@/data/timeline";

export function HistoryTimeline() {
  const [chapter, setChapter] = useState<number | null>(null);
  const [open, setOpen] = useState<TimelineEvent | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const items = useMemo(() => TIMELINE.filter((e) => chapter === null || e.chapter === chapter), [chapter]);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 600, behavior: "smooth" });

  return (
    <section className="px-6 pb-36">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-era">Linha do tempo · {items.length} acontecimentos</p>
          <h2 className="font-display text-4xl">História do Mundo em ordem cronológica</h2>
        </div>
        <div className="flex gap-2">
          <button onClick={() => scroll(-1)} aria-label="Voltar" className="holo rounded-sm p-2"><ChevronLeft className="h-4 w-4" /></button>
          <button onClick={() => scroll(1)} aria-label="Avançar" className="holo rounded-sm p-2"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <button onClick={() => setChapter(null)} className={`rounded-sm border px-2 py-1 text-xs ${chapter === null ? "border-era bg-era/15" : "border-border text-muted-foreground"}`}>Todos</button>
        {CHAPTERS.map((c) => (
          <button key={c.id} onClick={() => setChapter(c.id)}
            className={`rounded-sm border px-2 py-1 text-xs ${chapter === c.id ? "border-era bg-era/15" : "border-border text-muted-foreground"}`}>
            {c.id}. {c.title}
          </button>
        ))}
      </div>
      <div ref={ref} className="relative mt-4 overflow-x-auto pb-4">
        <div className="relative flex gap-4 pt-6">
          <div className="pointer-events-none absolute left-0 right-0 top-[11px] h-px bg-era/50" />
          {items.map((e) => (
            <button key={e.id} onClick={() => setOpen(e)} className="relative w-60 shrink-0 text-left">
              <span className="absolute -top-[19px] left-3 h-3 w-3 rounded-full bg-era" />
              <div className="holo h-full rounded-md p-3 transition hover:-translate-y-1">
                <p className="font-mono text-[10px] uppercase tracking-wider text-era">{formatYear(e.year)} · Cap. {e.chapter}</p>
                <h3 className="mt-1 font-display text-lg leading-tight">{e.title}</h3>
                <p className="text-[11px] text-muted-foreground">{e.period}</p>
                <p className="mt-2 line-clamp-3 text-xs text-foreground/80">{e.summary}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div onClick={(ev) => ev.stopPropagation()} initial={{ scale: 0.95 }} animate={{ scale: 1 }}
              className="holo max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-md p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-era">Capítulo {open.chapter} · {CHAPTERS[open.chapter - 1]!.title}</p>
                  <h2 className="font-display text-3xl">{open.title}</h2>
                  <p className="text-muted-foreground">{open.period}</p>
                </div>
                <button onClick={() => setOpen(null)} aria-label="Fechar" className="text-muted-foreground hover:text-foreground"><X /></button>
              </div>
              <p className="mt-4">{open.summary}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-foreground/90">
                {open.details.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
