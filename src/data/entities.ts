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
  ...DESCOBRIMENTO_ENTITIES(),
];

function DESCOBRIMENTO_ENTITIES(): Entity[] {
  const ph = (t: string) => `https://placehold.co/600x400?text=${encodeURIComponent(t)}`;
  const missa = { url: ph("Primeira Missa"), caption: "“A Primeira Missa no Brasil” (1860), Victor Meirelles — Museu Nacional de Belas Artes (RJ). Imagem provisória." };
  const carta = { url: ph("Carta de Caminha"), caption: "Manuscrito da Carta de Pero Vaz de Caminha — Arquivo Nacional da Torre do Tombo (Lisboa). Imagem provisória." };
  const atlas = { url: ph("Atlas Miller"), caption: "Atlas Miller (1519), Lopo Homem, Reinéis e Pera — Biblioteca Nacional da França. Imagem provisória." };
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media = [atlas], type: EntityType = "person"): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("cabral", "Pedro Álvares Cabral", ["Pedro Álvares Cabral"], "Fidalgo português que comandou a armada de 13 navios rumo às Índias e chegou ao litoral da Bahia em 22 de abril de 1500.", ["Seguiu a 'volta do mar', manobra planejada para aproveitar ventos do Atlântico.", "Após Porto Seguro, seguiu para Calicute, na Índia."], [missa, carta]),
    p("pinzon", "Vicente Yáñez Pinzón", ["Vicente Yáñez Pinzón", "Pinzón"], "Navegador espanhol, ex-companheiro de Colombo, que tocou o litoral nordeste em janeiro de 1500 e explorou a foz do Amazonas.", ["Chamou o Amazonas de 'Mar Dulce'.", "Pelo Tratado de Tordesilhas, a terra cabia a Portugal."]),
    p("lepe", "Diego de Lepe", ["Diego de Lepe"], "Navegador espanhol que percorreu a costa norte do Brasil pouco depois de Pinzón, no início de 1500.", ["Também não gerou posse espanhola, por causa de Tordesilhas."]),
    p("vasco-da-gama", "Vasco da Gama", ["Vasco da Gama"], "Navegador português que abriu a rota marítima para a Índia contornando a África (1497–1499).", ["Sua rota foi a seguida pela armada de Cabral."]),
    p("vespucio", "Américo Vespúcio", ["Américo Vespúcio"], "Navegador florentino que participou de expedições à costa brasileira (1501–1503) e cujo nome batizou a América.", ["Suas cartas difundiram a ideia de um 'Novo Mundo'."]),
    p("cristovao-jacques", "Cristóvão Jacques", ["Cristóvão Jacques"], "Comandante das expedições guarda-costas portuguesas (1516–1528) contra traficantes franceses de pau-brasil.", ["Simboliza a fase de defesa do litoral antes da colonização."]),
    p("martim-afonso", "Martim Afonso de Sousa", ["Martim Afonso de Sousa"], "Comandante da expedição de 1530 que combateu franceses, explorou o litoral e fundou São Vicente em 1532.", ["Marca o início da colonização efetiva.", "Recebeu depois uma das capitanias hereditárias."]),
    p("caminha", "Pero Vaz de Caminha", ["Pero Vaz de Caminha"], "Escrivão da armada de Cabral, autor da carta ao rei D. Manuel que relata a chegada e o primeiro contato com os nativos.", ["A carta é datada de 1º de maio de 1500.", "Só foi publicada em 1817."], [carta]),
    p("frei-henrique", "Frei Henrique de Coimbra", ["Frei Henrique de Coimbra"], "Franciscano que celebrou a primeira missa em solo brasileiro, em 26 de abril de 1500.", ["Depois foi bispo de Ceuta."], [missa]),
    p("caramuru", "Caramuru (Diogo Álvares Correia)", ["Caramuru"], "Náufrago português que viveu entre os Tupinambás da Bahia e se tornou intermediário entre nativos e europeus.", ["Casou-se com Paraguaçu.", "Ajudou na fundação de Salvador (1549)."]),
    p("joao-ramalho", "João Ramalho", ["João Ramalho"], "Português que viveu entre os Tupiniquins do planalto paulista, aliado do cacique Tibiriçá, e apoiou Martim Afonso.", ["Seus descendentes mestiços foram ancestrais de bandeirantes."]),
    p("paraguacu", "Paraguaçu", ["Paraguaçu"], "Mulher tupinambá, esposa de Caramuru, batizada Catarina; figura central das alianças na Bahia.", ["Teria sido batizada na França, segundo a tradição."]),
    p("tupis", "Tupis", ["Tupi-Guarani", "Tupi"], "Grande tronco linguístico que dominava boa parte do litoral em 1500.", ["Sua língua virou a 'língua geral' dos colonos."], [atlas], "tribe"),
    p("guaranis", "Guaranis", ["Guarani"], "Povos do tronco tupi-guarani do sul do Brasil, Paraguai e Prata.", ["Seguem entre os povos indígenas mais numerosos do Brasil."], [atlas], "tribe"),
    p("tapuias", "Tapuias (Gês)", ["Tapuias", "tapuias"], "Rótulo tupi para 'os outros', povos do interior, majoritariamente de língua Jê.", ["Não era o nome de um povo específico."], [atlas], "tribe"),
    p("aruak", "Nu-Aruaks", ["Aruak"], "Povos do tronco Aruak, sobretudo na Amazônia, ligados a culturas do Caribe e dos Andes.", ["Ribeiro os chama de Nu-Aruak, segundo a etnologia de sua época."], [atlas], "tribe"),
    p("caribas", "Caribas", ["Karib"], "Povos de língua Karib do norte amazônico e do Caribe.", ["Ribeiro os grafa como 'Caribas'."], [atlas], "tribe"),
    p("tupiniquins", "Tupiniquins", ["Tupiniquins", "Tupiniquim"], "Povo tupi do litoral baiano e paulista; os primeiros a encontrar a armada de Cabral.", ["Aliaram-se a João Ramalho em São Vicente."], [missa], "tribe"),
    p("tupinambas", "Tupinambás", ["Tupinambás", "Tupinambá"], "Povo tupi do litoral, descrito por Hans Staden e Jean de Léry.", ["Praticavam a antropofagia ritual."], [atlas], "tribe"),
    p("botocudos", "Botocudos / Aimorés", ["Botocudos", "Aimoré"], "Povos Jê do interior da Bahia e Espírito Santo, assim chamados pelos botoques nos lábios e orelhas.", ["Resistiram fortemente à ocupação portuguesa."], [atlas], "tribe"),
  ];
}

/** Blocos especiais por tema (id do tema → cartões). */
export const TOPIC_CARDS: Record<string, (MythCard | NomenclatureCard)[]> = {
  "jr-inconfidencia": [
    { kind: "myth", myth: "Tiradentes tinha barba e cabelos longos, como Cristo.", fact: "Não há retrato feito em vida. A imagem foi construída pela República após 1889; como alferes e preso, ele provavelmente tinha barba e cabeça raspadas." },
  ],
  "jr-descobrimento": [
    { kind: "myth", myth: "O Brasil foi descoberto em 3 de maio.", fact: "A tradição fixou o dia da Invenção da Santa Cruz, mas a carta de Caminha confirma que a terra foi avistada em 22 de abril de 1500. A diferença não se explica só pela reforma do calendário gregoriano." },
    { kind: "myth", myth: "Cabral chegou por acaso, desviado por tempestades.", fact: "O afastamento da costa africana foi a 'volta do mar', manobra planejada para aproveitar ventos e explorar terras dentro do limite do Tratado de Tordesilhas." },
    { kind: "myth", myth: "Os portugueses foram os primeiros europeus a chegar.", fact: "Pinzón e Diego de Lepe tocaram a costa norte meses antes, no início de 1500; a posse coube a Portugal por causa de Tordesilhas." },
  ],
};

export const BRASIL_NOMENCLATURE: NomenclatureCard[] = [
  { kind: "nomenclature", wrong: "Índio", right: "Indígena", why: "“Índio” nasce do erro de Colombo, que pensava estar nas Índias, e apaga a diversidade de mais de 300 povos. “Indígena” significa originário do lugar." },
  { kind: "nomenclature", wrong: "Descobrimento", right: "Chegada / Invasão portuguesa", why: "A terra já era habitada por milhões de pessoas; “descobrimento” adota apenas o ponto de vista europeu." },
];

export const entityById = (id: string) => ENTITIES.find((e) => e.id === id);
