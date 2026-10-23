import mesopotamia from "@/assets/c1-mesopotamia.jpg";
import egito from "@/assets/c1-egito.jpg";
import babilonia from "@/assets/c1-babilonia.jpg";
import guerra from "@/assets/c1-guerra.jpg";
import fenicia from "@/assets/c1-fenicia.jpg";
import oriente from "@/assets/c1-oriente.jpg";
import egeu from "@/assets/c1-egeu.jpg";
import americas from "@/assets/c1-americas.jpg";
import egitoNovo from "@/assets/c1-egito-novo.jpg";
import assiria from "@/assets/c1-assiria.jpg";
import vedica from "@/assets/c1-vedica.jpg";
import china from "@/assets/c1-china.jpg";
import micenas from "@/assets/c1-micenas.jpg";
import type { SceneFx } from "@/data/chronos";

export type Source = { book: string; author: string };
export const SOURCES: Record<string, Source> = {
  pinsky: { book: "As Primeiras Civilizações", author: "Jaime Pinsky" },
  leveque: { book: "As Primeiras Civilizações: Da Idade da Pedra aos Povos Semitas", author: "Pierre Lévêque" },
  kramer: { book: "A História Começa na Suméria", author: "Samuel Noah Kramer" },
  leick: { book: "Mesopotâmia: A Invenção da Cidade", author: "Gwendolyn Leick" },
  shaw: { book: "Egito Antigo: Uma Breve Introdução", author: "Ian Shaw" },
  bryce: { book: "Os Hititas e seu Império", author: "Trevor Bryce" },
  guarinello: { book: "História Antiga", author: "Norberto Luiz Guarinello" },
};

export type Topic = {
  id: string;
  region: string;
  title: string;
  period: string;
  bg: string;
  accent: string;
  fx: SceneFx;
  intro: string;
  sections: { h: string; p: string }[];
  facts: string[];
  sources: (keyof typeof SOURCES)[];
};

const desert: SceneFx = { smoke: 0, fog: false, dust: 35 };
const night: SceneFx = { smoke: 2, fog: true, dust: 12 };
const war: SceneFx = { smoke: 12, fog: false, dust: 40 };
const sea: SceneFx = { smoke: 0, fog: true, dust: 8 };
const mist: SceneFx = { smoke: 0, fog: true, dust: 18 };

export const TOPICS: Topic[] = [
  {
    id: "sumeria", region: "Oriente Médio e África", title: "Suméria", period: "c. 5000 – 1750 a.C.",
    bg: mesopotamia, accent: "oklch(0.8 0.12 70)", fx: desert,
    intro: "Entre o Tigre e o Eufrates, aldeias de agricultores transformaram pântanos em campos irrigados. Desse esforço coletivo nasceram as primeiras cidades, a escrita e o Estado.",
    sections: [
      { h: "Das aldeias às cidades-estado", p: "A irrigação exigia canais, diques e trabalho organizado. Os templos passaram a guardar e redistribuir os excedentes de cevada, e em torno deles cresceram cidades como Uruk, Ur, Lagash e Nippur. Cada cidade tinha seu deus protetor, seu governante (ensi ou lugal) e disputava água e terras com as vizinhas. Pinsky mostra como a geografia — rios imprevisíveis e solo fértil — forçou a cooperação que deu origem à vida urbana; Leick chama Uruk de 'a primeira cidade' por seu tamanho e complexidade administrativa." },
      { h: "A invenção da escrita cuneiforme", p: "Por volta de 3200 a.C., escribas de Uruk começaram a registrar contas em tabuletas de argila. Os pictogramas viraram sinais em forma de cunha, marcados com um estilete de junco. A escrita nasceu para a contabilidade, mas logo registrou leis, hinos, cartas e a Epopeia de Gilgamesh. Kramer reúne nessas tabuletas as 'primeiras vezes' da história: a primeira escola (a 'casa das tabuletas'), o primeiro código de leis, o primeiro provérbio e o primeiro caso de 'redução de impostos'." },
      { h: "Sargão da Acádia, o primeiro império", p: "Por volta de 2334 a.C., Sargão, um homem de origem humilde, unificou as cidades sumérias e criou o Império Acádio, que ia do Golfo Pérsico ao Mediterrâneo. Ele impôs governadores, a língua acádia e um exército permanente. Depois da queda acádia, Ur viveu um renascimento sob a Terceira Dinastia (c. 2112 a.C.), com o grande zigurate de Ur-Nammu." },
      { h: "O declínio", p: "Por volta de 2004 a.C., os elamitas saquearam Ur. Ao mesmo tempo, os amoritas, povo semita nômade, ocuparam o território e fundaram novas dinastias, entre elas a da Babilônia. A língua suméria deixou de ser falada, mas continuou viva como língua sagrada e erudita por quase dois mil anos." },
    ],
    facts: ["Primeira escrita conhecida (c. 3200 a.C.)", "Divisão do tempo em base 60: 60 minutos, 360 graus", "Roda, arado e torno de oleiro", "Epopeia de Gilgamesh, a obra literária mais antiga"],
    sources: ["kramer", "leick", "pinsky", "leveque"],
  },
  {
    id: "egito-antigo", region: "Oriente Médio e África", title: "Antigo Egito — O Antigo Império", period: "c. 3100 – 2181 a.C.",
    bg: egito, accent: "oklch(0.82 0.13 80)", fx: desert,
    intro: "'O Egito é uma dádiva do Nilo', escreveu Heródoto. As cheias anuais deixavam um lodo negro e fértil numa faixa estreita no meio do deserto, e ali surgiu um dos Estados mais duradouros da história.",
    sections: [
      { h: "O vale do Nilo e a unificação", p: "Comunidades agrícolas se agruparam em dois reinos: o Alto Egito (sul) e o Baixo Egito (delta, ao norte). Por volta de 3100 a.C., Menés (muitas vezes identificado com Narmer) unificou as 'Duas Terras' e fundou Mênfis. A Paleta de Narmer mostra o rei usando as duas coroas. Ian Shaw destaca que a unificação foi um processo longo, mas o mito de um único fundador servia para legitimar o poder real." },
      { h: "O faraó e a burocracia", p: "O faraó era considerado um deus vivo, filho de Rá e garantidor de Maat, a ordem do universo. Abaixo dele, o vizir, os nomarcas (governadores das províncias), sacerdotes e escribas controlavam colheitas, impostos e obras. A escrita hieroglífica, usada em monumentos, e a hierática, mais rápida, sustentavam essa administração." },
      { h: "As pirâmides de Gizé e a Esfinge", p: "A pirâmide de degraus de Djoser (c. 2650 a.C.), projetada por Imhotep, abriu a era das pirâmides. Em Gizé, Quéops, Quéfren e Miquerinos ergueram tumbas monumentais; a Grande Pirâmide tem cerca de 2,3 milhões de blocos. A Esfinge, com corpo de leão e rosto de faraó, guardava o complexo de Quéfren. As escavações das vilas de trabalhadores mostram que elas foram feitas por equipes de trabalhadores alimentados pelo Estado, não por escravos." },
      { h: "O culto a Rá e o fim do Antigo Império", p: "Na 5ª dinastia, o culto solar a Rá, centrado em Heliópolis, atingiu o auge, com templos do sol. O poder crescente dos nomarcas, secas prolongadas e cheias fracas do Nilo levaram ao Primeiro Período Intermediário, uma fase de fragmentação e fome." },
    ],
    facts: ["Calendário solar de 365 dias", "Papiro como suporte de escrita", "Mumificação ligada à crença na vida após a morte", "Grande Pirâmide: a construção mais alta do mundo por quase 4 mil anos"],
    sources: ["shaw", "pinsky", "leveque"],
  },
  {
    id: "egito-medio-novo", region: "Oriente Médio e África", title: "Antigo Egito — Médio e Novo Império", period: "c. 2055 – 30 a.C.",
    bg: egitoNovo, accent: "oklch(0.75 0.12 55)", fx: { smoke: 3, fog: false, dust: 30 },
    intro: "Depois da crise, o Egito se reergueu duas vezes, chegou ao auge como império militar e, por fim, caiu sob o domínio de potências estrangeiras.",
    sections: [
      { h: "O Médio Império e Osíris", p: "Mentuhotep II reunificou o país a partir de Tebas (c. 2055 a.C.). Houve obras de irrigação no Faium e florescimento da literatura. A religião se tornou mais acessível: o culto a Osíris, deus da morte e do renascimento, prometia vida eterna não só ao faraó, mas a qualquer pessoa que passasse pelo julgamento da alma." },
      { h: "A invasão dos hicsos", p: "Por volta de 1650 a.C., os hicsos, povos vindos da Ásia, dominaram o delta. Eles trouxeram o carro de guerra puxado por cavalos e o arco composto. Os príncipes de Tebas aprenderam essas técnicas e, com Amósis I, expulsaram os invasores por volta de 1550 a.C." },
      { h: "O Novo Império: o auge", p: "O Egito tornou-se um império que ia da Núbia à Síria. Hatshepsut, uma das raras mulheres faraó, governou em paz, enviou expedições comerciais a Punt e construiu o templo de Deir el-Bahari. Tutmés III fez 17 campanhas militares. Akhenaton tentou impor o culto único a Aton, e seu sucessor, o jovem Tutankhamon, restaurou os antigos deuses; sua tumba intacta, achada em 1922, revelou a riqueza da época. Ramsés II enfrentou os hititas em Kadesh." },
      { h: "Domínios estrangeiros", p: "Após as invasões dos Povos do Mar e crises internas, o Egito foi dominado sucessivamente por líbios, núbios, assírios (671 a.C.), persas (525 a.C.), gregos de Alexandre (332 a.C.) — com a dinastia ptolomaica — e, finalmente, por Roma, após a morte de Cleópatra VII em 30 a.C." },
    ],
    facts: ["Vale dos Reis: tumbas escavadas na rocha", "Templos de Karnak e Luxor em Tebas", "Tratado de paz egípcio-hitita (c. 1259 a.C.), o mais antigo preservado", "Livro dos Mortos: guia para a vida após a morte"],
    sources: ["shaw", "bryce", "guarinello"],
  },
  {
    id: "babilonia", region: "Oriente Médio e África", title: "Babilônia", period: "c. 1894 – 539 a.C.",
    bg: babilonia, accent: "oklch(0.7 0.14 250)", fx: night,
    intro: "Uma pequena cidade amorita às margens do Eufrates tornou-se, por duas vezes, o centro do mundo mesopotâmico, conhecida por suas leis, sua astronomia e seus monumentos lendários.",
    sections: [
      { h: "Hammurabi e seu código", p: "Hammurabi (c. 1792–1750 a.C.) unificou a Mesopotâmia pela guerra e pela diplomacia. Seu código, gravado numa estela de basalto hoje no Louvre, tem 282 leis sobre comércio, família, propriedade e salários. Aplicava a lei de talião ('olho por olho'), mas com penas diferentes para nobres, homens livres e escravos. Kramer lembra que ele se apoiou em códigos sumérios mais antigos, como o de Ur-Nammu." },
      { h: "Hititas e cassitas", p: "Em 1595 a.C., o rei hitita Mursili I saqueou a Babilônia. Em seguida, os cassitas, vindos dos montes Zagros, governaram por cerca de 400 anos, adotando a cultura babilônica e mantendo relações diplomáticas com o Egito." },
      { h: "Nabucodonosor II", p: "Depois da queda da Assíria, o Império Neobabilônico (caldeu) atingiu o auge com Nabucodonosor II (605–562 a.C.). Ele conquistou Jerusalém em 587 a.C. e levou os judeus ao cativeiro. Reconstruiu a cidade com a Porta de Ishtar, de tijolos azuis esmaltados, o zigurate Etemenanki (associado à Torre de Babel) e o templo de Marduk, o Esagila. Os Jardins Suspensos, uma das Sete Maravilhas, são descritos por autores gregos, mas sua localização ainda é debatida." },
      { h: "A conquista persa", p: "Em 539 a.C., Ciro, o Grande, rei da Pérsia, tomou a Babilônia praticamente sem combate. Ele libertou os judeus e respeitou o culto de Marduk, o que lhe valeu a fama de governante tolerante." },
    ],
    facts: ["Astronomia: registros de eclipses e do zodíaco", "Matemática com frações e equações", "Ishtar Gate reconstruída no Museu Pergamon, em Berlim", "Babilônia chegou a ser a maior cidade do mundo"],
    sources: ["kramer", "leick", "leveque"],
  },
  {
    id: "hititas", region: "Oriente Médio e África", title: "Império Hitita", period: "c. 1650 – 1180 a.C.",
    bg: guerra, accent: "oklch(0.72 0.1 45)", fx: war,
    intro: "No planalto da Anatólia, um povo indo-europeu construiu uma das grandes potências da Idade do Bronze, rival do Egito e pioneira na diplomacia internacional.",
    sections: [
      { h: "Povoamento da Anatólia", p: "Os hititas chegaram à Anatólia (atual Turquia) e se misturaram aos povos locais, os hatti. Fundaram a capital Hattusa, cercada por muralhas e portões monumentais como a Porta dos Leões. Trevor Bryce mostra que seu reino era uma rede de vassalos ligados ao rei por tratados de juramento." },
      { h: "Expansão territorial", p: "Mursili I saqueou a Babilônia em 1595 a.C. No Novo Reino, Suppiluliuma I (c. 1344–1322 a.C.) derrotou o reino de Mitanni e dominou a Síria, chegando a ser procurado por uma rainha egípcia viúva que pedia um filho dele como marido." },
      { h: "A Batalha de Kadesh", p: "Em 1274 a.C., Muwatalli II enfrentou Ramsés II em Kadesh, na Síria, na maior batalha de carros de guerra conhecida — talvez 5 mil carros. O resultado foi um empate, embora Ramsés tenha proclamado vitória em seus templos. Cerca de 15 anos depois, Hattusili III e Ramsés II assinaram o primeiro tratado de paz da história, com cópias em egípcio e em acádio." },
      { h: "Ferro e o colapso", p: "Os hititas trabalhavam o ferro antes de outros povos, e esse metal era um presente diplomático valioso; Bryce lembra, porém, que o bronze continuou sendo a base das armas. Por volta de 1180 a.C., em meio à seca, revoltas e ataques dos Povos do Mar, Hattusa foi abandonada e queimada. O império se fragmentou em pequenos reinos neo-hititas na Síria." },
    ],
    facts: ["Arquivo de Hattusa: mais de 30 mil tabuletas", "Língua hitita: a mais antiga língua indo-europeia escrita", "Leis hititas com mais multas do que castigos físicos", "Carros de guerra com três tripulantes"],
    sources: ["bryce", "guarinello", "leveque"],
  },
  {
    id: "assiria", region: "Oriente Médio e África", title: "Assíria", period: "c. 2025 – 609 a.C.",
    bg: assiria, accent: "oklch(0.65 0.16 30)", fx: { smoke: 16, fog: false, dust: 45 },
    intro: "A partir da cidade de Assur, no alto Tigre, os assírios criaram a máquina de guerra mais temida da Antiguidade e o maior império que o mundo havia visto até então.",
    sections: [
      { h: "Independência e ascensão", p: "Assur começou como centro comercial que negociava estanho e tecidos com a Anatólia. Depois de períodos sob domínio babilônico e de Mitanni, a Assíria se tornou independente no século XIV a.C. e, a partir do século IX a.C., iniciou uma expansão constante." },
      { h: "Táticas e tecnologias de guerra", p: "O exército assírio foi o primeiro grande exército permanente, com infantaria, cavalaria, carros de guerra e engenheiros. Usava armas de ferro, aríetes, torres de cerco e rampas para tomar cidades muradas. A deportação em massa de povos vencidos e o terror — retratado nos relevos dos palácios — eram estratégias para impedir revoltas." },
      { h: "Sargão II e Assurbanipal", p: "Sargão II (722–705 a.C.) completou a conquista de Israel e deportou as 'dez tribos perdidas'. Construiu a cidade de Dur-Sharrukin. Assurbanipal (668–627 a.C.), último grande rei, era também um erudito: reuniu em Nínive uma biblioteca com mais de 30 mil tabuletas, incluindo a Epopeia de Gilgamesh. Ela é a principal fonte do que sabemos da literatura mesopotâmica." },
      { h: "A queda", p: "O império, grande demais e odiado pelos povos dominados, entrou em guerra civil. Em 612 a.C., medos e babilônios (caldeus) destruíram Nínive. A última resistência caiu em Harã, em 609 a.C." },
    ],
    facts: ["Estradas e sistema de mensageiros reais", "Relevos de caça aos leões no Museu Britânico", "Províncias com governadores nomeados", "Biblioteca de Nínive descoberta em 1849"],
    sources: ["leick", "leveque", "guarinello"],
  },
  {
    id: "fenicia", region: "Oriente Médio e África", title: "Fenícia", period: "c. 1500 – 332 a.C.",
    bg: fenicia, accent: "oklch(0.6 0.16 330)", fx: sea,
    intro: "Espremidos entre o mar e as montanhas do Líbano, os fenícios não formaram um império territorial: fizeram do Mediterrâneo inteiro sua rede de comércio.",
    sections: [
      { h: "Cidades costeiras", p: "Tiro, Sidon, Biblos e Beirute eram cidades-estado independentes, governadas por reis e por famílias de mercadores. Biblos exportava madeira de cedro para o Egito — e deu origem à palavra grega para livro, 'biblion', por causa do comércio de papiro." },
      { h: "Rotas marítimas e a púrpura", p: "Navegando pelas estrelas, os fenícios chegaram a Chipre, Sicília, Sardenha, Espanha e talvez além do estreito de Gibraltar. Vendiam vidro, marfim, metais e, principalmente, tecidos tingidos de púrpura, extraída de um molusco (o múrex). Era tão cara que virou cor da realeza; o próprio nome 'fenício' vem do grego para vermelho-púrpura." },
      { h: "O alfabeto", p: "Os fenícios criaram um alfabeto de 22 letras consonantais, muito mais simples que o cuneiforme ou os hieróglifos. Os gregos o adaptaram, acrescentando vogais, e dele derivam os alfabetos latino e cirílico." },
      { h: "Cartago e Alexandre", p: "Segundo a tradição, Tiro fundou Cartago, no norte da África, em 814 a.C. Cartago se tornou uma potência e mais tarde rival de Roma. As cidades fenícias caíram sob assírios, babilônios e persas. Em 332 a.C., Alexandre, o Grande, sitiou Tiro por sete meses, construindo um aterro até a ilha, e incorporou a Fenícia a seu império." },
    ],
    facts: ["Alfabeto: base da escrita ocidental", "Colônias: Cartago, Cádiz, Palermo", "Navegação noturna guiada pela Estrela Polar", "Volta à África relatada por Heródoto (c. 600 a.C.)"],
    sources: ["pinsky", "guarinello", "leveque"],
  },
  {
    id: "indo", region: "Extremo Oriente", title: "A Civilização do Vale do Indo", period: "c. 2600 – 1900 a.C.",
    bg: oriente, accent: "oklch(0.75 0.1 60)", fx: mist,
    intro: "Às margens do rio Indo, no atual Paquistão e noroeste da Índia, floresceu uma civilização urbana tão grande quanto o Egito e a Mesopotâmia — e ainda cheia de mistérios.",
    sections: [
      { h: "Harappa, Mohenjo-Daro e Dholavira", p: "Mais de mil sítios foram encontrados. As cidades eram planejadas em grade, com ruas retas, tijolos de tamanho padronizado e uma cidadela elevada. Mohenjo-Daro tinha talvez 40 mil habitantes e o Grande Banho, um tanque impermeabilizado com betume. Dholavira, no deserto de Kutch, guardava água da chuva em enormes reservatórios." },
      { h: "Saneamento e vida urbana", p: "Quase todas as casas tinham poço, banheiro e ligação a canais de esgoto cobertos, com caixas de inspeção — um sistema sem paralelo na época. Pesos e medidas padronizados indicam comércio organizado, inclusive com a Mesopotâmia, onde a região era chamada de Meluhha. Pinsky destaca a ausência de grandes palácios e túmulos reais, o que sugere uma sociedade menos centrada num rei." },
      { h: "Escrita não decifrada", p: "Os harappianos deixaram milhares de pequenos selos com animais (como o 'unicórnio') e sinais. As inscrições são curtas demais, e não existe um texto bilíngue como a Pedra de Roseta. Por isso, nem a língua nem a organização política deles são conhecidas com certeza." },
      { h: "O súbito desaparecimento", p: "Por volta de 1900 a.C., as cidades foram abandonadas aos poucos. As hipóteses atuais apontam mudanças climáticas, enfraquecimento das monções, mudança do curso de rios e queda do comércio. A antiga ideia de uma destruição pelos arianos não é mais aceita pela maioria dos especialistas." },
    ],
    facts: ["Primeiros sistemas de esgoto urbano", "Cultivo de algodão já em c. 5000 a.C.", "Selos de pedra-sabão com escrita", "Porto de Lothal com doca artificial"],
    sources: ["pinsky", "leveque"],
  },
  {
    id: "vedica", region: "Extremo Oriente", title: "A Era Védica e o Hinduísmo", period: "c. 1500 – 500 a.C.",
    bg: vedica, accent: "oklch(0.78 0.15 60)", fx: { smoke: 5, fog: true, dust: 20 },
    intro: "A chegada de povos de língua indo-ariana ao norte da Índia deu origem a uma cultura de pastores e guerreiros cujos hinos sagrados formam a base do hinduísmo.",
    sections: [
      { h: "Os arianos", p: "Por volta de 1500 a.C., grupos que falavam uma língua indo-europeia (aparentada ao persa, ao grego e ao latim) migraram da Ásia Central para o Punjab. Eram pastores seminômades, com cavalos e carros. Os historiadores hoje falam mais em migração gradual do que em uma invasão militar súbita. Com o tempo, ocuparam o vale do Ganges e passaram à agricultura com ferro." },
      { h: "Os Vedas", p: "Os Vedas ('conhecimento') são quatro coleções de textos em sânscrito, transmitidos oralmente por séculos antes de serem escritos. O Rigveda, o mais antigo, tem 1.028 hinos a deuses como Indra (guerra e tempestade), Agni (fogo) e Varuna (ordem cósmica). Depois vieram os Upanishads, com reflexões filosóficas sobre o brahman (a realidade absoluta) e o atman (a alma)." },
      { h: "O sistema de castas", p: "A sociedade se dividiu em quatro varnas: brâmanes (sacerdotes), xátrias (guerreiros), vaixás (comerciantes e camponeses) e sudras (servos). Um hino do Rigveda descreve essas classes saindo do corpo do ser primordial. Mais tarde surgiram os 'intocáveis', excluídos do sistema. A posição era hereditária, e casamentos entre castas eram proibidos." },
      { h: "Os primórdios do hinduísmo", p: "Dos rituais védicos de sacrifício, a religião evoluiu para crenças no carma, na reencarnação (samsara) e na libertação (moksha). Esse período também viu nascer, no século VI a.C., o budismo e o jainismo, como reações ao poder dos brâmanes." },
    ],
    facts: ["Sânscrito: língua sagrada da Índia", "Mahabharata e Ramayana: épicos posteriores", "Ganges como rio sagrado", "Conceito de dharma: dever conforme a posição social"],
    sources: ["pinsky", "guarinello"],
  },
  {
    id: "china", region: "Extremo Oriente", title: "A Antiga Civilização Chinesa", period: "c. 2070 – 256 a.C.",
    bg: china, accent: "oklch(0.65 0.15 25)", fx: mist,
    intro: "No vale do Rio Amarelo, a China desenvolveu uma civilização com escrita, bronze e filosofia própria, que se manteria contínua até os dias de hoje.",
    sections: [
      { h: "Dinastia Xia", p: "Segundo a tradição, a Xia foi a primeira dinastia, fundada por Yu, o Grande, que teria controlado as enchentes do Rio Amarelo. Por muito tempo considerada lendária, ela é hoje associada por muitos arqueólogos à cultura de Erlitou (c. 1900–1500 a.C.), com palácios e os primeiros bronzes." },
      { h: "Dinastia Shang", p: "A Shang (c. 1600–1046 a.C.) é a primeira dinastia comprovada por escrita. Reis consultavam os ancestrais queimando ossos de boi e cascos de tartaruga e lendo as rachaduras; as perguntas e respostas eram gravadas neles — os ossos oraculares, a forma mais antiga da escrita chinesa. Os Shang dominavam a fundição de bronze para vasos rituais e armas. A capital, Yin (Anyang), tinha túmulos reais com sacrifícios humanos." },
      { h: "Dinastia Zhou", p: "Os Zhou derrotaram os Shang em 1046 a.C. e justificaram a conquista pelo 'Mandato do Céu': o Céu dá o poder ao governante justo e o retira do tirano. O rei distribuía terras a nobres que deviam lealdade e soldados, um sistema comparado ao feudalismo. Houve avanços como o arado de ferro, a moeda e as tabelas de multiplicação." },
      { h: "Confúcio e o fim dos Zhou", p: "No Período das Primaveras e Outonos, o poder central enfraqueceu. Confúcio (551–479 a.C.) propôs restaurar a ordem com respeito aos pais, aos ancestrais e às hierarquias, e com governantes virtuosos. Também surgiram o taoísmo de Laozi e, no Período dos Reinos Combatentes, o legalismo. A dinastia terminou em 256 a.C., pouco antes da unificação pelos Qin." },
    ],
    facts: ["Seda produzida desde o Neolítico", "Escrita chinesa: contínua por mais de 3 mil anos", "Mandato do Céu: legitimação do poder", "A Arte da Guerra, de Sun Tzu"],
    sources: ["pinsky", "guarinello"],
  },
  {
    id: "minoica", region: "Europa", title: "A Civilização Minoica", period: "c. 3000 – 1100 a.C.",
    bg: egeu, accent: "oklch(0.72 0.13 230)", fx: sea,
    intro: "Na ilha de Creta surgiu a primeira civilização avançada da Europa, de palácios coloridos, comércio marítimo e uma arte cheia de vida.",
    sections: [
      { h: "Creta e os palácios", p: "O nome 'minoica' foi dado pelo arqueólogo Arthur Evans, em homenagem ao lendário rei Minos. Por volta de 2000 a.C., surgiram grandes palácios em Cnossos, Festo e Malia. Cnossos tinha mais de mil cômodos, vários andares, colunas vermelhas que se estreitavam para baixo, sistemas de água e afrescos de golfinhos, procissões e saltos sobre touros. Os palácios eram centros de armazenamento, religião e administração." },
      { h: "Comércio marítimo", p: "Os minoicos tinham uma frota que dominava o Egeu e comerciava com o Egito, a Síria e as ilhas. Exportavam azeite, vinho, cerâmica fina e tecidos. A ausência de muralhas nos palácios sugere que confiavam na força naval." },
      { h: "O Minotauro e a escrita Linear A", p: "O mito do Minotauro — o monstro metade homem, metade touro preso no labirinto de Minos e morto por Teseu — pode ter nascido do palácio complexo de Cnossos e do culto ao touro. Os minoicos usavam a escrita Linear A, que ainda não foi decifrada." },
      { h: "Thera e o declínio", p: "Por volta de 1600 a.C., a erupção do vulcão de Thera (Santorini), uma das maiores da história humana, soterrou a cidade de Akrotiri e pode ter provocado tsunamis em Creta. A civilização enfraqueceu e, por volta de 1450 a.C., Cnossos passou para o controle dos micênicos." },
    ],
    facts: ["Afrescos de Akrotiri preservados pelas cinzas", "Disco de Festo: inscrição ainda misteriosa", "Papel de destaque das mulheres nos rituais", "Saltos sobre touros como rito religioso"],
    sources: ["guarinello", "leveque"],
  },
  {
    id: "micenica", region: "Europa", title: "A Civilização Micênica", period: "c. 1600 – 1100 a.C.",
    bg: micenas, accent: "oklch(0.75 0.11 70)", fx: { smoke: 6, fog: false, dust: 25 },
    intro: "Os primeiros gregos construíram reinos guerreiros no continente, herdaram a cultura de Creta e deixaram as memórias que inspiraram Homero.",
    sections: [
      { h: "Cidades fortificadas", p: "Micenas, Tirinto, Pilos e Tebas eram cidadelas no alto de colinas, protegidas por muralhas de blocos tão enormes que os gregos posteriores diziam ter sido erguidas por gigantes, os ciclopes. A Porta dos Leões, em Micenas, e os túmulos de cúpula (tholos) mostram o poder dos reis (wanax)." },
      { h: "Expansão no Egeu e a escrita Linear B", p: "Depois de dominar Creta, os micênicos estenderam o comércio a Chipre, Anatólia, Egito e Itália. Adaptaram a Linear A para escrever sua própria língua: a Linear B, decifrada por Michael Ventris em 1952, revelou que era uma forma antiga de grego. As tabuletas são registros de impostos, rações e oferendas aos deuses, como Zeus e Poseidon." },
      { h: "A Guerra de Troia", p: "Por volta de 1200 a.C., Troia (Wilusa nos textos hititas), na Anatólia, foi destruída. A Ilíada e a Odisseia, compostas séculos depois, contam a guerra liderada por Agamenon, rei de Micenas. Heinrich Schliemann escavou Troia e Micenas no século XIX, achando a famosa 'Máscara de Agamenon', que na verdade é mais antiga." },
      { h: "O colapso", p: "Entre 1200 e 1100 a.C., os palácios foram destruídos e a escrita desapareceu. As causas incluem terremotos, secas, revoltas, a chegada dos dórios e o colapso geral da Idade do Bronze, que também atingiu hititas e egípcios. Começou a 'Idade das Trevas' grega, que durou até cerca de 800 a.C." },
    ],
    facts: ["Muralhas ciclópicas", "Linear B: o grego escrito mais antigo", "Máscara de Agamenon em ouro", "Base histórica dos poemas de Homero"],
    sources: ["guarinello", "bryce"],
  },
  {
    id: "olmeca-chavin", region: "As Américas", title: "As Civilizações Olmeca e Chavín", period: "c. 1500 – 200 a.C.",
    bg: americas, accent: "oklch(0.72 0.12 150)", fx: mist,
    intro: "Do outro lado do oceano, sem contato com o Velho Mundo, surgiram de forma independente as primeiras culturas complexas das Américas: os olmecas na Mesoamérica e Chavín nos Andes.",
    sections: [
      { h: "Olmecas: a primeira civilização da América Central", p: "Nas terras baixas e úmidas do golfo do México (Veracruz e Tabasco), os olmecas (c. 1500–400 a.C.) cultivavam milho, feijão e abóbora. São chamados de 'cultura mãe' da Mesoamérica porque criaram elementos depois usados por maias e astecas: o jogo de bola ritual, o calendário, o culto ao jaguar e formas iniciais de escrita." },
      { h: "La Venta e as cabeças colossais", p: "Centros cerimoniais como San Lorenzo e La Venta tinham pirâmides de terra, praças e altares. Os olmecas esculpiram 17 cabeças monumentais em basalto, algumas com mais de 3 metros e 20 toneladas; provavelmente retratam governantes, cada um com um capacete diferente. A pedra era trazida de montanhas a mais de 80 km, sem animais de carga nem rodas." },
      { h: "Chavín de Huántar nos Andes", p: "No Peru, a cerca de 3.200 metros de altitude, a cultura Chavín (c. 900–200 a.C.) teve como centro o templo de Chavín de Huántar, com galerias subterrâneas e canais de água que produziam sons. Era um centro de peregrinação religiosa que unificou culturalmente vários vales andinos." },
      { h: "A arte em pedra Chavín", p: "A arte Chavín mistura felinos, serpentes, aves de rapina e humanos. O Lanzón, uma escultura de granito de 4,5 metros dentro do templo, representa a divindade principal. As cabeças de pedra encaixadas nos muros mostram a transformação de sacerdotes em jaguares, provavelmente sob efeito de plantas alucinógenas como o cacto San Pedro." },
    ],
    facts: ["Milho domesticado no México há mais de 7 mil anos", "Jogo de bola com bolas de borracha", "Estela Raimondi: obra-prima de Chavín", "Desenvolvimento independente da escrita e do calendário"],
    sources: ["pinsky", "guarinello"],
  },
];

export const REGIONS = Array.from(new Set(TOPICS.map((t) => t.region)));
