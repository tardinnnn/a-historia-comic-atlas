import cap4 from "@/assets/bg-cap4.jpg";
import cap5 from "@/assets/bg-cap5.jpg";
import cap3 from "@/assets/bg-cap3.jpg";
import americas from "@/assets/c1-americas.jpg";
import oriente from "@/assets/c1-oriente.jpg";
import type { StudySources, StudyTopic } from "@/data/chapter-types";

/** Idade Moderna: estudo completo (Capítulo 4 da leitura). */
export const MODERNA_SOURCES: StudySources = {
  falcon: { book: "Mercantilismo e Transição", author: "Francisco Falcon" },
  boxer: { book: "O Império Marítimo Português", author: "Charles R. Boxer" },
  fausto: { book: "História do Brasil", author: "Boris Fausto" },
  galeano: { book: "As Veias Abertas da América Latina", author: "Eduardo Galeano" },
  burke: { book: "O Renascimento Italiano", author: "Peter Burke" },
  delumeau: { book: "Nascimento e Afirmação da Reforma", author: "Jean Delumeau" },
  weber: { book: "A Ética Protestante e o Espírito do Capitalismo", author: "Max Weber" },
  anderson: { book: "Linhagens do Estado Absolutista", author: "Perry Anderson" },
  hill: { book: "O Mundo de Ponta-Cabeça", author: "Christopher Hill" },
  falconIlum: { book: "Iluminismo", author: "Francisco Falcon" },
  karnal: { book: "Estados Unidos: A Formação da Nação", author: "Leandro Karnal" },
  hobsbawm: { book: "A Era das Revoluções", author: "Eric Hobsbawm" },
  thompson: { book: "A Formação da Classe Operária Inglesa", author: "E. P. Thompson" },
  burns: { book: "História da Civilização Ocidental, vol. 1", author: "Edward McNall Burns" },
};

const fx = { smoke: 0, fog: true, dust: 15 };
const red = "var(--vivid-red)", mus = "var(--mustard)", cob = "var(--cobalt)";
type S = { h: string; p: string };
const t = (id: string, region: string, title: string, period: string, bg: string, accent: string, intro: string, sections: S[], facts: string[], sources: string[]): StudyTopic =>
  ({ id, region, title, period, bg, accent, fx, intro, sections, facts, sources });

export const MODERNA_TOPICS: StudyTopic[] = [
  t("imo-transicao", "Europa", "Da Idade Média à Idade Moderna", "Séculos XIV–XV", cap3, mus,
    "A Idade Moderna (1453–1789) nasce das ruínas do feudalismo: cidades, comércio e reis fortes substituem aos poucos o mundo dos senhores feudais.",
    [
      { h: "Crise do sistema feudal", p: "Fome, Peste Negra e guerras do século XIV esvaziaram os campos e enfraqueceram a nobreza. As estruturas agrícolas — terras esgotadas, técnicas limitadas, servidão — já não davam conta. Ao mesmo tempo, a economia urbana e monetária crescia: comércio, bancos, manufaturas e trabalho assalariado ganhavam espaço." },
      { h: "Aliança entre rei e burguesia", p: "A burguesia queria uma única moeda, pesos e medidas padronizados, leis e impostos iguais em todo o território, estradas seguras e o fim dos pedágios feudais. O rei precisava de dinheiro para pagar exércitos e funcionários. Juntos, opuseram-se à fragmentação feudal: a burguesia financiava a Coroa, e a Coroa unificava o país. Assim se formaram os Estados Nacionais." },
      { h: "A tomada de Constantinopla (1453)", p: "Os turcos otomanos conquistaram Constantinopla e passaram a controlar as rotas terrestres e o comércio do Mediterrâneo oriental com as Índias. As especiarias (pimenta, cravo, canela, noz-moscada), essenciais para conservar e temperar alimentos, ficaram ainda mais caras. Os europeus precisavam de uma rota marítima alternativa — e o Atlântico virou o caminho." },
    ],
    ["1453 marca o início da Idade Moderna.", "Rei + burguesia = Estado Nacional.", "Especiarias valiam quase como ouro.", "Os otomanos controlavam as rotas para o Oriente."], ["falcon", "anderson"]),

  t("imo-navegacoes", "Atlântico", "As Grandes Navegações", "Séculos XV–XVI", cap4, cob,
    "Em pouco mais de um século, navegadores europeus contornaram a África, chegaram às Américas e deram a volta ao mundo, ligando todos os continentes.",
    [
      { h: "O pioneirismo português", p: "Portugal saiu na frente por vários motivos: centralização política precoce com a Revolução de Avis (1385), aliança do rei com a burguesia mercantil, posição geográfica voltada para o Atlântico, paz interna, experiência pesqueira e o apoio do infante D. Henrique, que reuniu cartógrafos e navegadores — a chamada Escola de Sagres. Usavam a caravela (leve, com velas latinas que permitiam navegar contra o vento), o astrolábio e o quadrante para medir a latitude e a bússola para a direção." },
      { h: "O périplo africano", p: "Ceuta (1415), Madeira e Açores, a passagem do Cabo Bojador (1434), Bartolomeu Dias no Cabo da Boa Esperança (1488) e, finalmente, Vasco da Gama em Calicute, na Índia (1498). Em 1500, Pedro Álvares Cabral chegou ao Brasil a caminho das Índias." },
      { h: "Feitorias africanas e a rota da Índia", p: "No século XV, buscando um caminho para a Ásia, os portugueses exploraram a costa africana e fundaram feitorias, onde no início trocavam mercadorias com os reinos da África Ocidental em condições relativamente iguais. Depois que Bartolomeu Dias contornou o sul da África (1488), Vasco da Gama abriu a rota marítima para a Índia (1498). Ele fez três viagens ao Oriente e morreu em 1524 como vice-rei da Índia Portuguesa. Portugal foi o primeiro país europeu a chegar a esse mercado por mar." },
      { h: "A expansão espanhola", p: "Unificada e após tomar Granada (1492), a Espanha financiou o genovês Cristóvão Colombo, que pretendia chegar às Índias navegando para o oeste. Em 12 de outubro de 1492 chegou às Antilhas, pensando estar na Ásia. Entre 1519 e 1522, a expedição de Fernão de Magalhães — português a serviço da Espanha, morto nas Filipinas — completou, sob Juan Sebastián Elcano, a primeira circunavegação do globo." },
      { h: "A partilha do mundo", p: "Para evitar guerras entre as coroas ibéricas, o papa Alexandre VI publicou a Bula Inter Coetera (1493), traçando uma linha 100 léguas a oeste de Cabo Verde: o que estivesse a oeste seria da Espanha. Portugal protestou, e pelo Tratado de Tordesilhas (1494) a linha passou para 370 léguas, garantindo aos portugueses parte do futuro Brasil. França e Inglaterra não aceitaram a divisão." },
    ],
    ["A caravela navegava contra o vento.", "Vasco da Gama chegou à Índia em 1498.", "A volta ao mundo de Magalhães terminou em 1522.", "Tordesilhas: 370 léguas a oeste de Cabo Verde."], ["burns", boxer", "falcon"]),

  t("imo-america-espanhola", "América Espanhola", "A Colonização da América Espanhola", "Séculos XVI–XVIII", americas, red,
    "Os espanhóis conquistaram os impérios asteca e inca e montaram um sistema colonial voltado à extração de prata e ouro.",
    [
      { h: "A conquista", p: "Hernán Cortés derrubou o Império Asteca (1521) e Francisco Pizarro o Império Inca (1532), com poucos soldados, mas com cavalos, armas de fogo, alianças com povos inimigos dos impérios e, sobretudo, epidemias de varíola e sarampo que mataram milhões de indígenas." },
      { h: "Administração", p: "O Conselho das Índias, na Espanha, governava as colônias, e a Casa de Contratação controlava o comércio. A América foi dividida em vice-reinados (Nova Espanha, Peru e, no século XVIII, Nova Granada e Rio da Prata), governados por vice-reis, e em capitanias gerais (como Cuba, Guatemala e Chile). As audiências eram tribunais, e os cabildos, câmaras municipais dominadas pelos criollos." },
      { h: "Mita e encomienda", p: "A encomienda entregava a um colono espanhol um grupo de indígenas, que deviam trabalho e tributos em troca de 'proteção' e catequese — na prática, uma servidão. A mita, herdada dos incas, obrigava as comunidades a enviar em rodízio parte dos homens para trabalhar nas minas, em condições terríveis. Escravizados africanos também foram usados, sobretudo no Caribe." },
      { h: "As minas", p: "Potosí (na atual Bolívia), o 'Cerro Rico', e Zacatecas (México) produziram toneladas de prata que atravessaram o Atlântico. Potosí chegou a ter mais habitantes que Londres. A sociedade era hierarquizada: chapetones (espanhóis), criollos (filhos de espanhóis nascidos na América), mestiços, indígenas e escravizados." },
    ],
    ["Cortés e Pizarro derrubaram astecas e incas.", "Potosí foi a maior mina de prata do mundo.", "Mita: trabalho compulsório nas minas.", "Criollos dominavam os cabildos."], ["galeano", "falcon"]),

  t("imo-brasil-colonia", "América Portuguesa", "A Colonização do Brasil", "1500–1750", americas, mus,
    "Nos primeiros séculos, o Brasil foi organizado como uma colônia de exploração voltada à produção de açúcar com trabalho escravizado.",
    [
      { h: "Pau-brasil e período pré-colonial", p: "Até 1530, Portugal se limitou a explorar o pau-brasil, árvore de tinta vermelha, por meio do escambo com indígenas (troca de trabalho por objetos) e de feitorias no litoral. O comércio era monopólio da Coroa (estanco). Ataques de franceses levaram Portugal a ocupar efetivamente a terra." },
      { h: "Capitanias hereditárias e Governo-Geral", p: "Em 1534, o território foi dividido em 15 faixas de terra entregues a donatários, que deviam colonizar à própria custa. Com o fracasso da maioria (falta de recursos, ataques indígenas, distância), a Coroa criou o Governo-Geral (1548): Tomé de Sousa fundou Salvador, a primeira capital, em 1549, chegando com os primeiros jesuítas." },
      { h: "O ciclo do açúcar", p: "O açúcar, muito valorizado na Europa, foi a base da economia nos séculos XVI e XVII, sobretudo em Pernambuco e na Bahia. Produzia-se em engenhos: grandes propriedades (latifúndios) com monocultura voltada à exportação, com casa-grande, senzala, moenda, casa das caldeiras e capela. Era o sistema de plantation." },
      { h: "Trabalho escravizado indígena e africano", p: "Os indígenas foram escravizados desde o início, resistiram e morreram em massa por doenças e violência; os jesuítas se opunham à escravização, preferindo aldeá-los. Os africanos, trazidos pelo tráfico negreiro, tornaram-se a principal mão de obra: milhões foram arrancados de suas terras. Resistiram com fugas, revoltas e quilombos, como Palmares, liderado por Zumbi." },
    ],
    ["Salvador foi a primeira capital (1549).", "Foram 15 capitanias hereditárias.", "O Brasil recebeu cerca de 4,8 milhões de africanos escravizados.", "Palmares resistiu por quase cem anos."], ["fausto", "boxer"]),

  t("imo-outras-colonias", "Américas e Atlântico", "Ingleses, Franceses e Holandeses na América", "Séculos XVII–XVIII", americas, cob,
    "Contestando Tordesilhas, outras potências europeias ocuparam a América do Norte e o Caribe com modelos diferentes de colonização.",
    [
      { h: "Povoamento × exploração", p: "Nas Treze Colônias do norte da América inglesa (Nova Inglaterra), colonos fugidos de perseguições religiosas, como os puritanos do navio Mayflower (1620), criaram uma colônia de povoamento: pequenas propriedades, trabalho livre, policultura, manufaturas e certa autonomia política. No sul (Virgínia, Carolinas), predominou a colônia de exploração: latifúndios de tabaco, arroz e algodão com escravizados africanos." },
      { h: "Franceses e holandeses", p: "A França ocupou o Canadá (Nova França, Quebec), a Luisiana e ilhas do Caribe como o Haiti (Saint-Domingue), a colônia mais lucrativa do século XVIII. Os holandeses fundaram Nova Amsterdã (futura Nova York), ocuparam o Nordeste brasileiro (1630–1654) e, depois de expulsos, levaram a produção de açúcar para as Antilhas." },
      { h: "O comércio triangular", p: "Navios saíam da Europa com tecidos, armas e rum, trocavam essas mercadorias por pessoas escravizadas na África, levavam-nas às Américas e voltavam com açúcar, tabaco, algodão e metais. A Nova Inglaterra também tinha seu próprio triângulo, envolvendo rum, melaço e escravizados." },
      { h: "O Caribe", p: "As ilhas caribenhas foram disputadas por espanhóis, ingleses, franceses e holandeses, com ataques de piratas e corsários. Tornaram-se grandes produtoras de açúcar baseadas em escravidão intensiva." },
    ],
    ["Mayflower chegou em 1620.", "Nova York já se chamou Nova Amsterdã.", "Saint-Domingue era a colônia mais rica do século XVIII.", "Comércio triangular ligava Europa, África e América."], ["karnal", "galeano"]),

  t("imo-consequencias-coloniais", "Mundo Atlântico", "As Consequências do Colonialismo", "Séculos XVI–XVIII", cap5, red,
    "A expansão europeia criou a primeira economia mundial — e uma das maiores tragédias humanas da história.",
    [
      { h: "Transferência de riquezas", p: "Toneladas de ouro e prata americanas e os lucros do açúcar e do tráfico fluíram para a Europa. A chegada de metais provocou a 'revolução dos preços' (inflação) e ajudou na acumulação primitiva de capital que financiaria, mais tarde, a industrialização — sobretudo na Inglaterra e na Holanda." },
      { h: "Genocídio e etnocídio", p: "A população indígena das Américas, estimada em dezenas de milhões em 1492, caiu cerca de 90% em pouco mais de um século, por epidemias, guerras, escravidão e fome. Além das mortes (genocídio), houve etnocídio: destruição de línguas, religiões, cidades e modos de vida." },
      { h: "O tráfico transatlântico de escravizados", p: "Entre os séculos XVI e XIX, cerca de 12 milhões de africanos foram embarcados à força para as Américas, em navios negreiros onde muitos morreram na travessia. O tráfico desestruturou sociedades africanas e fundou na América sociedades marcadas pelo racismo." },
      { h: "Trocas colombianas", p: "Plantas e animais cruzaram o oceano: milho, batata, tomate, cacau e mandioca foram para a Europa, África e Ásia; trigo, cana-de-açúcar, cavalos, bois e porcos vieram para a América. Doenças também viajaram — principalmente da Europa para a América." },
      { h: "O tráfico atlântico de escravizados", p: "A escravidão já existia antes: no início da Idade Média, milhões de pessoas foram escravizadas por francos, vikings, árabes e gregos, e nos primeiros contatos europeus com a África o número de cativos foi pequeno. O tráfico atlântico em grande escala começou no fim do século XV e no século XVI (Burns escreve 'fim do século XIV', provável erro), quando portugueses e espanhóis, e depois holandeses, ingleses e franceses, criaram colônias no Novo Mundo. Em meados do século XVII havia mais de 40 fortes na costa da África Ocidental, de onde pessoas capturadas no interior eram embarcadas. O tráfico se acelerou no século XVIII. Burns calcula 12 milhões de africanos levados entre 1650 e 1850; o banco de dados Slave Voyages estima cerca de 12,5 milhões embarcados de 1500 a 1866, cerca de 40% deles para o Brasil." },
    ],
    ["Cerca de 12 milhões de africanos foram traficados.", "A população indígena caiu cerca de 90%.", "A batata mudou a alimentação da Europa.", "O ouro americano gerou inflação europeia."], ["burns", galeano", "boxer"]),

  t("imo-renascimento", "Itália e Europa", "O Renascimento Cultural", "Séculos XIV–XVI", cap4, mus,
    "O Renascimento foi um movimento de renovação nas artes, letras e ciências, que nasceu nas ricas cidades italianas e se espalhou pela Europa.",
    [
      { h: "Humanismo", p: "Valorização do ser humano, de sua razão, dignidade e capacidade criadora. Os humanistas, como Petrarca, Erasmo de Roterdã e Thomas More, estudavam os textos clássicos e defendiam uma educação ampla. Não eram contra a religião, mas viam o homem como obra-prima de Deus." },
      { h: "Antropocentrismo, racionalismo e individualismo", p: "O ser humano passa ao centro das atenções (antropocentrismo), em oposição ao teocentrismo medieval, em que Deus estava no centro. O racionalismo incentivava a observação, a experimentação e o uso da razão para entender o mundo; o individualismo valorizava o talento e o mérito pessoal — os artistas passaram a assinar suas obras." },
      { h: "A Antiguidade Clássica", p: "Os renascentistas resgataram a cultura greco-romana: filosofia, literatura, proporções e equilíbrio na arte e na arquitetura (colunas, cúpulas, simetria). A chegada de sábios gregos fugidos de Constantinopla reforçou esse interesse. Na pintura, surgiram a perspectiva e o realismo." },
      { h: "O mecenato", p: "Burgueses ricos, príncipes e papas financiavam artistas e sábios para obter prestígio. A família Médici, banqueiros de Florença, protegeu Botticelli e Michelangelo; os papas encomendaram a Capela Sistina e a Basílica de São Pedro. Grandes nomes: Leonardo da Vinci (Mona Lisa), Michelangelo (Davi), Rafael, Shakespeare, Cervantes e Camões." },
      { h: "A prensa de Gutenberg", p: "Por volta de 1450, Johannes Gutenberg criou em Mainz a prensa de tipos móveis de metal. O primeiro grande livro foi a Bíblia (c. 1455). Os livros ficaram mais baratos e numerosos, a alfabetização cresceu e as ideias — inclusive as da Reforma — se espalharam rapidamente." },
    ],
    ["Florença foi o berço do Renascimento.", "Os Médici foram grandes mecenas.", "Leonardo era pintor, engenheiro e anatomista.", "A Bíblia de Gutenberg é de c. 1455."], ["burke"]),

  t("imo-revolucao-cientifica", "Europa", "A Revolução Científica", "Séculos XVI–XVII", cap4, cob,
    "Observar, medir e experimentar: os renascentistas desafiaram as explicações tradicionais e lançaram as bases da ciência moderna.",
    [
      { h: "Geocentrismo × heliocentrismo", p: "O modelo geocêntrico de Ptolomeu, aceito pela Igreja, colocava a Terra parada no centro do universo. Nicolau Copérnico propôs em 1543 o heliocentrismo: a Terra e os planetas giram em torno do Sol. Johannes Kepler mostrou que as órbitas são elípticas." },
      { h: "Galileu Galilei", p: "Usando o telescópio, Galileu observou as luas de Júpiter, as fases de Vênus e as manchas solares, confirmando Copérnico. Defendeu o método experimental e a matemática como linguagem da natureza. Foi julgado pela Inquisição e obrigado a negar suas ideias (1633)." },
      { h: "Anatomia e outras ciências", p: "Andreas Vesalius dissecou cadáveres e publicou A Estrutura do Corpo Humano (1543), corrigindo erros antigos; William Harvey descreveu a circulação do sangue. Na matemática e na física, avançaram a álgebra, os logaritmos e o estudo do movimento, que culminaria em Isaac Newton e na lei da gravitação universal (1687)." },
    ],
    ["Copérnico publicou o heliocentrismo em 1543.", "Galileu foi condenado em 1633.", "Vesalius fundou a anatomia moderna.", "Newton formulou a gravitação universal."], ["burke"]),

  t("imo-reformas", "Europa", "As Reformas Protestantes", "Século XVI", cap3, red,
    "No século XVI, a unidade cristã do Ocidente se rompeu: surgiram novas igrejas que negavam a autoridade do papa.",
    [
      { h: "Causas", p: "Corrupção e ignorância de parte do clero, luxo do papado, venda de indulgências (perdão de pecados em troca de dinheiro) e simonia (venda de cargos eclesiásticos, relíquias e bens sagrados). A burguesia queria uma ética que não condenasse o lucro e a usura; os reis e príncipes desejavam as terras da Igreja e o fim dos impostos enviados a Roma. A imprensa espalhou as críticas." },
      { h: "Luteranismo (Alemanha)", p: "O monge Martinho Lutero publicou as 95 Teses (1517) contra a venda de indulgências. Defendia a salvação pela fé (e não pelas obras ou pagamentos), a Bíblia como única autoridade e sua livre interpretação, e apenas dois sacramentos. Excomungado, traduziu a Bíblia para o alemão, protegido por príncipes. A Paz de Augsburgo (1555) deu a cada príncipe o direito de escolher a religião de seu território." },
      { h: "Calvinismo (Suíça)", p: "João Calvino, em Genebra, ensinou a predestinação: Deus já escolheu quem será salvo, e o sucesso no trabalho seria um sinal dessa escolha. Valorizava o trabalho, a disciplina e a poupança. O sociólogo Max Weber viu nessa 'ética protestante' afinidades com o espírito do capitalismo. O calvinismo se espalhou como huguenotes (França), puritanos (Inglaterra) e presbiterianos (Escócia)." },
      { h: "Anglicanismo (Inglaterra)", p: "Henrique VIII queria anular o casamento com Catarina de Aragão, que não lhe dera filho homem; o papa recusou. Pelo Ato de Supremacia (1534), o rei se tornou chefe da Igreja da Inglaterra, confiscou terras dos mosteiros e fortaleceu seu poder. A Igreja Anglicana manteve muitos rituais católicos, mas rompeu com Roma." },
    ],
    ["95 Teses: 1517.", "Lutero traduziu a Bíblia para o alemão.", "Predestinação é a base do calvinismo.", "Ato de Supremacia: 1534."], ["delumeau", "weber"]),

  t("imo-contrarreforma", "Europa e mundo", "A Contrarreforma Católica", "1545–1648", cap3, mus,
    "A Igreja Católica reagiu ao protestantismo reformando-se por dentro e reforçando o combate às heresias.",
    [
      { h: "O Concílio de Trento (1545–1563)", p: "Reafirmou os dogmas católicos: salvação pela fé e pelas obras, os sete sacramentos, a autoridade do papa e da tradição, o culto aos santos e à Virgem e o latim na missa. Proibiu a venda de indulgências, exigiu formação de padres em seminários e criou o Index Librorum Prohibitorum, a lista de livros proibidos aos católicos." },
      { h: "A Companhia de Jesus", p: "Fundada por Inácio de Loyola em 1534 e aprovada em 1540, organizada como um 'exército' de Cristo. Os jesuítas se destacaram na educação, com colégios na Europa, e nas missões: Francisco Xavier na Ásia, Manuel da Nóbrega e José de Anchieta no Brasil, fundadores de São Paulo (1554), e as missões no Paraguai." },
      { h: "A Inquisição reorganizada", p: "Em 1542 o papa criou a Congregação do Santo Ofício em Roma; Espanha e Portugal tinham tribunais próprios, que perseguiram protestantes, judeus convertidos (cristãos-novos), muçulmanos e acusados de bruxaria. Os condenados podiam ser queimados nos autos de fé. No Brasil houve visitações do Santo Ofício." },
      { h: "Guerras de religião", p: "As divisões religiosas provocaram conflitos como a Noite de São Bartolomeu (1572) na França, contra os huguenotes, e a Guerra dos Trinta Anos (1618–1648), encerrada pela Paz de Vestfália, que consolidou o princípio da soberania dos Estados." },
    ],
    ["Trento durou 18 anos.", "O Index existiu até 1966.", "Anchieta ajudou a fundar São Paulo.", "Vestfália (1648) encerrou a Guerra dos Trinta Anos."], ["delumeau"]),

  t("imo-otomanos", "Anatólia, Bálcãs e Oriente Médio", "O Império Otomano: Ascensão, Auge e Declínio", "1299–c. 1800", oriente, red,
    "De um pequeno emirado turco na Anatólia nasceu o império que tomou Constantinopla e, no século XVI, foi o mais poderoso do mundo.",
    [
      { h: "Osman e o nascimento do império", p: "Por volta de 1293–1299, num emirado da Anatólia, um bei (príncipe) chamado Osman, de cujo nome vem 'otomano', proclamou-se independente dos seljúcidas. Com a ajuda de nômades muçulmanos que fugiam dos mongóis, submeteu outros emirados e implantou um governo islâmico. Seus sucessores dominaram a maior parte da Ásia Menor e dos Bálcãs." },
      { h: "A conquista de Constantinopla", p: "Em 1453, o sultão Mehmed II tomou Constantinopla, pondo fim ao Império Bizantino. A cidade, hoje Istambul, virou a capital otomana e o ponto de partida de um longo período de conquistas. Selim I, o Severo (1512–1520), anexou o Egito, a Síria, a Arábia ocidental e parte da Pérsia safávida; com a Palestina e a Grécia, os otomanos passaram a dominar quase todo o antigo Império Romano do Oriente." },
      { h: "Suleiman, o Magnífico", p: "Com Suleiman (1520–1566), o império chegou ao auge. Em 1526, na Batalha de Mohács, venceu os húngaros, matou o rei Luís II e grande parte da nobreza e incorporou dois terços da Hungria; em 1529, cercou Viena pela primeira vez. No Oriente era chamado de 'Legislador', pois reorganizou as leis, e patrocinou mesquitas, palácios, hospitais e escolas, muitas obras do arquiteto Sinan. Era também poeta e ourives." },
      { h: "Barba Ruiva e o maior império do mundo", p: "Com o almirante Hayreddin, o 'Barba Ruiva' dos europeus, Suleiman dominou o Mediterrâneo oriental. Em meados do século XVI, o império ia da Argélia ao Golfo Pérsico e englobava grande parte do Oriente Médio e da Europa Oriental; Burns o considera então o maior e mais poderoso império do mundo." },
      { h: "Lepanto (1571)", p: "A primeira grande derrota otomana foi na Batalha de Lepanto, na costa da Grécia, em 1571: a frota da Santa Liga (Veneza, Espanha, Estados Papais, Gênova e outros) destruiu ou capturou cerca de 200 navios turcos. Mas o efeito durou pouco: os otomanos reconstruíram a frota e dominaram o leste do Mediterrâneo por mais um século." },
      { h: "Rebeliões, Cáucaso e Creta", p: "Províncias governadas por sultões fracos começaram a se rebelar, mas o exército ainda conseguia contê-las. Murad III (1574–1595) conquistou o Azerbaijão e o Cáucaso, perdidos no início do século XVII junto com o Iraque. Na longa guerra com Veneza (1645–1669), a frota veneziana chegou a ameaçar Constantinopla, mas os otomanos venceram e tomaram Creta (Burns cita Chipre, conquistada antes, em 1571)." },
      { h: "Viena (1683) e o 'doente da Europa'", p: "Em 1683, cerca de 150 mil soldados otomanos cercaram Viena por dois meses, mas foram derrotados por uma força europeia comandada pelo rei polonês João III Sobieski. Foi o fim da expansão otomana na Europa. Pressionados pela Áustria e pela Rússia, os turcos cederam muitos territórios europeus. No século XIX, o império ganhou o apelido de 'o doente da Europa', atribuído ao czar Nicolau I (1853)." },
    ],
    ["'Otomano' vem de Osman.", "Constantinopla virou Istambul após 1453.", "Suleiman era chamado de 'o Legislador'.", "Viena (1683) marcou o fim da expansão otomana."], ["burns", "anderson"]),

  t("imo-safavidas", "Pérsia (atual Irã)", "O Império Safávida da Pérsia", "1501–1736", oriente, cob,
    "Os safávidas fizeram do xiismo a religião do Irã e desenharam um Estado com fronteiras próximas às de hoje, com Isfahan como joia do mundo islâmico.",
    [
      { h: "Ismail I e o xiismo", p: "Os safávidas vinham da região de Ardabil e tiravam o nome do fundador da ordem religiosa, Safi al-Din. Em 1501, seu líder, Ismail I, proclamou-se xá (rei) da Pérsia. Em dez anos controlou todo o país e as províncias de Bagdá e Mossul, e impôs o xiismo a regiões antes sunitas. A dinastia (1501–1736) deu ao Irã o xiismo, que permanece até hoje, e fronteiras parecidas com as atuais." },
      { h: "Guerra com otomanos e usbeques", p: "Em 1514, Ismail foi derrotado pelo sultão otomano Selim I na Batalha de Chaldiran. Em guerra com os otomanos sunitas a oeste e com os usbeques a leste, os safávidas perderam Bagdá e o Curdistão e mudaram a capital para o interior, primeiro Qazvin e depois, com Abbas I, Isfahan." },
      { h: "Abbas I, o Grande", p: "Abbas I (1588–1629), um dos maiores xás da história, criou um exército permanente, expulsou os usbeques, recuperou terras tomadas pelos otomanos e, em 1622, com ajuda inglesa, retomou a ilha de Ormuz dos portugueses." },
      { h: "Isfahan e os tapetes persas", p: "Com vitórias militares e boa administração, Abbas uniu a Pérsia, incentivou o comércio com o Ocidente, as artes e as manufaturas, como os famosos tapetes persas, e fez do país uma grande potência. Isfahan, com mesquitas amplas, minaretes e pavilhões luxuosos, tornou-se o principal centro arquitetônico do mundo islâmico ('Isfahan é metade do mundo', dizia um ditado persa)." },
      { h: "Declínio", p: "Depois de Abbas, os safávidas entraram em lento declínio. Foram derrotados pelos afegãos em 1722, e em 1736 o general Nader Xá tomou o trono." },
    ],
    ["O Irã é xiita desde os safávidas.", "Xá quer dizer 'rei'.", "A Praça Naqsh-e Jahan, em Isfahan, é Patrimônio Mundial.", "Ormuz foi retomada dos portugueses em 1622."], ["burns"]),

  t("imo-absolutismo", "Europa", "O Absolutismo Monárquico", "Séculos XVI–XVIII", cap5, mus,
    "Nos Estados Nacionais, os reis concentraram em suas mãos todos os poderes — e filósofos criaram teorias para justificar isso.",
    [
      { h: "O conceito", p: "No absolutismo, o rei concentra os poderes Executivo, Legislativo e Judiciário, sem prestar contas a ninguém além de Deus. Contava com exército permanente, burocracia, impostos gerais e apoio da burguesia e de parte da nobreza, que vivia de cargos e pensões da corte." },
      { h: "Maquiavel", p: "Em O Príncipe (1513), o florentino Nicolau Maquiavel separou a política da moral religiosa: o governante deve agir para conquistar e manter o poder e a estabilidade do Estado, mesmo que precise ser duro. É melhor ser temido do que amado, se não puder ser os dois. A frase 'os fins justificam os meios' resume, de forma simplificada, essa ideia." },
      { h: "Hobbes", p: "Em O Leviatã (1651), Thomas Hobbes argumentou que, no estado de natureza, sem governo, 'o homem é o lobo do homem' e vive em guerra de todos contra todos. Para ter segurança, as pessoas fazem um contrato social e entregam seu poder a um soberano absoluto." },
      { h: "Bodin e Bossuet: o direito divino", p: "Jean Bodin defendeu a soberania perpétua e indivisível do rei. O bispo Jacques Bossuet afirmou que o poder do rei vem diretamente de Deus — o direito divino dos reis. Desobedecer ao rei seria desobedecer a Deus." },
      { h: "Casos clássicos", p: "Na França, Luís XIV, o 'Rei Sol' (1643–1715), atribuída a frase 'O Estado sou eu', construiu o Palácio de Versalhes, onde mantinha a nobreza sob controle com festas e etiqueta, e nunca convocou os Estados Gerais. Na Inglaterra, a dinastia Tudor (Henrique VIII, Elizabeth I) fortaleceu o poder real, mas o Parlamento resistiu; os Stuart tentaram um absolutismo mais rígido, provocando revoluções." },
    ],
    ["'O Estado sou eu': Luís XIV.", "O Príncipe é de 1513.", "Hobbes: 'o homem é o lobo do homem'.", "Versalhes abrigava milhares de cortesãos."], ["anderson"]),

  t("imo-mercantilismo", "Europa", "O Mercantilismo", "Séculos XVI–XVIII", cap5, cob,
    "O mercantilismo foi o conjunto de práticas econômicas dos Estados absolutistas, cujo objetivo era enriquecer e fortalecer o reino.",
    [
      { h: "Objetivo", p: "Acumular riquezas para o Estado nacional, sob intervenção direta do rei na economia. A riqueza era vista como fixa: um país só enriquecia se outro empobrecesse." },
      { h: "Metalismo (bulionismo)", p: "A riqueza de uma nação era medida pela quantidade de ouro e prata que possuía. A Espanha seguiu esse caminho com os metais americanos, mas gastou-os em guerras e importações." },
      { h: "Balança comercial favorável", p: "Exportar mais do que importar, para que entrasse mais dinheiro do que saísse. Para isso, os Estados incentivavam as manufaturas nacionais, como fez Colbert, ministro de Luís XIV, na França (colbertismo)." },
      { h: "Protecionismo", p: "Altas tarifas alfandegárias sobre produtos estrangeiros e proibição de importar certos artigos, para proteger a produção do próprio país." },
      { h: "Pacto colonial", p: "Também chamado exclusivo comercial ou exclusivo metropolitano: a colônia só podia comerciar com sua metrópole, vendendo matérias-primas baratas e comprando produtos manufaturados caros. Era proibido produzir artigos que concorressem com os da metrópole." },
    ],
    ["Riqueza = metais, para os mercantilistas.", "Colbert é símbolo do mercantilismo francês.", "Pacto colonial = monopólio da metrópole.", "Protecionismo: tarifas sobre importados."], ["falcon"]),

  t("imo-revolucoes-inglesas", "Inglaterra", "As Revoluções Inglesas", "1642–1689", cap5, red,
    "No século XVII, a Inglaterra viveu uma guerra civil, executou um rei, foi república e terminou criando a monarquia parlamentar — a primeira grande derrota do absolutismo.",
    [
      { h: "Antecedentes", p: "Os reis Stuart (Jaime I e Carlos I) defendiam o direito divino, tentavam governar sem o Parlamento, criavam impostos sem aprovação e eram ligados ao anglicanismo e simpáticos ao catolicismo. O Parlamento era dominado pela gentry (nobreza rural ligada ao comércio) e pela burguesia, muitas vezes puritanas (calvinistas)." },
      { h: "Revolução Puritana (1642–1649)", p: "A guerra civil opôs os Cavaleiros, partidários do rei Carlos I, aos Cabeças Redondas, do Parlamento, liderados por Oliver Cromwell e seu disciplinado Exército de Novo Tipo. O rei foi derrotado, julgado e decapitado em 1649. A monarquia foi abolida e criou-se a República (Commonwealth). Grupos radicais como os niveladores e os cavadores pediram igualdade política e terra." },
      { h: "Cromwell e os Atos de Navegação", p: "Cromwell dissolveu o Parlamento e governou como Lorde Protetor, de forma ditatorial. Os Atos de Navegação (1651) determinaram que mercadorias só entrariam na Inglaterra em navios ingleses ou do país de origem, golpeando os holandeses e impulsionando a hegemonia marítima inglesa." },
      { h: "Restauração e Revolução Gloriosa (1688–1689)", p: "Após a morte de Cromwell, os Stuart voltaram (1660). O católico Jaime II tentou restaurar o absolutismo, e o Parlamento convidou o protestante Guilherme de Orange, genro do rei, a assumir o trono. Jaime II fugiu sem guerra — por isso 'Gloriosa'. Guilherme e Maria assinaram a Declaração de Direitos (Bill of Rights, 1689): o rei não pode criar impostos, manter exército ou suspender leis sem o Parlamento. Nasceu a monarquia parlamentarista: 'o rei reina, mas não governa'." },
    ],
    ["Carlos I foi executado em 1649.", "Cabeças Redondas apoiavam o Parlamento.", "Atos de Navegação: 1651.", "Bill of Rights: 1689."], ["hill", "hobsbawm"]),

  t("imo-iluminismo", "Europa", "O Iluminismo", "Século XVIII", cap4, mus,
    "O Século das Luzes acreditava que a razão iluminaria a humanidade contra as 'trevas' da ignorância, da superstição e da tirania.",
    [
      { h: "Bases", p: "Racionalismo, defesa da liberdade individual, econômica, de expressão e de religião, igualdade perante a lei e crítica ao absolutismo, ao mercantilismo, aos privilégios da nobreza e ao poder da Igreja Católica. As ideias circulavam em salões, cafés, academias e livros, muitas vezes proibidos." },
      { h: "John Locke", p: "Considerado pai do liberalismo político, defendia que todos têm direitos naturais inalienáveis: vida, liberdade e propriedade. O governo existe para protegê-los, por meio de um contrato; se virar tirano, o povo tem o direito de se rebelar." },
      { h: "Voltaire e Montesquieu", p: "Voltaire combateu a intolerância religiosa e a censura, defendendo a liberdade de expressão, religiosa e de imprensa; criticava o clero, mas era deísta. Montesquieu, em O Espírito das Leis (1748), propôs a divisão dos poderes em Executivo, Legislativo e Judiciário, que se fiscalizariam para evitar abusos." },
      { h: "Rousseau", p: "Em O Contrato Social (1762), Jean-Jacques Rousseau defendeu a soberania popular: o poder pertence ao povo, e as leis devem expressar a vontade geral. Em outra obra, apontou a propriedade privada como origem da desigualdade entre os homens. Inspirou os revolucionários mais radicais." },
      { h: "A Enciclopédia", p: "Organizada por Denis Diderot e Jean le Rond d'Alembert, publicada entre 1751 e 1772 em dezenas de volumes, pretendia reunir todo o conhecimento humano — ciências, artes, ofícios — sob a luz da razão. Foi censurada, mas se espalhou pela Europa." },
    ],
    ["Locke: vida, liberdade e propriedade.", "Montesquieu: três poderes.", "Rousseau: soberania popular.", "A Enciclopédia teve 28 volumes na edição original."], ["falconIlum", "hobsbawm"]),

  t("imo-liberalismo-despotismo", "Europa", "Liberalismo Econômico e Despotismo Esclarecido", "Século XVIII", cap4, cob,
    "O Iluminismo também chegou à economia — contra o mercantilismo — e até aos palácios de alguns reis absolutistas.",
    [
      { h: "Fisiocracia", p: "Os fisiocratas franceses, como François Quesnay, afirmavam que a terra e a agricultura eram a fonte primária de riqueza e que a economia segue leis naturais. Criticavam o intervencionismo e popularizaram o lema 'laissez faire, laissez passer' (deixai fazer, deixai passar)." },
      { h: "Adam Smith", p: "Em A Riqueza das Nações (1776), o escocês Adam Smith afirmou que a riqueza vem do trabalho e de sua divisão. Defendeu o livre mercado regulado pela lei da oferta e da procura, como se uma 'mão invisível' conduzisse os interesses individuais ao bem comum. O Estado não deveria intervir na economia, apenas garantir segurança, justiça e obras públicas. É o pai do liberalismo econômico." },
      { h: "Despotismo esclarecido", p: "Alguns monarcas absolutistas adotaram reformas inspiradas no Iluminismo para modernizar seus reinos e fortalecer o Estado, sem abrir mão do poder: educação, leis, economia e redução da influência da Igreja. Exemplos: o Marquês de Pombal, ministro de D. José I em Portugal (expulsou os jesuítas em 1759 e reconstruiu Lisboa após o terremoto de 1755), Catarina II na Rússia, Frederico II na Prússia e José II na Áustria." },
    ],
    ["'Laissez faire, laissez passer' é lema fisiocrata.", "A Riqueza das Nações é de 1776.", "Pombal expulsou os jesuítas do Brasil.", "Déspotas esclarecidos não abriam mão do poder."], ["falconIlum", "hobsbawm"]),

  t("imo-independencia-eua", "América do Norte", "A Independência dos Estados Unidos", "1763–1787", americas, red,
    "As Treze Colônias inglesas foram as primeiras da América a se libertar, colocando em prática as ideias iluministas.",
    [
      { h: "Causas", p: "Durante muito tempo, a Inglaterra deixou as colônias relativamente livres — a 'negligência salutar'. Mas a Guerra dos Sete Anos (1756–1763) contra a França deixou a Coroa endividada, e Londres passou a cobrar impostos e controlar o comércio: Lei do Açúcar (1764), Lei do Selo (1765), Leis Townshend, Lei do Chá (1773). Os colonos reclamavam: 'nenhuma tributação sem representação'." },
      { h: "Festa do Chá e Leis Intoleráveis", p: "Em 1773, colonos disfarçados de indígenas jogaram no mar o chá da Companhia das Índias Orientais no porto de Boston (Boston Tea Party). A Inglaterra respondeu com as Leis Intoleráveis (1774), que fecharam o porto e reduziram a autonomia de Massachusetts." },
      { h: "Congressos e Declaração", p: "O Primeiro Congresso Continental da Filadélfia (1774) protestou e pediu a revogação das leis. A guerra começou em 1775, e o Segundo Congresso nomeou George Washington comandante. Em 4 de julho de 1776, aprovou a Declaração de Independência, redigida por Thomas Jefferson com base em Locke: todos os homens são criados iguais, com direitos inalienáveis à vida, à liberdade e à busca da felicidade. Com ajuda da França e da Espanha, os colonos venceram em Yorktown (1781); a Inglaterra reconheceu a independência em 1783." },
      { h: "A Constituição de 1787", p: "Criou a primeira república presidencialista e federativa do mundo, com divisão dos três poderes segundo Montesquieu e estados com autonomia. Porém manteve a escravidão e excluiu mulheres e indígenas da cidadania." },
      { h: "Influência na América Latina", p: "O exemplo norte-americano e as ideias iluministas inspiraram movimentos nas colônias ibéricas. No Brasil, a Inconfidência Mineira (1789), contra a cobrança do quinto e da derrama, terminou com o enforcamento de Tiradentes (1792); a Conjuração Baiana (1798), dos Alfaiates, mais popular, defendia república, igualdade e fim da escravidão." },
    ],
    ["4 de julho de 1776: Declaração de Independência.", "'No taxation without representation'.", "Washington foi o primeiro presidente.", "Tiradentes foi enforcado em 1792."], ["karnal", "fausto"]),

  t("imo-revolucao-industrial", "Inglaterra", "A Primeira Revolução Industrial", "c. 1760–1840", cap5, mus,
    "No fim da Idade Moderna, a Inglaterra passou a produzir com máquinas movidas a vapor — uma transformação tão profunda quanto a Revolução Neolítica.",
    [
      { h: "O pioneirismo inglês", p: "Acúmulo de capital com o comércio colonial, o tráfico e os Atos de Navegação; abundância de carvão mineral e ferro; mão de obra disponível graças aos cercamentos (enclosures), que transformaram terras comunais em pastagens privadas e expulsaram camponeses para as cidades; mercado consumidor interno e colonial; marinha poderosa; e estabilidade política com a monarquia parlamentar burguesa desde 1689." },
      { h: "Inovações tecnológicas", p: "A máquina a vapor, aperfeiçoada por James Watt (1769), movia fábricas, minas e, depois, trens e navios. Na indústria têxtil do algodão, a lançadeira volante, a máquina de fiar e o tear mecânico (Cartwright, 1785) multiplicaram a produção; nos EUA, o descaroçador de algodão de Eli Whitney (1793) barateou a matéria-prima — e ampliou a escravidão no sul." },
      { h: "Da manufatura à maquinofatura", p: "O artesão dono de suas ferramentas e a manufatura, com divisão do trabalho manual, deram lugar à fábrica com máquinas (mecanofatura/maquinofatura). O ritmo passou a ser ditado pelas máquinas e pelo relógio." },
      { h: "Novas classes sociais", p: "A burguesia industrial, dona das fábricas e máquinas (meios de produção), e o proletariado, que só tinha sua força de trabalho para vender. Jornadas de 14 a 16 horas, salários baixos, trabalho infantil e feminino mal pago, sem direitos." },
      { h: "Êxodo rural e movimentos operários", p: "As cidades cresceram de forma desordenada, com cortiços, poluição e doenças. Os trabalhadores reagiram: o ludismo (1811–1816) quebrava máquinas, vistas como causa do desemprego; depois vieram os sindicatos (trade unions) e o cartismo (1838–1848), que pedia, na Carta do Povo, sufrágio universal masculino e voto secreto." },
    ],
    ["James Watt aperfeiçoou a máquina a vapor.", "Enclosures expulsaram camponeses para as cidades.", "Ludistas quebravam máquinas.", "Cartistas lutavam pelo voto universal masculino."], ["hobsbawm", "thompson"]),
];
