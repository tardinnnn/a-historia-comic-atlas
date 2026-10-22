import bg1939 from "@/assets/bg-1939.jpg";
import bg1941 from "@/assets/bg-1941.jpg";
import bg1943 from "@/assets/bg-1943.jpg";
import bg1945 from "@/assets/bg-1945.jpg";
import bg1922 from "@/assets/bg-1922.jpg";

export type DisciplineId =
  | "historia" | "sociologia" | "arqueologia" | "filosofia" | "ri" | "letras"
  | "geografia" | "servico" | "antropologia" | "politica" | "urbana";

export const DISCIPLINES: { id: DisciplineId; name: string; focus: string }[] = [
  { id: "historia", name: "História", focus: "Macro-narrativa, marcos e decretos" },
  { id: "sociologia", name: "Sociologia", focus: "Conformismo, estratificação e coerção" },
  { id: "arqueologia", name: "Arqueologia", focus: "Vestígios materiais e escavações" },
  { id: "filosofia", name: "Filosofia", focus: "Ética, razão instrumental, banalidade do mal" },
  { id: "ri", name: "Relações Internacionais", focus: "Diplomacia e tratados" },
  { id: "letras", name: "Estudos Literários", focus: "Propaganda e testemunho" },
  { id: "geografia", name: "Geografia", focus: "Geopolítica e cartografia" },
  { id: "servico", name: "Serviço Social", focus: "Políticas públicas e redes de assistência" },
  { id: "antropologia", name: "Antropologia", focus: "Alteridade e exclusão" },
  { id: "politica", name: "Ciência Política", focus: "Instituições e poder" },
  { id: "urbana", name: "Geografia Urbana", focus: "Arquitetura de controle e zoneamento" },
];

export type SceneFx = { smoke: number; fog: boolean; dust: number };

export type ArtifactShape = "capsule" | "urn" | "block" | "sculpture";

export type Work = {
  id: string;
  title: string;
  author: string;
  year: string;
  kind: string;
  summary: string;
  link: string;
  analysis: Partial<Record<DisciplineId, string>>;
};

export type Era = {
  id: string;
  year: string;
  theme: string;
  title: string;
  subtitle: string;
  bg: string;
  accent: string;
  drone: number; // ambient base frequency (Hz)
  fx: SceneFx;
  lenses: Record<DisciplineId, string>;
  works: Work[];
  artifacts: { id: string; name: string; shape: ArtifactShape; note: string }[];
};

const W = "https://pt.wikipedia.org/wiki/";

export const ERAS: Era[] = [
  {
    id: "1939", year: "1939", theme: "Segunda Guerra", title: "Início da Guerra",
    subtitle: "Invasão da Polônia e colapso da ordem europeia",
    bg: bg1939, accent: "oklch(0.78 0.08 75)", drone: 55, fx: { smoke: 8, fog: true, dust: 20 },
    lenses: {
      historia: "1º de setembro: a Alemanha invade a Polônia; Reino Unido e França declaram guerra dois dias depois.",
      sociologia: "Anos de propaganda produziram conformismo; a dissidência já fora reprimida pela Gestapo.",
      arqueologia: "Bunkers, linhas de trincheira e cartuchos na fronteira polonesa ainda são escavados.",
      filosofia: "A guerra como 'continuação da política' é posta à prova pela guerra de aniquilação.",
      ri: "O Pacto Molotov-Ribbentrop (agosto) dividiu secretamente a Europa Oriental.",
      letras: "O discurso de Hitler forjou um 'incidente' em Gleiwitz para justificar a invasão.",
      geografia: "Doutrina do Lebensraum: expansão territorial para o leste.",
      servico: "Primeiras ondas de refugiados sem qualquer rede pública de acolhimento.",
      antropologia: "A pseudociência racial já classificava eslavos e judeus como 'inferiores'.",
      politica: "A Lei de Plenos Poderes (1933) havia desmontado o Parlamento alemão.",
      urbana: "Varsóvia é bombardeada; começa a destruição planejada de centros urbanos.",
    },
    works: [
      { id: "guernica", title: "Guernica", author: "Pablo Picasso", year: "1937", kind: "Pintura",
        summary: "Resposta ao bombardeio de Guernica; prenúncio da guerra total contra civis.",
        link: W + "Guernica_(quadro)",
        analysis: { historia: "Registro do ensaio aéreo nazista na Guerra Civil Espanhola.", filosofia: "Sofrimento sem redenção: a imagem como denúncia moral.", letras: "Linguagem visual fragmentada como testemunho.", urbana: "A cidade como alvo militar." } },
    ],
    artifacts: [{ id: "capacete", name: "Bunker de fronteira (maquete)", shape: "block", note: "Bloco de concreto simplificado para estudo de fortificações." }],
  },
  {
    id: "1941", year: "1941", theme: "Holocausto", title: "Guetos e Cerco",
    subtitle: "Gueto de Varsóvia e a Operação Barbarossa",
    bg: bg1941, accent: "oklch(0.75 0.06 240)", drone: 49, fx: { smoke: 4, fog: true, dust: 30 },
    lenses: {
      historia: "O Gueto de Varsóvia confina mais de 400 mil pessoas em 3,4 km².",
      sociologia: "Conselhos judaicos (Judenräte) forçados a administrar a própria opressão.",
      arqueologia: "O Arquivo Ringelblum (Oyneg Shabes) foi enterrado em latas de leite e caixas.",
      filosofia: "Hannah Arendt: a cooperação forçada como dilema moral extremo.",
      ri: "A Operação Barbarossa rompe o pacto com a URSS em junho.",
      letras: "Diários e crônicas do gueto: literatura de testemunho escrita em tempo real.",
      geografia: "Cartografia de deportações começa a ligar guetos a ferrovias.",
      servico: "Cozinhas comunitárias e orfanatos (como o de Janusz Korczak) resistem à fome.",
      antropologia: "Estrela amarela obrigatória: marcação visual da alteridade.",
      politica: "Governo Geral: administração colonial sem cidadania para os ocupados.",
      urbana: "Muros, portões e pontes isolam bairros: zoneamento segregacionista.",
    },
    works: [
      { id: "ringelblum", title: "Arquivo Ringelblum", author: "Emanuel Ringelblum e equipe", year: "1940–1943", kind: "Documento",
        summary: "Milhares de documentos que registraram a vida e a morte no gueto.",
        link: W + "Arquivo_Ringelblum",
        analysis: { arqueologia: "Desenterrado em 1946 e 1950 sob as ruínas.", historia: "Principal fonte primária sobre o gueto.", letras: "Polifonia de vozes: poemas, cartas e relatórios.", servico: "Documenta as redes de ajuda mútua." } },
    ],
    artifacts: [{ id: "lata", name: "Cápsula do tempo do gueto", shape: "capsule", note: "Lata de leite como as usadas para guardar o Arquivo Ringelblum." }],
  },
  {
    id: "1943", year: "1943", theme: "Holocausto", title: "Resistência e Deportação",
    subtitle: "Levante do Gueto de Varsóvia",
    bg: bg1943, accent: "oklch(0.68 0.17 35)", drone: 41, fx: { smoke: 12, fog: false, dust: 45 },
    lenses: {
      historia: "19 de abril: começa o Levante do Gueto, que resiste por quase um mês.",
      sociologia: "A resistência rompe com o conformismo imposto e cria nova coesão.",
      arqueologia: "Escavações no bunker da Rua Miła 18 revelam o abrigo dos combatentes.",
      filosofia: "Resistir sem esperança de vitória: dignidade como ato ético.",
      ri: "O Relatório Karski chega aos Aliados, que não agem diretamente.",
      letras: "Victor Klemperer analisa a 'LTI', a língua deformada do Terceiro Reich.",
      geografia: "Ferrovias conectam a Europa aos centros de extermínio.",
      servico: "A rede Żegota esconde crianças com documentos falsos.",
      antropologia: "A desumanização linguística precede a eliminação física.",
      politica: "Estado de exceção permanente: a lei se torna a vontade do líder.",
      urbana: "O gueto é incendiado quarteirão por quarteirão.",
    },
    works: [
      { id: "stroop", title: "Relatório Stroop", author: "Jürgen Stroop", year: "1943", kind: "Fotografias",
        summary: "Álbum do comandante nazista; hoje prova documental do crime.",
        link: W + "Relatório_Stroop",
        analysis: { historia: "Usado como prova em Nuremberg.", letras: "Linguagem burocrática que oculta a violência.", filosofia: "O olhar do perpetrador e a ética da imagem." } },
    ],
    artifacts: [{ id: "urna", name: "Urna de memória", shape: "urn", note: "Forma de urna para estudo de rituais de luto e memória." }],
  },
  {
    id: "1945", year: "1945", theme: "Holocausto", title: "Libertação e Julgamentos",
    subtitle: "Campos libertados e o Tribunal de Nuremberg",
    bg: bg1945, accent: "oklch(0.8 0.1 85)", drone: 62, fx: { smoke: 3, fog: true, dust: 15 },
    lenses: {
      historia: "27 de janeiro: Auschwitz é libertado. Em novembro começa Nuremberg.",
      sociologia: "Sobreviventes enfrentam o retorno a sociedades que os excluíram.",
      arqueologia: "Perícias forenses documentam valas e estruturas dos campos.",
      filosofia: "Arendt e a 'banalidade do mal' no julgamento de Eichmann (1961).",
      ri: "Criação da ONU e, em 1948, da Convenção contra o Genocídio.",
      letras: "Primo Levi escreve 'É isto um homem?': testemunho como literatura.",
      geografia: "Milhões de deslocados redesenham o mapa demográfico europeu.",
      servico: "Campos de pessoas deslocadas e agências como a UNRRA.",
      antropologia: "Raphael Lemkin cunha o termo 'genocídio'.",
      politica: "Nasce o conceito de crimes contra a humanidade.",
      urbana: "Memoriais transformam espaços de morte em lugares de memória.",
    },
    works: [
      { id: "levi", title: "É isto um homem?", author: "Primo Levi", year: "1947", kind: "Literatura",
        summary: "Testemunho sobre Auschwitz, marco da literatura de testemunho.",
        link: W + "É_Isto_um_Homem%3F",
        analysis: { letras: "Prosa sóbria e precisa como forma ética.", filosofia: "A 'zona cinzenta' entre vítima e cúmplice.", sociologia: "A hierarquia interna do campo." } },
    ],
    artifacts: [{ id: "memorial", name: "Bloco de memorial", shape: "block", note: "Estela inspirada em memoriais do Holocausto." }],
  },
  {
    id: "1922", year: "1922", theme: "Arte Brasileira", title: "Semana de Arte Moderna",
    subtitle: "São Paulo rompe com o academicismo",
    bg: bg1922, accent: "oklch(0.8 0.16 70)", drone: 110, fx: { smoke: 0, fog: false, dust: 25 },
    lenses: {
      historia: "13 a 17 de fevereiro, Theatro Municipal de São Paulo, centenário da Independência.",
      sociologia: "Elite cafeeira patrocina uma vanguarda que critica a própria elite.",
      arqueologia: "Programas, cartazes e manuscritos preservados no IEB-USP.",
      filosofia: "Busca de uma identidade nacional própria, não importada.",
      ri: "Diálogo com vanguardas europeias: futurismo, cubismo, expressionismo.",
      letras: "Mário e Oswald de Andrade; depois o Manifesto Antropófago (1928).",
      geografia: "São Paulo industrial se afirma como novo centro cultural.",
      servico: "A cidade cresce com imigrantes e trabalhadores sem direitos garantidos.",
      antropologia: "A antropofagia: devorar o estrangeiro para criar o nacional.",
      politica: "República Velha em crise; tenentismo surge no mesmo ano.",
      urbana: "Verticalização e novos bairros transformam a paisagem paulistana.",
    },
    works: [
      { id: "abaporu", title: "Abaporu", author: "Tarsila do Amaral", year: "1928", kind: "Pintura",
        summary: "Figura de pés enormes, sol e cacto; inspirou o Movimento Antropofágico.",
        link: W + "Abaporu",
        analysis: { antropologia: "Nome tupi: 'homem que come gente'.", letras: "Inspirou o Manifesto Antropófago de Oswald.", filosofia: "Corpo ligado à terra: pensamento a partir do Brasil.", geografia: "Sol e cacto: o sertão como paisagem identitária." } },
      { id: "anita", title: "A Boba", author: "Anita Malfatti", year: "1915–16", kind: "Pintura",
        summary: "Expressionismo que escandalizou a crítica e antecipou a Semana.",
        link: W + "Anita_Malfatti",
        analysis: { historia: "A crítica de Monteiro Lobato (1917) mobilizou os modernistas.", sociologia: "Reação conservadora ao novo." } },
    ],
    artifacts: [{ id: "escultura", name: "Escultura modernista", shape: "sculpture", note: "Forma orgânica inspirada em Brecheret." }],
  },
];
