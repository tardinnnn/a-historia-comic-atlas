import { createContext, useContext, useState, type ReactNode } from "react";
import { AlertTriangle, Lightbulb, X } from "lucide-react";
import { ENTITIES, entityById, type Entity, type MythCard, type NomenclatureCard } from "@/data/entities";

const Ctx = createContext<(id: string) => void>(() => {});

const TYPE_LABEL: Record<Entity["type"], string> = {
  person: "Biografia", government: "Governo", party: "Partido", civilization: "Civilização",
  tribe: "Povo", event: "Acontecimento", disaster: "Desastre", biology: "Ficha biológica", text: "Obra e documento",
};

export function EntityProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<Entity | null>(null);
  return (
    <Ctx.Provider value={(id) => setOpen(entityById(id) ?? null)}>
      {children}
      {open && <EntityModal entity={open} onClose={() => setOpen(null)} />}
    </Ctx.Provider>
  );
}

export function InteractiveEntity({ id, children }: { id: string; children: ReactNode }) {
  const openEntity = useContext(Ctx);
  return (
    <button type="button" onClick={() => openEntity(id)}
      className="font-bold underline decoration-2 underline-offset-4 transition-colors hover:text-[var(--vivid-red)]"
      style={{ textDecorationColor: "var(--vivid-red)" }}>
      {children}
    </button>
  );
}

const isLetter = (c?: string) => !!c && /[\p{L}\p{N}]/u.test(c);
let cachedMatches: { id: string; m: string }[] | null = null;
/** Termos de todas as entidades, do mais longo ao mais curto (evita "Tupi" dentro de "Tupiniquins"). */
function matchList() {
  if (!cachedMatches) {
    cachedMatches = ENTITIES.flatMap((e) => e.match.map((m) => ({ id: e.id, m }))).sort((a, b) => b.m.length - a.m.length);
  }
  return cachedMatches;
}

/** Destaca a primeira ocorrência de cada entidade conhecida dentro do texto, só em palavras inteiras. */
export function EntityText({ text }: { text: string }) {
  const hits: { start: number; end: number; id: string }[] = [];
  const done = new Set<string>();
  for (const { id, m } of matchList()) {
    if (done.has(id)) continue;
    let i = text.indexOf(m);
    while (i >= 0) {
      const wordEdge = !isLetter(text[i - 1]) && !isLetter(text[i + m.length]);
      if (wordEdge && !hits.some((h) => i < h.end && i + m.length > h.start)) {
        hits.push({ start: i, end: i + m.length, id }); done.add(id); break;
      }
      i = text.indexOf(m, i + 1);
    }
  }
  hits.sort((a, b) => a.start - b.start);
  const out: ReactNode[] = [];
  let pos = 0;
  hits.forEach((h) => {
    out.push(text.slice(pos, h.start));
    out.push(<InteractiveEntity key={h.start} id={h.id}>{text.slice(h.start, h.end)}</InteractiveEntity>);
    pos = h.end;
  });
  out.push(text.slice(pos));
  return <>{out}</>;
}

function EntityModal({ entity, onClose }: { entity: Entity; onClose: () => void }) {
  const [zoom, setZoom] = useState<Entity["media"][number] | null>(null);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/70 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="mag-page max-h-[88vh] w-full max-w-3xl overflow-y-auto p-6 md:p-8" style={{ background: "var(--paper)" }}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mag-kicker inline-block px-2 py-0.5 text-xs">{TYPE_LABEL[entity.type]}</p>
            <h2 className="mt-2 font-condensed text-4xl font-bold leading-tight">{entity.name}</h2>
          </div>
          <button onClick={onClose} aria-label="Fechar" className="btn-comic p-2"><X className="h-5 w-5" /></button>
        </div>
        <p className="mt-4 text-lg leading-relaxed">{entity.summary}</p>

        {entity.timeline && (
          <ol className="mt-6 space-y-3 border-l-4 border-ink pl-4">
            {entity.timeline.map((t) => (
              <li key={t.label}><p className="font-condensed text-sm font-bold uppercase">{t.label}</p><p>{t.text}</p></li>
            ))}
          </ol>
        )}
        {entity.facts && <ul className="mt-6 space-y-1 text-sm">{entity.facts.map((f) => <li key={f}>▸ {f}</li>)}</ul>}

        <p className="mt-6 font-condensed text-lg font-bold uppercase">Acervo</p>
        <div className="mt-2 grid gap-4 sm:grid-cols-2">
          {entity.media.map((m) => (
            <figure key={m.caption} className="rotate-[-0.5deg] border-2 border-ink bg-paper p-2 text-ink shadow-md">
              <button onClick={() => setZoom(m)} className="block w-full"><img src={m.url} alt={m.caption} loading="lazy" className="aspect-[3/2] w-full object-cover" /></button>
              <figcaption className="mt-2 font-mono text-[11px]">{m.caption}</figcaption>
            </figure>
          ))}
        </div>
        {entity.myth && <div className="mt-6"><MythBusterCard card={{ kind: "myth", myth: "O retrato tradicional mostra como ele era.", fact: entity.myth }} /></div>}
      </div>
      {zoom && (
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-scrim/90 p-6" onClick={(e) => { e.stopPropagation(); setZoom(null); }}>
          <img src={zoom.url} alt={zoom.caption} className="max-h-[80vh] max-w-full border-4 border-paper" />
          <p className="mt-3 max-w-2xl text-center text-sm" style={{ color: "var(--paper)" }}>{zoom.caption}</p>
        </div>
      )}
    </div>
  );
}

export function MythBusterCard({ card }: { card: MythCard }) {
  return (
    <div className="border-2 border-ink" style={{ background: "var(--paper)" }}>
      <div className="flex items-center gap-2 px-3 py-1 font-condensed font-bold uppercase" style={{ background: "var(--vivid-red)", color: "var(--paper)" }}>
        <Lightbulb className="h-4 w-4" /> Mito × Fato
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-2">
        <p><span className="font-condensed font-bold uppercase line-through">Mito:</span> {card.myth}</p>
        <p><span className="font-condensed font-bold uppercase">Fato:</span> {card.fact}</p>
      </div>
    </div>
  );
}

export function NomenclatureCorrectionCard({ card }: { card: NomenclatureCard }) {
  return (
    <div className="border-2 border-ink p-4" style={{ background: "color-mix(in oklab, var(--mustard) 30%, var(--paper))" }}>
      <p className="flex items-center gap-2 font-condensed font-bold uppercase"><AlertTriangle className="h-4 w-4" /> Correção de nome</p>
      <p className="mt-1 text-lg"><span className="line-through">{card.wrong}</span> → <strong>{card.right}</strong></p>
      <p className="mt-1 text-sm">{card.why}</p>
    </div>
  );
}
