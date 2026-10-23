import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react";

export type DockItem = { id: string; chapter: number; label: string; title: string };

export function HistoryTimeline({ items: all = [], activeId = null, onSelect }: { items: DockItem[]; activeId: string | null; onSelect: (id: string) => void }) {
  const chapter: number | null = null;
  const [open, setOpen] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const items = useMemo(() => all.filter(() => chapter === null), [all, chapter]);
  const idx = all.findIndex((e) => e.id === activeId);
  const step = (d: number) => {
    const next = all[Math.max(0, Math.min(all.length - 1, idx + d))];
    if (next) onSelect(next.id);
  };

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
    <nav aria-label="Linha do tempo" className="fixed inset-x-0 bottom-0 z-40 border-t-[3px] border-ink bg-scrim/90 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 px-4 pt-2 md:px-6">
        <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-2 font-condensed text-xs uppercase tracking-[0.2em] text-mustard">
          {open ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          Linha do tempo
        </button>
        <div className="flex shrink-0 items-center gap-1.5">
          <button onClick={() => step(-1)} disabled={idx <= 0} aria-label="Retroceder no tempo"
            className="btn-comic flex items-center gap-1 bg-cobalt px-2.5 py-1 font-condensed text-[11px] uppercase tracking-[0.1em] text-paper disabled:opacity-40">
            <ChevronLeft className="h-4 w-4" /> Anterior
          </button>
          <button onClick={() => step(1)} disabled={idx >= all.length - 1} aria-label="Avançar no tempo"
            className="btn-comic flex items-center gap-1 bg-cobalt px-2.5 py-1 font-condensed text-[11px] uppercase tracking-[0.1em] text-paper disabled:opacity-40">
            Próximo <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <div ref={ref} className="relative flex gap-2 overflow-x-auto px-4 pb-3 pt-2 [scrollbar-width:none] md:px-6">
              {items.map((e) => {
                const on = e.id === activeId;
                return (
                  <button key={e.id} data-dock={e.id} onClick={() => onSelect(e.id)} aria-current={on ? "true" : undefined}
                    className={`flex w-40 shrink-0 flex-col border-2 border-ink px-3 py-2 text-left shadow-[3px_3px_0_0_var(--ink)] transition ${on ? "bg-mustard text-ink" : "bg-card text-foreground hover:bg-accent"}`}>
                    <span className={`font-mono text-[10px] uppercase tracking-wider ${on ? "text-ink/80" : "text-mustard"}`}>{e.label}</span>
                    <span className="mt-0.5 line-clamp-1 font-condensed text-sm uppercase tracking-wide">{e.title}</span>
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
