import mesopotamia from "@/assets/c1-mesopotamia.jpg";
import egito from "@/assets/c1-egito.jpg";
import egitoNovo from "@/assets/c1-egito-novo.jpg";
import babilonia from "@/assets/c1-babilonia.jpg";
import assiria from "@/assets/c1-assiria.jpg";
import fenicia from "@/assets/c1-fenicia.jpg";
import oriente from "@/assets/c1-oriente.jpg";
import china from "@/assets/c1-china.jpg";
import egeu from "@/assets/c1-egeu.jpg";
import micenas from "@/assets/c1-micenas.jpg";
import americas from "@/assets/c1-americas.jpg";
import cap2 from "@/assets/bg-cap2.jpg";
import type { StudySources, StudyTopic } from "@/data/chapter-types";

/** Idade Antiga: estudo completo (Capítulo 2 da leitura). */
export const ANTIGA_SOURCES: StudySources = {
  pinsky: { book: "As Primeiras Civilizações", author: "Jaime Pinsky" },
  kramer: { book: "A História Começa na Suméria", author: "Samuel Noah Kramer" },
  cardoso: { book: "O Egito Antigo", author: "Ciro Flamarion Cardoso" },
  shaw: { book: "Egito Antigo: Uma Breve Introdução", author: "Ian Shaw" },
  finkelstein: { book: "A Bíblia Desenterrada", author: "Israel Finkelstein e Neil Asher Silberman" },
  vernant: { book: "As Origens do Pensamento Grego", author: "Jean-Pierre Vernant" },
  finley: { book: "Os Gregos Antigos", author: "Moses I. Finley" },
  mosse: { book: "Péricles: O Inventor da Democracia", author: "Claude Mossé" },
  beard: { book: "SPQR: Uma História da Roma Antiga", author: "Mary Beard" },
  funari: { book: "Grécia e Roma", author: "Pedro Paulo Funari" },
  guarinello: { book: "História Antiga", author: "Norberto Luiz Guarinello" },
  fairbank: { book: "China: Uma Nova História", author: "John K. Fairbank e Merle Goldman" },
  thapar: { book: "Early India", author: "Romila Thapar" },
  coe: { book: "Mexico: From the Olmecs to the Aztecs", author: "Michael D. Coe" },
  anderson: { book: "Passagens da Antiguidade ao Feudalismo", author: "Perry Anderson" },
  burns: { book: "História da Civilização Ocidental, vol. 1", author: "Edward McNall Burns" },
};

const fx = { smoke: 6, fog: false, dust: 20 };
const red = "var(--vivid-red)", mus = "var(--mustard)", cob = "var(--cobalt)";
type S = { h: string; p: string };
const t = (id: string, region: string, title: string, period: string, bg: string, accent: string, intro: string, sections: S[], facts: string[], sources: string[]): StudyTopic =>
  ({ id, region, title, period, bg, accent, fx, intro, sections, facts, sources });

export const ANTIGA_TOPICS: StudyTopic[] = [
  // ANTIGUIDADE ORIENTAL
  t("ia-escrita-estado", "Antiguidade Oriental · Crescente Fértil", "A Invenção da Escrita e o Estado", "c. 3500–3000 a.C.", mesopotamia, mus,
    "A Antiguidade Oriental (c. 3500–500 a.C.) começa quando as aldeias agrícolas dos grandes rios se transformam em cidades governadas por Estados que registram tudo por escrito.",
    [
      { h: "A escrita cuneiforme", p: "Criada pelos sumérios por volta de 3200 a.C., em Uruk, começou como desenhos (pictogramas) para contar sacos de grãos e cabeças de gado. Com o tempo, os sinais viraram marcas em forma de cunha feitas com um estilete de junco em tabuletas de argila, representando sílabas e ideias. Foi usada por mais de 3 mil anos por vários povos e idiomas." },
      { h: "A escrita hieroglífica", p: "No Egito, por volta de 3200 a.C., surgiram os hieróglifos ('escrita sagrada'), que misturavam sinais de ideias e de sons. Eram gravados em templos e túmulos; para o dia a dia, os escribas usavam formas simplificadas (hierática e demótica) sobre papiro. Foram decifrados em 1822 por Champollion graças à Pedra de Roseta." },
      { h: "O Crescente Fértil", p: "Faixa de terras férteis em forma de meia-lua que vai do Egito à Mesopotâmia, passando pelo Levante. Os rios Nilo, Tigre e Eufrates traziam água e lodo fértil, mas também cheias violentas e secas: era preciso construir diques, canais e reservatórios." },
      { h: "Modo de produção asiático", p: "Conceito proposto por Karl Marx para sociedades em que o Estado, personificado num rei divinizado, era o grande dono das terras e controlava as obras de irrigação. As comunidades camponesas pagavam tributos em produtos e trabalho (servidão coletiva) e uma burocracia de sacerdotes e escribas administrava os excedentes. Os historiadores discutem até que ponto o modelo se aplica, mas ele ajuda a entender o peso do Estado nessas civilizações." },
    ],
    ["A escrita nasceu para fazer contas e controlar impostos.", "Champollion decifrou os hieróglifos em 1822.", "O controle da água deu enorme poder aos governantes.", "Também é chamada de 'civilizações hidráulicas'."], ["pinsky", "kramer", "anderson"]),

  t("ia-mesopotamia-povos", "Mesopotâmia", "Mesopotâmia: os Povos entre Rios", "c. 3500–539 a.C.", babilonia, red,
    "Mesopotâmia significa 'terra entre rios' (Tigre e Eufrates, no atual Iraque). Planície aberta e sem defesas naturais, foi dominada por uma sucessão de povos.",
    [
      { h: "Sumérios", p: "Primeiros a construir cidades (c. 3500 a.C.): Ur, Uruk, Lagash e Nipur eram cidades-Estado independentes e rivais, cada uma com seu deus protetor e governadas por um patesi, chefe político e religioso." },
      { h: "Acádios", p: "Povo semita liderado por Sargão I, que por volta de 2334 a.C. conquistou as cidades sumérias e formou o primeiro império conhecido, com capital em Acad." },
      { h: "Amoritas (Primeiro Império Babilônico)", p: "Fixaram-se na Babilônia. Com Hamurábi (c. 1792–1750 a.C.), unificaram a Mesopotâmia, centralizaram a administração e criaram um código de leis escrito." },
      { h: "Assírios", p: "Do norte, com capitais em Assur e Nínive, formaram um império guerreiro (c. 1000–612 a.C.) que chegou a dominar o Egito. Caíram diante de uma aliança de medos e caldeus." },
      { h: "Caldeus (Segundo Império Babilônico)", p: "Reconstruíram a Babilônia, que viveu seu auge com Nabucodonosor II (604–562 a.C.): Jardins Suspensos, Portão de Ishtar e a conquista de Jerusalém. Em 539 a.C. a cidade foi tomada pelo persa Ciro." },
      { h: "Suméria: dos agricultores às cidades-Estado", p: "Por volta de 5000 a.C., grupos de agricultores se fixaram no Sul da Mesopotâmia, a Suméria. As colheitas fartas de cereais geravam excedentes, trocados por ferramentas e utensílios de metal vindos de regiões distantes, como os atuais Paquistão e Afeganistão. Como as terras sofriam inundações, os sumérios abriram valas e canais de escoamento. Por volta de 3000 a.C. já existiam várias cidades-Estado; a maior era Ur, com cerca de 40 mil habitantes." },
      { h: "As invenções sumérias", p: "Na Suméria nasceu o primeiro sistema de escrita: pictográfico no início, evoluiu para sinais simplificados em forma de cunha, grafados com pedaços de junco em tabuletas de argila — a escrita cuneiforme ('em forma de cunha', em latim). Os sumérios também criaram um complexo sistema jurídico e administrativo, veículos com rodas, a roda de oleiro, grandes zigurates e prédios com colunas e domos." },
      { h: "Sargão e o fim da Suméria", p: "O primeiro grande império da região foi fundado por Sargão, rei da Acádia, reino ao norte da Suméria. Por volta de 2350 a.C., todas as cidades sumérias estavam sob seu controle, e o império ia da Síria ao golfo Pérsico. A dinastia caiu por volta de 2200 a.C.; depois de 2150 a.C. os reis de Ur restauraram o poder sumério e conquistaram a Acádia. Por volta de 2000 a.C., uma invasão dos elamitas e o saque de Ur deixaram a Suméria sob domínio dos amoritas, que fizeram surgir a cidade-Estado da Babilônia." },
      { h: "Babilônia: de Hamurábi aos cassitas", p: "O poder político passou à cidade da Babilônia, na Acádia, e toda a planície ganhou esse nome. A primeira grande dinastia babilônica durou cerca de 300 anos, a partir de 1894 a.C., e chegou ao auge com Hammurabi (c. 1795–1750 a.C.). Ele estendeu o império por todo o Sul da Mesopotâmia e parte da Assíria, criou o primeiro conjunto de leis conhecido e incentivou as ciências e as escolas. Depois de sua morte, a Babilônia declinou: a partir de 1595 a.C. foi dominada pelos hititas e depois pelos cassitas, povo montanhês que fundou uma dinastia de 400 anos." },
      { h: "Assíria: o maior império já visto", p: "No século XIV a.C., a Assíria se separou da Babilônia e formou um império independente com centro em Assur. As guerras constantes fizeram dos assírios guerreiros temidos pela crueldade. Falavam uma língua quase idêntica à dos babilônios, cuja cultura absorveram, criaram máquinas de cerco e foram, ao que se acredita, os primeiros a usar o cavalo como cavalaria, e não só para puxar carros. Sargão II (722–705 a.C.) mudou a capital para Nínive e conquistou Damasco e Israel, exilando 30 mil israelitas — origem da lenda das Dez Tribos Perdidas." },
      { h: "Assurbanipal e a queda de Nínive", p: "No século VII a.C., a Assíria era o maior império que o mundo já vira. Assurbanipal (668–627 a.C.), o último grande rei, governou do golfo Pérsico ao Egito. Para administrar tanto território, os assírios construíram estradas e um serviço de correios muito eficiente. Em Nínive, Assurbanipal criou a primeira biblioteca organizada do Oriente Médio; o Museu Britânico guarda hoje 20.720 dessas tabuletas cuneiformes. Em 612 a.C., uma coalizão de medos e caldeus derrotou a Assíria, que depois passou por babilônios, persas, Alexandre (que a rebatizou de Síria), partos e romanos." },
      { h: "Babilônia caldeia e a conquista persa", p: "Com a queda assíria, a Babilônia passou aos caldeus, povo semita pouco conhecido, e voltou a prosperar. Nabucodonosor II (604–562 a.C.) conquistou a Assíria e a Palestina e reconstruiu a cidade, com o templo de Marduk, o maior deus babilônico, e os célebres Jardins Suspensos. Em 539 a.C., os persas de Ciro, o Grande, tomaram a Babilônia e puseram fim ao império, embora a cidade tenha continuado importante até meados do século IV a.C." },
    ],
    ["Mesopotâmia = 'entre rios'.", "Sargão criou o primeiro império da história.", "Babilônia teve dois grandes impérios.", "A região caiu sob domínio persa em 539 a.C."], ["kramer", "pinsky", "burns"]),

  t("ia-mesopotamia-legado", "Mesopotâmia", "Mesopotâmia: Leis, Guerra e Zigurates", "c. 3200–539 a.C.", assiria, red,
    "Além da escrita, os mesopotâmicos deixaram leis, técnicas de guerra, conhecimentos científicos e templos gigantescos.",
    [
      { h: "Código de Hamurábi", p: "Gravado numa estela de basalto com 282 leis, hoje no Museu do Louvre. Baseava-se na Lei do Talião — 'olho por olho, dente por dente' —, em que a pena devia ser equivalente ao dano. As punições variavam conforme a camada social da vítima e do réu, mostrando uma sociedade desigual." },
      { h: "Militarismo assírio", p: "Os assírios tinham exército permanente e profissional, carros de guerra, cavalaria, armas de ferro e máquinas de cerco (aríetes, torres). Usavam o terror como política: massacres, mutilações e deportação de povos inteiros para evitar revoltas." },
      { h: "Zigurates", p: "Templos em forma de pirâmide de degraus, feitos de tijolos de argila, com um santuário no topo. Eram ao mesmo tempo centro religioso, armazém e observatório astronômico. O de Babilônia (Etemenanki) pode ter inspirado o relato da Torre de Babel." },
      { h: "Ciência e literatura", p: "Sistema sexagesimal (base 60), que ainda usamos para horas, minutos e graus; calendário lunar; astronomia; e a Epopeia de Gilgamesh, um dos textos literários mais antigos, com um relato de dilúvio." },
    ],
    ["O Código de Hamurábi tem 282 leis.", "Lei do Talião: pena igual ao dano.", "A hora de 60 minutos vem da Mesopotâmia.", "Assurbanipal criou uma grande biblioteca em Nínive."], ["kramer", "pinsky"]),

  t("ia-hititas", "Anatólia (atual Turquia)", "O Império Hitita: Ferro e Carros de Guerra", "c. 2000–1193 a.C.", assiria, cob,
    "Povo guerreiro da Era do Bronze, os hititas governaram por cerca de mil anos um território que hoje abrange partes da Síria e da Turquia, rivalizando com Babilônia, Assíria e Egito.",
    [
      { h: "Como os conhecemos", p: "Muito do que se sabe sobre os hititas vem de 10 mil tabuletas de argila com escrita cuneiforme encontradas em Hattusa, na Turquia, em 1906, e das ruínas de suas cidades. Segundo Burns, eram povos de organização feudal vindos de uma região ao norte do mar Negro, que pouco depois de 3000 a.C. desceram para a Anatólia (Ásia Menor). Montavam cavalos, dirigiam carros de guerra e usavam adagas de bronze." },
      { h: "Unificação e primeiras conquistas", p: "Por volta de 2000 a.C., os Estados hititas se uniram num império com capital em Hattusa. Um dos primeiros reis, Hattusili I (1650–1620 a.C.), invadiu a Síria. Seu sucessor, Mursili I, saqueou a Babilônia, mas foi assassinado e as conquistas se perderam." },
      { h: "O auge e a Batalha de Kadesh", p: "Um império ainda mais forte surgiu em 1450 a.C. e chegou à maior extensão entre 1450 e 1200 a.C. Por volta de 1380 a.C., o rei Suppiluliuma dominava a Síria quase até Canaã. No reinado de Muwatalli, Egito e hititas disputaram a Síria, o que levou à famosa Batalha de Kadesh contra o faraó Ramsés II (c. 1300 a.C.)." },
      { h: "Ferro e colapso", p: "Acredita-se que os hititas foram os primeiros a produzir ferro em larga escala, para ferramentas e armas, iniciando a Idade do Ferro — embora a maioria das civilizações só adotasse o metal séculos depois. O poder hitita desabou de repente por volta de 1193 a.C., com a chegada de imigrantes, entre eles os Povos do Mar, uma misteriosa coalizão vinda do leste do Mediterrâneo." },
    ],
    ["Hattusa foi a capital hitita.", "10 mil tabuletas foram achadas em 1906.", "Kadesh opôs Muwatalli e Ramsés II.", "Os Povos do Mar derrubaram o império por volta de 1193 a.C."], ["burns"]),

  t("ia-egito-periodos", "Egito", "Egito Antigo: Periodização", "c. 5000–332 a.C.", egito, mus,
    "'O Egito é uma dádiva do Nilo', escreveu Heródoto. As cheias anuais do rio fertilizavam suas margens num deserto, sustentando uma civilização de quase 3 mil anos.",
    [
      { h: "Pré-Dinástico (até c. 3100 a.C.)", p: "Comunidades agrícolas (nomos) se juntaram em dois reinos: o Alto Egito (sul) e o Baixo Egito (norte, no delta). Por volta de 3100 a.C., o rei Menés (ou Narmer) unificou os dois, iniciando as dinastias." },
      { h: "Antigo Império (c. 2686–2181 a.C.)", p: "Capital em Mênfis. Época das pirâmides de Djoser e de Gizé (Quéops, Quéfren e Miquerinos). Terminou com crise política e o fortalecimento dos governadores locais (nomarcas)." },
      { h: "Médio Império (c. 2055–1650 a.C.)", p: "Reunificação com capital em Tebas, obras de irrigação e expansão para a Núbia. Terminou com a invasão dos hicsos, povo asiático que trouxe cavalos e carros de guerra." },
      { h: "Novo Império (c. 1550–1069 a.C.)", p: "Após expulsar os hicsos, o Egito virou um império militar que dominou a Núbia e o Levante. Destacam-se Hatshepsut, Tutmés III, Akhenaton, Tutancâmon e Ramsés II." },
      { h: "Período Tardio (c. 664–332 a.C.)", p: "Fase de decadência e dominações estrangeiras: núbios, assírios e persas (525 a.C.). Em 332 a.C. Alexandre, o Grande, conquistou o Egito, que depois foi governado pelos Ptolomeus até virar província romana (30 a.C.)." },
      { h: "De onde vieram os egípcios", p: "A primeira grande civilização da África começou com o povoamento do vale do Nilo, por volta de 5000 a.C. Hoje se acredita que esses colonos vinham do Saara, onde as primeiras sociedades agrícolas surgiram 2 mil anos antes, quando a região ainda não era deserto. As mesmas mudanças de clima que secaram o Saara secaram os pântanos do Nilo, tornando o vale atraente para a agricultura. Em meados do quarto milênio, o vale já era densamente povoado e dividido em dois reinos." },
      { h: "Menés e o Antigo Império segundo Burns", p: "A cronologia tradicional egípcia diz que, em 3200 a.C., o faraó Menés unificou os dois reinos, iniciando uma civilização de 3 mil anos. Burns data o Antigo Império em c. 2575–2130 a.C. (outros autores usam datas um pouco diferentes). Foi uma época de faraós poderosos e de grandes avanços na técnica, na arte, na arquitetura e nos hieróglifos. Nela se ergueram a Esfinge e as pirâmides de Gizé, ligadas ao culto de Rá, o deus sol: seu formato lembrava os raios solares e servia de escada para o faraó subir ao encontro dos deuses. A obra custou a vida de muitos trabalhadores." },
      { h: "Médio Império: ouro da Núbia e culto de Osíris", p: "Depois de secas, fome e colapso do governo central, veio o Médio Império (c. 1938–1630 a.C.). Os faraós protegeram as fronteiras, aumentaram a produção agrícola e reconquistaram a Baixa Núbia, rica em pedreiras e minas de ouro; a época ficou famosa pelas joias e pela ourivesaria. Espalhou-se o culto de Osíris, deus da morte e da ressurreição, e com ele a crença de que todos, e não só o faraó, podiam viver com os deuses após a morte. Obras gigantescas, mineração e cheias violentas do Nilo enfraqueceram o faraó e abriram caminho para os hicsos, provavelmente vindos da Palestina." },
      { h: "Novo Império: templos e o vale dos Reis", p: "No Novo Império (c. 1539–1075 a.C.), os faraós retomaram o controle e estenderam a influência egípcia à Núbia e ao Oriente Médio. É tido como um dos capítulos mais grandiosos da história egípcia: enormes templos e tumbas pintadas no vale dos Reis. Dele são faraós famosos como a rainha Hatshepsut e o rei-menino Tutankhamon." },
      { h: "O longo declínio", p: "Após a morte de Ramsés III, o último grande faraó, em 1070 a.C., o Egito se dividiu em pequenos reinos. Por volta de 719 a.C., os cuchitas conquistaram o país e o governaram com faraós próprios, até serem expulsos pelos assírios em 656 a.C. Seguiram-se a conquista persa (525 a.C.), a ocupação por Alexandre, o Grande (332 a.C.) e o domínio romano (30 a.C.)." },
    ],
    ["Menés unificou o Egito por volta de 3100 a.C.", "As pirâmides de Gizé são do Antigo Império.", "Os hicsos introduziram o cavalo no Egito.", "Cleópatra VII foi a última rainha ptolomaica."], ["cardoso", "shaw", "burns"]),

  t("ia-egito-sociedade", "Egito", "Egito Antigo: Faraó, Sociedade e Religião", "c. 3100–30 a.C.", egitoNovo, mus,
    "No Egito, política e religião eram inseparáveis: o governante era um deus na Terra e a vida inteira girava em torno dos deuses e da vida após a morte.",
    [
      { h: "Teocracia do faraó", p: "O faraó era considerado filho de Rá e encarnação de Hórus, dono de todas as terras e responsável por manter a ordem cósmica (maat). Governava com o apoio de um vizir, sacerdotes, escribas e governadores." },
      { h: "Sociedade estamental", p: "Dividida em camadas quase fixas, passadas de pais para filhos: no topo, faraó e família; depois sacerdotes, nobres e altos funcionários; escribas; soldados; artesãos e comerciantes; camponeses (felás), a imensa maioria, que pagava tributos e trabalhava nas obras públicas; e escravos, geralmente prisioneiros de guerra." },
      { h: "Politeísmo e mumificação", p: "Cultuavam muitos deuses, vários com cabeça de animal: Rá (sol), Osíris (mortos), Ísis, Hórus, Anúbis. Acreditavam que a alma precisava do corpo intacto, por isso mumificavam os mortos, retirando órgãos e desidratando o corpo com natrão. O Livro dos Mortos guiava a alma até o julgamento de Osíris." },
      { h: "A reforma de Akhenaton", p: "Amenófis IV (c. 1353–1336 a.C.) impôs o culto a um único deus, Aton, o disco solar, mudou seu nome para Akhenaton e fundou a capital Amarna. Era também uma forma de reduzir o poder dos sacerdotes de Amon. Após sua morte, Tutancâmon restaurou o politeísmo." },
      { h: "Arquitetura monumental", p: "Pirâmides (túmulos reais do Antigo Império), templos colossais como Karnak, Luxor e Abu Simbel, obeliscos e a Grande Esfinge. Tudo isso exigia matemática, astronomia e organização de milhares de trabalhadores — em geral camponeses pagos em alimentos, não escravos." },
    ],
    ["O faraó era visto como um deus vivo.", "Os felás eram a maioria da população.", "Akhenaton criou um dos primeiros cultos a um deus único.", "As pirâmides foram erguidas por trabalhadores organizados."], ["cardoso", "shaw"]),

  t("ia-hebreus", "Palestina", "Os Hebreus e o Monoteísmo Ético", "c. 1800 a.C.–70 d.C.", cap2, cob,
    "Pequeno povo do Levante, os hebreus deixaram uma das heranças mais duradouras da humanidade: a crença em um Deus único que exige comportamento justo.",
    [
      { h: "Patriarcas", p: "Segundo a Bíblia, Abraão saiu de Ur, na Mesopotâmia, e levou seu povo para Canaã. Os patriarcas (Abraão, Isaac e Jacó) eram chefes de clãs pastoris seminômades." },
      { h: "Êxodo e Juízes", p: "Uma seca levou parte dos hebreus ao Egito, onde foram escravizados. Moisés teria conduzido o Êxodo e recebido os Dez Mandamentos no Monte Sinai. De volta a Canaã, os hebreus eram liderados por juízes, chefes militares e religiosos." },
      { h: "Monarquia", p: "Para enfrentar os filisteus, as tribos se uniram sob reis: Saul, Davi (que fez de Jerusalém a capital) e Salomão (que construiu o Templo). Após Salomão, o reino se dividiu em Israel (norte, conquistado pelos assírios em 722 a.C.) e Judá (sul)." },
      { h: "Monoteísmo ético (Judaísmo)", p: "Javé é o Deus único, criador de tudo, que firma uma aliança com seu povo. Diferente de outras religiões, a fé está ligada à ética: justiça, cuidado com pobres, viúvas e estrangeiros. A Torá reúne essas leis e tradições e é a base do judaísmo, do cristianismo e do islã." },
      { h: "Cativeiro e Diáspora", p: "Em 586 a.C. Nabucodonosor II destruiu o Templo e levou parte do povo para o Cativeiro da Babilônia, encerrado por Ciro em 538 a.C. Sob domínio romano, as revoltas levaram à destruição do Segundo Templo (70 d.C.) e à Diáspora, a dispersão dos judeus pelo mundo." },
    ],
    ["Jerusalém foi capital desde o rei Davi.", "A Torá é a base das três religiões abraâmicas.", "O cativeiro na Babilônia terminou com Ciro.", "Diáspora significa 'dispersão'."], ["finkelstein", "pinsky"]),

  t("ia-fenicios", "Fenícia (atual Líbano)", "Os Fenícios: Senhores do Mar", "c. 1500–300 a.C.", fenicia, cob,
    "Espremidos entre montanhas e o Mediterrâneo, com pouca terra para plantar, os fenícios se voltaram para o mar e se tornaram os maiores comerciantes da Antiguidade.",
    [
      { h: "Talassocracia mercantil", p: "Talassocracia é o poder baseado no domínio do mar. Organizados em cidades-Estado independentes (Biblos, Sídon e Tiro) governadas por ricos comerciantes, os fenícios vendiam madeira de cedro, vidro, tecidos tingidos de púrpura e objetos de metal por todo o Mediterrâneo." },
      { h: "Colônias e Cartago", p: "Fundaram feitorias e colônias na costa da África, Sicília, Sardenha e Península Ibérica. A mais importante foi Cartago (c. 814 a.C.), que mais tarde se tornou rival de Roma. Há relatos de que contornaram a África a serviço do faraó Necao." },
      { h: "O alfabeto fonético", p: "Precisando de registros comerciais rápidos, criaram um alfabeto de 22 letras, cada uma representando um som (consoante). Muito mais simples que o cuneiforme ou os hieróglifos, foi adaptado pelos gregos (que acrescentaram vogais) e daí passou ao latim — o alfabeto que usamos hoje." },
      { h: "Origens: Ugarit e Biblos", p: "Por volta de 2000 a.C., muitos povos viviam a leste do Mediterrâneo, nas terras dos atuais Líbano, Síria e Israel. Numa estreita faixa costeira, ponto de encontro entre Ásia, África e outras terras, produziam tábuas de cedro, azeitona, vinho e tecidos, vendidos ao Egito, a Chipre, a Creta e até a Troia. Por volta de 1500 a.C. surgiram novas cidades, somando-se a Ugarit e Biblos, fundadas muito antes (c. 4000 e 3000 a.C.)." },
      { h: "A era dourada e a púrpura", p: "As maiores cidades fenícias — Tiro, Sídon e Beirute, famosas pelos bordados — entraram numa era dourada por volta de 1000 a.C. A riqueza vinha de produtos de luxo: ornamentos de ouro e prata, vidros finos e marfim lavrado. Os corantes e, sobretudo, os tecidos púrpura viraram símbolo de status. O próprio nome Fenícia vem da palavra grega para 'púrpura'." },
      { h: "Colônias e o fim da independência", p: "Potência marítima, a Fenícia fundou colônias em Chipre e na costa norte da África desde o fim do século IX a.C.; em 814 a.C. nasceu Cartago, na atual Tunísia. As cidades continuaram prósperas sob assírios e persas até que Tiro, a capital, foi saqueada por Alexandre, o Grande, em 332 a.C. (o texto de Burns traz 322, provável erro de impressão), e a região entrou no mundo grego." },
    ],
    ["Púrpura de Tiro era a cor da realeza.", "O alfabeto fenício tinha 22 letras, só consoantes.", "Cartago foi a colônia mais poderosa.", "Biblos deu origem à palavra 'Bíblia' (livro)."], ["pinsky", "guarinello", "burns"]),

  t("ia-persas", "Pérsia (atual Irã)", "O Império Persa", "550–330 a.C.", oriente, red,
    "Os persas criaram o maior império do mundo até então, do Egito à Índia, e se destacaram pela organização administrativa e pela tolerância com os povos dominados.",
    [
      { h: "Ciro, o Grande", p: "Unificou medos e persas (550 a.C.), conquistou a Lídia e a Babilônia (539 a.C.) e libertou os hebreus do cativeiro. Respeitava os costumes e religiões locais, o que facilitava a aceitação do domínio persa. Seu filho Cambises conquistou o Egito." },
      { h: "Dario I e as satrapias", p: "Dario I (522–486 a.C.) dividiu o império em cerca de 20 províncias, as satrapias, governadas por sátrapas. Para vigiá-los, havia os 'olhos e ouvidos do rei', inspetores que levavam relatórios ao soberano. Criou também uma moeda de ouro, o dárico." },
      { h: "A Estrada Real", p: "Com cerca de 2.500 km, ligava Sardes (na Anatólia) a Susa, com postos de troca de cavalos. Mensageiros percorriam o trajeto em cerca de uma semana, garantindo comunicação, comércio e deslocamento de tropas." },
      { h: "Zoroastrismo", p: "Religião fundada por Zaratustra (Zoroastro), baseada no dualismo: a luta entre o bem (Ahura Mazda) e o mal (Arimã). Cada pessoa escolhe seu lado e será julgada após a morte. Ideias como juízo final, céu e inferno influenciaram judaísmo e cristianismo." },
    ],
    ["Ciro é lembrado como libertador pelos hebreus.", "Satrapias eram as províncias persas.", "A Estrada Real tinha cerca de 2.500 km.", "O império caiu diante de Alexandre (330 a.C.)."], ["pinsky", "guarinello"]),

  // GRÉCIA
  t("ia-grecia-origens", "Grécia · Antiguidade Clássica", "Grécia: Períodos Pré-Homérico e Homérico", "2000–800 a.C.", micenas, mus,
    "A Antiguidade Ocidental ou Clássica (c. 2000 a.C.–476 d.C.) tem como protagonistas Grécia e Roma. A história grega começa nas ilhas e no litoral do mar Egeu.",
    [
      { h: "Civilização Minoica: a primeira da Europa", p: "Na ilha de Creta, entre 3000 e 1450 a.C., surgiu a civilização minoica, a primeira da Europa e, segundo Burns, a primeira do mundo a não nascer na planície de inundação de um rio. Deixou grandes palácios, cerâmicas finas e objetos de ouro e bronze. As lendas gregas falam de uma terra dourada e perdida chamada Minoa." },
      { h: "Comércio e palácios", p: "Na ilha montanhosa, os minoicos cultivavam azeitonas, trigo e uvas, criavam carneiros e pescavam. Boa parte da produção ia para o Egito, a Síria e Chipre. Por volta de 2000 a.C., a riqueza desse comércio fez crescer cidades e portos dominados pelos palácios de Cnossos, Malia, Festos e Zakros. O maior, o de Cnossos, foi descoberto em 1900 pelo arqueólogo inglês Arthur Evans; antes disso nada se sabia sobre essa civilização." },
      { h: "Minotauro e Linear A", p: "Os minoicos aparecem em lendas gregas como a do Minotauro; o touro era um animal sagrado para eles. Era uma sociedade marítima, sem grandes muralhas, com afrescos coloridos e papel de destaque para as mulheres. Criaram uma escrita de sinais silábicos, a Linear A, que ainda não foi decifrada." },
      { h: "Incêndios, Thera e o fim minoico", p: "Por volta de 1700 a.C., quase todos os palácios foram destruídos pelo fogo, por guerras ou terremotos, mas logo foram reconstruídos; vieram então cerâmicas e afrescos de excelente qualidade. Depois, uma enorme erupção vulcânica na ilha de Thera (hoje Santorini) provocou um maremoto que devastou cidades, palácios e a maioria dos barcos. Burns data a erupção em c. 1500 a.C.; estudos recentes a colocam por volta de 1600 a.C. Creta se recuperou e só perdeu a independência por volta de 1450 a.C., quando os micênicos tomaram o controle do mar Egeu." },
      { h: "Civilização Micênica (Aqueus)", p: "Os micênicos (aqueus), povo indo-europeu próspero, artístico e guerreiro, viviam na planície de Argos, na Grécia continental. Seu auge começou por volta de 1600 a.C., quando ergueram pequenas cidades fortificadas como Tirinto, Pilos e Micenas, sobre fortalezas naturais cercadas por muralhas sólidas e com palácios para a realeza." },
      { h: "Comércio e colonização micênica", p: "Por volta de 1450 a.C., os micênicos ocuparam Creta e assumiram o comércio marítimo minoico, navegando até a Ásia Menor e a Síria e negociando com a Sicília e a Itália. Também iniciaram a colonização grega, fixando-se em Rodes, em Chipre e no sudoeste da Anatólia." },
      { h: "Linear B, deuses e arte guerreira", p: "Os micênicos adaptaram a escrita minoica para uma forma antiga de grego, a Linear B, decifrada em 1952. Os textos mostram que já adoravam deuses gregos clássicos, como Poseidon, Apolo e Zeus. Sua arte, influenciada pelos minoicos, destacava a guerra em vasos, armaduras, armas e máscaras de ouro. São famosos também pelos túmulos em forma de poço." },
      { h: "Troia e a queda micênica", p: "Segundo as lendas, por volta de 1200 a.C. os micênicos saquearam Troia, na costa egeia da Anatólia, mas a expedição provavelmente foi muito exagerada por Homero na Ilíada. A civilização micênica ruiu por volta de 1120 a.C. Não se sabe ao certo por quê: a queda aconteceu numa época de grande desordem no Mediterrâneo oriental, quando o Império Hitita também desapareceu (1205 a.C., segundo Burns), e pode estar ligada aos ataques dos Povos do Mar." },
      { h: "Guerra de Troia e 1ª Diáspora", p: "A Guerra de Troia (c. 1200 a.C.), narrada por Homero na Ilíada, pode refletir conflitos reais dos micênicos pelo controle do comércio no estreito de Dardanelos. A chegada de novos povos provocou a 1ª Diáspora: gregos fugiram para ilhas e o litoral da Ásia Menor." },
      { h: "Período Homérico e os genos", p: "Os dórios, que usavam armas de ferro, invadiram a Grécia por volta de 1100 a.C., destruíram as cidades micênicas e a escrita desapareceu. Conhecemos essa época pelos poemas de Homero (Ilíada e Odisseia). A sociedade se organizava em genos: grandes comunidades familiares que possuíam a terra em comum, chefiadas por um pater." },
      { h: "Desagregação dos genos e 2ª Diáspora", p: "O crescimento da população e a falta de terras férteis levaram à divisão desigual das terras: os parentes mais próximos do pater ficaram com as melhores (eupátridas), outros com as piores (georgóis) e muitos sem nada (thetas). Os excluídos partiram para fundar colônias — a 2ª Diáspora." },
    ],
    ["Creta abrigou a primeira civilização da Europa.", "Arthur Evans descobriu Cnossos em 1900.", "Cnossos é ligado ao mito do Minotauro.", "Linear B foi decifrada em 1952.", "Os genos eram comunidades com terras coletivas."], ["finley", "funari", "burns"]),

  t("ia-grecia-polis", "Grécia", "Grécia: Arcaico, Clássico e Helenístico", "800–146 a.C.", egeu, mus,
    "Do surgimento das cidades-Estado à expansão de Alexandre, a Grécia viveu sua fase mais criativa e também suas guerras mais decisivas.",
    [
      { h: "Período Arcaico (800–500 a.C.)", p: "Consolida-se a pólis, cidade-Estado independente com acrópole, ágora, leis e deuses próprios. A colonização espalhou gregos pelo Mediterrâneo e pelo mar Negro; no sul da Itália e na Sicília, a região ficou conhecida como Magna Grécia. Atenas e Esparta tornam-se as pólis mais poderosas." },
      { h: "Guerras Médicas e Liga de Delos", p: "Entre 490 e 479 a.C., as pólis enfrentaram o Império Persa: vitórias em Maratona, Termópilas (resistência espartana), Salamina e Plateia. Depois, Atenas liderou a Liga de Delos, aliança militar cujo tesouro usou para crescer." },
      { h: "Século de Péricles", p: "Sob Péricles (c. 461–429 a.C.), Atenas viveu o auge da democracia, da filosofia, do teatro e das artes; foi construído o Partenon, na Acrópole." },
      { h: "Guerra do Peloponeso e hegemonias", p: "A rivalidade entre a Atenas da Liga de Delos e a Esparta da Liga do Peloponeso levou à guerra de 431 a 404 a.C., vencida por Esparta. Seguiram-se a hegemonia espartana e a tebana; enfraquecidas, as pólis foram dominadas por Filipe II da Macedônia em Queroneia (338 a.C.)." },
      { h: "Período Helenístico (338–146 a.C.)", p: "Alexandre, o Grande (336–323 a.C.), conquistou Pérsia, Egito e chegou à Índia, fundando cidades como Alexandria. Da fusão entre cultura grega e oriental nasceu o helenismo, com centros de saber como a Biblioteca de Alexandria. Após sua morte, o império se dividiu entre seus generais e a Grécia foi conquistada por Roma em 146 a.C." },
    ],
    ["Pólis = cidade-Estado.", "Magna Grécia ficava no sul da Itália.", "Esparta venceu a Guerra do Peloponeso.", "Alexandre fundou dezenas de cidades chamadas Alexandria."], ["finley", "mosse", "funari"]),

  t("ia-atenas", "Grécia · Ática", "Atenas: o Berço da Democracia", "c. 800–322 a.C.", egeu, cob,
    "Atenas, na região da Ática, passou por vários regimes até criar a democracia — o governo em que os cidadãos decidem diretamente.",
    [
      { h: "Da monarquia à democracia", p: "Monarquia (um rei, o basileu) → Oligarquia (poder dos eupátridas, grandes proprietários, por meio dos arcontes e do Areópago) → Tirania (governantes que tomavam o poder com apoio popular, como Pisístrato) → Democracia." },
      { h: "Os reformadores", p: "Drácon (621 a.C.) escreveu as leis, antes orais, com penas duríssimas ('draconianas'). Sólon (594 a.C.) aboliu a escravidão por dívidas e dividiu os cidadãos pela renda. Clístenes (508 a.C.), 'pai da democracia', organizou os cidadãos em demos e criou o ostracismo. Péricles ampliou a participação pagando quem exercia cargos públicos." },
      { h: "As instituições", p: "Eclésia: assembleia de todos os cidadãos, que votava leis, guerra e paz. Bulé: conselho de 500 membros sorteados que preparava os assuntos da Eclésia. Helieu (Helieia): tribunal popular com milhares de jurados sorteados." },
      { h: "Uma cidadania restrita", p: "Só eram cidadãos homens adultos, livres e filhos de pais atenienses — cerca de 10% a 20% dos habitantes. Ficavam de fora mulheres, escravos e metecos (estrangeiros, mesmo que vivessem lá há gerações). Era uma democracia direta, mas excludente." },
    ],
    ["Democracia = 'poder do povo' (demos + kratos).", "'Draconiano' vem das leis de Drácon.", "O ostracismo exilava um político por 10 anos.", "Mulheres e metecos não votavam."], ["mosse", "finley"]),

  t("ia-esparta", "Grécia · Lacônia", "Esparta: Oligarquia e Militarismo", "c. 900–371 a.C.", micenas, red,
    "Esparta, no Peloponeso, escolheu outro caminho: uma sociedade fechada, conservadora e organizada para a guerra.",
    [
      { h: "Origem dórica", p: "Fundada pelos dórios na planície da Lacônia, Esparta conquistou a vizinha Messênia e reduziu a população local à servidão. Para manter esse domínio sobre uma maioria submetida, transformou-se num quartel." },
      { h: "Estrutura social", p: "Espartíatas: descendentes dos dórios, únicos cidadãos, dedicados à guerra e à política. Periecos: homens livres, sem direitos políticos, ligados ao comércio e ao artesanato. Hilotas: servos do Estado, a maioria da população, que cultivavam a terra e eram vigiados e reprimidos com violência." },
      { h: "Estrutura política", p: "Diarquia: dois reis, chefes militares e religiosos. Gerúsia: conselho de 28 anciãos com mais de 60 anos, mais os reis, que elaborava as leis. Ápela: assembleia dos espartíatas, que aprovava ou rejeitava as propostas por aclamação. Éforos: cinco magistrados eleitos que fiscalizavam reis e cidadãos e detinham o poder real." },
      { h: "A agogê", p: "Aos 7 anos, os meninos deixavam a família e entravam na agogê, educação do Estado baseada em disciplina, obediência, resistência à dor, fome e frio, e treino militar, até os 30 anos. As meninas também faziam exercícios físicos e tinham mais liberdade que as atenienses, para gerarem filhos fortes." },
    ],
    ["Os hilotas eram muito mais numerosos que os espartíatas.", "Esparta tinha dois reis ao mesmo tempo.", "'Lacônico' (falar pouco) vem de Lacônia.", "Mulheres espartanas podiam ter propriedades."], ["finley", "funari"]),

  t("ia-grecia-cultura", "Grécia", "Grécia: Filosofia, Artes e Religião", "c. 600–150 a.C.", egeu, cob,
    "A cultura grega é a base de boa parte do pensamento ocidental: da filosofia à ciência, do teatro aos esportes.",
    [
      { h: "Do mito ao logos", p: "Os primeiros filósofos, na Jônia (século VI a.C.), passaram a buscar explicações racionais para o mundo, em vez de atribuir tudo aos deuses. Essa passagem do mito (narrativa sagrada) ao logos (razão, discurso argumentado) foi favorecida pela pólis, onde se debatia em público, pelo contato com outros povos e pela escrita alfabética." },
      { h: "Pré-socráticos e a arché", p: "Procuravam a arché, o princípio de tudo: para Tales de Mileto era a água; para Anaxímenes, o ar; para Heráclito, o fogo e a mudança permanente ('ninguém se banha duas vezes no mesmo rio'); para Pitágoras, os números; para Demócrito, os átomos." },
      { h: "Os socráticos", p: "Sócrates questionava as certezas pelo diálogo ('só sei que nada sei') e foi condenado à morte em 399 a.C. Platão, seu aluno, defendeu o mundo das ideias e escreveu A República. Aristóteles, aluno de Platão e professor de Alexandre, sistematizou a lógica, a política, a ética e a biologia." },
      { h: "Escolas helenísticas", p: "Buscavam a felicidade num mundo instável. Estoicismo (Zenão): aceitar com serenidade o que não se controla. Epicurismo (Epicuro): prazer moderado e ausência de dor. Ceticismo (Pirro): suspender o julgamento. Cinismo (Diógenes): viver de forma simples, contra as convenções." },
      { h: "Teatro, arquitetura, mitos e Olimpíadas", p: "O teatro nasceu das festas a Dioniso: tragédias (Ésquilo, Sófocles, Eurípides) e comédias (Aristófanes). Na arquitetura, as ordens dórica, jônica e coríntia. A religião era politeísta e antropomórfica: deuses do Olimpo com forma e sentimentos humanos. Os Jogos Olímpicos, desde 776 a.C., homenageavam Zeus e impunham uma trégua sagrada." },
    ],
    ["Filosofia = 'amor à sabedoria'.", "Tales é considerado o primeiro filósofo.", "As três ordens: dórica, jônica e coríntia.", "As Olimpíadas começaram em 776 a.C."], ["vernant", "finley"]),

  // ROMA
  t("ia-roma-monarquia", "Roma · Península Itálica", "Roma: a Monarquia", "753–509 a.C.", cap2, red,
    "Às margens do rio Tibre, no Lácio, uma pequena aldeia de pastores latinos se tornaria a capital de um dos maiores impérios da história.",
    [
      { h: "Rômulo e Remo", p: "Segundo a lenda, os gêmeos, filhos do deus Marte, foram jogados no Tibre, amamentados por uma loba e criados por pastores. Rômulo matou Remo e fundou Roma em 753 a.C. Historicamente, a cidade nasceu da união de aldeias de latinos e sabinos, sob forte influência dos etruscos, ao norte, e dos gregos, ao sul." },
      { h: "A sociedade", p: "Patrícios: descendentes das famílias fundadoras, donos das melhores terras e do poder político. Plebeus: camponeses, artesãos e comerciantes livres, sem direitos políticos. Clientes: plebeus ligados a um patrício, a quem prestavam serviços em troca de proteção. Escravos: em geral prisioneiros de guerra ou devedores." },
      { h: "Governo e queda", p: "Sete reis governaram com um Senado formado pelos chefes patrícios e uma Assembleia Curiata. Os três últimos eram etruscos. Em 509 a.C., os patrícios depuseram Tarquínio, o Soberbo, acusado de tirania, e fundaram a República." },
    ],
    ["Roma foi fundada, pela lenda, em 753 a.C.", "Os etruscos ensinaram engenharia aos romanos.", "Foram sete reis lendários.", "A Monarquia terminou em 509 a.C."], ["beard", "funari"]),

  t("ia-roma-republica", "Roma", "Roma: a República", "509–27 a.C.", cap2, red,
    "República vem de res publica, 'coisa pública'. Na prática, foi um governo dos patrícios — e o período em que Roma conquistou o Mediterrâneo.",
    [
      { h: "Instituições", p: "Senado: órgão vitalício de patrícios, o centro do poder, que cuidava das finanças e da política externa. Magistraturas eletivas e anuais: dois cônsules (governo e exército), pretores (justiça), censores (recenseamento e moral), questores, edis; em crises, um ditador por até seis meses. Assembleias votavam leis e elegiam magistrados." },
      { h: "Lutas entre patrícios e plebeus", p: "Os plebeus, essenciais no exército, faziam greves retirando-se da cidade. Conquistaram: o Tribunato da Plebe (494 a.C.), com tribunos que podiam vetar leis; a Lei das XII Tábuas (450 a.C.), primeiras leis escritas; a Lei Canuleia (445 a.C.), que permitiu casamentos entre patrícios e plebeus; e as Leis Licínias-Sextias (367 a.C.), que abriram o consulado aos plebeus e proibiram a escravidão por dívidas." },
      { h: "Expansão militar", p: "Roma unificou a península Itálica e, nas Guerras Púnicas (264–146 a.C.), venceu Cartago, apesar de Aníbal ter atravessado os Alpes com elefantes. Depois dominou Grécia, Egito, Gália e Oriente Próximo: o Mediterrâneo virou o Mare Nostrum ('nosso mar')." },
      { h: "A crise da República", p: "As conquistas trouxeram riqueza e milhões de escravos. Formaram-se latifúndios escravistas, e os pequenos camponeses, arruinados, migraram para Roma. Os Irmãos Graco (133–121 a.C.) tentaram uma reforma agrária e foram assassinados. Mário profissionalizou o exército, e os soldados passaram a ser fiéis aos generais. Vieram guerras civis, o Primeiro Triunvirato (César, Pompeu e Crasso), a ditadura de Júlio César (assassinado em 44 a.C.) e o Segundo Triunvirato (Otávio, Marco Antônio e Lépido)." },
    ],
    ["SPQR: 'O Senado e o Povo de Roma'.", "A Lei das XII Tábuas foi a base do direito romano.", "Cartago foi destruída em 146 a.C.", "César foi morto nos Idos de Março de 44 a.C."], ["beard", "funari", "guarinello"]),

  t("ia-roma-imperio", "Roma · Mediterrâneo", "Roma: o Império", "27 a.C.–476 d.C.", cap2, mus,
    "Com Otávio Augusto, Roma passou a ser governada por um imperador. O império viveu dois séculos de estabilidade e depois uma longa crise até a queda do Ocidente.",
    [
      { h: "Alto Império: Augusto e a Pax Romana", p: "Otávio venceu Marco Antônio e Cleópatra em Áccio (31 a.C.) e recebeu o título de Augusto (27 a.C.), concentrando o poder mas mantendo a fachada republicana. Iniciou a Pax Romana, cerca de 200 anos de relativa paz, comércio intenso e urbanização. Dinastias como a Júlio-Claudiana (Tibério, Calígula, Nero), a Flávia e a dos Antoninos (Trajano, máxima extensão, e Marco Aurélio) se sucederam." },
      { h: "Pão e circo", p: "Para conter a população pobre de Roma, os governantes distribuíam trigo gratuito e ofereciam espetáculos: lutas de gladiadores no Coliseu e corridas de carros no Circo Máximo. A expressão 'panem et circenses' é do poeta Juvenal." },
      { h: "O surgimento do Cristianismo", p: "Na Judeia, província romana, Jesus de Nazaré pregou o amor ao próximo e foi crucificado (c. 30 d.C.). Paulo de Tarso espalhou a fé entre não judeus. Os cristãos, que se recusavam a cultuar o imperador, foram perseguidos, mas a religião cresceu, sobretudo entre pobres e escravos." },
      { h: "Baixo Império: a crise do século III", p: "O fim das conquistas reduziu a chegada de escravos, provocando a crise do escravismo. Houve inflação, desvalorização da moeda, golpes militares e pressão nas fronteiras. Muitos fugiram das cidades para grandes propriedades rurais, as vilas, onde surgiu o colonato: o colono recebia um lote em troca de trabalho e ficava preso à terra — origem da servidão medieval." },
      { h: "Tentativas de reorganização", p: "Diocleciano (284–305) criou a Tetrarquia, dividindo o governo entre quatro imperadores, e tabelou preços. Constantino concedeu liberdade de culto aos cristãos pelo Édito de Milão (313) e fundou Constantinopla. Teodósio fez do cristianismo a religião oficial pelo Édito de Tessalônica (380) e, ao morrer (395), dividiu o império em Ocidente (Roma) e Oriente (Constantinopla)." },
      { h: "Invasões germânicas e queda", p: "Povos germânicos — visigodos, vândalos, francos, ostrogodos — pressionados pelos hunos, entraram no império. Roma foi saqueada em 410 e 455. Em 476, o hérulo Odoacro depôs Rômulo Augústulo, último imperador do Ocidente: data que marca o fim da Antiguidade. O Oriente sobreviveu como Império Bizantino até 1453." },
    ],
    ["Pax Romana durou cerca de dois séculos.", "O colonato prenuncia a servidão feudal.", "Édito de Milão: 313; Édito de Tessalônica: 380.", "476 d.C. marca o fim da Idade Antiga."], ["beard", "anderson", "funari"]),

  t("ia-legado-romano", "Roma", "O Legado Romano", "Herança até hoje", cap2, cob,
    "Mesmo depois de cair, Roma continuou viva nas leis, nas línguas, nas cidades e nas construções do Ocidente.",
    [
      { h: "Direito Romano", p: "A base dos sistemas jurídicos ocidentais, incluindo o brasileiro. Dividia-se em Jus Civile (direito civil, válido para os cidadãos romanos), Jus Gentium (direito das gentes, para as relações com estrangeiros e entre povos do império) e Jus Naturale (direito natural, princípios universais ligados à razão e à natureza humana). Foi compilado no Corpus Juris Civilis de Justiniano (século VI)." },
      { h: "Engenharia e arquitetura", p: "Os romanos aperfeiçoaram o arco, a abóbada e a cúpula e criaram um concreto resistente. Construíram cerca de 80 mil km de estradas pavimentadas ('todos os caminhos levam a Roma'), aquedutos que levavam água às cidades, termas, pontes, fóruns, o Panteão e o Coliseu, para 50 mil espectadores." },
      { h: "O latim", p: "Língua oficial do império, deu origem às línguas neolatinas ou românicas: português, espanhol, italiano, francês e romeno. Foi a língua da Igreja e da ciência na Europa por mais de mil anos e deixou milhares de palavras até em idiomas como o inglês." },
    ],
    ["O direito brasileiro tem raiz romana.", "O português vem do latim vulgar.", "Alguns aquedutos romanos ainda funcionam.", "O Panteão tem a maior cúpula de concreto não armado do mundo."], ["beard", "guarinello"]),

  // OUTRAS REGIÕES E TEMAS TRANSVERSAIS
  t("ia-china", "Ásia Oriental", "China Antiga: de Xia a Han", "c. 2100 a.C.–220 d.C.", china, red,
    "No vale do Rio Amarelo nasceu uma civilização que se manteria contínua por milênios, com escrita, filosofia e Estado próprios.",
    [
      { h: "Dinastia Xia: lenda ou história?", p: "Segundo Burns, a mais antiga civilização chinesa conhecida é a da dinastia Xia, que pode ter surgido por volta de 2100 a.C. no vale do rio Amarelo. Ali os arqueólogos encontraram utensílios de pedra e um crisol para derreter bronze, datados de cerca de 2000 a.C. Como as descobertas são escassas, os estudiosos ainda discutem se a dinastia Xia de fato existiu." },
      { h: "Shang: ossos oraculares e bronze", p: "A dinastia Shang se estabeleceu perto da atual cidade de Anyang a partir de 1766 a.C., data tradicional citada por Burns (hoje os historiadores preferem c. 1600 a.C.). Ela é mais bem conhecida graças a mais de 100 mil cascos de tartaruga com inscrições: o povo shang tentava prever o futuro aquecendo cascos e ossos de animais, os chamados ossos oraculares. Essas inscrições são os registros mais antigos da escrita chinesa." },
      { h: "O auge dos Shang", p: "Por volta de 1500 a.C., os Shang floresceram. Fundiam bronze para fazer vasilhames sagrados e armas, desenvolveram um sistema de escrita sofisticado e criaram esculturas detalhadas em jade e marfim. O tamanho exato do reino ainda é incerto, mas provavelmente chegava a cerca de 650 mil km²." },
      { h: "Zhou: a dinastia mais longa", p: "Por volta de 1046 a.C., os governantes do reino de Zhou, ao norte do rio Yang-tsé, tomaram o lugar dos Shang e fundaram a dinastia mais duradoura da história chinesa, com cerca de 800 anos. Os Zhou criaram o 'Mandato do Céu', ideia de que o Céu dá o poder a um governante justo e o retira de um injusto." },
      { h: "Divisão e senhores feudais", p: "Em 771 a.C., a capital foi transferida de Hao para Luoyang. Daí em diante, lutas entre reinos e senhores locais mantiveram a China dividida, até o violento Período dos Reinos Combatentes. Burns chama esse sistema de feudal e lembra que ele surgiu mais de mil anos antes do feudalismo europeu; muitos historiadores, porém, evitam a comparação direta." },
      { h: "Avanços da época Zhou", p: "Durante a dinastia Zhou foram inventadas as tabelas de multiplicação e houve avanços na fundição de ferro e na produção agrícola. Também foram reunidos os Cinco Clássicos do confucionismo, estudados desde então por gerações de eruditos chineses." },
      { h: "Qin e a Grande Muralha", p: "Qin Shi Huang unificou a China em 221 a.C., tornou-se o primeiro imperador, padronizou escrita, moedas e medidas e ligou trechos de muralhas, origem da Grande Muralha, contra os povos nômades do norte. Foi enterrado com o Exército de Terracota." },
      { h: "Han e a Rota da Seda", p: "A dinastia Han (206 a.C.–220 d.C.) consolidou o império, adotou o confucionismo como doutrina oficial, criou exames para funcionários e inventou o papel. A Rota da Seda ligou a China ao Império Romano, trocando seda, especiarias, ideias e religiões." },
      { h: "Confucionismo e taoísmo", p: "Confúcio (551–479 a.C.) ensinou a harmonia social pelo respeito à hierarquia, à família, aos ancestrais e pela virtude dos governantes. O taoísmo, atribuído a Lao-Tsé, propõe viver em harmonia com o Tao (o caminho natural), com simplicidade e equilíbrio entre yin e yang." },
    ],
    ["A escrita chinesa nasceu nos ossos oraculares.", "Foram achados mais de 100 mil cascos de tartaruga com inscrições.", "Os Zhou governaram por cerca de 800 anos.", "Qin deu nome à 'China'.", "Os Han inventaram o papel."], ["fairbank", "burns"]),

  t("ia-india", "Sul da Ásia", "Índia Antiga: Indo, Vedas, Castas e Religiões", "c. 2500 a.C.–550 d.C.", oriente, mus,
    "A Índia antiga criou cidades planejadas, um sistema social duradouro e duas grandes religiões mundiais.",
    [
      { h: "Civilização do Vale do Indo", p: "Por volta de 2500 a.C., no vale do Baixo Indo (hoje Paquistão), surgiu uma das comunidades urbanas mais desenvolvidas do mundo. Foi a primeira civilização do Sul da Ásia e cresceu graças às terras férteis do vale. Segundo Burns, cobria cerca de 500 mil km², contra 63 mil km² do Egito, e em vários aspectos era mais avançada que ele." },
      { h: "Cidades planejadas e saneamento", p: "Cerca de 100 sítios já foram escavados, e o trabalho está apenas começando. As maiores cidades, Harappa, Mohenjo-Daro e Dholavira, tinham entre 30 e 40 mil habitantes cada. Prédios de tijolo cozido seguiam um traçado de ruas em grade, sinal de planejamento urbano. Quase todas as casas de Mohenjo-Daro tinham vaso sanitário ligado a esgotos revestidos de tijolo que corriam sob as ruas, um dos sistemas de saneamento mais avançados da história." },
      { h: "Uma escrita ainda muda", p: "A escrita do Indo tem cerca de 400 sinais, gravados sobretudo em selos de pedra-sabão, e ainda não foi decifrada. Por isso muitas perguntas seguem sem resposta. Não se encontraram armas nem sinais claros de religião organizada." },
      { h: "O desaparecimento", p: "Não há explicação definitiva para o fim dessa civilização. Burns o situa por volta de 1500 a.C.; estudos mais recentes falam de um declínio gradual entre 1900 e 1300 a.C. As hipóteses incluem inundações, superpopulação, acúmulo de sal no solo, mudanças no clima e no curso dos rios e a chegada de povos arianos." },
      { h: "A Era Védica", p: "A Era Védica (c. 1500–800 a.C.) é o período em que surgiram os Vedas, quatro livros sagrados considerados os antecessores históricos do hinduísmo. Ela coincide com a chegada à Índia dos arianos, povos da Ásia Central. A palavra 'ariano' significava originalmente 'nobre'." },
      { h: "Arianos e sânscrito", p: "Não há registros históricos seguros das migrações arianas, mas o Rigveda, o mais antigo dos Vedas, descreve os arianos como povos tribais cuja vida girava em torno de cavalos e rebanhos de gado. Falavam uma forma antiga de sânscrito, a língua das escrituras hindus, da qual derivaram vários idiomas, entre eles o híndi, língua oficial da Índia moderna." },
      { h: "O sistema de castas", p: "Nos séculos seguintes, o Norte da Índia foi se arianizando. Segundo Burns, no início os arianos, de pele clara, não se misturavam aos habitantes de pele escura, o que deu origem a uma hierarquia rígida de quatro varnas: brâmanes (sacerdotes e eruditos), xátrias (guerreiros), vaixás (agricultores e comerciantes) e sudras (servos). Fora delas ficavam os dalits, os 'intocáveis'. A posição era hereditária e quase não havia mobilidade." },
      { h: "A religião védica", p: "Os principais deuses védicos eram Indra, Agni (o fogo do sacrifício) e Surya (o sol). Deuses clássicos do hinduísmo tinham papel menor, como Vishnu, ou nem apareciam, como Shiva. O centro da crença eram os sacrifícios, em especial a oferenda de soma, uma bebida alucinógena. No fim do período, a religião dos povos conquistados se misturou às tradições védicas e formou os primórdios do hinduísmo." },
      { h: "Hinduísmo", p: "Religião baseada nos Vedas e Upanixades, com muitos deuses (Brahma, Vishnu, Shiva). Ensina o samsara (ciclo de reencarnações), o karma (as ações determinam a próxima vida) e o dharma (dever de cada um), o que reforçava as castas." },
      { h: "Budismo", p: "Siddhartha Gautama, o Buda (século VI–V a.C.), ensinou que o sofrimento nasce do desejo e pode ser superado pelo Caminho Óctuplo, até o nirvana. Rejeitava as castas. O imperador Asoka, do Império Maurya, adotou e espalhou o budismo pela Ásia." },
    ],
    ["A civilização do Indo era cerca de oito vezes maior que o Egito.", "Mohenjo-Daro tinha esgoto há mais de 4 mil anos.", "A escrita do Indo, com cerca de 400 sinais, não foi decifrada.", "'Ariano' significava 'nobre'.", "São quatro varnas principais."], ["thapar", "burns"]),

  t("ia-olmecas-chavin", "Américas · Período Formativo", "Olmecas e Chavín: as Culturas-Mãe da América", "c. 1500–200 a.C.", americas, cob,
    "No chamado Período Formativo, as Américas desenvolveram, de forma independente, suas primeiras sociedades complexas.",
    [
      { h: "Olmecas: a primeira civilização da Mesoamérica", p: "A primeira civilização reconhecida da América Central ocupou as terras baixas e pantanosas de Veracruz, no litoral do golfo do México. Ruínas de aldeias, cacos de cerâmica e vestígios de agricultura mostram atividades organizadas desde o segundo milênio a.C.; delas brotou a civilização olmeca, por volta de 1500 a.C." },
      { h: "Sítios cerimoniais e cabeças colossais", p: "Os assentamentos mais importantes eram grandes sítios cerimoniais, como San Lorenzo e La Venta, com pirâmides de terra e cabeças gigantes esculpidas em pedra (basalto), provavelmente retratos de governantes. Milhares de pessoas viviam neles. La Venta sobreviveu até cerca de 400 a.C., com lavradores, pescadores, comerciantes e artesãos. Os olmecas cultuavam o jaguar, praticavam o jogo de bola e criaram formas iniciais de calendário e escrita." },
      { h: "Arte olmeca e desaparecimento", p: "Depois de 800 a.C., o estilo olmeca, que muitas vezes misturava figuras de crianças com formas de jaguar, se espalhou pela América Central até o atual El Salvador. A cultura olmeca desapareceu por volta de 400 a.C., absorvida por civilizações posteriores, como a maia, e por isso é chamada de 'cultura-mãe' da Mesoamérica. Ninguém sabe que língua falavam nem o que causou exatamente seu fim." },
      { h: "Chavín (Andes)", p: "Muito mais ao sul, no alto dos Andes peruanos, a civilização chavín floresceu de 900 a 200 a.C. em torno do centro cerimonial de Chavín de Huántar, com galerias subterrâneas e o monólito Lanzón. Seus habitantes dominavam o trabalho em pedra: ali foram achadas cerca de duzentas esculturas finamente trabalhadas, com seres metade felino, metade humano. O estilo chavín se espalhou por grande parte dos Andes, e o templo deve ter sido um centro de peregrinação para todo o Peru." },
      { h: "Agricultura e intercâmbio", p: "Essas sociedades se baseavam no milho, feijão e abóbora (Mesoamérica) e na batata e no algodão (Andes), em redes de troca de jade, obsidiana e conchas, e em elites religiosas que organizavam o trabalho e as obras." },
    ],
    ["As cabeças olmecas chegam a 3 metros.", "O jaguar era o animal sagrado olmeca.", "Chavín foi centro de peregrinação.", "As Américas criaram civilizações sem contato com a Eurásia.", "A língua dos olmecas é desconhecida."], ["coe", "burns"]),

  t("ia-modos-producao", "Tema transversal", "Modos de Produção Comparados e o Mito ao Logos", "Antiguidade", babilonia, red,
    "Para fechar o capítulo, vale comparar como as sociedades antigas organizavam o trabalho e como mudou a forma de pensar o mundo.",
    [
      { h: "Modo de produção asiático", p: "Típico do Egito, Mesopotâmia, Índia e China: o Estado (o rei-deus) é dono da terra e controla a irrigação; comunidades aldeãs camponesas trabalham coletivamente e entregam tributos e trabalho compulsório (servidão coletiva). A escravidão existia, mas não era a base da economia." },
      { h: "Modo de produção escravista", p: "Típico da Grécia e de Roma: a terra é propriedade privada e grande parte da produção — nos latifúndios, minas e oficinas — depende do trabalho de escravos, pessoas tratadas como mercadoria, geralmente obtidas na guerra. Quando as conquistas pararam e os escravos ficaram escassos, esse sistema entrou em crise e abriu caminho ao colonato." },
      { h: "Comparando", p: "No asiático, o centro é o Estado e o trabalhador é o camponês da comunidade; no escravista, o centro é o proprietário privado e o trabalhador é o escravo. São modelos teóricos, ligados ao marxismo: ajudam a comparar, mas a realidade de cada sociedade era mais variada." },
      { h: "Do mito ao logos", p: "Nas primeiras civilizações, os mitos explicavam o mundo e legitimavam o poder do rei-sacerdote. Na Grécia, a partir do século VI a.C., surge o pensamento racional: explicações baseadas em argumentos, observação e debate público. Essa mudança gradual — o mito não desaparece — está na origem da filosofia, da ciência e da política ocidentais." },
    ],
    ["Asiático: Estado dono da terra e servidão coletiva.", "Escravista: propriedade privada e trabalho escravo.", "A crise do escravismo levou ao colonato.", "Logos = razão, palavra argumentada."], ["anderson", "vernant", "guarinello"]),
];
