import cap3 from "@/assets/bg-cap3.jpg";
import cap4 from "@/assets/bg-cap4.jpg";
import oriente from "@/assets/c1-oriente.jpg";
import guerra from "@/assets/c1-guerra.jpg";
import type { StudySources, StudyTopic } from "@/data/chapter-types";

/** Idade Média: estudo completo (Capítulo 3 da leitura). */
export const MEDIA_SOURCES: StudySources = {
  franco: { book: "A Idade Média: Nascimento do Ocidente", author: "Hilário Franco Júnior" },
  legoff: { book: "A Civilização do Ocidente Medieval", author: "Jacques Le Goff" },
  bloch: { book: "A Sociedade Feudal", author: "Marc Bloch" },
  duby: { book: "As Três Ordens ou o Imaginário do Feudalismo", author: "Georges Duby" },
  pirenne: { book: "As Cidades da Idade Média", author: "Henri Pirenne" },
  brown: { book: "O Fim do Mundo Clássico", author: "Peter Brown" },
  herrin: { book: "Bizâncio: A Surpreendente Vida de um Império Medieval", author: "Judith Herrin" },
  hourani: { book: "Uma História dos Povos Árabes", author: "Albert Hourani" },
  maalouf: { book: "As Cruzadas Vistas pelos Árabes", author: "Amin Maalouf" },
  tuchman: { book: "Um Espelho Distante: O Terrível Século XIV", author: "Barbara Tuchman" },
  mattoso: { book: "História de Portugal", author: "José Mattoso (dir.)" },
};

const fx = { smoke: 7, fog: true, dust: 10 };
const red = "var(--vivid-red)", mus = "var(--mustard)", cob = "var(--cobalt)";
type S = { h: string; p: string };
const t = (id: string, region: string, title: string, period: string, bg: string, accent: string, intro: string, sections: S[], facts: string[], sources: string[]): StudyTopic =>
  ({ id, region, title, period, bg, accent, fx, intro, sections, facts, sources });

export const MEDIA_TOPICS: StudyTopic[] = [
  // 1. TRANSIÇÃO E ALTA IDADE MÉDIA
  t("im-germanicos", "Alta Idade Média · Europa Ocidental", "Os Germânicos e o Fim do Império Ocidental", "Séculos IV–VI", guerra, red,
    "A Idade Média (476–1453) começa com a desagregação do Império Romano do Ocidente. Não foi um colapso de um dia, mas uma longa transformação em que romanos e germânicos se misturaram.",
    [
      { h: "Migrações e invasões", p: "Os romanos chamavam de 'bárbaros' os povos que viviam fora das fronteiras e não falavam latim. No século IV, a chegada dos hunos, vindos da Ásia Central, empurrou os germânicos para dentro do império: visigodos (que saquearam Roma em 410 e se fixaram na Península Ibérica), ostrogodos (Itália), vândalos (norte da África, saque de Roma em 455), anglos e saxões (Britânia) e francos (Gália). Em 476, Odoacro depôs o último imperador do Ocidente." },
      { h: "Ruralização", p: "As cidades romanas encolheram: com insegurança, impostos altos e estradas abandonadas, o comércio de longa distância e o uso de moedas declinaram. A vida se deslocou para o campo, nas grandes propriedades (vilas), que produziam quase tudo de que precisavam." },
      { h: "O colonato", p: "Camponeses pobres e ex-escravos passaram a trabalhar nas terras dos grandes proprietários em troca de proteção e de um lote para sobreviver. Presos à terra por lei, esses colonos são os antecessores diretos dos servos medievais." },
      { h: "Fusão de direitos e costumes", p: "O direito romano, escrito, encontrou o direito consuetudinário germânico, baseado nos costumes orais de cada povo. Dos germânicos vieram o comitatus — fidelidade pessoal dos guerreiros ao seu chefe — e, do mundo romano tardio, o beneficium — a concessão de terras em troca de serviços. Juntos, deram origem às relações de vassalagem e ao feudo." },
    ],
    ["476 marca convencionalmente o início da Idade Média.", "Os hunos, liderados por Átila, empurraram os germânicos.", "O colono é o antecessor do servo.", "Comitatus + beneficium = base do feudalismo."], ["franco", "brown", "legoff"]),

  t("im-francos", "Alta Idade Média · Gália", "O Reino e o Império Carolíngio", "481–843", cap3, mus,
    "Entre os reinos germânicos, o dos francos foi o mais duradouro e chegou a reconstruir um império no Ocidente, em aliança com a Igreja.",
    [
      { h: "Dinastia Merovíngia", p: "Clóvis (481–511) unificou as tribos francas e se converteu ao cristianismo católico, ganhando o apoio da Igreja e da população galo-romana. Seus sucessores ficaram conhecidos como 'reis indolentes' ou 'mandriões', pois o governo real era exercido pelos Mordomos do Paço (major domus). Um deles, Carlos Martel, deteve o avanço muçulmano na Batalha de Poitiers (732)." },
      { h: "Pepino, o Breve", p: "Filho de Carlos Martel, Pepino depôs o último merovíngio com apoio do papa e foi ungido rei (751), iniciando a dinastia Carolíngia. Em troca, derrotou os lombardos e doou ao papa terras no centro da Itália: o Patrimônio de São Pedro, origem dos Estados Pontifícios." },
      { h: "Carlos Magno", p: "Rei de 768 a 814, conquistou lombardos, saxões e ávaros e foi coroado Imperador do Ocidente pelo papa Leão III no Natal do ano 800. Dividiu o império em condados (governados por condes) e marcas (regiões de fronteira, com marqueses), e enviava os missi dominici — 'enviados do senhor', geralmente um nobre e um bispo — para fiscalizar a administração e a justiça." },
      { h: "Renascimento Carolíngio", p: "Carlos Magno reuniu sábios em Aachen, liderados pelo monge inglês Alcuíno de York, e incentivou escolas junto a catedrais e mosteiros. Os copistas preservaram textos latinos clássicos e criaram a letra minúscula carolíngia, mais legível — base das letras que usamos hoje." },
      { h: "Fragmentação: Tratado de Verdun", p: "Após Luís, o Piedoso, seus filhos — netos de Carlos Magno — disputaram o império. Pelo Tratado de Verdun (843), Carlos, o Calvo, ficou com a parte ocidental (origem da França), Luís, o Germânico, com a oriental (origem da Alemanha) e Lotário com a faixa central e a Itália." },
    ],
    ["Clóvis foi o primeiro rei franco católico.", "Poitiers (732) deteve os muçulmanos na Gália.", "Carlos Magno foi coroado no Natal de 800.", "Verdun (843) esboçou França e Alemanha."], ["franco", "legoff"]),

  t("im-segundas-invasoes", "Europa", "A Segunda Onda de Invasões", "Séculos IX–X", cap3, cob,
    "Com o império carolíngio dividido, a Europa foi atacada por três lados. A insegurança fez as pessoas buscarem proteção nos senhores locais — acelerando o feudalismo.",
    [
      { h: "Vikings (nórdicos)", p: "Vindos da Escandinávia em barcos longos e rasos (drakkars), atacavam litorais e subiam rios para saquear mosteiros e cidades. Também comerciavam e colonizavam: fixaram-se na Inglaterra (Danelaw), na Islândia e na Groenlândia, chegaram à América do Norte (c. 1000) e receberam do rei franco a Normandia (911). No Leste, os varegues fundaram o principado de Kiev." },
      { h: "Magiares (húngaros)", p: "Cavaleiros nômades das estepes, faziam ataques rápidos à Europa Central, Itália e Germânia. Foram derrotados por Oto I na Batalha de Lechfeld (955), fixaram-se na planície da Panônia, converteram-se ao cristianismo e formaram o Reino da Hungria." },
      { h: "Sarracenos (muçulmanos)", p: "Controlavam boa parte do Mediterrâneo e da Península Ibérica, conquistaram a Sicília e fizeram incursões no sul da Itália e da França. O comércio cristão no Mediterrâneo ficou muito reduzido, reforçando a economia rural e fechada." },
    ],
    ["Os drakkars navegavam no mar e nos rios.", "A Normandia tem esse nome por causa dos 'homens do norte'.", "Lechfeld (955) encerrou as invasões magiares.", "Os ataques aumentaram a dependência dos senhores locais."], ["bloch", "franco"]),

  // 2. FEUDALISMO
  t("im-feudal-poder", "Europa Ocidental", "Feudalismo: Poder e Vassalagem", "Séculos IX–XIII", cap3, red,
    "O feudalismo foi uma forma de organizar o poder, a sociedade e a economia baseada na terra e em laços pessoais de fidelidade.",
    [
      { h: "Descentralização política", p: "Os reis continuavam existindo, mas seu poder ficou quase simbólico. Quem governava, cobrava impostos, fazia justiça e comandava soldados em cada região era o senhor feudal, dono de terras e castelos. O poder estava fragmentado em milhares de senhorios." },
      { h: "Suserania e vassalagem", p: "Um nobre (o suserano) concedia um feudo — normalmente terras, mas também cargos ou rendas — a outro nobre (o vassalo). Em troca, o vassalo devia fidelidade, ajuda militar, conselho e auxílio financeiro em ocasiões especiais (como o resgate do suserano). O suserano devia proteção e justiça. Um mesmo nobre podia ser vassalo de um e suserano de outros." },
      { h: "Homenagem e investidura", p: "O laço era firmado em cerimônia: na homenagem, o vassalo se ajoelhava, colocava as mãos entre as do suserano e jurava fidelidade, muitas vezes sobre relíquias sagradas; na investidura, o suserano entregava um objeto simbólico (um punhado de terra, um ramo, uma lança) que representava a posse do feudo." },
    ],
    ["Feudo vem de uma palavra germânica ligada a 'bem'.", "Suserano e vassalo eram ambos nobres.", "O servo não fazia parte da vassalagem.", "A quebra do juramento era chamada de felonia."], ["bloch", "franco"]),

  t("im-feudal-sociedade", "Europa Ocidental", "Feudalismo: Sociedade, Feudo e Obrigações", "Séculos IX–XIII", cap4, mus,
    "A sociedade feudal era vista como uma ordem desejada por Deus, em que cada grupo tinha uma função fixa — e a maioria trabalhava a terra.",
    [
      { h: "As três ordens", p: "Por volta do ano 1000, o bispo Adalberão de Laon descreveu a sociedade em três ordens: oratores (os que rezam, o clero), bellatores (os que lutam, a nobreza) e laboratores (os que trabalham, os camponeses). Era uma sociedade estamental: a posição vinha do nascimento e quase não havia mobilidade — a principal exceção era a carreira na Igreja." },
      { h: "O feudo e suas partes", p: "O feudo (ou senhorio) era a unidade de produção. O manso senhorial era a parte reservada ao senhor, cultivada pelos servos; o manso servil era formado pelos lotes que os camponeses cultivavam para o próprio sustento; o manso comunal incluía bosques, pastos e águas usados por todos para lenha, caça, pastagem e pesca." },
      { h: "Rotação trienal", p: "As terras eram divididas em três partes: uma recebia um cereal de inverno (trigo, centeio), outra um cultivo de primavera (aveia, leguminosas) e a terceira ficava em pousio, descansando. A cada ano as partes trocavam. Assim o solo se recuperava e a produção aumentava. A agricultura era de subsistência, com pouco excedente e quase sem moeda." },
      { h: "Obrigações servis", p: "O servo não era escravo — não podia ser vendido —, mas estava preso à terra e devia: corveia (trabalho gratuito alguns dias por semana no manso senhorial), talha (parte da produção do seu lote), banalidades (taxas para usar o moinho, o forno e o lagar do senhor), mão-morta (taxa paga pela família para herdar o lote quando o servo morria) e o dízimo (cerca de 10% da produção, pago à Igreja). Havia ainda o 'tostão de Pedro', contribuição enviada ao papa em alguns reinos." },
    ],
    ["Oratores, bellatores e laboratores.", "O pousio deixava 1/3 da terra descansando.", "Corveia = trabalho; talha = produção.", "O servo estava preso à terra, mas não era mercadoria."], ["duby", "bloch", "franco"]),

  // 3. IGREJA
  t("im-igreja", "Cristandade Ocidental", "A Igreja Católica Medieval", "Séculos V–XV", cap3, cob,
    "A Igreja foi a instituição mais poderosa da Idade Média: maior proprietária de terras, guardiã do saber e da fé, e árbitra entre reis.",
    [
      { h: "Clero secular e clero regular", p: "O clero secular (do latim saeculum, 'mundo') vivia em contato com os fiéis: papa, bispos, padres das paróquias. O clero regular vivia segundo uma regra (regula), em mosteiros e conventos: monges, monjas e abades." },
      { h: "Monacato e Regra de São Bento", p: "Bento de Núrsia fundou o mosteiro de Monte Cassino (c. 529) e escreveu uma regra baseada no lema 'Ora et labora' — reza e trabalha. Os mosteiros beneditinos tornaram-se centros de oração, trabalho agrícola, assistência e cópia de manuscritos. No século X, a abadia de Cluny liderou uma reforma da vida religiosa." },
      { h: "Ordens mendicantes", p: "No século XIII, com o crescimento das cidades, surgiram ordens que viviam de esmolas e pregavam entre o povo urbano: os franciscanos, de São Francisco de Assis, defensores da pobreza, e os dominicanos, de São Domingos, dedicados à pregação e ao estudo, muito atuantes nas universidades e na Inquisição." },
      { h: "Poder temporal e espiritual", p: "A teocracia pontifícia defendia que o papa estava acima dos reis. Suas armas eram a excomunhão (expulsão de alguém da comunidade cristã) e o interdito (proibição de sacramentos em toda uma região). Na Querela das Investiduras, o papa Gregório VII e o imperador Henrique IV disputaram quem nomeava os bispos — Henrique chegou a pedir perdão, descalço, em Canossa (1077). A Concordata de Worms (1122) definiu que o papa daria a investidura espiritual e o imperador, a temporal." },
    ],
    ["A Igreja recebia o dízimo de toda a cristandade.", "'Ora et labora' é o lema beneditino.", "Franciscanos e dominicanos são do século XIII.", "Worms (1122) encerrou a Querela das Investiduras."], ["legoff", "franco"]),

  t("im-heresias", "Cristandade Ocidental", "Heresias e Inquisição", "Séculos XII–XV", guerra, red,
    "Heresia era qualquer crença que contrariasse a doutrina oficial da Igreja. Para combatê-las, a Igreja criou cruzadas internas e tribunais especiais.",
    [
      { h: "Cátaros (albigenses)", p: "Fortes no sul da França (cidade de Albi), eram dualistas: acreditavam que o mundo material era obra do mal e que só o espírito era bom. Rejeitavam os sacramentos e a hierarquia da Igreja, e seus líderes, os 'perfeitos', viviam em extrema pobreza. Foram esmagados pela Cruzada Albigense (1209–1229)." },
      { h: "Valdenses", p: "Seguidores de Pedro Valdo, mercador de Lyon que doou seus bens. Pregavam a pobreza, liam a Bíblia na língua do povo e criticavam a riqueza do clero. Foram excomungados em 1184." },
      { h: "Lollardos", p: "Seguidores do teólogo inglês John Wycliffe (século XIV), que traduziu a Bíblia para o inglês, negou a autoridade do papa e criticou as indulgências — ideias que antecipam a Reforma Protestante." },
      { h: "O Tribunal do Santo Ofício", p: "A Inquisição medieval foi organizada pelo papado a partir de 1231, sob Gregório IX, e confiada sobretudo aos dominicanos. Os inquisidores chegavam a uma região, ouviam denúncias, interrogavam suspeitos e, a partir de 1252, foram autorizados a usar tortura para obter confissões. As penas iam de penitências e peregrinações ao confisco de bens e à prisão; os condenados à morte eram entregues ao 'braço secular' (as autoridades civis) para serem queimados." },
    ],
    ["Cátaros eram dualistas.", "Valdo pregava a pobreza evangélica.", "Wycliffe traduziu a Bíblia para o inglês.", "A Inquisição medieval foi criada em 1231."], ["legoff", "franco"]),

  // 4. MUNDO NÃO OCIDENTAL
  t("im-bizancio", "Império Romano do Oriente", "O Império Bizantino", "330–1453", oriente, mus,
    "Enquanto o Ocidente se ruralizava, a metade oriental do Império Romano sobreviveu por mais mil anos, com capital em Constantinopla, rica e cosmopolita.",
    [
      { h: "Justiniano (527–565)", p: "Com o general Belisário, reconquistou o norte da África, a Itália e parte da Espanha, tentando restaurar o antigo império. Mandou compilar o Corpus Juris Civilis, que reuniu e organizou o direito romano e é a base de muitos códigos ocidentais. Reconstruiu a Basílica de Santa Sofia, com sua imensa cúpula. Sua esposa, Teodora, teve papel político importante, como na Revolta de Nika (532)." },
      { h: "Cesaropapismo", p: "O imperador (basileu) era chefe do Estado e também da Igreja: nomeava o patriarca de Constantinopla, convocava concílios e interferia em questões religiosas. Política e fé eram inseparáveis." },
      { h: "Os iconoclastas", p: "No século VIII, o imperador Leão III proibiu o culto às imagens (ícones) de Cristo, da Virgem e dos santos, considerado idolatria. Os iconoclastas ('quebradores de imagens') enfrentaram os iconódulos, defendidos sobretudo por monges. O conflito durou mais de um século, até a restauração das imagens em 843." },
      { h: "O Grande Cisma (1054)", p: "Diferenças de língua (grego × latim), rituais, disputas teológicas e, principalmente, a disputa de autoridade entre o papa de Roma e o patriarca de Constantinopla levaram às excomunhões mútuas de 1054. Nasceram a Igreja Católica Apostólica Romana e a Igreja Ortodoxa." },
      { h: "Declínio e queda", p: "O império perdeu territórios para árabes, búlgaros e turcos seljúcidas. Em 1204, a Quarta Cruzada, desviada pelos venezianos, saqueou Constantinopla. Enfraquecido, o império caiu diante dos turcos otomanos de Maomé II em 29 de maio de 1453 — data usada para marcar o fim da Idade Média." },
    ],
    ["Constantinopla é a atual Istambul.", "O Corpus Juris Civilis é de Justiniano.", "Cisma de 1054: católicos × ortodoxos.", "A queda de Constantinopla em 1453 encerra a Idade Média."], ["herrin", "franco"]),

  t("im-islamismo", "Península Arábica e além", "O Mundo Islâmico e a Expansão Árabe", "Séculos VII–XIII", oriente, red,
    "No século VII, na Península Arábica, surgiu uma nova religião que, em poucas décadas, uniu as tribos árabes e criou um império da Índia à Península Ibérica.",
    [
      { h: "Maomé e a Hégira", p: "Maomé, comerciante de Meca, afirmou ter recebido revelações do anjo Gabriel e passou a pregar o monoteísmo: há um só Deus, Alá. Perseguido pelos comerciantes de Meca, fugiu para Medina em 622 — a Hégira, que marca o ano 1 do calendário islâmico. Em 630 voltou vitorioso a Meca e destruiu os ídolos da Caaba." },
      { h: "Alcorão e Cinco Pilares", p: "O Alcorão é o livro sagrado, com as revelações recebidas por Maomé. Os Cinco Pilares são: a profissão de fé (shahada: 'Não há Deus senão Alá, e Maomé é seu profeta'), as cinco orações diárias voltadas para Meca, a esmola aos pobres (zakat), o jejum no mês do Ramadã e a peregrinação a Meca (hajj) ao menos uma vez na vida, se possível." },
      { h: "Os califados e a expansão", p: "Após a morte de Maomé (632), o Califado Ortodoxo (os quatro primeiros califas) conquistou Pérsia, Síria e Egito. O Califado Omíada (661–750), com capital em Damasco, chegou ao norte da África, à Península Ibérica (711, formando Al-Andalus) e à Ásia Central. O Califado Abássida (750–1258), com capital em Bagdá, viveu o auge cultural. A disputa pela sucessão também dividiu o islã entre sunitas e xiitas." },
      { h: "Legado científico e cultural", p: "Na Casa da Sabedoria de Bagdá e em Córdoba, textos gregos foram traduzidos e comentados: Avicena (Ibn Sina) escreveu o Cânone da Medicina, usado na Europa por séculos; Averróis (Ibn Rushd) comentou Aristóteles e influenciou a escolástica. Al-Khwarizmi desenvolveu a álgebra; os árabes difundiram os algarismos indo-arábicos, aperfeiçoaram o astrolábio e construíram mesquitas e palácios como a Mesquita de Córdoba e a Alhambra." },
    ],
    ["Hégira (622) é o ano 1 do calendário islâmico.", "Islã significa 'submissão' a Deus.", "Al-Andalus foi o nome da Ibéria muçulmana.", "Palavras como 'álgebra' e 'algoritmo' vêm do árabe."], ["hourani", "franco"]),

  // 5. BAIXA IDADE MÉDIA
  t("im-agricola", "Europa Ocidental", "Transformações Agrícolas e Demográficas", "Séculos XI–XIII", cap4, mus,
    "Por volta do ano 1000, com o fim das grandes invasões e um clima mais ameno, a Europa começou a produzir mais e a crescer.",
    [
      { h: "Inovações técnicas", p: "A charrua, arado pesado com relha de ferro e rodas, revolvia solos argilosos do norte. O peitoral (coelheira) rígido permitiu ao cavalo puxar mais peso sem se sufocar, e a ferradura protegeu seus cascos. Moinhos de água e de vento substituíram o trabalho manual na moagem. A rotação trienal se espalhou." },
      { h: "Expansão do cultivo", p: "Florestas foram derrubadas, pântanos drenados e novas aldeias fundadas. Monges cistercienses e camponeses colonizaram terras incultas, ampliando a área cultivada." },
      { h: "Crescimento populacional", p: "Com mais alimento, a população da Europa praticamente dobrou entre os anos 1000 e 1300. A expectativa de vida aumentou, mas os feudos não conseguiam absorver tanta gente: sobravam camponeses e filhos mais novos de nobres sem herança, que buscaram saídas nas cidades, no comércio e nas Cruzadas." },
    ],
    ["A charrua tinha relha de ferro.", "O peitoral aumentou a força do cavalo.", "A população europeia dobrou entre 1000 e 1300.", "Excedente populacional alimentou as Cruzadas."], ["franco", "duby"]),

  t("im-cruzadas", "Europa e Oriente Próximo", "As Cruzadas", "1096–1270", guerra, red,
    "As Cruzadas foram expedições militares de cristãos do Ocidente ao Oriente, com a cruz costurada nas roupas como símbolo.",
    [
      { h: "Causas", p: "Religiosas: retomar Jerusalém e os lugares santos, sob domínio dos turcos seljúcidas, e ganhar a indulgência (perdão dos pecados) prometida pelo papa. Sociais: o excesso de população e os nobres sem terras (filhos mais novos, que não herdavam pela primogenitura) buscavam riqueza e feudos. Econômicas: cidades italianas queriam rotas e mercados no Oriente. Políticas: o pedido de ajuda do imperador bizantino e o desejo do papa de reunificar as Igrejas." },
      { h: "O chamado de Urbano II", p: "No Concílio de Clermont (1095), o papa Urbano II convocou os cristãos com o grito 'Deus o quer!'. Antes do exército oficial partiu a Cruzada Popular, de Pedro, o Eremita, massacrada pelos turcos." },
      { h: "As principais expedições", p: "A 1ª Cruzada (1096–1099) tomou Jerusalém e criou reinos latinos no Oriente. A 2ª fracassou. A 3ª (1189–1192), dos reis Ricardo Coração de Leão, Filipe Augusto e Frederico Barba-Ruiva, não retomou Jerusalém, conquistada por Saladino em 1187, mas garantiu acesso aos peregrinos. A 4ª (1202–1204), a 'Cruzada Comercial', foi desviada pelos venezianos e saqueou Constantinopla. Houve ainda a Cruzada das Crianças (1212) e expedições até a 8ª (1270), em que morreu o rei Luís IX. Em 1291 caiu Acre, último reduto cruzado." },
      { h: "Consequências", p: "Muitos nobres morreram ou se endividaram, enfraquecendo a nobreza feudal e fortalecendo os reis. O Mar Mediterrâneo foi reaberto ao comércio europeu, enriquecendo Veneza e Gênova; especiarias, tecidos e conhecimentos orientais chegaram à Europa. Por outro lado, aumentou a hostilidade entre cristãos, muçulmanos e judeus, vítimas de massacres." },
    ],
    ["Clermont, 1095: 'Deus o quer!'.", "Saladino retomou Jerusalém em 1187.", "A 4ª Cruzada atacou Constantinopla, cidade cristã.", "As Cruzadas impulsionaram o comércio italiano."], ["maalouf", "franco"]),

  t("im-comercio-cidades", "Europa Ocidental", "Renascimento Comercial e Urbano", "Séculos XI–XV", cap4, cob,
    "Com mais excedentes e rotas reabertas, a moeda voltou a circular, as cidades renasceram e surgiu um novo grupo social: a burguesia.",
    [
      { h: "Feiras e moeda", p: "Grandes feiras periódicas, como as de Champagne (França), reuniam mercadores do norte e do sul. A economia voltou a ser monetária: surgiram cambistas, letras de câmbio e os primeiros bancos, que deram origem à palavra 'banqueiro' (de banco, a mesa do cambista)." },
      { h: "A burguesia", p: "Os moradores dos burgos — mercadores, artesãos, banqueiros — formaram a burguesia. Não se encaixavam nas três ordens: viviam do comércio e do lucro, valorizavam o trabalho e queriam liberdade para negociar, longe das obrigações feudais." },
      { h: "Rotas comerciais", p: "A Rota do Mediterrâneo era dominada por Veneza e Gênova, que traziam do Oriente especiarias, seda e artigos de luxo. A Rota do Norte, no mar do Norte e no Báltico, era controlada pela Liga Hanseática, aliança de cidades como Lübeck e Hamburgo, que comerciava lã, peixe, madeira, peles e cereais. As duas rotas se ligavam por terra, por meio das feiras." },
      { h: "Burgos e movimento comunal", p: "As cidades nasciam junto a castelos, mosteiros ou cruzamentos de rotas, cercadas por muralhas. Os burgueses lutaram pela autonomia diante dos senhores, comprando ou conquistando cartas de franquia, que garantiam autogoverno, justiça própria e liberdade pessoal. Dizia-se que 'o ar da cidade liberta': um servo que vivesse um ano e um dia num burgo ficava livre." },
      { h: "Corporações de ofício e guildas", p: "Artesãos do mesmo ofício (sapateiros, ferreiros, tecelões) organizavam-se em corporações, que controlavam preço, qualidade, quantidade e concorrência. Hierarquia: mestre (dono da oficina), oficial ou companheiro (assalariado) e aprendiz. Os mercadores formavam as guildas para se proteger e garantir monopólios." },
    ],
    ["As feiras de Champagne ligavam norte e sul.", "Burguês = morador do burgo.", "Liga Hanseática dominava o Báltico.", "Mestre, oficial e aprendiz."], ["pirenne", "legoff"]),

  // 6. CULTURA
  t("im-escolastica", "Europa Ocidental", "Escolástica e Universidades", "Séculos XI–XIII", cap3, mus,
    "O renascimento das cidades trouxe também um renascimento intelectual: escolas, mestres, livros e um esforço para unir fé e razão.",
    [
      { h: "A escolástica", p: "Método filosófico ensinado nas escolas (daí o nome) que buscava conciliar a fé cristã com a razão, usando a lógica de Aristóteles. Partia de uma questão, apresentava argumentos contra e a favor e chegava a uma conclusão." },
      { h: "Santo Anselmo e Pedro Abelardo", p: "Santo Anselmo de Cantuária (século XI) resumiu o espírito escolástico na frase 'creio para compreender' e formulou um argumento racional para provar a existência de Deus. Pedro Abelardo, professor famoso em Paris, defendia o uso da dúvida e da razão ('duvidando chegamos à investigação'), em sua obra Sic et Non; sua história de amor com Heloísa ficou célebre." },
      { h: "Tomás de Aquino", p: "O dominicano Tomás de Aquino (1225–1274), com base nos comentários árabes de Aristóteles, escreveu a Suma Teológica, a grande síntese entre a filosofia aristotélica e o cristianismo. Para ele, fé e razão não se contradizem: ambas vêm de Deus. Formulou as 'cinco vias' para demonstrar a existência de Deus." },
      { h: "As universidades", p: "Universitas significava corporação: eram associações de mestres e alunos com autonomia e privilégios concedidos pelo papa ou pelo rei. As primeiras foram Bolonha (c. 1088, famosa pelo direito), Paris (teologia), Oxford, Salamanca e Coimbra (1290). Ensinavam as artes liberais (trivium e quadrivium) e depois teologia, direito e medicina, sempre em latim." },
    ],
    ["Bolonha é considerada a universidade mais antiga do Ocidente.", "Suma Teológica: Aristóteles + cristianismo.", "Universitas = corporação.", "O ensino era todo em latim."], ["legoff", "franco"]),

  t("im-arte", "Europa Ocidental", "Arte e Literatura Medievais", "Séculos X–XIV", cap3, cob,
    "As catedrais foram os grandes livros de pedra da Idade Média; a literatura começou a ser escrita nas línguas faladas pelo povo.",
    [
      { h: "Estilo românico (séculos X–XII)", p: "Inspirado nas construções romanas, tinha paredes grossas e pesadas, poucas e pequenas janelas, arcos plenos (semicirculares) e abóbadas de berço. As igrejas pareciam fortalezas, com interior escuro e recolhido, decorado com afrescos e esculturas que ensinavam a Bíblia a uma população que não sabia ler." },
      { h: "Estilo gótico (séculos XII–XV)", p: "Nasceu na França (basílica de Saint-Denis) e se espalhou com as cidades. Os arcos ogivais (pontiagudos), as abóbadas de cruzaria e os arcobotantes distribuíam o peso para fora, permitindo paredes finas, torres altíssimas e enormes vitrais coloridos e rosáceas. A verticalidade e a luz simbolizavam a elevação a Deus. Exemplos: Notre-Dame de Paris, Chartres, Colônia." },
      { h: "Novelas de cavalaria", p: "Contavam aventuras de cavaleiros cristãos, modelos de coragem, lealdade e devoção. A Canção de Rolando narra a morte de um sobrinho de Carlos Magno em Roncesvales; o Ciclo Arturiano traz o rei Artur, os Cavaleiros da Távola Redonda e a busca do Santo Graal." },
      { h: "Trovadorismo e línguas vulgares", p: "Trovadores cantavam o amor cortês e a sátira; em Portugal e na Galícia surgiram as cantigas de amor, de amigo e de escárnio e maldizer. As línguas 'vulgares' (do povo) ganharam literatura própria: Dante Alighieri escreveu a Divina Comédia (c. 1320) em italiano, narrando uma viagem pelo Inferno, Purgatório e Paraíso." },
    ],
    ["Românico: pesado e escuro; gótico: alto e luminoso.", "Arcobotantes sustentam as paredes góticas.", "A Divina Comédia foi escrita em italiano.", "As cantigas são a primeira literatura em galego-português."], ["legoff", "duby"]),

  // 7. CRISE DO SÉCULO XIV
  t("im-crise-xiv", "Europa", "A Crise do Século XIV: Fome, Peste e Guerra", "1315–1453", guerra, red,
    "Depois de três séculos de crescimento, a Europa viveu uma sucessão de catástrofes que abalou as bases do feudalismo.",
    [
      { h: "A Grande Fome (1315–1317)", p: "O início da chamada Pequena Idade do Gelo trouxe verões frios e chuvas intensas que apodreceram as colheitas. Com solos esgotados e terras pouco férteis ocupadas por causa do crescimento populacional, a produção desabou. Milhões morreram de fome no norte da Europa." },
      { h: "A Peste Negra (1347–1351)", p: "A peste bubônica, causada pela bactéria Yersinia pestis e transmitida por pulgas de ratos, chegou da Ásia pelas rotas comerciais, em navios genoveses vindos do mar Negro. Em poucos anos matou cerca de um terço da população europeia. Houve procissões de flagelantes e perseguições a judeus, acusados falsamente de envenenar poços. Com a falta de trabalhadores, os camponeses passaram a exigir melhores condições." },
      { h: "A Guerra dos Cem Anos (1337–1453)", p: "Conflito entre França e Inglaterra, com períodos de trégua, motivado pela sucessão ao trono francês — o rei inglês Eduardo III se dizia herdeiro — e pelo controle de Flandres, rica região têxtil que comprava lã inglesa. Os ingleses venceram batalhas como Crécy e Azincourt com seus arqueiros. A camponesa Joana d'Arc liderou a libertação de Orléans (1429) e levou Carlos VII à coroação; foi capturada e queimada como herege (1431). A França venceu em 1453." },
    ],
    ["Cerca de 1/3 dos europeus morreu na Peste Negra.", "A Pequena Idade do Gelo causou a Grande Fome.", "A Guerra dos Cem Anos durou, na verdade, 116 anos.", "Joana d'Arc foi canonizada em 1920."], ["tuchman", "franco"]),

  t("im-revoltas-estados", "Europa", "Revoltas Sociais e Centralização Monárquica", "Séculos XIV–XV", cap4, mus,
    "A crise abriu espaço para revoltas e para o fortalecimento dos reis, que passaram a concentrar o poder antes dividido entre os senhores.",
    [
      { h: "A Jacquerie (1358)", p: "Revolta de camponeses no norte da França ('Jacques' era o apelido dado aos camponeses), contra os impostos, a destruição causada pela guerra e as exigências dos senhores. Castelos foram atacados, e a revolta foi esmagada com violência pela nobreza." },
      { h: "A Revolta de Wat Tyler (1381)", p: "Na Inglaterra, um imposto por cabeça para financiar a guerra provocou a maior revolta camponesa do país. Liderados por Wat Tyler e pelo padre John Ball ('Quando Adão cavava e Eva fiava, quem era o fidalgo?'), os rebeldes ocuparam Londres e exigiram o fim da servidão. Tyler foi morto e o movimento reprimido." },
      { h: "Revoltas urbanas", p: "Nas cidades, trabalhadores sem direitos nas corporações também se levantaram. Em Florença, os Ciompi, cardadores de lã, chegaram a tomar o governo em 1378, exigindo participação política e melhores salários." },
      { h: "Centralização monárquica", p: "Com nobres mortos ou empobrecidos, os reis se fortaleceram. Aliaram-se à burguesia, que queria moeda única, pesos e medidas padronizados, segurança nas estradas e fim dos pedágios feudais; em troca, os burgueses financiavam o rei. Os monarcas criaram exércitos permanentes, burocracia, impostos gerais e tribunais reais. Assim surgiram os Estados Nacionais Modernos: Portugal, Espanha, França e Inglaterra." },
    ],
    ["'Jacques' era o apelido dos camponeses franceses.", "Wat Tyler ocupou Londres em 1381.", "Os Ciompi eram trabalhadores da lã.", "Rei + burguesia = Estado Nacional."], ["tuchman", "franco"]),

  // 8. PENÍNSULA IBÉRICA
  t("im-iberica", "Península Ibérica", "A Idade Média na Península Ibérica", "711–1492", cap3, red,
    "Durante quase oito séculos, cristãos, muçulmanos e judeus conviveram e guerrearam na Península Ibérica — e daí nasceram Portugal e Espanha.",
    [
      { h: "A Reconquista", p: "Após a conquista muçulmana de 711, um pequeno núcleo cristão resistiu nas montanhas das Astúrias, vencendo em Covadonga (c. 722). Ao longo dos séculos, os reinos cristãos avançaram para o sul, com o apoio de ordens militares e da Igreja, que dava ao movimento caráter de cruzada. A vitória de Las Navas de Tolosa (1212) foi decisiva. A Reconquista terminou em 1492, com a tomada de Granada pelos Reis Católicos." },
      { h: "Os reinos ibéricos", p: "Das Astúrias nasceu o Reino de Leão, do qual se separou Castela, que se tornou o mais poderoso. A leste formaram-se Navarra e Aragão (unido à Catalunha). O casamento de Isabel de Castela e Fernando de Aragão (1469) uniu as duas coroas e deu origem à Espanha." },
      { h: "O Condado Portucalense", p: "O rei de Leão entregou o Condado Portucalense ao nobre Henrique de Borgonha, que lutou contra os mouros. Seu filho, Afonso Henriques, venceu em São Mamede (1128), proclamou-se rei e teve a independência reconhecida por Leão (1143) e pelo papa (1179). Portugal completou sua reconquista com a tomada do Algarve (1249)." },
      { h: "A Revolução de Avis (1383–1385)", p: "Com a morte do rei D. Fernando sem herdeiro homem, o trono poderia passar a Castela. A burguesia de Lisboa e parte do povo apoiaram D. João, Mestre de Avis, que venceu os castelhanos em Aljubarrota (1385). A nova dinastia se apoiou nos comerciantes, centralizou o poder e fez de Portugal um dos primeiros Estados Nacionais da Europa." },
      { h: "Rumo ao mar", p: "Com fronteiras definidas, rei forte, burguesia interessada no comércio, localização no Atlântico e conhecimentos náuticos herdados de árabes e italianos, Portugal foi pioneiro nas Grandes Navegações, começando pela conquista de Ceuta (1415) — ponte para a Idade Moderna." },
    ],
    ["A Reconquista durou de 722 a 1492.", "Isabel e Fernando uniram Castela e Aragão.", "Afonso Henriques foi o primeiro rei de Portugal.", "Aljubarrota (1385) garantiu a independência portuguesa."], ["mattoso", "franco"]),
];
