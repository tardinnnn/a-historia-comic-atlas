import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react";
import { CHAPTERS, TIMELINE, formatYear, type TimelineEvent } from "@/data/timeline";

export function HistoryTimeline({ selectedId, onSelect }: { selectedId: string | null; onSelect: (e: TimelineEvent) => void }) {
  const [chapter, setChapter] = useState<number | null>(null);
  const [open, setOpen] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const items = useMemo(() => TIMELINE.filter((e) => chapter === null || e.chapter === chapter), [chapter]);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 560, behavior: "smooth" });
  const pills = [{ id: null as number | null, label: "Todos" }, ...CHAPTERS.map((c) => ({ id: c.id as number | null, label: `${c.id}. ${c.title}` }))];

  return (
    <section className="fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-scrim via-scrim/85 to-transparent pt-10 backdrop-blur-[2px]">
      <div className="flex items-center justify-between gap-3 px-6">
        <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-era">
          {open ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          Linha do tempo · {items.length}
        </button>
        {open && (
          <div className="flex gap-1">
            <button onClick={() => scroll(-1)} aria-label="Voltar" className="rounded-full p-2 text-muted-foreground transition hover:bg-accent hover:text-foreground"><ChevronLeft className="h-4 w-4" /></button>
            <button onClick={() => scroll(1)} aria-label="Avançar" className="rounded-full p-2 text-muted-foreground transition hover:bg-accent hover:text-foreground"><ChevronRight className="h-4 w-4" /></button>
          </div>
        )}
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
            <div className="mt-2 flex gap-5 overflow-x-auto px-6 [scrollbar-width:none]">
              {pills.map((p) => (
                <button key={String(p.id)} onClick={() => setChapter(p.id)}
                  className={`relative shrink-0 whitespace-nowrap pb-2 text-xs transition ${chapter === p.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                  {p.label}
                  {chapter === p.id && <motion.span layoutId="pill-underline" className="absolute inset-x-0 bottom-0 h-0.5 bg-era" />}
                </button>
              ))}
            </div>
            <div ref={ref}
              onPointerDown={(e) => { drag.current = { x: e.clientX, left: ref.current!.scrollLeft, moved: false }; }}
              onPointerMove={(e) => { const d = drag.current; if (!d || !ref.current) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 4) d.moved = true; ref.current.scrollLeft = d.left - dx; }}
              onPointerUp={() => { setTimeout(() => (drag.current = null), 0); }}
              onPointerLeave={() => (drag.current = null)}
              className="flex cursor-grab gap-4 overflow-x-auto px-6 pb-5 pt-3 select-none [scrollbar-width:none] active:cursor-grabbing">
              {items.map((e) => (
                <motion.button key={e.id} layout whileHover={{ y: -4 }}
                  onClick={() => { if (!drag.current?.moved) onSelect(e); }}
                  className={`flex h-36 w-60 shrink-0 flex-col rounded-md bg-card/40 p-4 text-left backdrop-blur-md transition ${selectedId === e.id ? "bg-era/15 shadow-[inset_0_-2px_0_var(--era)]" : "hover:bg-card/70"}`}>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-era">{formatYear(e.year)}</p>
                  <h3 className="mt-1 line-clamp-2 font-display text-xl font-bold leading-tight">{e.title}</h3>
                  <p className="mt-auto line-clamp-2 text-xs text-muted-foreground">{e.summary}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
