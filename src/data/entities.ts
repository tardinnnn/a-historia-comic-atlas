export type EntityType = "person" | "government" | "party" | "civilization" | "tribe" | "event" | "disaster" | "biology";

export type EntityMedia = { url: string; caption: string };

export type Entity = {
  id: string;
  type: EntityType;
  name: string;
  /** Termos que, no texto, abrem esta entidade. */
  match: string[];
  summary: string;
  timeline?: { label: string; text: string }[];
  facts?: string[];
  media: EntityMedia[];
  myth?: string;
};

export type MythCard = { kind: "myth"; myth: string; fact: string };
export type NomenclatureCard = { kind: "nomenclature"; wrong: string; right: string; why: string };

export const ENTITIES: Entity[] = [
  {
    id: "tiradentes", type: "person", name: "Joaquim José da Silva Xavier (Tiradentes)",
    match: ["Tiradentes"],
    summary: "Alferes, tropeiro e dentista prático, foi o mais exaltado propagandista da Inconfidência Mineira e o único condenado à morte.",
    timeline: [
      { label: "Antes da vida pública", text: "Atuação como alferes do Regimento dos Dragões, tropeiro, minerador e tirador de dentes." },
      { label: "Atuação marcante", text: "Liderança e propaganda da Inconfidência Mineira (1788–1789)." },
      { label: "Fim da vida", text: "Prisão, julgamento e execução por enforcamento no Rio de Janeiro em 21 de abril de 1792." },
    ],
    facts: ["Seu corpo foi esquartejado e exposto nos caminhos de Minas.", "Foi o réu de menor posição social entre os inconfidentes."],
    media: [
      { url: "https://placehold.co/600x400?text=Senten%C3%A7a", caption: "Certidão de sentença e execução de Tiradentes (Arquivo Nacional) — imagem provisória" },
      { url: "https://placehold.co/600x400?text=Inconfidentes", caption: "Representação artística de época dos Inconfidentes — imagem provisória" },
    ],
    myth: "A imagem de Tiradentes com barbas longas e cabelos compridos foi criada após a Proclamação da República para assemelhá-lo visualmente a Jesus Cristo, já que como alferes e preso ele tinha a barba raspada.",
  },
  {
    id: "inconfidencia-mineira", type: "event", name: "Inconfidência Mineira",
    match: ["Inconfidência Mineira"],
    summary: "Conspiração de 1788–1789 em Vila Rica contra a cobrança de impostos e o domínio português, inspirada no Iluminismo e na independência dos EUA.",
    facts: ["Responsáveis diretos: poetas, padres, militares e ricos devedores da Coroa.", "Denunciada por Joaquim Silvério dos Reis antes de começar.", "Consequência: degredo para a África de vários réus e execução de Tiradentes."],
    media: [{ url: "https://placehold.co/600x400?text=Vila+Rica", caption: "Vila Rica (Ouro Preto) no século XVIII — imagem provisória" }],
  },
  {
    id: "derrama", type: "event", name: "Derrama",
    match: ["Derrama"],
    summary: "Cobrança forçada dos impostos atrasados sobre o ouro, quando a meta de 100 arrobas anuais do quinto não era atingida.",
    facts: ["O quinto correspondia a 20% do ouro extraído.", "O anúncio da derrama seria o sinal para o levante."],
    media: [{ url: "https://placehold.co/600x400?text=Casa+de+Fundi%C3%A7%C3%A3o", caption: "Casa de Fundição e barras de ouro quintadas — imagem provisória" }],
  },
];

/** Blocos especiais por tema (id do tema → cartões). */
export const TOPIC_CARDS: Record<string, (MythCard | NomenclatureCard)[]> = {
  "jr-inconfidencia": [
    { kind: "myth", myth: "Tiradentes tinha barba e cabelos longos, como Cristo.", fact: "Não há retrato feito em vida. A imagem foi construída pela República após 1889; como alferes e preso, ele provavelmente tinha barba e cabeça raspadas." },
  ],
};

export const BRASIL_NOMENCLATURE: NomenclatureCard[] = [
  { kind: "nomenclature", wrong: "Índio", right: "Indígena", why: "“Índio” nasce do erro de Colombo, que pensava estar nas Índias, e apaga a diversidade de mais de 300 povos. “Indígena” significa originário do lugar." },
  { kind: "nomenclature", wrong: "Descobrimento", right: "Chegada / Invasão portuguesa", why: "A terra já era habitada por milhões de pessoas; “descobrimento” adota apenas o ponto de vista europeu." },
];

export const entityById = (id: string) => ENTITIES.find((e) => e.id === id);
