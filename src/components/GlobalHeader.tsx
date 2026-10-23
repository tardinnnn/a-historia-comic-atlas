import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Volume2, VolumeX } from "lucide-react";
import { CHAPTERS } from "@/data/timeline";
import { useSound } from "@/hooks/use-sound";
import { SubjectMenu } from "@/components/SubjectMenu";

export function GlobalHeader() {
  const { sound, toggle } = useSound();
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  const pct = Math.round(progress * 100);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-scrim/85 backdrop-blur-md">
      <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 md:px-6">
        <div className="flex items-center gap-4">
          <Link to="/" hash="topo" className="headline text-lg leading-none md:text-xl">
            <span className="text-mustard">Chronos</span> <span className="text-paper">Imersivo</span>
          </Link>
          <SubjectMenu />
        </div>

        <div ref={ref} className="relative">
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open}
            className="btn-comic flex items-center gap-2 bg-vivid-red px-3 py-1.5 font-condensed text-xs uppercase tracking-[0.15em] text-paper">
            Capítulos <ChevronDown className={`h-3.5 w-3.5 transition ${open ? "rotate-180" : ""}`} />
          </button>
          <AnimatePresence>
            {open && (
              <motion.ul initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                className="absolute left-1/2 top-full z-50 mt-3 w-80 -translate-x-1/2 border-[3px] border-ink bg-background py-2 shadow-[6px_6px_0_0_var(--ink)]">
                {CHAPTERS.map((c) => (
                  <li key={c.id}>
                    <Link to="/" hash={`cap-${c.id}`} onClick={() => setOpen(false)}
                      className="flex gap-3 px-4 py-2 font-condensed text-sm uppercase tracking-wide transition hover:bg-accent">
                      <span className="font-mono text-mustard">{String(c.id).padStart(2, "0")}</span>{c.title}
                    </Link>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-end gap-3">
          <div className="hidden items-center gap-2 sm:flex" aria-label={`Progresso de leitura ${pct}%`}>
            <div className="h-4 w-28 border-2 border-ink bg-secondary"><div className="h-full bg-vivid-red transition-[width] duration-200" style={{ width: `${pct}%` }} /></div>
            <span className="w-9 font-mono text-[11px] text-mustard">{pct}%</span>
          </div>
          <button onClick={toggle} aria-label="Som ambiente"
            className="btn-comic rounded-full bg-card p-2">
            {sound ? <Volume2 className="h-4 w-4 text-mustard" /> : <VolumeX className="h-4 w-4 text-muted-foreground" />}
          </button>
        </div>
      </div>
      <div className="h-1 bg-mustard sm:hidden" style={{ width: `${pct}%` }} />
    </header>
  );
}
