import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react";
import { CHAPTERS } from "@/data/timeline";

export type DockItem = { id: string; chapter: number; label: string; title: string };

export function HistoryTimeline({ items: all = [], activeId = null, onSelect }: { items: DockItem[]; activeId: string | null; onSelect: (id: string) => void }) {
  const [chapter, setChapter] = useState<number | null>(null);
  const [open, setOpen] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const items = useMemo(() => all.filter((e) => chapter === null || e.chapter === chapter), [all, chapter]);
  const idx = all.findIndex((e) => e.id === activeId);
  const step = (d: number) => {
    const next = all[Math.max(0, Math.min(all.length - 1, idx + d))];
    if (next) onSelect(next.id);
  };
  const pills = [{ id: null as number | null, label: "Todos" }, ...CHAPTERS.map((c) => ({ id: c.id as number | null, label: `${c.id}. ${c.title}` }))];

  // mantém o nó ativo visível na doca (só quando a rolagem da página termina, para não interrompê-la)
  const activeRef = useRef(activeId);
  activeRef.current = activeId;
  useEffect(() => {
    const center = () => {
      const box = ref.current; const id = activeRef.current;
      const el = id && box?.querySelector<HTMLElement>(`[data-dock="${id}"]`);
      if (box && el) box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
    };
    let t: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => { clearTimeout(t); t = setTimeout(center, "onscrollend" in window ? 0 : 900); };
    const evt = "onscrollend" in window ? "scrollend" : "scroll";
    window.addEventListener(evt, onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener(evt, onScroll); };
  }, [open]);

  return (
    <nav aria-label="Linha do tempo" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-scrim/70 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 px-4 pt-2 md:px-6">
        <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-era">
          {open ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          Linha do tempo
        </button>
        {open && (
          <div className="flex min-w-0 items-center gap-1">
            <div className="hidden min-w-0 gap-4 overflow-x-auto [scrollbar-width:none] md:flex">
              {pills.map((p) => (
                <button key={String(p.id)} onClick={() => setChapter(p.id)}
                  className={`shrink-0 whitespace-nowrap text-xs transition ${chapter === p.id ? "text-era" : "text-muted-foreground hover:text-foreground"}`}>{p.label}</button>
              ))}
            </div>
          </div>
        )}
        <div className="flex shrink-0 items-center gap-1">
          <button onClick={() => step(-1)} disabled={idx <= 0} aria-label="Retroceder no tempo"
            className="flex items-center gap-1 rounded-sm border border-border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-foreground/90 transition hover:bg-accent disabled:opacity-30">
            <ChevronLeft className="h-4 w-4 text-era" /> Anterior
          </button>
          <button onClick={() => step(1)} disabled={idx >= all.length - 1} aria-label="Avançar no tempo"
            className="flex items-center gap-1 rounded-sm border border-border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-foreground/90 transition hover:bg-accent disabled:opacity-30">
            Próximo <ChevronRight className="h-4 w-4 text-era" />
          </button>
          </div>
        )}
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <div ref={ref} className="relative flex gap-2 overflow-x-auto px-4 pb-3 pt-2 [scrollbar-width:none] md:px-6">
              {items.map((e) => {
                const on = e.id === activeId;
                return (
                  <button key={e.id} data-dock={e.id} onClick={() => onSelect(e.id)} aria-current={on ? "true" : undefined}
                    className={`flex w-40 shrink-0 flex-col rounded-sm border-t-2 px-3 py-2 text-left transition ${on ? "border-era bg-era/15" : "border-border hover:bg-accent"}`}>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-era">{e.label}</span>
                    <span className="mt-0.5 line-clamp-1 text-sm">{e.title}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
