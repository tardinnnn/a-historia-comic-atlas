import cap3 from "@/assets/bg-cap3.jpg";
import cap4 from "@/assets/bg-cap4.jpg";
import oriente from "@/assets/c1-oriente.jpg";
import guerra from "@/assets/c1-guerra.jpg";
import china from "@/assets/c1-china.jpg";
import americas from "@/assets/c1-americas.jpg";
import egitoNovo from "@/assets/c1-egito-novo.jpg";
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
  burns: { book: "História da Civilização Ocidental, vol. 1", author: "Edward McNall Burns" },
  coe: { book: "Mexico: From the Olmecs to the Aztecs", author: "Michael D. Coe" },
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
      { h: "Por que os bárbaros migraram", p: "Segundo Burns, por volta de 350 'hordas bárbaras', entre elas godos e vândalos vindos do Baixo Danúbio e do mar Negro, entraram na Europa Ocidental em busca de terras e riquezas. Mudanças no clima e o aumento da população os empurravam para oeste, e a chegada dos hunos, nômades temidos da Ásia Central que dominaram as terras entre o Reno e o mar Cáspio, acelerou a fuga." },
      { h: "Os saques de Roma e os novos reinos", p: "Roma foi saqueada pelos gauleses (387 a.C., ainda na Antiguidade), pelos visigodos, godos vindos da Dácia (atual Romênia), em 410, e pelos vândalos, em 455, que ficaram duas semanas na cidade e levaram muitas obras de arte. Dessas invasões nasceram novos domínios, como o reino franco, na França, e os reinos de anglos, saxões e jutos, vindos da Alemanha e da Jutlândia (hoje Dinamarca e norte da Alemanha), na Inglaterra. Os hunos, que haviam devastado a Gália e a Itália, sumiram da Europa depois da derrota e da morte de seu líder, Átila, em 453." },
      { h: "Bizantinos, francos e lombardos", p: "No século VI, os bizantinos venceram os vândalos no Norte da África e os ostrogodos, godos do mar Negro fixados na Itália. Os visigodos, que ocupavam grande parte da Espanha, foram derrotados pelos francos em 507 e, no século VIII, absorvidos pela conquista muçulmana. Os lombardos, germânicos das planícies húngaras, invadiram a Itália em 568 e mantiveram um reino independente até a chegada dos francos, em 773." },
      { h: "Ruralização", p: "As cidades romanas encolheram: com insegurança, impostos altos e estradas abandonadas, o comércio de longa distância e o uso de moedas declinaram. A vida se deslocou para o campo, nas grandes propriedades (vilas), que produziam quase tudo de que precisavam." },
      { h: "O colonato", p: "Camponeses pobres e ex-escravos passaram a trabalhar nas terras dos grandes proprietários em troca de proteção e de um lote para sobreviver. Presos à terra por lei, esses colonos são os antecessores diretos dos servos medievais." },
      { h: "Fusão de direitos e costumes", p: "O direito romano, escrito, encontrou o direito consuetudinário germânico, baseado nos costumes orais de cada povo. Dos germânicos vieram o comitatus — fidelidade pessoal dos guerreiros ao seu chefe — e, do mundo romano tardio, o beneficium — a concessão de terras em troca de serviços. Juntos, deram origem às relações de vassalagem e ao feudo." },
    ],
    ["476 marca convencionalmente o início da Idade Média.", "Os hunos, liderados por Átila, empurraram os germânicos.", "O colono é o antecessor do servo.", "Comitatus + beneficium = base do feudalismo."], ["franco", "brown", "legoff", "burns"]),

  t("im-francos", "Alta Idade Média · Gália", "O Reino e o Império Carolíngio", "481–843", cap3, mus,
    "Entre os reinos germânicos, o dos francos foi o mais duradouro e chegou a reconstruir um império no Ocidente, em aliança com a Igreja.",
    [
      { h: "Dinastia Merovíngia", p: "Os francos eram uma sociedade guerreira baseada na atual Bélgica; um de seus grupos se mudou para a Gália e fundou a dinastia merovíngia. Para Burns, nenhum outro povo bárbaro influenciou tanto a formação da Europa Ocidental. Clóvis (481–511), rei dos francos ocidentais, unificou as tribos, converteu-se ao cristianismo católico e dominou a maior parte da atual França e metade da Alemanha, com o apoio da Igreja e da população galo-romana. Seus sucessores ficaram conhecidos como 'reis indolentes', pois o governo real era exercido pelos Mordomos do Paço (major domus). Um deles, Carlos Martel, venceu os árabes vindos da Espanha na Batalha de Poitiers (732), barrando seu avanço na Europa Ocidental." },
      { h: "Pepino, o Breve", p: "Filho de Carlos Martel, Pepino depôs o último merovíngio com apoio do papa e foi ungido rei (751), iniciando a dinastia Carolíngia. Em troca, derrotou os lombardos e doou ao papa terras no centro da Itália: o Patrimônio de São Pedro, origem dos Estados Pontifícios." },
      { h: "Carlos Magno", p: "Neto de Carlos Martel, Carlos Magno reinou de 768 a 814. Para cristianizar a Europa e defender e enriquecer seus domínios, estendeu o império por parte da Espanha, da Alemanha e grande parte da Itália; a leste, esmagou os ávaros, guerreiros asiáticos parecidos com os hunos, e submeteu alguns eslavos. Depois de expulsar os lombardos e devolver terras ao papado, foi coroado imperador pelo papa Leão III no Natal de 800, origem do futuro Sacro Império Romano-Germânico. Dividiu o império em condados (governados por condes) e marcas (regiões de fronteira, com marqueses), e enviava os missi dominici, 'enviados do senhor', para fiscalizar a administração e a justiça." },
      { h: "Renascimento Carolíngio", p: "Carlos Magno reuniu sábios em Aachen, liderados pelo monge inglês Alcuíno de York, e incentivou escolas junto a catedrais e mosteiros. Os copistas preservaram textos latinos clássicos e criaram a letra minúscula carolíngia, mais legível — base das letras que usamos hoje." },
      { h: "Fragmentação: Tratado de Verdun", p: "Burns resume que, após a morte de Carlos Magno (814), o império foi dividido entre três netos e se desfez. Na verdade, o filho Luís, o Piedoso, ainda governou o império inteiro até 840; só depois os netos disputaram a herança. Pelo Tratado de Verdun (843), Carlos, o Calvo, ficou com a parte ocidental (origem da França), Luís, o Germânico, com a oriental (origem da Alemanha) e Lotário com a faixa central e a Itália." },
    ],
    ["Clóvis foi o primeiro rei franco católico.", "Poitiers (732) deteve os muçulmanos na Gália.", "Carlos Magno foi coroado no Natal de 800.", "Verdun (843) esboçou França e Alemanha."], ["franco", "legoff", "burns"]),

  t("im-segundas-invasoes", "Europa", "A Segunda Onda de Invasões", "Séculos IX–X", cap3, cob,
    "Com o império carolíngio dividido, a Europa foi atacada por três lados. A insegurança fez as pessoas buscarem proteção nos senhores locais — acelerando o feudalismo.",
    [
      { h: "Vikings: piratas, mercadores e colonos", p: "Os vikings descendiam dos povos que se fixaram na Escandinávia no período das migrações. Do século VIII ao XI, esses mercadores e piratas, cujos guerreiros mais ferozes eram os berserkers ('os possessos'), atacaram em barcos longos e rasos (drakkars) o litoral europeu até Gibraltar. Subiam rios para saquear mosteiros e cidades, arrastando os barcos por terra entre um rio e outro, e lutaram contra europeus e árabes no Mediterrâneo. Pelos rios da Rússia chegaram a Constantinopla, onde serviram como mercenários (a Guarda Varegue). A oeste, foram os primeiros a viajar até a Islândia, a Groenlândia e a América do Norte (c. 1000)." },
      { h: "Vikings nas Ilhas Britânicas", p: "No século IX (Burns escreve 'século XI', provável erro), os ataques vikings foram enfrentados por Kenneth MacAlpin, de Dalriada, Rhodri Mawr, de Gwynedd, e Alfredo, o Grande, de Wessex, que formaram os reinos da Escócia, de Gales e da Inglaterra. Os vikings ficaram restritos ao Norte da Inglaterra (o Danelaw) e à região de Dublin. Mesmo assim, o rei dinamarquês Canuto governou a Inglaterra de 1016 a 1035. Em Dublin, a ameaça só acabou com a Batalha de Clontarf (1014)." },
      { h: "Agricultores, artesãos e normandos", p: "Onde se fixavam, os vikings costumavam viver como agricultores e artesãos, absorviam as culturas locais e ensinavam navegação, construção naval e metalurgia, além de deixar a poesia das sagas. Na Normandia, recebida do rei franco em 911, misturaram-se aos francos e ficaram conhecidos como normandos ('homens do Norte'), que continuariam importantes na Europa." },
      { h: "Magiares (húngaros)", p: "Vindos da região do rio Volga, na Rússia, os magiares se fixaram no século IX nas terras da atual Hungria e da Romênia. Cavaleiros nômades, faziam ataques rápidos à Europa Central e Ocidental, na mesma época das incursões vikings. Foram derrotados pelo rei alemão Oto I na Batalha de Lechfeld (955), converteram-se ao cristianismo e formaram o Reino da Hungria. Oto, por sua vez, conquistou terras do Reno até muito além do Elba, submetendo os eslavos da região." },
      { h: "Sarracenos (muçulmanos)", p: "Controlavam boa parte do Mediterrâneo e da Península Ibérica, conquistaram a Sicília e fizeram incursões no sul da Itália e da França. O comércio cristão no Mediterrâneo ficou muito reduzido, reforçando a economia rural e fechada." },
    ],
    ["Os drakkars navegavam no mar e nos rios.", "A Normandia tem esse nome por causa dos 'homens do norte'.", "Lechfeld (955) encerrou as invasões magiares.", "Os ataques aumentaram a dependência dos senhores locais."], ["bloch", "franco", "burns"]),

  t("im-eslavos", "Europa Oriental", "Os Eslavos, Bizâncio e o Nascimento da Rússia", "Séculos V–X", cap4, cob,
    "Enquanto o Ocidente se tornava franco e católico, um vasto conjunto de povos eslavos ocupava o Leste europeu e, sob influência de Bizâncio, abraçava o cristianismo ortodoxo.",
    [
      { h: "Quem eram os eslavos", p: "Os eslavos eram um grande conjunto de povos de história pouco documentada, que falavam várias línguas eslavas, todas indo-europeias. Também chamados de antes e vênetos, entre outros nomes, migraram para oeste nos séculos V e VI e se fixaram junto ao mar Báltico, aos rios Elba e Reno (segundo Burns), ao Adriático e ao mar Negro; chegaram a sitiar Constantinopla em 540." },
      { h: "Os primeiros Estados eslavos", p: "Depois fundaram vários Estados, entre eles o Império Búlgaro (681), formado por búlgaros vindos das estepes e por eslavos. Nos vales do mar Negro e nas colinas perto de Kiev, os primeiros povoados e cidades eslavas formaram a base da futura Rússia." },
      { h: "Cirilo e Metódio", p: "No século IX, missionários de Bizâncio, sobretudo os irmãos São Cirilo e São Metódio, converteram os eslavos ao cristianismo oriental. A eles se atribui o primeiro alfabeto eslavo, o glagolítico; o alfabeto cirílico, usado até hoje no russo, foi criado logo depois por seus discípulos e leva o nome de Cirilo." },
      { h: "Vikings no Rus de Kiev", p: "No século IX, vikings (os varegues) navegaram pelos grandes rios russos e dominaram os eslavos, vendendo alguns como escravos no sul; por isso a palavra 'eslavo' deu origem a 'escravo' em várias línguas europeias. A influência nórdica e pagã durou mais um século." },
      { h: "Vladimir e o batismo da Rússia", p: "Ao longo do século X, Kiev se aproximou de Bizâncio. Em 987/988, o príncipe Vladimir aceitou o cristianismo ortodoxo para si e para seu povo, um marco na história e na cultura russas. A Igreja ortodoxa, a escrita cirílica e a arte bizantina moldaram a Rússia a partir de então." },
    ],
    ["O cirílico leva o nome de São Cirilo.", "O Império Búlgaro foi fundado em 681.", "'Escravo' vem de 'eslavo'.", "Vladimir converteu a Rússia por volta de 988."], ["burns", "herrin"]),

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
      { h: "Monges e missionários", p: "Durante as invasões, o cristianismo se espalhou aos poucos pela Europa Ocidental. Por volta de 529, São Bento de Núrsia fundou em Monte Cassino uma comunidade de monges que seguiam regras estritas, a Regra de São Bento, modelo dos mosteiros ocidentais. A Irlanda já era quase toda cristã no início do século VI, graças a São Patrício. No fim do século VII, a Grã-Bretanha também se cristianizou com Santo Agostinho de Cantuária (enviado pelo papa Gregório, o Grande, em 597), São Columba na Escócia e São Davi no País de Gales." },
      { h: "Os mosteiros como centros de saber", p: "Monges percorreram a Gália e a Alemanha convertendo os germânicos. Os mosteiros viraram centros de ensino e de produção: educavam jovens, copiavam e preservavam textos gregos e latinos, criavam manuscritos com iluminuras, faziam objetos de ouro e prata, cultivavam a terra, abrigavam viajantes e cuidavam dos doentes. Os monges também aconselhavam os reis francos. Por volta de 800, toda a Europa Ocidental era governada por reis cristãos; as missões, sobretudo bizantinas, seguiram então para a Europa Central e Oriental." },
    ],
    ["A Igreja recebia o dízimo de toda a cristandade.", "'Ora et labora' é o lema beneditino.", "Franciscanos e dominicanos são do século XIII.", "Worms (1122) encerrou a Querela das Investiduras."], ["burns", "legoff", "franco"]),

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
      { h: "Justiniano (527–565)", p: "Constantinopla (atual Istambul), entre a Europa e a Ásia, virou um eixo do comércio entre os dois continentes, famosa pela riqueza, pela arte e pela arquitetura luxuosa. Ali se preservaram a cultura grega e a romana, da literatura às leis, com o cristianismo no centro da vida. Teodósio II (408–450) e Anastácio (491–518) reforçaram as finanças e as defesas, com torres e muralhas enormes. A partir de 527, Justiniano I reconstruiu grande parte da capital e, com o general Belisário, reconquistou o Norte da África, a Itália e parte da Espanha, sonhando reunir Oriente e Ocidente num império cristão. Mandou compilar o Corpus Juris Civilis, base de muitos códigos ocidentais, e reconstruiu a Basílica de Santa Sofia. Sua esposa, Teodora, teve papel político decisivo na Revolta de Nika (532). Quando ele morreu, em 565, o império ia da Espanha à Pérsia." },
      { h: "Os cercos árabes", p: "No século VII, os árabes muçulmanos conquistaram a Pérsia, o Oriente Médio, o Norte da África e, depois, a Espanha. Entre 674 e 678 cercaram Constantinopla por terra e mar, mas não conseguiram tomá-la, em parte graças ao 'fogo grego', arma incendiária que queimava até sobre a água." },
      { h: "Cesaropapismo", p: "O imperador (basileu) era chefe do Estado e também da Igreja: nomeava o patriarca de Constantinopla, convocava concílios e interferia em questões religiosas. Política e fé eram inseparáveis." },
      { h: "Os iconoclastas", p: "No século VIII, o imperador Leão III proibiu o culto às imagens (ícones) de Cristo, da Virgem e dos santos, considerado idolatria. Os iconoclastas ('quebradores de imagens') enfrentaram os iconódulos, defendidos sobretudo por monges. O conflito durou mais de um século, até a restauração das imagens em 843." },
      { h: "O Grande Cisma (1054)", p: "A rivalidade entre Roma e Constantinopla vinha desde a divisão do Império Romano e a mudança da capital no século IV. A teologia oriental tinha raízes na filosofia grega; a ocidental, no direito romano. Divergiam sobre a autoridade do papa e sobre o Espírito Santo, que para Roma procede 'do Pai e do Filho' (o filioque, acrescentado ao credo). Em 1054, o papa Leão IX e o patriarca Miguel Cerulário proibiram, cada um em sua área, os ritos da outra Igreja, e seus representantes trocaram excomunhões. Nasceram a Igreja Ortodoxa, no Oriente, e a Católica, no Ocidente. A divisão nunca foi desfeita, mas as excomunhões foram revogadas em 1965." },
      { h: "Declínio e queda", p: "O império perdeu territórios para árabes, búlgaros e turcos seljúcidas. Em 1204, a Quarta Cruzada, desviada pelos venezianos, saqueou Constantinopla. Enfraquecido, o império caiu diante dos turcos otomanos do sultão Mehmed II em 29 de maio de 1453, data usada para marcar o fim da Idade Média." },
    ],
    ["Constantinopla é a atual Istambul.", "O Corpus Juris Civilis é de Justiniano.", "Cisma de 1054: católicos × ortodoxos.", "A queda de Constantinopla em 1453 encerra a Idade Média."], ["herrin", "franco", "burns"]),

  t("im-islamismo", "Península Arábica e além", "O Mundo Islâmico e a Expansão Árabe", "Séculos VII–XIII", oriente, red,
    "No século VII, na Península Arábica, surgiu uma nova religião que, em poucas décadas, uniu as tribos árabes e criou um império da Índia à Península Ibérica.",
    [
      { h: "Maomé e a Hégira", p: "Em 610, Maomé, mercador de Meca, teve uma visão em que recebeu a missão de proclamar a grandeza de Alá, Deus Todo-Poderoso. Atraiu muitos seguidores, mas as autoridades de Meca o viam como um inimigo perigoso. Sua fuga para Medina, escapando de quem queria matá-lo, em 16 de julho de 622, é a Hégira (Migração), início do calendário islâmico. Seus ensinamentos, o islamismo ('prática da rendição', porque o fiel se rende à vontade de Alá), foram reunidos depois no Alcorão. Maomé voltou a Meca com um grande exército, conquistou a cidade (630), destruiu os ídolos da Caaba e pregou a cerca de 40 mil peregrinos, chamando-os a rezar cinco vezes por dia voltados para Meca. Quando morreu, em 632, quase toda a península Arábica era muçulmana." },
      { h: "Alcorão e Cinco Pilares", p: "O Alcorão é o livro sagrado, com as revelações recebidas por Maomé. Os Cinco Pilares são: a profissão de fé (shahada: 'Não há Deus senão Alá, e Maomé é seu profeta'), as cinco orações diárias voltadas para Meca, a esmola aos pobres (zakat), o jejum no mês do Ramadã e a peregrinação a Meca (hajj) ao menos uma vez na vida, se possível." },
      { h: "Os califados e a expansão", p: "A nova fé saiu da Arábia com os califas ('sucessores'): Abu Bakr, sogro de Maomé (Burns diz 'padrasto', erro de tradução), e Omar levaram o islã à Palestina, à Pérsia sassânida e ao Egito. Depois, os árabes conquistaram todo o Norte da África e grandes áreas da Ásia, até o oeste da Índia. A partir de 670 tentaram várias vezes tomar Constantinopla, sem sucesso, mas dominaram Chipre, a Sicília e a Espanha visigoda (711, formando Al-Andalus). O avanço na Europa foi barrado pelo franco Carlos Martel em Poitiers (732). Em 751, o império islâmico ia da fronteira franco-espanhola até a China, e Meca e Medina eram centros de uma cultura árabe sofisticada. O Califado Omíada (661–750) governou de Damasco; a disputa pela sucessão dividiu o islã entre sunitas e xiitas." },
      { h: "Legado científico e cultural", p: "Na Casa da Sabedoria de Bagdá e em Córdoba, textos gregos foram traduzidos e comentados: Avicena (Ibn Sina) escreveu o Cânone da Medicina, usado na Europa por séculos; Averróis (Ibn Rushd) comentou Aristóteles e influenciou a escolástica. Al-Khwarizmi desenvolveu a álgebra; os árabes difundiram os algarismos indo-arábicos, aperfeiçoaram o astrolábio e construíram mesquitas e palácios como a Mesquita de Córdoba e a Alhambra." },
    ],
    ["Hégira (622) é o ano 1 do calendário islâmico.", "Islã significa 'submissão' a Deus.", "Al-Andalus foi o nome da Ibéria muçulmana.", "Palavras como 'álgebra' e 'algoritmo' vêm do árabe."], ["hourani", "franco", "burns"]),

  t("im-abassidas-fatimidas", "Oriente Médio e Norte da África", "Abássidas e Fatímidas: a Era Dourada do Islã", "750–1171", oriente, mus,
    "Depois dos omíadas, dois grandes califados rivais, um sunita em Bagdá e um xiita no Cairo, fizeram do mundo islâmico o centro da ciência e da cultura.",
    [
      { h: "A revolução abássida", p: "Em 750, os abássidas, descendentes de Abbas, tio do profeta Maomé, derrubaram a dinastia omíada, que governava de Damasco, e em 762 fundaram a nova capital, Bagdá, no Iraque. Os omíadas sobreviventes fugiram para a Espanha (Al-Andalus) e em 756 fundaram em Córdoba um emirado independente, que virou califado em 929. Mais voltados para o Iraque, a Pérsia, a Índia e a Ásia Central do que para o Mediterrâneo, os abássidas fizeram de Bagdá um centro cultural, social e comercial próspero." },
      { h: "Harun al-Rashid e As Mil e Uma Noites", p: "Entre 750 e 833, o califado ganhou prestígio e poder, sobretudo com o quinto califa, Harun al-Rashid (786–809), cujo reinado abriu a chamada 'era dourada do islã'. Sua fama, que alguns julgam exagerada, vem em grande parte de As Mil e Uma Noites, inspiradas na luxuosa corte de Bagdá." },
      { h: "Al-Mamun e a Casa da Sabedoria", p: "Seu filho al-Mamun (813–833) reprimiu rebeliões, guerreou contra os bizantinos, construiu observatórios e promoveu a tradução de obras científicas e filosóficas gregas, o que mais tarde ajudou o renascimento dos estudos clássicos na Europa. Somando saberes da Índia, da Pérsia e da China, o império avançou nas artes, nas ciências, no direito, na medicina e na agricultura: difundiu os algarismos de origem indiana, aperfeiçoou o papel chinês e desenvolveu a trigonometria, a óptica, a matemática e a astronomia." },
      { h: "Os fatímidas: um califado xiita", p: "O califado fatímida foi fundado em 909, na Tunísia, por Abdullah al-Mahdi, muçulmano xiita que dizia descender de Fátima, filha de Maomé (Burns escreve 'irmã', erro). Para os xiitas, só os descendentes de Fátima e Ali podem suceder o Profeta; para os sunitas, a sucessão cabe à comunidade. Rival dos abássidas sunitas, o califado dominou o Magreb a partir de sua nova capital, Mahdia." },
      { h: "O Cairo e Al-Azhar", p: "Com a ajuda dos berberes, povo das montanhas do Norte da África, os fatímidas conquistaram o Egito e, em 969, fundaram a nova capital, al-Qahirah (o Cairo). Ali ergueram a mesquita de Al-Azhar, que virou universidade e, com a Biblioteca do Cairo, fez da cidade um grande centro de cultura. Ficaram famosos pelos objetos de vidro, metal e cerâmica e pela arquitetura, ainda visível no Cairo. No auge, governavam o Norte da África, a Sicília, a Palestina, a Síria, o Iêmen e as cidades santas de Meca e Medina." },
      { h: "Declínio e Saladino", p: "Em 1057, um califado fatímida chegou a ser proclamado brevemente em Bagdá. Depois, a dinastia perdeu o Levante e partes da Síria para os turcos e os cruzados. Disputas de sucessão levaram ao fim em 1171, quando o curdo Saladino, fundador da dinastia sunita dos aiúbidas, tomou o poder no Egito." },
    ],
    ["Bagdá foi fundada em 762.", "As Mil e Uma Noites se passam na corte de Harun al-Rashid.", "Al-Azhar é uma das universidades mais antigas do mundo.", "O Cairo foi fundado pelos fatímidas em 969."], ["hourani", "burns"]),

  t("im-africa", "África", "Axum, Gana e os Povos Bantos", "Séculos IV–XI", egitoNovo, mus,
    "Na Idade Média, a África teve impérios comerciais ricos, ligados ao mar Vermelho, ao Saara e ao oceano Índico, e uma grande expansão de povos e línguas pelo sul do continente.",
    [
      { h: "O Império de Axum", p: "O grande império comercial de Axum, no Nordeste da África, entre o mar Vermelho e o Nilo (hoje Etiópia e Eritreia), derrotou o reino de Cuche por volta de 300–350. Convertido ao cristianismo no século IV, reuniu cidades ricas e foi um importante centro comercial até o fim dos anos 600, quando perdeu espaço no comércio para os árabes muçulmanos. É famoso pelos obeliscos (estelas) gigantes; segundo Burns, são 126, e o maior chega a 34 metros." },
      { h: "O Império de Gana: ouro e sal", p: "O Império de Gana, na África Ocidental, é a nação africana mais antiga registrada pelos árabes, conhecida desde o século VIII. Não tem relação com a atual Gana: ficava em terras dos atuais Mali e Mauritânia. Controlava o comércio do ouro, obtido mais ao sul e trocado com mercadores árabes por sal e outras mercadorias. Declinou nos anos 1000, com a ascensão dos almorávidas, muçulmanos do Norte da África." },
      { h: "A expansão banto", p: "A história mais ao sul é pouco documentada, mas se sabe que povos de língua banto, vindos da região do leste da atual Nigéria e de Camarões, espalharam suas línguas, a agricultura e o uso do ferro pelo sul da África por volta do início da era cristã, substituindo aos poucos a caça e a coleta dos primeiros habitantes." },
      { h: "A costa suaíli", p: "Por volta do século VIII, povos de língua banto fundaram cidades na costa oriental da África, ligadas a reinos do interior e ao comércio do oceano Índico. Os árabes chamaram sua língua de suaíli, palavra derivada do árabe para 'da costa'." },
    ],
    ["O Império de Gana ficava no Mali e na Mauritânia.", "Ouro era trocado por sal no Saara.", "Suaíli significa 'da costa'.", "Axum adotou o cristianismo no século IV."], ["burns"]),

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

  // 6. OUTRAS REGIÕES DO MUNDO
  t("im-china-tang", "Extremo Oriente · China", "Sui e Tang: a Era Dourada da China", "589–960", china, red,
    "Depois de quase quatro séculos de guerras, a China se reunificou e viveu, com a dinastia Tang, uma das épocas mais ricas e cosmopolitas de sua história.",
    [
      { h: "Divisão e reunificação", p: "Depois da queda dos Han, a China viveu quase quatro séculos de guerras. Entre 317 e 589, povos nômades do norte, que Burns chama de hunos e turcos, invadiram o Norte do país, e o budismo se espalhou pelos vários reinos. A curta dinastia Sui (589–618) reunificou a China e abriu caminho para a dinastia Tang (618–907)." },
      { h: "Changan, a maior cidade do mundo", p: "Os Tang governaram com relativa estabilidade, preferindo funcionários leais e treinados a nobres indisciplinados. A capital, Changan (hoje Xi'an), tinha cerca de 1 milhão de habitantes, mais do que qualquer outra cidade do mundo. Com uma população de cerca de 50 milhões de pessoas, os exércitos Tang dominaram povos nômades da Ásia Central e regiões vizinhas, e a cultura chinesa influenciou a Coreia, o Japão, o Sudeste Asiático e o Tibete." },
      { h: "Rota da Seda, poesia e porcelana", p: "Os Tang reabriram a Rota da Seda, ligando a China à Pérsia, ao Oriente Médio, à Índia e à Ásia Central. Changan absorveu influências estrangeiras e virou um centro cosmopolita de comércio e manufatura. Floresceram a poesia lírica, a escultura e a cerâmica, com o surgimento da porcelana." },
      { h: "A impressão", p: "Na época Tang surgiu a impressão com blocos de madeira, e a China produziu livros impressos séculos antes de qualquer outro lugar; o mais antigo livro impresso datado é o Sutra do Diamante (868). Os tipos móveis, que Burns também atribui aos Tang, foram inventados um pouco depois, por Bi Sheng, no século XI." },
      { h: "Declínio e a dinastia Song", p: "A dinastia enfraqueceu no século VIII: em 751, os chineses foram derrotados pelos árabes na Batalha de Talas, e em 763 os tibetanos ocuparam Changan. Do início do século X até 960, a China voltou a se dividir em pequenos Estados, até a dinastia Song (Sung) assumir o poder, que manteve até o século XIII." },
    ],
    ["Changan tinha cerca de 1 milhão de habitantes.", "A porcelana surgiu na época Tang.", "O Sutra do Diamante (868) é o livro impresso datado mais antigo.", "Em Talas (751) os árabes venceram os chineses."], ["burns"]),

  t("im-japao", "Extremo Oriente · Japão", "O Japão: Yamato, Budismo e Reformas Taika", "Séculos V–XI", china, cob,
    "Inspirado pela China, o Japão criou um Estado centralizado, adotou o budismo sem abandonar o xintoísmo e construiu capitais planejadas.",
    [
      { h: "O clã Yamato", p: "Segundo a tradição japonesa, imperadores governam o Japão desde o século VII a.C. (Burns escreve 'V a.C.'). O clã Yamato, do centro-sul da ilha de Honshu, perto da atual Quioto, impôs seu poder e controlou, de forma frouxa, grande parte do território. A família imperial dizia descender de Amaterasu, a deusa do sol." },
      { h: "Budismo e xintoísmo", p: "A partir do século V, a China passou a influenciar o governo, a religião, a arquitetura e a cultura japonesas. O budismo, levado por monges vindos do continente (sobretudo da Coreia), foi introduzido em 538 (ou 552) e mudou a sociedade. Mas o xintoísmo, a antiga religião japonesa de culto à natureza, aos espíritos (kami) e aos ancestrais, não desapareceu: as duas religiões convivem até hoje." },
      { h: "Shotoku e as Reformas Taika", p: "O príncipe Shotoku Taishi (574–622), regente da imperatriz Suiko, criou um governo centralizado inspirado na dinastia Sui da China. Em 645 (Burns indica 640), começaram as Reformas Taika ('Grande Mudança'), sob o imperador Kotoku, que organizaram o governo em moldes chineses, com um serviço civil centralizado que reforçou a corte imperial." },
      { h: "Nara e a influência chinesa", p: "A nova capital, Nara, construída no início do século VIII (710), copiou o traçado de Changan, a capital Tang. A influência chinesa chegou a todos os níveis: os japoneses usaram uma forma adaptada do chinês como língua escrita oficial e, acredita-se, até o quimono se inspirou nas roupas da época Tang." },
      { h: "Heian e os Fujiwara", p: "O imperador Kammu mudou a capital em 784 para Nagaoka e, em 794, para Heian (atual Quioto). Dali o clã Fujiwara governou como regente civil até cerca de 1000 e além, enquanto a família imperial se afastava do poder real." },
    ],
    ["A família imperial dizia descender de Amaterasu.", "Taika significa 'Grande Mudança'.", "Nara copiou o traçado de Changan.", "Quioto (Heian) foi capital de 794 a 1868."], ["burns"]),

  t("im-gaznavidas", "Ásia Central e Índia", "O Império Gaznávida", "977–1186", oriente, red,
    "Fundado por um ex-escravo turco, o Império Gaznávida uniu o Afeganistão e a Pérsia oriental e levou o islamismo ao Norte da Índia.",
    [
      { h: "Sebuk Tigin, de escravo a governante", p: "Em 977, Sebuk Tigin, um ex-escravo turco, tornou-se governador de Ghazna (atual Ghazni, no Afeganistão), então sob o Império Samânida da Pérsia. Depois rompeu com os samânidas e, com o filho, estendeu seu domínio por grande parte do atual Afeganistão." },
      { h: "Mahmud de Ghazni", p: "Em 998, Mahmud, filho mais velho de Sebuk Tigin e o maior dos governantes gaznávidas, conquistou as cidades persas de Ray e Hamadã, e o império passou a ir do mar Cáspio ao Norte da Índia. Fez muitas incursões à Índia, saqueando templos e palácios e matando muita gente (segundo Burns, 50 mil indianos numa só campanha). Os saques enriqueceram Ghazna, famosa pelos prédios ornamentados, pelas bibliotecas e pela corte luxuosa." },
      { h: "O islã chega à Índia", p: "Os gaznávidas, que haviam deixado o paganismo turco, eram uma dinastia islâmica. Mahmud levou o islamismo a novas fronteiras, entre elas o Norte da Índia." },
      { h: "Seljúcidas, Lahore e o fim", p: "Depois da morte de Mahmud, em 1030, o império se fragmentou, principalmente diante do avanço dos turcos seljúcidas. Os gaznávidas mudaram a capital para Lahore, no Punjab, e continuaram fortes no noroeste da Índia até 1186, quando os gúridas, dinastia do centro do Afeganistão, tomaram Lahore; Ghazna já havia sido incendiada por eles em 1150." },
    ],
    ["Sebuk Tigin começou a vida como escravo.", "Mahmud fez cerca de 17 campanhas na Índia.", "Ghazna ficava no atual Afeganistão.", "Os gúridas encerraram o império em 1186."], ["burns"]),

  t("im-teotihuacan-andes", "Américas", "Teotihuacán, Huari e Tiahuanaco", "Séculos I–X", americas, cob,
    "Enquanto a Europa vivia a Alta Idade Média, as Américas tinham uma das maiores cidades do mundo, no México, e dois impérios nos Andes.",
    [
      { h: "Teotihuacán, a 'Cidade dos Deuses'", p: "A primeira grande cidade das Américas foi erguida no planalto central do México, a 48 km da atual Cidade do México. No auge, entre 250 e 650, tinha cerca de 150 mil habitantes e 21 km². Construída por povos que herdaram tradições olmecas, foi um grande centro religioso e comercial; vendia, entre outros produtos, a obsidiana, uma pedra vulcânica (muitas vezes verde), aos maias." },
      { h: "Uma cidade planejada", p: "Teotihuacán seguia um traçado ortogonal, com conjuntos residenciais de vários andares, oficinas, praças e um centro cerimonial dominado por pirâmides. A Pirâmide do Sol tem cerca de 225 m de lado e 65 m de altura; Burns a chama de maior construção pré-colombiana, mas a Grande Pirâmide de Cholula a supera em volume. A rua principal, ladeada por santuários e túmulos, é a Avenida dos Mortos. Milhares de murais coloridos com divindades decoravam templos e casas." },
      { h: "A queda de Teotihuacán", p: "Por volta de 550–750, a cidade foi incendiada e abandonada. Burns sugere invasores vindos de fora, mais tarde conhecidos como toltecas; muitos arqueólogos apontam também revoltas internas e crise ambiental." },
      { h: "Huari e Tiahuanaco", p: "Nos Andes, a cidade de Huari (ou Wari), perto da atual Ayacucho, no centro-sul do Peru, chegou ao auge por volta do século IX, com dezenas de milhares de habitantes (Burns cita 100 mil e uma descoberta de 2008; o sítio já era estudado desde o século XX). Sua arte se parece muito com a de Tiahuanaco, perto do lago Titicaca, na Bolívia, famosa pelo arco de pedra chamado Porta do Sol. Os dois impérios provavelmente controlaram grande parte dos Andes centrais até o declínio, por volta do século X–XI." },
    ],
    ["Teotihuacán tinha cerca de 150 mil habitantes.", "A Pirâmide do Sol tem 65 m de altura.", "A Avenida dos Mortos é a rua principal de Teotihuacán.", "A Porta do Sol fica em Tiahuanaco, na Bolívia."], ["burns", "coe"]),

  t("im-maias", "Mesoamérica", "Os Maias: Cidades-Estado, Escrita e Calendário", "c. 600 a.C.–século XVI", americas, mus,
    "Os maias criaram a civilização mais avançada e duradoura das Américas pré-colombianas, no meio da floresta tropical, com escrita completa, matemática e astronomia.",
    [
      { h: "Origem e apogeu", p: "A civilização maia se desenvolveu no Sul do México, na Guatemala e em Belize. Herdou tradições olmecas, como a construção de templos. As primeiras cidades surgiram por volta de 600 a.C., e o auge, o Período Clássico, foi entre os séculos IV e VIII (aprox. 250–900)." },
      { h: "Cidades-Estado e Tikal", p: "No apogeu, havia mais de 50 cidades-Estado, cada uma com 5 mil a 50 mil habitantes. Muitas vezes em guerra, eram ligadas por boas estradas, tinham a mesma identidade cultural e eram governadas por dinastias aliadas. A mais importante era Tikal, nas terras baixas da Guatemala; em 378, ela caiu sob a influência de Teotihuacán, que interferiu em sua dinastia." },
      { h: "Templos na floresta", p: "Cada cidade tinha um palácio real e enormes templos de pedra sobre pirâmides, com esculturas e murais coloridos. A maior parte da população era camponesa e plantava milho em clareiras abertas na floresta tropical. Os maias foram singulares por criar uma civilização na mata, e não nas planícies de grandes rios." },
      { h: "O colapso", p: "A partir de 790, muitas cidades das terras baixas entraram em crise súbita. Por volta de 950, a população, que chegara a cerca de 2 milhões segundo Burns (estimativas recentes falam em muito mais), caiu para algumas centenas de milhares. As causas incluem secas, erosão do solo, guerras e excesso de população. A civilização sobreviveu, menor, nas terras altas da Guatemala e na península de Iucatã até a conquista espanhola, no século XVI. Hoje cerca de 6 milhões de descendentes ainda falam línguas maias." },
      { h: "A escrita maia e os códices", p: "Só nas últimas décadas a decifração da escrita maia revelou muito sobre suas realizações e crenças. Os hieróglifos representavam ideias e sílabas; até onde se sabe, era a única escrita das Américas capaz de registrar todos os aspectos de uma língua falada. Os maias escreveram milhares de livros (códices) em papel de casca de árvore, mas quase todos foram destruídos pelos espanhóis; restam apenas quatro." },
      { h: "Calendário, deuses e o jogo de bola", p: "Excelentes em matemática e astronomia, usavam o zero e criaram um sistema complexo de calendários. Como em Teotihuacán, cultuavam o jaguar, entre dezenas de deuses. O sacrifício humano fazia parte do culto, e aos sacrificados se prometia uma boa vida no mundo subterrâneo. Cada cidade tinha um campo para o jogo de bola, visto como portal para esse mundo; muitas vezes, após as batalhas, os prisioneiros eram sacrificados ao fim do jogo." },
    ],
    ["Restam apenas quatro códices maias.", "Os maias usavam o zero.", "Tikal foi a maior cidade maia do Período Clássico.", "Cerca de 6 milhões de pessoas falam línguas maias hoje."], ["burns", "coe"]),

  t("im-toltecas", "México central", "Os Toltecas e Quetzalcoatl", "Séculos VIII–XII", americas, red,
    "Guerreiros vindos do Norte do México, os toltecas criaram a capital Tollan e espalharam o culto à Serpente Emplumada, lembrados depois pelos astecas como mestres de todas as artes.",
    [
      { h: "Mixcoatl e a queda de Teotihuacán", p: "Segundo Burns, os toltecas, vindos do Norte do México, contribuíram para a ruína de Teotihuacán no século VIII, saqueando e incendiando a cidade sob o comando de Mixcoatl ('Serpente de Nuvem'). Essa versão vem de tradições posteriores e é discutida pelos arqueólogos." },
      { h: "Tollan, capital tolteca", p: "O filho de Mixcoatl, Topiltzin, fundou Tollan ('Lugar dos Juncos'), perto da atual Tula, cerca de 80 km ao norte da Cidade do México. A cidade cresceu rapidamente, com palácios, campos de jogo de bola e templos-pirâmide decorados com enormes figuras de pedra (os Atlantes), um deles dedicado ao deus Quetzalcoatl, a 'Serpente Emplumada', cuja imagem aparece em todo o México antigo. Tollan teria entre 30 mil e 60 mil habitantes (Burns cita 30 mil km² para seus domínios)." },
      { h: "Chichén Itzá e os Chac Mool", p: "No fim do século X, segundo a tradição, Topiltzin e outros devotos de Quetzalcoatl foram para o leste e se fixaram na antiga cidade maia de Chichén Itzá, onde surgiram prédios em estilo maia e tolteca. Os toltecas eram famosos pelas esculturas, pelo trabalho em metal e pelas figuras de pedra reclinadas, os Chac Mool, com um prato sobre a barriga, provavelmente usado para receber os corações dos sacrificados." },
      { h: "Conquistas e queda", p: "Guerreiros, os toltecas dominaram grande parte do México central nos séculos XI e XII. Em meados do século XII, foram vencidos por tribos nômades do Norte chamadas chichimecas, entre as quais estavam os ancestrais dos astecas, que saquearam e destruíram Tollan." },
    ],
    ["Quetzalcoatl significa 'Serpente Emplumada'.", "Tula fica a cerca de 80 km da Cidade do México.", "Os Chac Mool recebiam oferendas.", "Os astecas descendem dos chichimecas."], ["burns", "coe"]),
];
