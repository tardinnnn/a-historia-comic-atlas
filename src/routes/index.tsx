import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Box } from "lucide-react";
import { ERAS, type Work, type SceneFx } from "@/data/chronos";
import { ScenarioBackground } from "@/components/ScenarioBackground";
import { MasterpieceCard, MasterpieceModal } from "@/components/MasterpieceCard";
import { STLViewerModal } from "@/components/STLViewerModal";
import { HistoryTimeline, type DockItem } from "@/components/HistoryTimeline";
import { DriftParticles } from "@/components/ImmersiveFx";
import { CHAPTERS, TIMELINE, formatYear } from "@/data/timeline";
import { TOPICS, SOURCES } from "@/data/chapter1";
import { CHAPTER_GUIDES } from "@/data/chapter-guides";
import { useSound } from "@/hooks/use-sound";
import { TopicLenses } from "@/components/TopicLenses";
import { DISCIPLINES, type DisciplineId } from "@/data/chronos";
import cap2 from "@/assets/bg-cap2.jpg";
import cap3 from "@/assets/bg-cap3.jpg";
import cap4 from "@/assets/bg-cap4.jpg";
import cap5 from "@/assets/bg-cap5.jpg";
import cap6 from "@/assets/bg-1939.jpg";

const CHAPTER_SCENE: Record<number, { bg: string; accent: string; fx: SceneFx }> = {
  2: { bg: cap2, accent: "oklch(0.8 0.1 80)", fx: { smoke: 6, fog: false, dust: 20 } },
  3: { bg: cap3, accent: "oklch(0.75 0.05 240)", fx: { smoke: 7, fog: true, dust: 10 } },
  4: { bg: cap4, accent: "oklch(0.78 0.09 195)", fx: { smoke: 0, fog: true, dust: 15 } },
  5: { bg: cap5, accent: "oklch(0.72 0.15 50)", fx: { smoke: 14, fog: false, dust: 30 } },
  6: { bg: cap6, accent: "oklch(0.78 0.08 75)", fx: { smoke: 8, fog: true, dust: 20 } },
};

type Scene = { bg: string; accent: string; fx: SceneFx; chapter: number };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chronos Imersivo — Estudo histórico multidisciplinar" },
      { name: "description", content: "Leia a história em rolagem contínua: das primeiras civilizações à nova ordem mundial, com textos completos, cenários imersivos e linha do tempo." },
      { property: "og:title", content: "Chronos Imersivo" },
      { property: "og:description", content: "Estudo histórico em rolagem contínua, com cenários que mudam a cada tema." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [eraId, setEraId] = useState(ERAS[0]!.id);
  const era = ERAS.find((e) => e.id === eraId)!;
  const [work, setWork] = useState<Work | null>(null);
  const [artifact, setArtifact] = useState<(typeof era.artifacts)[number] | null>(null);
  const [activeId, setActiveId] = useState<string>("");
  const { setFreq } = useSound();
  const [lenses, setLenses] = useState<Set<DisciplineId>>(() => new Set<DisciplineId>(["historia"]));
  const toggleLens = (id: DisciplineId) => setLenses((p) => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const allLenses = (on: boolean) => setLenses(new Set(on ? DISCIPLINES.map((d) => d.id) : []));
  useEffect(() => {
    const on = (e: Event) => setLenses(new Set([(e as CustomEvent<DisciplineId>).detail]));
    window.addEventListener("chronos:materia", on);
    return () => window.removeEventListener("chronos:materia", on);
  }, []);
  const lensProps = { active: lenses, onToggle: toggleLens, onAll: allLenses };

  const { dock, scenes } = useMemo(() => {
    const dock: DockItem[] = [];
    const scenes: Record<string, Scene> = {};
    TOPICS.forEach((t) => { dock.push({ id: t.id, chapter: 1, label: t.period, title: t.title }); scenes[t.id] = { bg: t.bg, accent: t.accent, fx: t.fx, chapter: 1 }; });
    TIMELINE.filter((e) => e.chapter > 1).forEach((e) => {
      dock.push({ id: e.id, chapter: e.chapter, label: formatYear(e.year), title: e.title });
      scenes[e.id] = { ...CHAPTER_SCENE[e.chapter]!, chapter: e.chapter };
    });
    dock.sort((a, b) => a.chapter - b.chapter);
    return { dock, scenes };
  }, []);

  useEffect(() => {
    const h = decodeURIComponent(window.location.hash.slice(1));
    if (h) setTimeout(() => document.getElementById(h)?.scrollIntoView({ block: "start" }), 50);
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    document.querySelectorAll("[data-topic]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);


  const sc = scenes[activeId];
  useEffect(() => { setFreq(sc ? 40 + sc.chapter * 12 : era.drone); }, [sc, era.drone, setFreq]);

  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const scene = sc ? { id: activeId, bg: sc.bg, fx: sc.fx } : { id: era.id, bg: era.bg, fx: era.fx };

  return (
    <div className="relative min-h-screen font-sans text-foreground" style={{ ["--era" as string]: sc ? sc.accent : era.accent }}>
      <ScenarioBackground scene={scene} />
      <DriftParticles />

      <main className="relative z-[2] mx-auto max-w-4xl px-6 pb-48">
        {/* Abertura: atos de 1939–1945 / 1922 */}
        <section id="topo" data-topic className="flex min-h-[90vh] scroll-mt-20 flex-col justify-center py-20">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-era">Bem-vindo ao</p>
          <h1 className="mt-2 font-display text-6xl leading-none md:text-8xl">Chronos Imersivo</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/80">
            Um estudo de história para ler como uma viagem: das primeiras civilizações à nova ordem mundial, em seis capítulos e mais de cem temas.
          </p>
          <div className="mt-12 grid max-w-3xl gap-x-10 gap-y-8 sm:grid-cols-2">
            {[
              ["Leitura contínua", "Role a página e siga a história do começo ao fim, com textos completos em cada tema."],
              ["Cenários que mudam", "Fundo, cores e som ambiente se transformam conforme o período que você lê."],
              ["Linha do tempo", "No rodapé, veja onde está, pule para qualquer tema ou avance com Anterior e Próximo."],
              ["Troca rápida de capítulo", "A barra fixa à esquerda leva a qualquer capítulo, à sua introdução ou à conclusão."],
              ["Introdução e conclusão", "Cada capítulo abre com uma pergunta-guia e fecha com o que você aprendeu."],
              ["Livros para aprofundar", "Indicações de autores e obras de referência ao fim de cada tema."],
            ].map(([t, d], i) => (
              <div key={t} className="border-l border-era/40 pl-5">
                <p className="font-mono text-xs text-era">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-1 font-display text-2xl leading-tight">{t}</h2>
                <p className="mt-2 text-sm leading-relaxed text-foreground/75">{d}</p>
              </div>
            ))}
          </div>
          <button onClick={() => jump("cap-1")} className="mt-12 self-start rounded-md bg-era px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-background">Começar a leitura →</button>
        </section>

        {CHAPTERS.map((c) => (
          <section key={c.id} id={`cap-${c.id}`} className="scroll-mt-20">
            <header className="flex min-h-[90vh] flex-col justify-center pb-6 pt-24">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-era">Capítulo {c.id} · Introdução</p>
              <h2 className="mt-2 font-display text-5xl leading-none md:text-7xl">{c.title}</h2>
              <p className="mt-6 max-w-2xl text-xl leading-relaxed text-foreground/85">{CHAPTER_GUIDES[c.id]?.intro}</p>
              <p className="mt-6 max-w-2xl border-l-2 border-era pl-4 font-display text-2xl italic">{CHAPTER_GUIDES[c.id]?.question}</p>
              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-era">Neste capítulo</p>
              <ul className="mt-3 flex max-w-3xl flex-wrap gap-x-5 gap-y-1 text-sm text-foreground/75">
                {(c.id === 1 ? TOPICS.map((t) => ({ id: t.id, title: t.title })) : TIMELINE.filter((e) => e.chapter === c.id)).map((t) => (
                  <li key={t.id}><button onClick={() => jump(t.id)} className="hover:text-era">{t.title}</button></li>
                ))}
              </ul>
            </header>

            {c.id === 1
              ? TOPICS.map((t) => (
                  <article key={t.id} id={t.id} data-topic className="scroll-mt-20 py-16">
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-era">{t.region} · {t.period}</p>
                    <h3 className="mt-2 font-display text-4xl leading-tight md:text-5xl">{t.title}</h3>
                    <p className="mt-4 max-w-3xl text-lg text-foreground/90">{t.intro}</p>
                    <div className="mt-8 space-y-6">
                      {t.sections.map((s, i) => (
                        <div key={s.h} className="max-w-[75ch] border-l border-era/40 py-1 pl-6">
                          <h4 className="flex gap-3 font-display text-2xl"><span className="font-mono text-base text-era">{String(i + 1).padStart(2, "0")}</span>{s.h}</h4>
                          <p className="mt-3 text-[1.05rem] leading-[1.85] text-foreground/85">{s.p}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 grid max-w-3xl gap-6 md:grid-cols-2">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-era">Legado e destaques</p>
                        <ul className="mt-3 space-y-2 text-sm">{t.facts.map((f) => <li key={f}>• {f}</li>)}</ul>
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-era">Para aprofundar</p>
                        <ul className="mt-3 space-y-2 text-sm">{t.sources.map((k) => <li key={k}><em>{SOURCES[k]!.book}</em> — {SOURCES[k]!.author}</li>)}</ul>
                      </div>
                    </div>
                    <TopicLenses title={t.title} {...lensProps} />
                  </article>
                ))
              : TIMELINE.filter((e) => e.chapter === c.id).map((e) => (
                  <article key={e.id} id={e.id} data-topic className="scroll-mt-20 py-12">
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-era">{formatYear(e.year)} · {e.period}</p>
                    <h3 className="mt-2 font-display text-4xl leading-tight">{e.title}</h3>
                    <p className="mt-3 max-w-3xl text-lg text-foreground/90">{e.summary}</p>
                    <ul className="mt-6 max-w-[75ch] space-y-4 border-l border-era/40 pl-6">
                      {e.details.map((d, i) => (
                        <li key={d} className="flex gap-4 leading-[1.8]"><span className="font-mono text-sm text-era">{String(i + 1).padStart(2, "0")}</span><span className="text-foreground/85">{d}</span></li>
                      ))}
                    </ul>
                    <TopicLenses title={e.title} {...lensProps} />
                  </article>
                ))}
            <div id={`cap-${c.id}-fim`} className="flex min-h-[80vh] scroll-mt-20 flex-col justify-center py-20">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-era">Capítulo {c.id} · Conclusão</p>
              <h3 className="mt-2 font-display text-4xl leading-tight md:text-6xl">O que você aprendeu</h3>
              <p className="mt-4 max-w-2xl text-lg text-foreground/85">{CHAPTER_GUIDES[c.id]?.conclusion}</p>
              <ol className="mt-8 max-w-[75ch] space-y-4 border-l border-era/40 pl-6">
                {CHAPTER_GUIDES[c.id]?.takeaways.map((k, i) => (
                  <li key={k} className="flex gap-4 leading-[1.8]"><span className="font-mono text-sm text-era">{String(i + 1).padStart(2, "0")}</span><span>{k}</span></li>
                ))}
              </ol>
              {c.id < CHAPTERS.length && (
                <button onClick={() => jump(`cap-${c.id + 1}`)} className="mt-10 self-start rounded-md bg-era px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-background">
                  Seguir para o Capítulo {c.id + 1} →
                </button>
              )}
            </div>
          </section>
        ))}
      </main>

      <HistoryTimeline items={dock} activeId={activeId} onSelect={jump} />

      <MasterpieceModal work={work} onClose={() => setWork(null)} />
      <STLViewerModal artifact={artifact} onClose={() => setArtifact(null)} />
    </div>
  );
}
