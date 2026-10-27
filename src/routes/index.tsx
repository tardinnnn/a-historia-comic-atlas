import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ERAS, type Work, type SceneFx } from "@/data/chronos";
import { ScenarioBackground } from "@/components/ScenarioBackground";
import { MasterpieceModal } from "@/components/MasterpieceCard";
import { STLViewerModal } from "@/components/STLViewerModal";
import { HistoryTimeline, type DockItem } from "@/components/HistoryTimeline";
import { DriftParticles } from "@/components/ImmersiveFx";
import { TIMELINE, CHAPTERS as ERA_LIST, eraOf, formatYear } from "@/data/timeline";
import { ANTIGA_TOPICS as TOPICS, ANTIGA_SOURCES as SOURCES } from "@/data/chapter-antiga";
import { PRE_TOPICS, PRE_SOURCES } from "@/data/chapter0";
import { MEDIA_TOPICS, MEDIA_SOURCES } from "@/data/chapter-media";
import { MODERNA_TOPICS, MODERNA_SOURCES } from "@/data/chapter-moderna";
import { CONTEMP_TOPICS, CONTEMP_SOURCES } from "@/data/chapter-contemporanea";
import { BRASIL_TOPICS, BRASIL_SOURCES } from "@/data/chapter-brasil";
import { EntityProvider, EntityText, MythBusterCard, NomenclatureCorrectionCard } from "@/components/EntityText";
import { TOPIC_CARDS, BRASIL_NOMENCLATURE } from "@/data/entities";
import { CHAPTER_GUIDES } from "@/data/chapter-guides";
import { useSound } from "@/hooks/use-sound";
import { DISCIPLINES, type DisciplineId } from "@/data/chronos";
import cap1 from "@/assets/bg-cap1.jpg";
import cap2 from "@/assets/bg-cap2.jpg";
import cap3 from "@/assets/bg-cap3.jpg";
import cap4 from "@/assets/bg-cap4.jpg";
import cap5 from "@/assets/bg-cap5.jpg";
import cap6 from "@/assets/bg-cap6.jpg";

const CHAPTER_SCENE: Record<number, { bg: string; accent: string; fx: SceneFx }> = {
  0: { bg: cap1, accent: "var(--vivid-red)", fx: { smoke: 4, fog: true, dust: 25 } },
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
  const [eraId] = useState(ERAS[0]!.id);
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
    PRE_TOPICS.forEach((t) => { dock.push({ id: t.id, chapter: eraOf(0), label: t.period, title: t.title }); scenes[t.id] = { bg: t.bg, accent: t.accent, fx: t.fx, chapter: 0 }; });
    BRASIL_TOPICS.forEach((t) => { dock.push({ id: t.id, chapter: eraOf(7), label: t.period, title: t.title }); scenes[t.id] = { bg: t.bg, accent: t.accent, fx: t.fx, chapter: 7 }; });
    CONTEMP_TOPICS.forEach((t) => { dock.push({ id: t.id, chapter: eraOf(5), label: t.period, title: t.title }); scenes[t.id] = { bg: t.bg, accent: t.accent, fx: t.fx, chapter: 5 }; });
    MODERNA_TOPICS.forEach((t) => { dock.push({ id: t.id, chapter: eraOf(4), label: t.period, title: t.title }); scenes[t.id] = { bg: t.bg, accent: t.accent, fx: t.fx, chapter: 4 }; });
    MEDIA_TOPICS.forEach((t) => { dock.push({ id: t.id, chapter: eraOf(3), label: t.period, title: t.title }); scenes[t.id] = { bg: t.bg, accent: t.accent, fx: t.fx, chapter: 3 }; });
    TOPICS.forEach((t) => { dock.push({ id: t.id, chapter: eraOf(1), label: t.period, title: t.title }); scenes[t.id] = { bg: t.bg, accent: t.accent, fx: t.fx, chapter: 1 }; });
    TIMELINE.filter((e) => e.chapter > 7).forEach((e) => {
      dock.push({ id: e.id, chapter: eraOf(e.chapter), label: formatYear(e.year), title: e.title });
      scenes[e.id] = { ...CHAPTER_SCENE[e.chapter]!, chapter: e.chapter };
    });
    dock.sort((a, b) => a.chapter - b.chapter);
    return { dock, scenes };
  }, []);

  useEffect(() => {
    const h = decodeURIComponent(window.location.hash.slice(1));
    if (h) setTimeout(() => document.getElementById(h)?.scrollIntoView({ block: "start" }), 50);
    // O fundo troca assim que o tema entra na tela: ativo = último tema cujo topo já passou de 75% da altura da janela.
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-topic]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.75;
      let cur = els[0]?.id ?? "";
      for (const el of els) { if (el.getBoundingClientRect().top <= line) cur = el.id; else break; }
      setActiveId(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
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
            Um estudo de história para ler como uma viagem: das primeiras civilizações à nova ordem mundial, em cinco grandes eras — da Pré-História à Idade Contemporânea —, mais um capítulo de História do Brasil e mais de cem temas.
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

        <ChapterSections jump={jump} lensProps={lensProps} />
      </main>

      <HistoryTimeline items={dock} activeId={activeId} onSelect={jump} />

      <MasterpieceModal work={work} onClose={() => setWork(null)} />
      <STLViewerModal artifact={artifact} onClose={() => setArtifact(null)} />
    </div>
  );
}

type LensProps = { active: Set<DisciplineId>; onToggle: (id: DisciplineId) => void; onAll: (on: boolean) => void };

const ERA_INTRO: Record<number, { intro: string; question: string }> = {
  1: { intro: "Milhões de anos antes da escrita, nossos ancestrais aprenderam a fazer ferramentas, dominar o fogo, plantar e criar animais.", question: "Como um grupo de caçadores nômades virou a humanidade que constrói cidades?" },
  2: { intro: "Com a escrita nascem as primeiras civilizações: impérios no Oriente, cidades gregas e o poder de Roma.", question: "O que os povos antigos inventaram que ainda usamos hoje?" },
  3: { intro: "Da queda de Roma às grandes navegações: reinos, igrejas, califados e impérios que redesenharam o mundo.", question: "A Idade Média foi mesmo a 'Idade das Trevas'?" },
  4: { intro: "Navegações, Renascimento, reformas religiosas e impérios coloniais colocam o mundo inteiro em contato.", question: "Como o encontro entre continentes mudou a vida de todos?" },
  6: { intro: "Dos povos originários aos dias de hoje: colônia, império, repúblicas, ditaduras e democracia na formação do Brasil.", question: "Como o passado explica o Brasil de hoje?" },
  5: { intro: "Das revoluções do século XVIII às guerras mundiais e ao mundo globalizado de hoje.", question: "Como chegamos ao mundo em que vivemos agora?" },
};

function ChapterSections({ jump, lensProps }: { jump: (id: string) => void; lensProps: LensProps }) {
  return (
    <>
      {ERA_LIST.map((era) => (
        <section key={era.id} id={`cap-${era.id}`} className="scroll-mt-24">
          <header className="flex min-h-[85vh] flex-col justify-center pb-6 pt-24">
            <div className="mag-page p-6 md:p-10">
              <h2 className="mag-bar headline -mr-6 px-6 py-2 text-3xl leading-none md:-mr-10 md:text-5xl">{era.id}. {era.title}</h2>
              <p className="mt-6 text-lg font-semibold leading-relaxed">{ERA_INTRO[era.id]?.intro}</p>
              <p className="mt-4 border-l-[6px] border-vivid-red pl-4 font-condensed text-2xl font-bold uppercase leading-snug">{ERA_INTRO[era.id]?.question}</p>
              <p className="mt-8 font-condensed text-sm font-bold uppercase tracking-[0.2em] text-vivid-red">Neste capítulo</p>
              <ol className="mt-2 space-y-1">
                {era.parts.flatMap(chapterTopics).map((t, i) => (
                  <li key={t.id}>
                    <button onClick={() => jump(t.id)} className="flex items-baseline gap-3 text-left hover:text-vivid-red">
                      <span className="headline w-10 shrink-0 text-right text-xl">{i + 1}.</span>
                      <span className="font-condensed text-lg font-semibold">{t.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </header>
          {era.parts.map((p) => renderTopics(p, lensProps))}
          <div id={`cap-${era.id}-fim`} className="scroll-mt-24">
            {era.parts.filter((p) => CHAPTER_GUIDES[p]).map((p) => <Conclusion key={p} id={p} era={era.id} jump={jump} />)}
          </div>
        </section>
      ))}
    </>
  );
}

function chapterTopics(c: number): { id: string; title: string }[] {
  if (c === 7) return BRASIL_TOPICS.map((t) => ({ id: t.id, title: t.title }));
  if (c === 5) return CONTEMP_TOPICS.map((t) => ({ id: t.id, title: t.title }));
  if (c === 4) return MODERNA_TOPICS.map((t) => ({ id: t.id, title: t.title }));
  if (c === 3) return MEDIA_TOPICS.map((t) => ({ id: t.id, title: t.title }));
  if (c === 0) return PRE_TOPICS.map((t) => ({ id: t.id, title: t.title }));
  if (c === 1) return TOPICS.map((t) => ({ id: t.id, title: t.title }));
  return TIMELINE.filter((e) => e.chapter === c).map((e) => ({ id: e.id, title: e.title }));
}

function renderTopics(c: number, lensProps: LensProps) {
  if (c <= 5 || c === 7) {
    const list = c === 0 ? PRE_TOPICS : c === 3 ? MEDIA_TOPICS : c === 4 ? MODERNA_TOPICS : c === 5 ? CONTEMP_TOPICS : c === 7 ? BRASIL_TOPICS : TOPICS;
    const src = c === 0 ? PRE_SOURCES : c === 3 ? MEDIA_SOURCES : c === 4 ? MODERNA_SOURCES : c === 5 ? CONTEMP_SOURCES : c === 7 ? BRASIL_SOURCES : SOURCES;
    return <EntityProvider>{list.map((t, ti) => (
      <article key={t.id} id={t.id} data-topic className="scroll-mt-24 py-10">
        <div className="mag-page p-6 md:p-10">
          <p className="mag-kicker inline-block px-2 py-0.5 text-xs">{t.region} · {t.period}</p>
          <h3 className="mt-2 font-condensed text-4xl font-bold leading-[1.05] md:text-6xl">{t.title}</h3>
          <p className="mt-4 text-lg font-semibold leading-relaxed">{t.intro}</p>
          <div className="mt-8 gap-8 md:columns-2">
            {t.sections.map((s) => (
              <div key={s.h} className="mb-6 break-inside-avoid">
                <h4 className="font-condensed text-2xl font-bold uppercase leading-tight" style={{ color: "color-mix(in oklab, var(--era) 55%, var(--ink))" }}>{s.h}</h4>
                <p className="mt-2 text-[1rem] leading-[1.7]"><EntityText text={s.p} /></p>
              </div>
            ))}
          </div>
          {(TOPIC_CARDS[t.id] || (c === 7 && ti === 0)) && (
            <div className="mb-6 grid gap-4 md:grid-cols-2">
              {c === 7 && ti === 0 && BRASIL_NOMENCLATURE.map((n) => <NomenclatureCorrectionCard key={n.wrong} card={n} />)}
              {TOPIC_CARDS[t.id]?.map((k, i) => k.kind === "myth" ? <MythBusterCard key={i} card={k} /> : <NomenclatureCorrectionCard key={i} card={k} />)}
            </div>
          )}
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            <div className="border-2 border-ink p-4" style={{ background: "color-mix(in oklab, var(--era) 22%, var(--paper))" }}>
              <p className="font-condensed text-lg font-bold uppercase">Legado e destaques</p>
              <ul className="mt-2 space-y-2 text-sm">{t.facts.map((f) => <li key={f}>▸ {f}</li>)}</ul>
            </div>
            <div className="border-2 border-ink p-4">
              <p className="font-condensed text-lg font-bold uppercase">Para aprofundar</p>
              <ul className="mt-2 space-y-2 text-sm">{t.sources.map((k) => <li key={k}><em>{src[k]!.book}</em> — {src[k]!.author}</li>)}</ul>
            </div>
          </div>
        </div>
      </article>
    ))}</EntityProvider>;
  }
  return TIMELINE.filter((e) => e.chapter === c).map((e) => (
    <article key={e.id} id={e.id} data-topic className="scroll-mt-24 py-10">
      <div className="mag-page p-6 md:p-10">
        <p className="mag-kicker inline-block px-2 py-0.5 text-xs">{formatYear(e.year)} · {e.period}</p>
        <h3 className="mt-2 font-condensed text-4xl font-bold leading-[1.05] md:text-5xl">{e.title}</h3>
        <p className="mt-4 text-lg font-semibold leading-relaxed">{e.summary}</p>
        <div className="mt-6 gap-8 md:columns-2">
          {e.details.map((d, i) => (
            <p key={d} className="mb-4 break-inside-avoid leading-[1.7]">
              <span className="headline mr-2 text-vivid-red">{i + 1}.</span>{d}
            </p>
          ))}
        </div>
      </div>
    </article>
  ));
}

function Conclusion({ id: c, era, jump }: { id: number; era: number; jump: (id: string) => void }) {
  const g = CHAPTER_GUIDES[c];
  return (
    <div className="flex min-h-[80vh] flex-col justify-center py-20">
      <p className="ribbon inline-block self-start bg-vivid-red px-6 py-1.5 font-condensed text-xs uppercase tracking-[0.3em] text-paper shadow-[4px_4px_0_0_var(--ink)]">Capítulo {era} · Conclusão</p>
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
      {era < ERA_LIST.length && ERA_LIST[era - 1]!.parts.at(-1) === c && (
        <button onClick={() => jump(`cap-${era + 1}`)} className="btn-comic mt-10 self-start bg-mustard px-6 py-3 font-condensed text-sm uppercase tracking-[0.2em] text-ink">
          Seguir para {ERA_LIST[era]!.title} →
        </button>
      )}
    </div>
  );
}
