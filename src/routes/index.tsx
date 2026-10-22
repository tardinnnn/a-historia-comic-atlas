import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Box, Layers, Volume2, VolumeX } from "lucide-react";
import { ERAS, DISCIPLINES, type DisciplineId, type Work } from "@/data/chronos";
import { ScenarioBackground } from "@/components/ScenarioBackground";
import { DisciplineLensPanel } from "@/components/DisciplineLensPanel";
import { SubjectNav } from "@/components/SubjectNav";
import { MasterpieceCard, MasterpieceModal } from "@/components/MasterpieceCard";
import { STLViewerModal } from "@/components/STLViewerModal";
import { useAmbient } from "@/hooks/use-ambient";
import { HistoryTimeline } from "@/components/HistoryTimeline";
import { CHAPTERS, formatYear, type TimelineEvent } from "@/data/timeline";
import type { SceneFx } from "@/data/chronos";
import cap1 from "@/assets/bg-cap1.jpg";
import cap2 from "@/assets/bg-cap2.jpg";
import cap3 from "@/assets/bg-cap3.jpg";
import cap4 from "@/assets/bg-cap4.jpg";
import cap5 from "@/assets/bg-cap5.jpg";
import cap6 from "@/assets/bg-1939.jpg";

const CHAPTER_SCENE: Record<number, { bg: string; accent: string; fx: SceneFx }> = {
  1: { bg: cap1, accent: "oklch(0.78 0.11 65)", fx: { smoke: 3, fog: true, dust: 35 } },
  2: { bg: cap2, accent: "oklch(0.8 0.1 80)", fx: { smoke: 6, fog: false, dust: 20 } },
  3: { bg: cap3, accent: "oklch(0.75 0.05 240)", fx: { smoke: 7, fog: true, dust: 10 } },
  4: { bg: cap4, accent: "oklch(0.78 0.09 195)", fx: { smoke: 0, fog: true, dust: 15 } },
  5: { bg: cap5, accent: "oklch(0.72 0.15 50)", fx: { smoke: 14, fog: false, dust: 30 } },
  6: { bg: cap6, accent: "oklch(0.78 0.08 75)", fx: { smoke: 8, fog: true, dust: 20 } },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chronos Imersivo — Estudo histórico multidisciplinar" },
      { name: "description", content: "Estude a Segunda Guerra, o Holocausto e a Semana de 1922 por imersão, com 11 lentes disciplinares e modelos 3D em STL." },
      { property: "og:title", content: "Chronos Imersivo" },
      { property: "og:description", content: "Imersão histórica com 11 áreas do conhecimento, obras centrais e laboratório 3D." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [eraId, setEraId] = useState(ERAS[0]!.id);
  const era = ERAS.find((e) => e.id === eraId)!;
  const [active, setActive] = useState<Set<DisciplineId>>(new Set(["historia", "filosofia", "geografia"]));
  const [showLens, setShowLens] = useState(true);
  const [sound, setSound] = useState(false);
  const [work, setWork] = useState<Work | null>(null);
  const [artifact, setArtifact] = useState<(typeof era.artifacts)[number] | null>(null);
  const [event, setEvent] = useState<TimelineEvent | null>(null);
  useAmbient(sound, event ? 40 + event.chapter * 12 : era.drone);
  const cs = event ? CHAPTER_SCENE[event.chapter]! : null;
  const scene = cs ? { id: event!.id, bg: cs.bg, fx: cs.fx } : { id: era.id, bg: era.bg, fx: era.fx };
  const selectEvent = (e: TimelineEvent) => { setEvent(e); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const toggle = (id: DisciplineId) => setActive((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  return (
    <div className="relative min-h-screen font-sans text-foreground" style={{ ["--era" as string]: cs ? cs.accent : era.accent }}>
      <ScenarioBackground scene={scene} />

      <header className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
        <div className="flex items-center gap-2">
          <SubjectNav current={active} onEnter={(id) => { setActive(new Set([id])); setShowLens(true); setEvent(null); }} />
          <div className="font-mono text-xs uppercase tracking-[0.3em]">
            <span className="text-era">Chronos</span> Imersivo
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          {ERAS.map((e) => (
            <button key={e.id} onClick={() => { setEraId(e.id); setEvent(null); }} title={e.title}
              className={`relative px-2.5 py-1.5 font-mono text-xs transition ${!event && e.id === eraId ? "text-era" : "text-muted-foreground hover:text-foreground"}`}>
              {e.year}
              {!event && e.id === eraId && <motion.span layoutId="era-underline" className="absolute inset-x-2 bottom-0 h-0.5 bg-era" />}
            </button>
          ))}
          <span className="mx-2 h-5 w-px bg-border" />
          <Link to="/capitulo-1" className="px-2.5 py-1.5 font-mono text-[11px] uppercase text-era hover:underline">Cap. 1</Link>
          <button onClick={() => setShowLens((s) => !s)} aria-label="Lentes disciplinares"
            className={`rounded-full p-2 transition hover:bg-accent ${showLens ? "text-era" : "text-muted-foreground"}`}>
            <Layers className="h-4 w-4" />
          </button>
          <button onClick={() => setSound((s) => !s)} aria-label="Som ambiente" className="rounded-full p-2 transition hover:bg-accent">
            {sound ? <Volume2 className="h-4 w-4 text-era" /> : <VolumeX className="h-4 w-4 text-muted-foreground" />}
          </button>
        </div>
      </header>

      <main className="flex flex-col gap-6 px-6 pb-80 lg:flex-row lg:items-start lg:justify-between">
        {event ? (
          <section className="max-w-3xl flex-1 pt-6">
            <AnimatePresence mode="wait">
              <motion.div key={event.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: 0.6 }}>
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-era">Cap. {event.chapter} · {CHAPTERS[event.chapter - 1]!.title} · {formatYear(event.year)}</p>
                <h1 className="mt-2 font-display text-6xl leading-none drop-shadow-lg md:text-8xl">{event.title}</h1>
                <p className="mt-2 font-mono text-sm text-muted-foreground">{event.period}</p>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground/90 drop-shadow">{event.summary}</p>
                <ul className="mt-8 max-w-2xl space-y-4">
                  {event.details.map((d, i) => (
                    <li key={d} className="flex gap-4 leading-relaxed drop-shadow"><span className="font-mono text-sm text-era">{String(i + 1).padStart(2, "0")}</span><span className="text-foreground/90">{d}</span></li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  {event.chapter === 1 && <Link to="/capitulo-1" className="rounded-sm bg-era px-4 py-2 font-mono text-[11px] font-semibold uppercase text-primary-foreground transition hover:brightness-110">Ler o estudo completo do Capítulo 1</Link>}
                  <button onClick={() => setEvent(null)} className="rounded-sm px-4 py-2 font-mono text-[11px] uppercase text-foreground/80 ring-1 ring-foreground/25 transition hover:bg-accent hover:text-foreground">Voltar aos atos</button>
                </div>
              </motion.div>
            </AnimatePresence>
          </section>
        ) : (
          <>
        <section className="max-w-2xl flex-1">
          <AnimatePresence mode="wait">
            <motion.div key={era.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.6 }}>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-era">{era.theme} · Ato {era.year}</p>
              <h1 className="mt-2 font-display text-6xl leading-none md:text-8xl">{era.title}</h1>
              <p className="mt-3 max-w-lg text-lg text-foreground/80">{era.subtitle}</p>
            </motion.div>
          </AnimatePresence>

          <h2 className="mt-12 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Obras e imagens centrais</h2>
          <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
            {era.works.map((w) => <MasterpieceCard key={w.id} work={w} onOpen={() => setWork(w)} />)}
            {era.artifacts.map((a) => (
              <motion.button key={a.id} whileHover={{ y: -4 }} onClick={() => setArtifact(a)} className="holo w-56 shrink-0 rounded-md p-4 text-left">
                <Box className="h-6 w-6 text-era" />
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-era">Artefato 3D · STL</p>
                <h3 className="mt-1 font-display text-xl leading-tight">{a.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{a.note}</p>
              </motion.button>
            ))}
          </div>
        </section>

        <AnimatePresence>
          {showLens && (
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
              <DisciplineLensPanel era={era} active={active} onToggle={toggle}
                onAll={(on) => setActive(new Set(on ? DISCIPLINES.map((d) => d.id) : []))} />
            </motion.div>
          )}
        </AnimatePresence>
          </>
        )}
      </main>

      <HistoryTimeline selectedId={event?.id ?? null} onSelect={selectEvent} />

      <MasterpieceModal work={work} onClose={() => setWork(null)} />
      <STLViewerModal artifact={artifact} onClose={() => setArtifact(null)} />
    </div>
  );
}
