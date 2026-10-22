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

/** Lentes disciplinares no fluxo do texto: botões + análise visível de cada lente ativa. */
export function TopicLenses({ title, active, onToggle, onAll }: Props) {
  return (
    <div className="mt-10 max-w-3xl border-t border-era/30 pt-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-era">Lentes disciplinares ({active.size}/11)</p>
        <div className="flex gap-2">
          <button onClick={() => onAll(true)} className="rounded-sm border border-era/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-foreground/85 hover:text-foreground">Todas</button>
          <button onClick={() => onAll(false)} className="rounded-sm border border-era/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-foreground/85 hover:text-foreground">Nenhuma</button>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {DISCIPLINES.map((d) => {
          const Icon = LENS_ICONS[d.id];
          const on = active.has(d.id);
          return (
            <button key={d.id} onClick={() => onToggle(d.id)} aria-pressed={on}
              className={`flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs transition ${on ? "border-2 border-era text-era" : "border-border text-muted-foreground hover:text-foreground"}`}>
              <Icon className="h-3.5 w-3.5" /> {d.name}
            </button>
          );
        })}
      </div>
      <div className="mt-5 space-y-4">
        {DISCIPLINES.filter((d) => active.has(d.id)).map((d) => (
          <div key={d.id} className="border-l-2 border-era pl-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-era">{d.name} · {d.focus}</p>
            <p className="mt-1 leading-relaxed text-foreground/85">{VIEW[d.id](title)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
