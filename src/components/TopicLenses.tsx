import { DISCIPLINES, type DisciplineId } from "@/data/chronos";
import { LENS_ICONS } from "@/components/DisciplineLensPanel";

const VIEW: Record<DisciplineId, (t: string) => string> = {
  historia: (t) => `Situa ${t} na longa duração: quais marcos, rupturas e decisões explicam o período e o que dele chega até nós.`,
  sociologia: (t) => `Observa como ${t} organizava grupos e hierarquias: quem mandava, quem obedecia e quais normas mantinham essa ordem.`,
  arqueologia: (t) => `Lê ${t} pelos vestígios materiais — ruínas, objetos, escritos e sepulturas — e pelo que as escavações revelam ou ainda escondem.`,
  filosofia: (t) => `Pergunta que ideias de justiça, verdade e destino sustentavam ${t}, e que dilemas éticos o período ainda nos propõe.`,
  ri: (t) => `Examina como ${t} se relacionava com seus vizinhos: alianças, guerras, tratados, comércio e disputas de influência.`,
  letras: (t) => `Analisa os textos, mitos e narrativas ligados a ${t}: quem escrevia, para quem e com que intenção de convencer ou lembrar.`,
  geografia: (t) => `Mostra como território, clima, rios e rotas moldaram ${t} e definiram suas fronteiras e estratégias.`,
  servico: (t) => `Investiga como ${t} tratava os mais vulneráveis: redes de amparo, distribuição de recursos e quem ficava de fora.`,
  antropologia: (t) => `Busca o modo de vida em ${t}: rituais, parentesco, crenças e como se definia quem era "nós" e quem era "o outro".`,
  politica: (t) => `Estuda as instituições de ${t}: como o poder era conquistado, legitimado, dividido e contestado.`,
  urbana: (t) => `Lê ${t} a partir de suas cidades e construções: como o espaço era planejado, vigiado e dividido entre grupos.`,
};

type Props = { title: string; active: Set<DisciplineId>; onToggle: (id: DisciplineId) => void; onAll: (on: boolean) => void };

/** Lentes disciplinares no fluxo do texto: botões + análise visível de cada lente ativa, em caixas de legenda de HQ. */
export function TopicLenses({ title, active, onToggle, onAll }: Props) {
  return (
    <div className="mt-10 max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-y-[3px] border-ink bg-vivid-red px-3 py-1.5">
        <p className="font-condensed text-xs uppercase tracking-[0.2em] text-paper">Lentes disciplinares ({active.size}/11)</p>
        <div className="flex gap-2">
          <button onClick={() => onAll(true)} className="border-2 border-ink bg-paper px-2 py-0.5 font-condensed text-[11px] uppercase tracking-wider text-ink shadow-[2px_2px_0_0_var(--ink)] hover:bg-mustard">Todas</button>
          <button onClick={() => onAll(false)} className="border-2 border-ink bg-paper px-2 py-0.5 font-condensed text-[11px] uppercase tracking-wider text-ink shadow-[2px_2px_0_0_var(--ink)] hover:bg-mustard">Nenhuma</button>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {DISCIPLINES.map((d) => {
          const Icon = LENS_ICONS[d.id];
          const on = active.has(d.id);
          return (
            <button key={d.id} onClick={() => onToggle(d.id)} aria-pressed={on}
              className={`flex items-center gap-1.5 border-2 border-ink px-2.5 py-1 font-condensed text-xs uppercase tracking-wide shadow-[2px_2px_0_0_var(--ink)] transition ${on ? "bg-mustard text-ink" : "bg-card text-muted-foreground hover:text-foreground"}`}>
              <Icon className="h-3.5 w-3.5" /> {d.name}
            </button>
          );
        })}
      </div>
      <div className="mt-5 space-y-4">
        {DISCIPLINES.filter((d) => active.has(d.id)).map((d) => (
          <div key={d.id} className="border-2 border-ink bg-card p-4 shadow-[4px_4px_0_0_var(--ink)]">
            <p className="inline-block bg-cobalt px-2 py-0.5 font-condensed text-[11px] uppercase tracking-wider text-paper">{d.name}</p>
            <p className="mt-2 leading-relaxed text-foreground/90">{VIEW[d.id](title)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
