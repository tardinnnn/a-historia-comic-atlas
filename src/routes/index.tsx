import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ERAS, type Work, type SceneFx } from "@/data/chronos";
import { ScenarioBackground } from "@/components/ScenarioBackground";
import { MasterpieceModal } from "@/components/MasterpieceCard";
import { STLViewerModal } from "@/components/STLViewerModal";
import { HistoryTimeline, type DockItem } from "@/components/HistoryTimeline";
import { DriftParticles } from "@/components/ImmersiveFx";
import { TIMELINE, formatYear } from "@/data/timeline";
import { TOPICS, SOURCES } from "@/data/chapter1";
import { CHAPTER_GUIDES } from "@/data/chapter-guides";
import { useSound } from "@/hooks/use-sound";
import { TopicLenses } from "@/components/TopicLenses";
import { DISCIPLINES, type DisciplineId } from "@/data/chronos";
import cap2 from "@/assets/bg-cap2.jpg";
import cap3 from "@/assets/bg-cap3.jpg";
import cap4 from "@/assets/bg-cap4.jpg";
import cap5 from "@/assets/bg-cap5.jpg";
import cap6 from "@/assets/bg-cap6.jpg";

const CHAPTER_SCENE: Record<number, { bg: string; accent: string; fx: SceneFx }> = {
  2: { bg: cap2, accent: "var(--mustard)", fx: { smoke: 6, fog: false, dust: 20 } },
  3: { bg: cap3, accent: "var(--cobalt)", fx: { smoke: 7, fog: true, dust: 10 } },
  4: { bg: cap4, accent: "var(--mustard)", fx: { smoke: 0, fog: true, dust: 15 } },
  5: { bg: cap5, accent: "var(--vivid-red)", fx: { smoke: 14, fog: false, dust: 30 } },
  6: { bg: cap6, accent: "var(--mustard)", fx: { smoke: 8, fog: true, dust: 20 } },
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
        {/* Abertura: capa da revista */}
        <section id="topo" data-topic className="flex min-h-[90vh] scroll-mt-20 flex-col justify-center py-20">
          <p className="ribbon inline-block self-start bg-vivid-red px-6 py-1.5 font-condensed text-xs uppercase tracking-[0.3em] text-paper shadow-[4px_4px_0_0_var(--ink)]">Bem-vindo ao</p>
          <h1 className="headline mt-4 text-6xl leading-none text-paper drop-shadow-[4px_4px_0_var(--ink)] md:text-8xl">Chronos <span className="text-mustard">Imersivo</span></h1>
          <p className="mt-5 max-w-2xl border-l-[6px] border-mustard bg-card/85 p-4 text-lg leading-relaxed text-foreground/90">
            Um estudo de história para ler como uma viagem: das primeiras civilizações à nova ordem mundial, em seis capítulos e mais de cem temas.
          </p>
          <div className="mt-12 grid max-w-3xl gap-x-10 gap-y-6 sm:grid-cols-2">
            {[
              ["Leitura contínua", "Role a página e siga a história do começo ao fim, com textos completos em cada tema."],
              ["Cenários que mudam", "Fundo, cores e som ambiente se transformam conforme o período que você lê."],
              ["Linha do tempo", "No rodapé, veja onde está, pule para qualquer tema ou avance com Anterior e Próximo."],
              ["Troca rápida de capítulo", "O menu Capítulos no topo leva a qualquer capítulo, à sua introdução ou à conclusão."],
              ["Introdução e conclusão", "Cada capítulo abre com uma pergunta-guia e fecha com o que você aprendeu."],
              ["Livros para aprofundar", "Indicações de autores e obras de referência ao fim de cada tema."],
            ].map(([t, d], i) => (
              <div key={t} className="panel p-4">
                <p className="inline-block bg-cobalt px-2 py-0.5 font-mono text-xs text-paper">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="headline mt-2 text-xl leading-tight text-mustard">{t}</h2>
                <p className="mt-2 text-sm leading-relaxed text-foreground/85">{d}</p>
              </div>
            ))}
          </div>
          <button onClick={() => jump("cap-1")} className="btn-comic mt-12 self-start bg-mustard px-6 py-3 font-condensed text-sm uppercase tracking-[0.2em] text-ink">Começar a leitura →</button>
        </section>

        {TIMELINE.length >= 0 && (
          <ChapterSections jump={jump} lensProps={lensProps} />
        )}
      </main>

      <HistoryTimeline items={dock} activeId={activeId} onSelect={jump} />

      <MasterpieceModal work={work} onClose={() => setWork(null)} />
      <STLViewerModal artifact={artifact} onClose={() => setArtifact(null)} />
    </div>
  );
}

type LensProps = { active: Set<DisciplineId>; onToggle: (id: DisciplineId) => void; onAll: (on: boolean) => void };

function ChapterSections({ jump, lensProps }: { jump: (id: string) => void; lensProps: LensProps }) {
  const { setEraId } = { setEraId: (_v: string) => {} };
  void setEraId;
  const CHAPTERS = [1, 2, 3, 4, 5, 6];
  return (
    <>
      {CHAPTERS.map((c) => (
        <section key={c} id={`cap-${c}`} className="scroll-mt-24">
          <header className="flex min-h-[85vh] flex-col justify-center pb-6 pt-24">
            <p className="ribbon inline-block self-start bg-cobalt px-6 py-1.5 font-condensed text-xs uppercase tracking-[0.3em] text-paper shadow-[4px_4px_0_0_var(--ink)]">Capítulo {c} · Introdução</p>
            <h2 className="headline mt-4 text-5xl leading-none text-paper drop-shadow-[4px_4px_0_var(--ink)] md:text-7xl">{chapterTitle(c)}</h2>
            <p className="mt-6 max-w-2xl border-l-[6px] border-mustard bg-card/85 p-4 text-xl leading-relaxed text-foreground/90">{CHAPTER_GUIDES[c]?.intro}</p>
            <p className="panel-paper mt-6 max-w-2xl p-5 font-display text-2xl italic leading-snug">{CHAPTER_GUIDES[c]?.question}</p>
            <p className="mt-8 font-condensed text-[12px] uppercase tracking-[0.25em] text-mustard">Neste capítulo</p>
            <ul className="mt-3 flex max-w-3xl flex-wrap gap-2">
              {chapterTopics(c).map((t) => (
                <li key={t.id}><button onClick={() => jump(t.id)} className="btn-comic bg-card px-3 py-1 font-condensed text-xs uppercase tracking-wide text-foreground hover:bg-accent">{t.title}</button></li>
              ))}
            </ul>
          </header>
          {renderTopics(c, lensProps)}
          <Conclusion id={c} jump={jump} />
        </section>
      ))}
    </>
  );
}

function chapterTitle(c: number): string {
  return ([, "Primeiros Impérios e Civilizações", "O Mundo Antigo", "A Idade Média", "O Mundo em Movimento", "Revoluções e Imperialismo Europeu", "Uma Nova Ordem Mundial"] as const)[c]!;
}

function chapterTopics(c: number): { id: string; title: string }[] {
  if (c === 1) return TOPICS.map((t) => ({ id: t.id, title: t.title }));
  return TIMELINE.filter((e) => e.chapter === c).map((e) => ({ id: e.id, title: e.title }));
}

function renderTopics(c: number, lensProps: LensProps) {
  if (c === 1) {
    return TOPICS.map((t) => (
      <article key={t.id} id={t.id} data-topic className="scroll-mt-24 py-14">
        <p className="inline-block bg-vivid-red px-3 py-1 font-condensed text-xs uppercase tracking-[0.2em] text-paper shadow-[3px_3px_0_0_var(--ink)]">{t.region} · {t.period}</p>
        <h3 className="headline mt-3 text-4xl leading-tight text-paper drop-shadow-[3px_3px_0_var(--ink)] md:text-5xl">{t.title}</h3>
        <p className="mt-4 max-w-3xl border-l-[6px] border-mustard bg-card/85 p-4 text-lg text-foreground/95">{t.intro}</p>
        <div className="mt-8 space-y-5">
          {t.sections.map((s, i) => (
            <div key={s.h} className="panel max-w-[75ch] p-4">
              <h4 className="flex items-baseline gap-3">
                <span className="inline-block bg-mustard px-2 py-0.5 font-mono text-sm text-ink">{String(i + 1).padStart(2, "0")}</span>
                <span className="headline text-xl text-mustard">{s.h}</span>
              </h4>
              <p className="mt-3 text-[1.05rem] leading-[1.85] text-foreground/90">{s.p}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid max-w-3xl gap-5 md:grid-cols-2">
          <div className="panel p-4">
            <p className="font-condensed text-[12px] uppercase tracking-[0.2em] text-mustard">Legado e destaques</p>
            <ul className="mt-3 space-y-2 text-sm text-foreground/90">{t.facts.map((f) => <li key={f}>★ {f}</li>)}</ul>
          </div>
          <div className="panel p-4">
            <p className="font-condensed text-[12px] uppercase tracking-[0.2em] text-mustard">Para aprofundar</p>
            <ul className="mt-3 space-y-2 text-sm text-foreground/90">{t.sources.map((k) => <li key={k}><em>{SOURCES[k]!.book}</em> — {SOURCES[k]!.author}</li>)}</ul>
          </div>
        </div>
        <TopicLenses title={t.title} {...lensProps} />
      </article>
    ));
  }
  return TIMELINE.filter((e) => e.chapter === c).map((e) => (
    <article key={e.id} id={e.id} data-topic className="scroll-mt-24 py-12">
      <p className="inline-block bg-vivid-red px-3 py-1 font-condensed text-xs uppercase tracking-[0.2em] text-paper shadow-[3px_3px_0_0_var(--ink)]">{formatYear(e.year)} · {e.period}</p>
      <h3 className="headline mt-3 text-4xl leading-tight text-paper drop-shadow-[3px_3px_0_var(--ink)]">{e.title}</h3>
      <p className="mt-3 max-w-3xl border-l-[6px] border-mustard bg-card/85 p-4 text-lg text-foreground/95">{e.summary}</p>
      <ul className="mt-6 max-w-[75ch] space-y-4">
        {e.details.map((d, i) => (
          <li key={d} className="panel flex gap-4 p-4 leading-[1.8]">
            <span className="inline-block h-fit shrink-0 bg-cobalt px-2 py-0.5 font-mono text-sm text-paper">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-foreground/90">{d}</span>
          </li>
        ))}
      </ul>
      <TopicLenses title={e.title} {...lensProps} />
    </article>
  ));
}

function Conclusion({ id: c, jump }: { id: number; jump: (id: string) => void }) {
  const g = CHAPTER_GUIDES[c];
  return (
    <div id={`cap-${c}-fim`} className="flex min-h-[80vh] scroll-mt-24 flex-col justify-center py-20">
      <p className="ribbon inline-block self-start bg-vivid-red px-6 py-1.5 font-condensed text-xs uppercase tracking-[0.3em] text-paper shadow-[4px_4px_0_0_var(--ink)]">Capítulo {c} · Conclusão</p>
      <h3 className="headline mt-4 text-4xl leading-tight text-paper drop-shadow-[3px_3px_0_var(--ink)] md:text-6xl">O que você aprendeu</h3>
      <p className="mt-4 max-w-2xl border-l-[6px] border-mustard bg-card/85 p-4 text-lg text-foreground/90">{g?.conclusion}</p>
      <ol className="mt-8 max-w-[75ch] space-y-4">
        {g?.takeaways.map((k, i) => (
          <li key={k} className="panel flex gap-4 p-4 leading-[1.8]">
            <span className="inline-block h-fit shrink-0 bg-mustard px-2 py-0.5 font-mono text-sm text-ink">{String(i + 1).padStart(2, "0")}</span>
            <span>{k}</span>
          </li>
        ))}
      </ol>
      {c < 6 && (
        <button onClick={() => jump(`cap-${c + 1}`)} className="btn-comic mt-10 self-start bg-mustard px-6 py-3 font-condensed text-sm uppercase tracking-[0.2em] text-ink">
          Seguir para o Capítulo {c + 1} →
        </button>
      )}
    </div>
  );
}
