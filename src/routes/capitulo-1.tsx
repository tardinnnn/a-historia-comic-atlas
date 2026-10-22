import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ScenarioBackground } from "@/components/ScenarioBackground";
import { TOPICS, REGIONS, SOURCES } from "@/data/chapter1";

export const Route = createFileRoute("/capitulo-1")({
  head: () => ({
    meta: [
      { title: "Capítulo 1 — Primeiros Impérios e Civilizações | Chronos Imersivo" },
      { name: "description", content: "Estudo completo das primeiras civilizações, de 3500 a.C. a 800 a.C.: Suméria, Egito, Babilônia, Hititas, Assíria, Fenícia, Indo, China, Creta, Micenas, Olmecas e Chavín." },
      { property: "og:title", content: "Primeiros Impérios e Civilizações" },
      { property: "og:description", content: "Role a página e atravesse 13 civilizações antigas com cenários que mudam a cada parte." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Chapter1,
});

function Chapter1() {
  const [activeId, setActiveId] = useState(TOPICS[0]!.id);
  const topic = TOPICS.find((t) => t.id === activeId)!;

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    TOPICS.forEach((t) => { const el = document.getElementById(t.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const progress = (TOPICS.findIndex((t) => t.id === activeId) + 1) / TOPICS.length;

  return (
    <div className="relative min-h-screen font-sans text-foreground" style={{ ["--era" as string]: topic.accent }}>
      <ScenarioBackground scene={{ id: topic.bg, bg: topic.bg, fx: topic.fx }} />
      <div className="fixed left-0 top-0 z-50 h-1 bg-era transition-all duration-700" style={{ width: `${progress * 100}%` }} />

      <header className="sticky top-0 z-40 flex items-center justify-between bg-scrim/60 px-6 py-3 backdrop-blur">
        <Link to="/" className="font-mono text-xs uppercase tracking-[0.3em]"><span className="text-era">Chronos</span> Imersivo</Link>
        <p className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground md:block">{topic.region} · {topic.title}</p>
      </header>

      <div className="mx-auto flex max-w-6xl gap-10 px-6">
        <aside className="sticky top-20 hidden h-[calc(100vh-6rem)] w-56 shrink-0 overflow-y-auto py-8 lg:block">
          {REGIONS.map((r) => (
            <div key={r} className="mb-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-era">{r}</p>
              <ul className="mt-2 space-y-1">
                {TOPICS.filter((t) => t.region === r).map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className={`block border-l-2 pl-2 text-sm transition ${t.id === activeId ? "border-era text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{t.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        <main className="min-w-0 flex-1">
          <section className="flex min-h-[85vh] flex-col justify-center py-16">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-era">Capítulo Um · 3500 a.C. – 800 a.C.</p>
            <h1 className="mt-3 font-display text-6xl leading-none md:text-8xl">Primeiros Impérios e Civilizações</h1>
            <p className="mt-6 max-w-2xl text-lg text-foreground/85">Dos rios da Mesopotâmia às montanhas dos Andes: como a agricultura, a escrita e o poder centralizado deram origem às primeiras cidades e impérios. Role para baixo para atravessar cada civilização.</p>
            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">↓ Role para começar</p>
          </section>

          {TOPICS.map((t, idx) => (
            <article key={t.id} id={t.id} className="scroll-mt-20 py-24">
              {(idx === 0 || TOPICS[idx - 1]!.region !== t.region) && (
                <p className="mb-8 font-display text-3xl text-era">{t.region}</p>
              )}
              <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-15%" }} transition={{ duration: 0.8 }}>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-era">{t.period}</p>
                <h2 className="mt-2 font-display text-5xl leading-tight md:text-6xl">{t.title}</h2>
                <p className="mt-4 max-w-3xl text-lg text-foreground/90">{t.intro}</p>
              </motion.div>

              <div className="mt-10 space-y-6">
                {t.sections.map((s, i) => (
                  <motion.div key={s.h} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 0.6 }}
                    className="holo max-w-3xl rounded-md p-6">
                    <h3 className="flex gap-3 font-display text-2xl"><span className="font-mono text-base text-era">{String(i + 1).padStart(2, "0")}</span>{s.h}</h3>
                    <p className="mt-3 leading-relaxed text-foreground/85">{s.p}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 grid max-w-3xl gap-4 md:grid-cols-2">
                <div className="holo rounded-md p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-era">Legado e destaques</p>
                  <ul className="mt-3 space-y-2 text-sm">{t.facts.map((f) => <li key={f}>• {f}</li>)}</ul>
                </div>
                <div className="holo rounded-md p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-era">Para aprofundar</p>
                  <ul className="mt-3 space-y-2 text-sm">{t.sources.map((k) => <li key={k}><em>{SOURCES[k]!.book}</em> — {SOURCES[k]!.author}</li>)}</ul>
                </div>
              </div>
            </article>
          ))}

          <section className="py-24">
            <div className="holo max-w-3xl rounded-md p-6">
              <h2 className="font-display text-3xl">Bibliografia do capítulo</h2>
              <ul className="mt-4 space-y-2">{Object.values(SOURCES).map((s) => <li key={s.book}><em>{s.book}</em> — {s.author}</li>)}</ul>
            </div>
            <Link to="/" className="holo mt-6 inline-block rounded-sm px-4 py-2 font-mono text-[11px] uppercase">Voltar à linha do tempo</Link>
          </section>
        </main>
      </div>
    </div>
  );
}
