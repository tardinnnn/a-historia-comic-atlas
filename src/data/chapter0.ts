import bg from "@/assets/bg-cap1.jpg";
import americas from "@/assets/c1-americas.jpg";
import type { StudySources, StudyTopic } from "@/data/chapter-types";
import { HARARI_EVOLUCAO, HARARI_POVOAMENTO, REVOLUCAO_COGNITIVA, CACADORES_COLETORES, INUNDACAO, REVOLUCAO_AGRICOLA_SAPIENS, ORDENS_IMAGINADAS, SOBRECARGA_MEMORIA, SEM_JUSTICA_HISTORIA, SETA_HISTORIA, CHEIRO_DINHEIRO, VISOES_IMPERIAIS, LEI_RELIGIAO } from "@/data/harari-sapiens";

/** Pré-História: estudo completo (Capítulo 1 da leitura). */
export const PRE_SOURCES: StudySources = {
  harari: { book: "Sapiens: Uma Breve História da Humanidade", author: "Yuval Noah Harari" },
  leakey: { book: "A Origem da Espécie Humana", author: "Richard Leakey" },
  neves: { book: "Pré-História da Terra Brasilis", author: "Maria Cristina Tenório (org.)" },
  prous: { book: "O Brasil antes dos Brasileiros: A Pré-História do Nosso País", author: "André Prous" },
  guidon: { book: "Pedra Furada: Uma Revisão", author: "Niède Guidon" },
  childe: { book: "O que Aconteceu na História", author: "V. Gordon Childe" },
  diamond: { book: "Armas, Germes e Aço", author: "Jared Diamond" },
  funari: { book: "Pré-História do Brasil", author: "Pedro Paulo Funari e Francisco Silva Noelli" },
  darwin: { book: "A Origem das Espécies", author: "Charles Darwin" },
  mithen: { book: "Depois do Gelo: Uma História Humana Global", author: "Steven Mithen" },
};

const fx = { smoke: 4, fog: true, dust: 25 };
const red = "var(--vivid-red)", mus = "var(--mustard)", cob = "var(--cobalt)";

export const PRE_TOPICS: StudyTopic[] = [
  {
    id: "evolucao-humana", region: "África e o mundo", title: "Origem da Humanidade e Evolução Humana", period: "c. 7 milhões–300 mil anos atrás",
    bg, accent: red, fx,
    intro: "A hominização é o longo processo pelo qual nossos ancestrais passaram a andar sobre duas pernas, fabricar ferramentas, dominar o fogo e pensar de forma simbólica. Não é uma 'escada' em linha reta: é uma árvore cheia de galhos, em que várias espécies humanas chegaram a conviver.",
    sections: [
      { h: "Teoria da Evolução", p: "Em 1859, Charles Darwin propôs em A Origem das Espécies que os seres vivos mudam ao longo das gerações por seleção natural: indivíduos com características mais vantajosas para o ambiente sobrevivem e se reproduzem mais, passando essas características adiante. Somada à genética, essa ideia explica a adaptação. Atenção: o ser humano não 'veio do macaco' — humanos e chimpanzés têm um ancestral comum que viveu há cerca de 6 a 7 milhões de anos." },
      { h: "Australopithecus: o bipedismo", p: "Surgidos na África Oriental e Austral há cerca de 4 milhões de anos, os australopitecos já andavam eretos, mas ainda tinham cérebro pequeno (cerca de 400–500 cm³) e braços longos para subir em árvores. O esqueleto 'Lucy' (Etiópia, c. 3,2 milhões de anos) e as pegadas de Laetoli (Tanzânia) comprovam o bipedismo, que liberou as mãos e economizou energia nas savanas." },
      { h: "Homo habilis: as primeiras ferramentas", p: "Há cerca de 2,4 milhões de anos, o Homo habilis ('homem habilidoso') ganhou esse nome por estar associado às primeiras ferramentas de pedra lascada, a chamada indústria olduvaiense (Garganta de Olduvai, Tanzânia). Com seixos quebrados, cortava carne e quebrava ossos para comer o tutano, uma dieta mais rica que ajudou o cérebro a crescer." },
      { h: "Homo erectus: o fogo e a saída da África", p: "O Homo erectus (c. 1,9 milhão a 110 mil anos atrás) tinha corpo semelhante ao nosso, fabricava machados de mão bifaciais (indústria acheulense) e foi o primeiro a deixar a África, chegando à Ásia (Homem de Java, Homem de Pequim) e à Europa. Há indícios de que já controlava o fogo, que trouxe calor, proteção contra predadores, alimento cozido e convívio ao redor da fogueira." },
      { h: "Homo neanderthalensis: adaptação ao frio", p: "Os neandertais viveram na Europa e no Oriente Médio entre cerca de 400 mil e 40 mil anos atrás. Corpo robusto, nariz largo e membros curtos ajudavam a conservar o calor durante as glaciações. Tinham cérebro tão grande quanto o nosso, cuidavam de doentes, enterravam seus mortos e produziam adornos. Cruzaram com o Homo sapiens: boa parte das pessoas fora da África carrega de 1% a 2% de DNA neandertal." },
      { h: "Homo sapiens: linguagem, arte e pensamento abstrato", p: "Nossa espécie surgiu na África há cerca de 300 mil anos (fósseis de Jebel Irhoud, Marrocos). Seu grande diferencial foi a chamada revolução cognitiva: linguagem complexa, capacidade de imaginar, planejar, contar histórias e criar símbolos. Daí nasceram a arte, os mitos, as trocas a longa distância e a cooperação em grandes grupos — o que permitiu ao sapiens ocupar todos os continentes." },
      ...HARARI_EVOLUCAO,
    ],
    facts: ["A evolução humana é uma árvore com vários ramos, não uma linha reta.", "O bipedismo veio antes do cérebro grande.", "Neandertais e sapiens conviveram e tiveram filhos juntos.", "Todo ser humano atual descende de populações africanas."],
    sources: ["darwin", "leakey", "harari"],
  },
  {
    id: "povoamento-do-globo", region: "Todos os continentes", title: "Migração e Povoamento do Globo", period: "c. 200 mil–12 mil anos atrás",
    bg, accent: cob, fx,
    intro: "Saindo da África, pequenos grupos de Homo sapiens se espalharam pelo planeta ao longo de dezenas de milhares de anos, seguindo animais, costas e rios. Como isso aconteceu é um dos grandes debates da arqueologia.",
    sections: [
      { h: "Hipótese Out of Africa", p: "A teoria da Origem Africana Recente afirma que o Homo sapiens surgiu na África e de lá saiu, principalmente a partir de cerca de 70–60 mil anos atrás, substituindo — e em parte se misturando com — outras espécies humanas, como neandertais e denisovanos. Ela é apoiada por fósseis e pelo DNA: as populações africanas têm a maior diversidade genética do mundo, sinal de que são as mais antigas." },
      { h: "Rotas pela Ásia, Oceania e Europa", p: "Uma das primeiras rotas seguiu o litoral do sul da Ásia, alcançando a Austrália há pelo menos 50 mil anos — o que exigiu atravessar o mar em jangadas ou canoas. A Europa foi ocupada há cerca de 45 mil anos. As glaciações baixavam o nível do mar em até 120 metros, criando pontes de terra e encurtando as travessias." },
      { h: "Teoria do Estreito de Bering", p: "É a explicação mais conhecida para a chegada às Américas: durante a última glaciação, o mar baixou e surgiu a Beríngia, uma faixa de terra entre a Sibéria e o Alasca. Caçadores teriam passado por ela e depois descido para o sul por um corredor livre de gelo entre as geleiras do Canadá, há cerca de 13 mil anos." },
      { h: "Rotas costeiras e transoceânicas", p: "Hoje muitos pesquisadores defendem uma rota costeira pelo Pacífico: grupos teriam descido de barco ao longo do litoral, vivendo de peixes, mariscos e algas (a 'rodovia das algas'), antes mesmo da abertura do corredor interior. Hipóteses de travessias transoceânicas — da Polinésia ou da Austrália diretamente para a América do Sul — já foram propostas para explicar sítios muito antigos, mas não têm comprovação sólida." },
      ...HARARI_POVOAMENTO,
    ],
    facts: ["A Austrália foi alcançada pelo mar há mais de 50 mil anos.", "A Beríngia ligava a Ásia à América durante a Era do Gelo.", "A rota costeira do Pacífico ganha força com novos achados.", "O DNA confirma a origem africana de toda a humanidade."],
    sources: ["harari", "diamond", "mithen"],
  },
  REVOLUCAO_COGNITIVA,
  CACADORES_COLETORES,
  INUNDACAO,
  REVOLUCAO_AGRICOLA_SAPIENS,
  ORDENS_IMAGINADAS,
  SOBRECARGA_MEMORIA,
  SEM_JUSTICA_HISTORIA,
  SETA_HISTORIA,
  CHEIRO_DINHEIRO,
  VISOES_IMPERIAIS,
  LEI_RELIGIAO,
  {
    id: "paleolitico", region: "África, Europa e Ásia", title: "Paleolítico: a Idade da Pedra Lascada", period: "c. 2,5 milhões–10 mil a.C.",
    bg, accent: mus, fx,
    intro: "O Paleolítico é o período mais longo da história humana — mais de 99% dela. Os grupos viviam da caça, da pesca e da coleta e fabricavam instrumentos lascando pedras. Costuma ser dividido em três fases.",
    sections: [
      { h: "Paleolítico Inferior", p: "Vai de cerca de 2,5 milhões a 300 mil anos atrás. É a época do Homo habilis e do Homo erectus, com instrumentos rudimentares: seixos lascados, raspadores e machados de mão. A alimentação vinha da coleta de frutos e raízes, do aproveitamento de carcaças e de uma caça ainda inicial." },
      { h: "Paleolítico Médio", p: "De cerca de 300 mil a 40 mil anos atrás, associado sobretudo aos neandertais e à cultura musteriense (do sítio de Le Moustier, França), com lascas preparadas pela técnica levallois, pontas e raspadores. O uso do fogo se torna comum e surgem os primeiros sepultamentos organizados, como na caverna de Shanidar (Iraque)." },
      { h: "Paleolítico Superior", p: "De cerca de 40 mil a 10 mil a.C., protagonizado pelo Homo sapiens. As ferramentas ficam sofisticadas e especializadas: lâminas finas, agulhas de osso com furo para costurar roupas, arpões de chifre e propulsores de lança. É também a grande explosão da arte: pinturas em cavernas como Chauvet e Lascaux, estatuetas e adornos." },
      { h: "Nomadismo e caça-coleta", p: "Sem agricultura, os grupos precisavam se deslocar seguindo as manadas e as estações do ano. Por isso eram nômades e tinham poucos bens, apenas o que podiam carregar. Estima-se que trabalhavam menos horas por dia que muitos agricultores posteriores e tinham dieta variada." },
      { h: "Bandos, clãs e igualitarismo", p: "Viviam em bandos de cerca de 20 a 50 pessoas, ligados por parentesco. Como não havia acúmulo de riqueza nem propriedade da terra, as diferenças sociais eram pequenas: fala-se em igualitarismo relativo, com divisão de tarefas por idade e sexo e decisões tomadas em grupo." },
      { h: "Abrigos", p: "Usavam cavernas, grutas e paredões rochosos como abrigos naturais, mas também construíam tendas de peles e galhos. Na Ucrânia, há cabanas feitas com ossos de mamute, mostrando a criatividade para enfrentar o frio da Era do Gelo." },
    ],
    facts: ["Mais de 99% da história humana se passou no Paleolítico.", "A agulha de osso permitiu roupas ajustadas contra o frio.", "Bandos pequenos e igualitários eram a regra.", "A arte rupestre floresce no Paleolítico Superior."],
    sources: ["leakey", "harari", "childe"],
  },
  {
    id: "mesolitico", region: "Europa, Oriente Médio e litorais", title: "Mesolítico: o Período de Transição", period: "c. 10.000–8000 a.C. (varia por região)",
    bg, accent: cob, fx,
    intro: "Quando a última Era do Gelo terminou, o mundo mudou rapidamente. O Mesolítico é a fase de adaptação a esse novo planeta, mais quente, e prepara o caminho para a agricultura.",
    sections: [
      { h: "O fim da Era do Gelo", p: "Há cerca de 11.700 anos terminou a última glaciação — chamada de Würm na Europa e de Wisconsin na América do Norte. As geleiras recuaram, o nível do mar subiu dezenas de metros, cobrindo pontes de terra como a Beríngia, e florestas tomaram o lugar das estepes geladas." },
      { h: "Adaptação ecológica", p: "Mamutes, rinocerontes-lanudos e outros animais da megafauna foram extintos, por causa do clima e da caça humana. Os grupos passaram a caçar animais menores e mais rápidos (cervos, javalis, aves) e a explorar mais peixes, moluscos, nozes e sementes silvestres." },
      { h: "Avanços tecnológicos", p: "Surgem os micrólitos, pequenas lâminas de pedra encaixadas em cabos de madeira ou osso para formar pontas de flecha, foices e arpões. O arco e flecha se difunde, assim como anzóis, redes, armadilhas e canoas escavadas em troncos — ferramentas ideais para a nova paisagem de florestas, rios e lagos." },
      { h: "Semi-sedentarização", p: "Em locais muito ricos em alimento, como litorais, estuários e margens de rios, alguns grupos passaram a ficar meses ou anos no mesmo lugar, formando assentamentos temporários. Os concheiros (montes de conchas) da Dinamarca e de Portugal são marcas dessa vida mais fixa, que antecede as aldeias neolíticas." },
    ],
    facts: ["A última glaciação terminou há cerca de 11.700 anos.", "Micrólitos são pequenas lâminas usadas em ferramentas compostas.", "Arco, flecha, anzol e canoa se espalham nesse período.", "Grupos litorâneos começam a se fixar em um lugar."],
    sources: ["mithen", "childe"],
  },
  {
    id: "neolitico", region: "Crescente Fértil, China, Américas", title: "Neolítico: a Idade da Pedra Polida", period: "c. 10.000–4000 a.C.",
    bg, accent: mus, fx,
    intro: "O arqueólogo Gordon Childe chamou de Revolução Neolítica a passagem da caça-coleta para a agricultura e a criação de animais. Não foi um evento rápido, mas mudou para sempre a forma de viver da humanidade.",
    sections: [
      { h: "A Revolução Agrícola", p: "Começou por volta de 10.000 a.C. no Crescente Fértil (Oriente Médio) e surgiu de forma independente em outros lugares: China, Mesoamérica, Andes, Nova Guiné e África. Os humanos passaram a produzir o próprio alimento em vez de apenas encontrá-lo na natureza." },
      { h: "Domesticação de plantas e animais", p: "Por seleção ao longo de gerações, plantas silvestres viraram cultivos: trigo e cevada no Oriente Médio, arroz e milhete na China, milho, feijão e abóbora na Mesoamérica, batata nos Andes. Entre os animais, cabras, ovelhas, porcos e gado bovino; o cão já havia sido domesticado ainda no Paleolítico." },
      { h: "Do nomadismo ao sedentarismo", p: "Plantar exige esperar a colheita e cuidar da terra, por isso os grupos se fixaram. Surgem as primeiras aldeias permanentes, como Jericó (com muralha de pedra) e Çatalhüyük (Turquia), onde milhares de pessoas viviam em casas coladas, com entrada pelo telhado." },
      { h: "Pedra polida, cerâmica e tecelagem", p: "As ferramentas passaram a ser polidas com areia e água, ficando mais resistentes: machados para derrubar árvores e enxadas para revolver o solo. A cerâmica permitiu armazenar grãos e líquidos e cozinhar; a fiação e a tecelagem de lã e linho deram origem a tecidos." },
      { h: "Crescimento populacional e divisão do trabalho", p: "Com mais alimento, a população cresceu muito. As tarefas se dividiram por gênero e surgiram especializações: agricultores, pastores, ceramistas, tecelões. Nem tudo melhorou: a dieta ficou menos variada, o trabalho mais pesado e as doenças passaram dos animais para os humanos." },
      { h: "Propriedade e hierarquia", p: "Terras, rebanhos e estoques de grãos podiam ser acumulados e herdados. Nasce a noção de propriedade e, com ela, a desigualdade: chefes, famílias mais ricas e conflitos para defender ou tomar excedentes. É a semente das sociedades hierarquizadas." },
    ],
    facts: ["A agricultura surgiu de forma independente em vários continentes.", "Jericó e Çatalhüyük estão entre as aldeias mais antigas.", "A cerâmica revolucionou o armazenamento de alimentos.", "O excedente gerou propriedade e desigualdade."],
    sources: ["childe", "diamond", "harari"],
  },
  {
    id: "idade-dos-metais", region: "Oriente Médio, Europa, Ásia", title: "Idade dos Metais e as Primeiras Cidades", period: "c. 5000–1000 a.C.",
    bg, accent: red, fx,
    intro: "O domínio dos metais aumentou o poder de trabalho e de guerra das sociedades. Junto com ele vieram as cidades, os Estados e, por fim, a escrita — o marco tradicional do fim da Pré-História.",
    sections: [
      { h: "Idade do Cobre", p: "Por volta de 5000 a.C., no Oriente Médio e nos Bálcãs, começou-se a martelar e depois fundir o cobre, metal de baixo ponto de fusão. Era usado em adornos, punhais e pequenas ferramentas. Ötzi, o 'homem do gelo' encontrado nos Alpes (c. 3300 a.C.), carregava um machado de cobre." },
      { h: "Idade do Bronze", p: "A partir de cerca de 3300 a.C., a liga de cobre com estanho produziu o bronze, mais duro e durável. Armas, ferramentas e utensílios melhores exigiam estanho, raro, o que estimulou rotas de comércio de longa distância e a formação de elites guerreiras." },
      { h: "Idade do Ferro", p: "Por volta de 1200 a.C. a metalurgia do ferro se difundiu a partir da Anatólia. O ferro exige fornos mais quentes, mas é abundante: tornou armas e arados acessíveis a muito mais gente, aumentando o poder militar dos reinos e a produtividade agrícola." },
      { h: "A Revolução Urbana", p: "Nas planícies irrigadas dos grandes rios surgiram as primeiras cidades: Uruk e Ur na Mesopotâmia (c. 3500 a.C.), as cidades do Nilo no Egito e Harappa e Mohenjo-Daro no Vale do Indo. Obras de irrigação exigiam organização coletiva e produziam grandes excedentes." },
      { h: "Poder centralizado e estratificação", p: "Reis e sacerdotes passaram a controlar os excedentes, os templos e os exércitos, formando os primeiros Estados. A sociedade se dividiu em camadas: elites governantes, escribas, artesãos, comerciantes, camponeses e escravizados, geralmente prisioneiros de guerra ou devedores." },
      { h: "A invenção da escrita", p: "Por volta de 3200 a.C., os sumérios criaram a escrita cuneiforme, em tabuletas de argila, para controlar impostos e estoques; pouco depois os egípcios desenvolveram os hieróglifos. Por convenção, a escrita marca a passagem da Pré-História para a História Antiga — o que não significa que povos sem escrita não tenham história." },
    ],
    facts: ["Bronze = cobre + estanho.", "O ferro tornou armas e arados mais baratos e comuns.", "As primeiras cidades nasceram junto a grandes rios.", "A escrita cuneiforme surgiu para controlar a economia."],
    sources: ["childe", "diamond"],
  },
  {
    id: "arte-pre-historica", region: "Europa, África, Américas", title: "Cultura, Arte e Religiosidade Pré-Histórica", period: "c. 40.000–2000 a.C.",
    bg, accent: red, fx,
    intro: "Muito antes da escrita, os seres humanos já pintavam, esculpiam, erguiam monumentos e criavam rituais. Essas obras são a principal janela para o que eles pensavam e acreditavam.",
    sections: [
      { h: "Arte rupestre", p: "São pinturas e gravuras feitas em paredes de cavernas e paredões rochosos, com pigmentos minerais (ocre, carvão) misturados a gordura ou água. Mostram animais (bisões, cavalos, mamutes), cenas de caça, danças, rituais e mãos em negativo. Exemplos famosos: Chauvet e Lascaux (França), Altamira (Espanha) e a Serra da Capivara (Brasil)." },
      { h: "Arte móvel (móbile)", p: "São objetos que podiam ser transportados: estatuetas, adornos, propulsores decorados e esculturas em osso, marfim e pedra. As 'Vênus', como a Vênus de Willendorf (Áustria, c. 25 mil anos), são figuras femininas com seios, quadris e ventre volumosos, geralmente ligadas à fertilidade e à abundância." },
      { h: "Arquitetura megalítica", p: "No Neolítico e na Idade dos Metais ergueram-se monumentos com enormes blocos de pedra (megálitos). Menires são pedras verticais isoladas ou em fileiras, como em Carnac (França); dólmens são 'mesas' de pedra que serviam de câmaras funerárias; cromlechs são círculos de pedras, como Stonehenge (Inglaterra), alinhado com o nascer do sol no solstício de verão." },
      { h: "Animismo, xamanismo e fertilidade", p: "Muitos estudiosos acreditam que esses povos eram animistas, ou seja, viam espíritos em animais, plantas, rios e montanhas. Xamãs fariam a ponte entre o mundo humano e o espiritual por meio de transes e rituais. O culto à fertilidade — da mulher, da terra e dos rebanhos — ganha força com a agricultura." },
      { h: "Ritos funerários e de passagem", p: "Enterrar os mortos com cuidado, com adornos, ocre e oferendas, indica crença em alguma forma de vida após a morte. Túmulos coletivos, dólmens e sepulturas decoradas mostram também o respeito aos ancestrais. Ritos de passagem marcavam momentos como a entrada na vida adulta." },
    ],
    facts: ["Chauvet tem pinturas com mais de 30 mil anos.", "A Vênus de Willendorf mede só 11 cm.", "Stonehenge funcionava também como calendário solar.", "Sepultamentos com oferendas indicam crença no além."],
    sources: ["harari", "leakey"],
  },
  {
    id: "povoamento-americas", region: "Américas", title: "O Povoamento das Américas", period: "c. 30.000–10.000 a.C.",
    bg: americas, accent: cob, fx,
    intro: "A América foi o último grande continente ocupado pelos seres humanos. Quando e como isso aconteceu ainda gera debate — e sítios da América do Sul, incluindo o Brasil, estão no centro da discussão.",
    sections: [
      { h: "Clovis contra Pré-Clovis", p: "Durante décadas prevaleceu o modelo Clovis: os primeiros americanos seriam caçadores de grandes animais, com pontas de lança típicas encontradas em Clovis (Novo México, EUA), chegados há cerca de 13 mil anos pelo corredor interior. Novas descobertas mais antigas fortaleceram o modelo Pré-Clovis, que defende uma ocupação anterior, provavelmente pela costa." },
      { h: "Monte Verde (Chile)", p: "Escavado por Tom Dillehay, o sítio de Monte Verde, no sul do Chile, tem cerca de 14.500 anos, com restos de cabanas, plantas e carne preservados em turfa. Ficou mil anos mais antigo que Clovis e muito longe do Alasca, ajudando a derrubar a ideia de que Clovis seria a primeira cultura americana." },
      { h: "Pedra Furada (Brasil)", p: "No Parque Nacional da Serra da Capivara (Piauí), a arqueóloga Niède Guidon e sua equipe encontraram vestígios que datariam de dezenas de milhares de anos — chegando a mais de 30 mil. Essas datas são contestadas por parte dos pesquisadores, que questionam se as pedras lascadas e fogueiras são de origem humana, mas o sítio é peça-chave do debate." },
      { h: "A megafauna americana", p: "As Américas tinham mamutes e mastodontes, preguiças-gigantes (algumas com mais de 4 metros), tatus gigantes (gliptodontes), tigres-dentes-de-sabre (Smilodon) e cavalos nativos. Quase todos desapareceram entre 13 e 10 mil anos atrás, pela soma das mudanças climáticas do fim da Era do Gelo com a pressão da caça humana." },
    ],
    facts: ["Monte Verde tem cerca de 14.500 anos.", "Pedra Furada traz datas antigas e polêmicas.", "Havia cavalos nativos na América antes da extinção.", "A preguiça-gigante podia ultrapassar 4 metros."],
    sources: ["guidon", "prous", "diamond"],
  },
  {
    id: "pre-historia-brasil", region: "Brasil", title: "Pré-História do Brasil", period: "c. 12.000 a.C.–1500 d.C.",
    bg: americas, accent: mus, fx,
    intro: "Milhares de anos antes da chegada dos portugueses, o território brasileiro já era habitado por povos diversos, que deixaram crânios, pinturas, montes de conchas, cerâmicas sofisticadas e até solos fabricados.",
    sections: [
      { h: "O Povo de Luzia (Lagoa Santa, MG)", p: "Luzia é o crânio de uma mulher que viveu há cerca de 11 mil anos na região de Lagoa Santa, em Minas Gerais, um dos fósseis humanos mais antigos das Américas. Era um povo caçador-coletor que vivia em grutas, comia frutos, raízes e pequenos animais e enterrava seus mortos. Estudos de DNA mais recentes indicam que esses grupos tinham origem asiática, como os demais povos indígenas americanos. O crânio sobreviveu ao incêndio do Museu Nacional em 2018." },
      { h: "Os povos dos sambaquis", p: "Sambaquis são grandes montes artificiais de conchas, ossos e terra no litoral, principalmente do Sul e Sudeste, alguns com mais de 30 metros de altura e até 8 mil anos. Eram construídos por pescadores-coletores numerosos e organizados, que usavam os montes como marcos na paisagem, moradia e cemitério. Também esculpiam os zoólitos, belas esculturas de pedra em forma de animais." },
      { h: "Tradições de arte rupestre", p: "Os arqueólogos agrupam as pinturas brasileiras em tradições. A Tradição Nordeste, forte na Serra da Capivara (PI), mostra figuras humanas em movimento: caça, dança, sexo e rituais. A Tradição Agreste traz figuras maiores e mais estáticas. A Tradição Planalto, comum em Minas Gerais e no Brasil central, privilegia animais como cervos e peixes." },
      { h: "Sociedades agrícolas amazônicas", p: "A Amazônia abrigou sociedades populosas e complexas. Na Ilha de Marajó (PA), a cultura Marajoara (c. 400–1400 d.C.) construiu aterros e produziu urnas funerárias com pintura e relevos elaborados. A cultura Tapajônica, em Santarém, criou vasos de gargalo e cariátides, cheios de figuras de animais e humanas." },
      { h: "A Terra Preta de Índio", p: "Em muitos pontos da Amazônia existem manchas de solo escuro e muito fértil, formadas pela ação humana ao longo de séculos com carvão, restos de alimentos, cerâmica e ossos. A Terra Preta mostra que os indígenas modificaram e manejaram a floresta, que não era um 'vazio' intocado." },
    ],
    facts: ["Luzia tem cerca de 11 mil anos.", "Alguns sambaquis passam de 30 metros de altura.", "A Serra da Capivara é Patrimônio Mundial da Unesco.", "A Terra Preta ainda hoje é usada na agricultura."],
    sources: ["prous", "funari", "neves", "guidon"],
  },
];
