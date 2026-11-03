import cap3 from "@/assets/bg-cap3.jpg";
import cap4 from "@/assets/bg-cap4.jpg";
import cap5 from "@/assets/bg-cap5.jpg";
import americas from "@/assets/c1-americas.jpg";
import type { StudyTopic } from "@/data/chapter-types";

/**
 * Estudos baseados em "História do Brasil", de João Ribeiro (1900; ed. Biblioteca Básica Brasileira, 2014),
 * organizados nas nove partes do livro e inseridos na ordem cronológica do capítulo de História do Brasil.
 */
const fx = { smoke: 6, fog: true, dust: 20 };
const red = "var(--vivid-red)", mus = "var(--mustard)", cob = "var(--cobalt)";
type S = { h: string; p: string };
const t = (id: string, title: string, period: string, bg: string, accent: string, intro: string, sections: S[], facts: string[]): StudyTopic =>
  ({ id, region: "João Ribeiro", title, period, bg, accent, fx, intro, sections, facts, sources: ["ribeiro"] });

/** Chave: id do tema existente após o qual os novos temas entram. */
export const RIBEIRO_AFTER: Record<string, StudyTopic[]> = {
  "br-pre-cabralino": [
    t("jr-descobrimento", "O descobrimento: os dois ciclos de navegadores", "1492–1501", cap4, cob,
      "João Ribeiro abre sua obra mostrando que o Brasil foi alcançado por dois movimentos distintos de navegação: o ciclo de Oeste, espanhol, e o ciclo do Sul, português.",
      [
        { h: "O ciclo de Oeste", p: "Seguindo a rota de Colombo, navegadores espanhóis desceram a costa da América. Vicente Yáñez Pinzón chegou ao litoral nordestino em janeiro de 1500 (provavelmente perto do cabo de Santo Agostinho) e explorou a foz do Amazonas, que chamou de 'Mar Dulce'. Diego de Lepe veio logo depois. Pelo Tratado de Tordesilhas (1494), porém, essas terras cabiam a Portugal, e a Espanha não as reivindicou." },
        { h: "O ciclo do Sul: Cabral", p: "A armada de Pedro Álvares Cabral, com 13 navios, partiu de Lisboa em março de 1500 rumo às Índias, contornando a África pela rota de Vasco da Gama. Afastando-se para oeste, avistou o Monte Pascoal em 22 de abril de 1500 e ancorou em Porto Seguro. A Carta de Pero Vaz de Caminha descreveu a terra e os habitantes ao rei D. Manuel." },
        { h: "Questões e dúvidas: acaso ou intenção?", p: "Ribeiro discute a velha polêmica: o desvio de Cabral foi acidental ou proposital? A amplitude da 'volta do mar', o conhecimento português do Atlântico e a pressa em enviar notícia ao rei sugerem que Portugal já suspeitava de terras a oeste. A questão segue aberta entre historiadores." },
        { h: "Nomenclatura e conceito correto: 'Descobrimento' x 'Chegada' ou 'Invasão'", p: "'Descobrimento' é a palavra do ponto de vista europeu — e é a que João Ribeiro usa, escrevendo em 1900. Mas a terra já era habitada por milhões de pessoas. Hoje muitos historiadores preferem 'chegada dos portugueses', 'encontro' ou, ao enfatizar a violência da ocupação, 'conquista' e 'invasão'. Cada termo carrega uma interpretação." },
        { h: "As primeiras explorações e o 'Brasil esquecido'", p: "Nas primeiras décadas, Portugal priorizou o comércio lucrativo das Índias. Expedições como a de Gonçalo Coelho (1501–1503, com Américo Vespúcio) batizaram acidentes do litoral pelo calendário de santos. A terra foi arrendada a comerciantes para extrair pau-brasil, e circulavam lendas — a ilha Brasil, o paraíso terrestre, monstros e amazonas — que alimentavam o imaginário europeu." },
        { h: "Primeiros contatos e náufragos", p: "Frei Henrique de Coimbra rezou a primeira missa em 26 de abril de 1500. Os primeiros contatos foram com os Tupiniquins do litoral baiano; mais ao norte e ao sul viviam Tupinambás, e no interior os Botocudos (Aimorés), do grupo dos Tapuias. Náufragos e degredados viraram intermediários: Caramuru (Diogo Álvares Correia), casado com Paraguaçu, na Bahia, e João Ramalho, em São Vicente. Contra os traficantes franceses de pau-brasil, a Coroa enviou as guarda-costas de Cristóvão Jacques e, em 1530, a expedição de Martim Afonso de Sousa, que fundou São Vicente (1532) e abriu caminho às Capitanias Hereditárias." },
      ],
      ["Pinzón chegou à costa brasileira cerca de três meses antes de Cabral.", "Mito: Cabral não 'descobriu' uma terra vazia — ela tinha milhões de habitantes.", "O nome 'Brasil' vem do pau-brasil, madeira de tinta vermelha (cor de brasa)."]),
    t("jr-terra-habitantes", "A terra, os habitantes e a etnologia brasílica", "Século XVI", americas, mus,
      "Ribeiro dedica capítulos à natureza do território e aos povos que nele viviam, classificados pela etnologia do seu tempo em grandes grupos linguísticos.",
      [
        { h: "A terra", p: "Um litoral imenso, florestas densas, a Serra do Mar como muralha e grandes rios — Amazonas, São Francisco, Prata — que depois guiariam a penetração para o interior. Para o autor, a geografia ajudou a moldar a colonização: concentrada no litoral por muito tempo e aberta ao sertão pelos rios." },
        { h: "Os grandes grupos", p: "Os Tupi-Guarani dominavam boa parte do litoral (Tupinambá, Tupiniquim, Potiguara, Tamoio, Carijó). No interior estavam os grupos chamados pelos tupis de 'tapuias' — sobretudo de língua Jê, como os Aimoré/Botocudo e os Kayapó. Na Amazônia havia povos Aruak e Karib. A língua tupi, sistematizada pelos jesuítas como 'língua geral', foi falada por colonos durante séculos." },
        { h: "Modo de vida", p: "Aldeias de grandes malocas, agricultura de coivara (mandioca, milho), caça, pesca e coleta. Guerras rituais entre grupos rivais e a antropofagia ritual tupinambá, descrita por Hans Staden e Jean de Léry, tinham sentido religioso e de vingança, não alimentar." },
        { h: "Nomenclatura e conceito correto: 'Índio' x 'Indígena'", p: "'Índio' nasceu de um erro de Colombo, que pensava estar nas Índias, e foi usado como rótulo genérico — muitas vezes pejorativo — para povos muito diferentes. 'Indígena' significa 'originário do lugar' e é o termo preferido hoje, ao lado de 'povos originários'. Melhor ainda é chamar cada povo pelo próprio nome: Guarani, Yanomami, Kayapó, Tikuna." },
        { h: "Situação atual", p: "O Censo 2022 do IBGE contou cerca de 1,7 milhão de indígenas no Brasil, de mais de 300 povos e falando mais de 270 línguas. Muitos vivem em Terras Indígenas demarcadas; outros, em cidades. Demarcação, garimpo ilegal e preservação das línguas estão entre os grandes desafios." },
      ],
      ["'Tapuia' era um rótulo tupi para 'os outros', não o nome de um povo.", "Mito: os povos indígenas não eram 'parados no tempo' — tinham política, comércio e história próprios.", "Mais de mil línguas eram faladas no território em 1500."]),
  ],
  "br-colonia-inicio": [
    t("jr-capitanias", "Capitanias hereditárias: o drama e a tragédia", "1534–1549", cap3, red,
      "Sem recursos para ocupar sozinho a costa, D. João III dividiu o Brasil em faixas entregues a donatários. Para Ribeiro, a experiência foi um drama de lutas, naufrágios e fracassos, com poucas vitórias.",
      [
        { h: "O sistema", p: "Entre 1534 e 1536 foram criadas 15 faixas (14 capitanias) doadas a 12 donatários, nobres e funcionários da Coroa. A Carta de Doação e o Foral definiam direitos: fundar vilas, distribuir sesmarias, cobrar tributos e exercer a justiça, enquanto a Coroa mantinha o monopólio do pau-brasil e parte dos lucros." },
        { h: "A tragédia", p: "Muitos donatários nunca vieram; outros perderam fortunas e vidas em ataques indígenas, naufrágios e motins. Francisco Pereira Coutinho, da Bahia, foi morto pelos Tupinambá. Pero de Góis abandonou São Tomé." },
        { h: "Os êxitos", p: "Só Pernambuco, de Duarte Coelho, com engenhos de açúcar e alianças locais, e São Vicente, de Martim Afonso de Sousa, prosperaram. Pernambuco tornou-se a capitania mais rica da colônia." },
        { h: "Síntese: humanismo e Renascimento", p: "Ribeiro situa a colonização no espírito do Renascimento: curiosidade, expansão comercial e fé misturadas. O mesmo mundo que produzia Erasmo e Camões lançava-se ao Atlântico em busca de lucro e de almas." },
      ],
      ["Só 2 das 14 capitanias prosperaram: Pernambuco e São Vicente.", "Mito: os donatários não eram 'donos' da terra; eram administradores com direitos hereditários.", "As capitanias só foram totalmente extintas por Pombal, no século XVIII."]),
    t("jr-governo-geral", "Governo-geral, as três raças e os jesuítas", "1549–1572", cap3, mus,
      "Diante do fracasso das capitanias, a Coroa criou o governo-geral para centralizar a defesa e a administração. Ribeiro chama esta etapa de 'tentativa de unidade'.",
      [
        { h: "Tomé de Sousa e a fundação de Salvador", p: "Criado o Governo-Geral em 1548, Tomé de Sousa (1549–1553) chegou com cerca de mil pessoas, entre soldados, colonos e os primeiros jesuítas, liderados por Manuel da Nóbrega. Fundou a Cidade do Salvador, primeira capital, que ficaria nessa posição até 1763, cercada de muros de taipa e caiçaras na Cidade Alta. Organizou as finanças e instituiu o serviço militar obrigatório. Criaram-se os cargos de ouvidor-mor (Pero Borges, justiça), provedor-mor (fazenda) e capitão-mor da costa (Pero Góis da Silveira, defesa)." },
        { h: "Duarte da Costa", p: "O segundo governador (1553–1558) enfrentou conflitos severos: o choque entre o bispo D. Pero Fernandes Sardinha, primeiro titular do Bispado do Brasil, e seu filho Álvaro da Costa; a grande revolta indígena liderada por Cunhambebe; e a fixação dos franceses de Nicolas Durand de Villegaignon no Rio de Janeiro (1555). Sardinha naufragou em 1556 perto do rio Cururipe e foi morto pelos Caetés." },
        { h: "As três raças e a sociedade", p: "Ribeiro, homem do seu tempo, descreve a sociedade como um encontro de 'três raças': portugueses, indígenas e africanos trazidos pelo Tráfico Negreiro de Guiné. Destaca a ausência de classe média, a dependência crescente do trabalho escravo nos engenhos e a 'corrupção de costumes' dos primeiros anos. Hoje se evita esse vocabulário racial, mas a ideia de formação mestiça marcou o pensamento brasileiro (de Gilberto Freyre a Darcy Ribeiro). Essa mistura aconteceu dentro da violência e da escravidão." },
        { h: "Os jesuítas e Anchieta", p: "A Companhia de Jesus, com Manuel da Nóbrega, José de Anchieta, Azpilcueta Navarro e Leonardo Nunes, foi o principal agente educacional e moralizador. Reuniu indígenas em aldeamentos, fundou colégios, sistematizou a língua geral baseada no tupi e serviu de diplomata entre colonos e nativos. Anchieta escreveu a primeira gramática do tupi e ajudou a fundar São Paulo de Piratininga (1554). Os jesuítas defendiam os indígenas da escravidão pelos colonos, mas impunham sua fé e desorganizavam culturas inteiras." },
      ],
      ["Salvador foi capital de 1549 a 1763.", "São Paulo nasceu de um colégio jesuíta em 25 de janeiro de 1554.", "Anchieta foi canonizado pelo papa Francisco em 2014."]),
    t("jr-franceses-holandeses", "Franceses e holandeses: a luta contra o monopólio", "1555–1654", cap5, red,
      "Na leitura de Ribeiro, as invasões estrangeiras foram uma disputa pelo comércio livre contra o monopólio ibérico — e forjaram um primeiro sentimento comum entre os colonos.",
      [
        { h: "Mare clausum x mare liberum", p: "Para Ribeiro, a disputa pelo Brasil foi uma reação das potências europeias ao monopólio comercial ibérico: o 'mar fechado' de Portugal e Espanha contra o 'mar livre' defendido por franceses, ingleses e holandeses." },
        { h: "A 'militaria' colonial", p: "Diante dos ataques constantes, o governo criou milícias locais e obrigou donatários, senhores de engenho e moradores a manter armas. Surgiram táticas adaptadas à terra, como esquadrilhas de canoas militares para combates noturnos e cercos náuticos." },
        { h: "A França Antártica (1555–1567)", p: "Nicolas Durand de Villegaignon, apoiado pelo Almirante Coligny, fundou o Forte Coligny na baía de Guanabara como refúgio para calvinistas (huguenotes), com apoio dos Tamoios. Conflitos teológicos internos, narrados por Jean de Léry, dividiram a colônia. O governador Mem de Sá atacou o forte em 1560; os jesuítas Nóbrega e Anchieta negociaram a Paz de Iperoig; Estácio de Sá fundou o Rio de Janeiro em 1565 e morreu em 1567, quando os franceses foram expulsos." },
        { h: "A França Equinocial (1612–1615)", p: "Daniel de La Touche, senhor de La Ravardière, fundou São Luís do Maranhão; o capuchinho Claude d'Abbeville registrou a experiência. Jerônimo de Albuquerque e Alexandre de Moura expulsaram os franceses, o que impulsionou a fundação de Belém do Pará (1616) e a criação do Estado do Maranhão (1621)." },
        { h: "Holandeses na Bahia (1624–1625)", p: "Com Portugal sob o rei da Espanha (União Ibérica, 1580–1640), a Companhia das Índias Ocidentais (WIC), com a frota de Jacob Willekens e Piet Heyn, ocupou Salvador. A resistência, comandada pelo bispo D. Marcos Teixeira, cercou a cidade até a chegada da 'Jornada dos Vassalos', esquadra luso-espanhola de D. Fradique de Toledo, que a retomou." },
        { h: "Pernambuco e o governo de Nassau (1630–1644)", p: "A frota de Adrião Pater tomou Olinda e Recife em 1630. Matias de Albuquerque resistiu no Arraial do Bom Jesus com guerrilhas, até que Domingos Fernandes Calabar passou a guiar os holandeses de Sigismund von Schkoppe. Maurício de Nassau (1637–1644) levou a Nova Holanda ao apogeu: urbanizou o Recife e fundou Mauritzstadt (Cidade Maurícia), garantiu liberdade religiosa e trouxe sábios e artistas como Piso, Marcgraf e Frans Post." },
        { h: "Insurreição Pernambucana e Restauração", p: "Com a saída de Nassau e a cobrança austera de dívidas pela Companhia, os colonos se rebelaram sob João Fernandes Vieira, com André Vidal de Negreiros, Henrique Dias e Filipe Camarão. Após as Batalhas dos Guararapes (1648 e 1649) e a Capitulação do Taborda (1654), os holandeses foram expulsos. Ribeiro cita o lamento holandês 'Verzuimd Braziel' — 'o Brasil negligenciado'." },
      ],
      ["Rio de Janeiro: fundado em 1º de março de 1565.", "Guararapes é considerada o marco de origem do Exército Brasileiro.", "Mito: Nassau não era 'bonzinho' — governava para a Companhia, que lucrava com o tráfico de escravizados."]),
    t("jr-formacao-bandeiras", "A formação do Brasil: criação, bandeiras e escravidão", "Séculos XVI–XVIII", cap4, mus,
      "Para Ribeiro, o Brasil se formou de fato quando a colonização deixou o litoral: a pecuária, as entradas e bandeiras e o trabalho escravo desenharam a sociedade e o território.",
      [
        { h: "Administração: um ou dois Brasis", p: "A Coroa oscilou entre um governo único e a divisão em dois governos, Norte (Bahia) e Sul (Rio de Janeiro). Em 1621 criou o Estado do Maranhão, ligado diretamente a Lisboa. A justiça ganhou corpo com os tribunais da Relação da Bahia (1609) e do Rio de Janeiro (1751)." },
        { h: "A zona da criação", p: "O gado, proibido perto dos canaviais, subiu o Sertão do Rio São Francisco — o 'rio dos vaqueiros' ou 'rio dos currais' — e integrou o interior nordestino. Diferente do engenho litorâneo, criou uma sociedade sertaneja própria: roupas de couro, trabalho livre e semilivre e costumes 'cavalheirescos'. Gabriel Soares de Sousa e Antônio Dias Adorno estiveram entre os primeiros a devassar o sertão baiano." },
        { h: "Entradas e bandeiras", p: "Entradas eram expedições oficiais; bandeiras, sobretudo paulistas, eram particulares, em busca de ouro e da 'caça ao índio'. Antônio Raposo Tavares destruiu missões no Guairá, Paraná e Itatin; Fernão Dias Pais buscou esmeraldas; Manuel de Borba Gato e Bartolomeu Bueno da Silva (Anhanguera) chegaram às minas e a Goiás; Domingos Jorge Velho destruiu Palmares. Assim a fronteira foi muito além de Tordesilhas." },
        { h: "A escravidão 'vermelha'", p: "Ribeiro chama assim a escravização indígena. As Missões Jesuíticas (Guairá), defendidas pelo padre Antônio Ruiz de Montoya, foram arrasadas e dezenas de milhares de Guarani capturados. Leis da Coroa proibiam a escravidão indígena com muitas exceções, como a 'guerra justa'." },
        { h: "Colono x jesuíta, no Sul e no Norte", p: "Colonos queriam mão de obra indígena; jesuítas queriam os indígenas nos aldeamentos. Em São Paulo os jesuítas foram expulsos em 1640, ano em que paulistas tentaram aclamar Amador Bueno rei — ele recusou. No Maranhão e Grão-Pará, o padre Antônio Vieira enfrentou os colonos e foi expulso em 1661." },
        { h: "A escravidão negra", p: "O tráfico transatlântico virou a base econômica da colônia: cerca de 4,8 milhões de africanos desembarcaram no Brasil, transportados em 'tumbeiros', navios negreiros onde muitos morriam na travessia. A resistência incluiu fugas, revoltas e quilombos; Palmares durou quase um século, até a morte de Zumbi em 1695." },
        { h: "O ouro e as revoltas nativistas", p: "O ouro achado em Minas no fim do século XVII mudou a demografia e a economia. A Coroa cobrou o Quinto do Ouro e controlou a Estrada Real até o porto. Vieram os conflitos: a Rebelião de Bekman no Maranhão (1684), liderada por Manuel Bekman; a Guerra dos Emboabas (1707–1709), com Manuel Nunes Viana; a Guerra dos Mascates em Pernambuco (1710–1711), com Bernardo Vieira de Melo; e a Revolta de Vila Rica (1720), de Felipe dos Santos." },
        { h: "Curiosidades e mitos: o bandeirante herói", p: "Estátuas e hinos retratam os bandeirantes como cavaleiros europeus de botas. Na verdade eram em maioria mamelucos, andavam descalços, vestiam gibões de algodão acolchoado, falavam a língua geral tupi e usavam táticas indígenas. Viviam em grande parte da captura e venda de pessoas." },
      ],
      ["O Brasil foi o último país das Américas a abolir a escravidão (1888).", "Palmares chegou a reunir mais de 20 mil pessoas, segundo estimativas.", "Mito: a escravidão no Brasil não foi 'mais branda' — a expectativa de vida era baixíssima."]),
  ],
  "br-colonia-ouro": [
    t("jr-rebelioes-nativistas", "Rebeliões nativistas e invasões francesas", "1684–1720", cap5, red,
      "Antes da independência, colonos se revoltaram contra o monopólio comercial e contra rivais. Ribeiro chama esses movimentos de 'nativistas': ainda não queriam separar-se de Portugal.",
      [
        { h: "A política oceânica e Beckman (1684)", p: "A Companhia de Comércio do Maranhão tinha o monopólio e abastecia mal a região. Manuel Beckman liderou uma revolta em São Luís, expulsou os jesuítas e depôs o governo. Foi enforcado em 1685, mas a Companhia foi extinta." },
        { h: "A rebelião da Bahia", p: "Ribeiro destaca os 'juízes do povo' e os motins do Maneta (1711) em Salvador contra impostos sobre o sal e as mercadorias — sinal da força da população urbana." },
        { h: "Guerra dos Emboabas (1707–1709)", p: "Nas minas, paulistas que descobriram o ouro enfrentaram os 'emboabas', forasteiros portugueses e de outras capitanias. Derrotados, os paulistas seguiram para Goiás e Mato Grosso." },
        { h: "Guerra dos Mascates (1710–1711)", p: "Em Pernambuco, senhores de engenho endividados de Olinda enfrentaram os comerciantes portugueses do Recife, chamados de 'mascates', quando o Recife foi elevado a vila." },
        { h: "Revolta de Filipe dos Santos (1720)", p: "Em Vila Rica, mineradores se rebelaram contra as Casas de Fundição, que retinham o quinto do ouro. O líder Filipe dos Santos foi enforcado e esquartejado." },
        { h: "Du Clerc e Duguay-Trouin", p: "Durante a Guerra de Sucessão Espanhola, corsários franceses atacaram o Rio de Janeiro. Du Clerc foi derrotado em 1710; René Duguay-Trouin tomou a cidade em 1711 e só a devolveu mediante pesado resgate." },
      ],
      ["Movimentos nativistas: revoltas locais, sem projeto de independência.", "O 'quinto' era o imposto de 20% sobre o ouro.", "O Rio pagou cerca de 610 mil cruzados, além de açúcar e gado, de resgate a Duguay-Trouin."]),
    t("jr-historia-local", "A história local: as capitanias e suas vocações", "Séculos XVII–XVIII", americas, cob,
      "Na quinta parte, Ribeiro troca a 'história comum' pela 'história local': cada região teve ritmo, economia e conflitos próprios, e o Brasil nasceu dessa colcha de retalhos.",
      [
        { h: "O Norte e a Amazônia", p: "Belém e São Luís viveram das 'drogas do sertão' (cacau, cravo, salsaparrilha), coletadas por indígenas aldeados por missionários. A comunicação com Lisboa era mais fácil que com Salvador." },
        { h: "O Nordeste açucareiro", p: "Pernambuco e Bahia concentravam engenhos, escravizados e riqueza, e também a cultura religiosa barroca de igrejas e irmandades." },
        { h: "O Sudeste e o Centro", p: "São Paulo era pobre e sertanista; Minas cresceu com o ouro e os diamantes; Rio de Janeiro ganhou importância como porto do ouro e virou capital em 1763." },
        { h: "O Sul", p: "Gaúchos, tropeiros e militares ocuparam o extremo sul em disputa com a Espanha. O tropeirismo levava mulas e gado para as minas, ligando regiões distantes." },
        { h: "Por que importa", p: "Ribeiro foi pioneiro ao rejeitar uma história centrada só no governo e na metrópole e valorizar a formação social e regional. Essa visão inspirou historiadores do século XX." },
      ],
      ["A capital mudou de Salvador para o Rio em 1763.", "Tropeiros abriram caminhos que deram origem a cidades como Sorocaba.", "João Ribeiro foi também filólogo e membro da Academia Brasileira de Letras."]),
    t("jr-fronteiras-pombal", "A definição territorial: tratados, Sacramento e Pombal", "1680–1777", cap4, mus,
      "A sexta parte trata da 'definição territorial da paz': como o Brasil ganhou, nos tratados de 1750 e 1777, um contorno parecido com o atual.",
      [
        { h: "A questão das fronteiras", p: "No século XVIII a linha de Tordesilhas já não correspondia à realidade: bandeirantes, vaqueiros, missionários e mineradores tinham ocupado terras muito além dela. Sob D. João V, Portugal decidiu negociar com a Espanha um novo traçado." },
        { h: "A Colônia do Sacramento", p: "Fundada por Portugal em 1680 diante de Buenos Aires, no rio da Prata, foi base de contrabando e trocou de mãos várias vezes. Na diplomacia, serviu sobretudo como moeda de troca para garantir a Amazônia e o Centro-Oeste." },
        { h: "Tratado de Madri (1750)", p: "Negociado pelo diplomata Alexandre de Gusmão, nascido em Santos, revogou Tordesilhas e consagrou o princípio do uti possidetis — quem possui de fato, possui de direito. Baseado no 'Mapa das Cortes' (1749), deu ao Brasil contornos próximos dos atuais. Portugal cedia Sacramento e recebia os Sete Povos das Missões." },
        { h: "A Guerra Guaranítica (1754–1756)", p: "Os Guarani dos Sete Povos, apoiados por parte dos jesuítas, se recusaram a deixar suas terras. Liderados por Sepé Tiaraju ('Esta terra tem dono!'), enfrentaram tropas portuguesas, comandadas por Gomes Freire de Andrade, e espanholas. Sepé morreu em 1756 e a resistência foi esmagada em Caiboaté." },
        { h: "A era pombalina (1750–1777)", p: "O Marquês de Pombal, ministro de D. José I, centralizou a administração: expulsou a Companhia de Jesus (1759), extinguiu as capitanias hereditárias, transformando-as em capitanias reais, criou companhias de comércio, proibiu a escravidão indígena (1757), impôs o português no lugar da língua geral e transferiu a capital de Salvador para o Rio de Janeiro (1763)." },
        { h: "Santo Ildefonso (1777)", p: "Após anos de atritos, o Tratado de Madri foi anulado (1761) e revisto em Santo Ildefonso: Portugal ficou sem Sacramento e sem os Sete Povos, mas teve confirmada a posse da Amazônia. Os Sete Povos voltariam ao Brasil em 1801." },
      ],
      ["Uti possidetis: 'como possuís, assim possuireis'.", "Sepé Tiaraju foi declarado herói da pátria por lei em 2009.", "O Rio de Janeiro virou capital em 1763 por causa do ouro e das disputas no Sul.", "As ruínas de São Miguel Arcanjo (RS) são Patrimônio Mundial da UNESCO."]),
    t("jr-inconfidencia", "O espírito de autonomia: Inconfidência e Tiradentes", "1788–1792", cap3, red,
      "A sétima parte narra o primeiro projeto de separação: a Inconfidência Mineira, nascida da crise do ouro e das ideias iluministas.",
      [
        { h: "Os antecedentes", p: "O ouro se esgotava, mas Portugal exigia 100 arrobas anuais. A 'derrama' — cobrança forçada dos impostos atrasados — ameaçava a elite mineira. A independência dos EUA (1776) e os livros iluministas circulavam entre estudantes vindos de Coimbra e Montpellier." },
        { h: "Os conspiradores", p: "Poetas como Cláudio Manuel da Costa, Tomás Antônio Gonzaga e Alvarenga Peixoto, padres, militares e ricos devedores da Coroa. O alferes Joaquim José da Silva Xavier, o Tiradentes, era o mais exaltado propagandista." },
        { h: "Pormenores da conspiração", p: "Planejavam uma república, uma universidade em Vila Rica e uma bandeira com a frase 'Libertas quae sera tamen'. A abolição da escravidão não era consenso entre eles. Joaquim Silvério dos Reis denunciou o movimento em troca do perdão de dívidas (1789). O governador, Visconde de Barbacena, suspendeu a derrama e mandou prender os conspiradores." },
        { h: "O processo e a pedagogia do medo", p: "Tiradentes assumiu sozinho a responsabilidade no processo. A execução pública, o esquartejamento e a exposição da cabeça em Vila Rica foram pensados como lição política: mostrar a toda a colônia o preço da rebelião contra a Coroa." },
        { h: "A execução de Tiradentes", p: "Os demais tiveram penas comutadas em degredo para a África. Tiradentes, o de menor posição social, foi enforcado no Rio em 21 de abril de 1792, e seu corpo esquartejado e exposto nos caminhos de Minas." },
        { h: "Curiosidades e mitos: o rosto de Tiradentes", p: "Não há retrato de Tiradentes feito em vida. A imagem de barba e cabelos longos, parecida com a de Cristo, foi criada pela República após 1889 para transformá-lo em mártir. Como prisioneiro, ele provavelmente estava de cabeça raspada." },
      ],
      ["21 de abril é feriado nacional desde 1890.", "'Libertas quae sera tamen' = 'Liberdade ainda que tardia'.", "A Conjuração Baiana (1798), com alfaiates e soldados negros, foi mais radical."]),
  ],
  "br-joanino-independencia": [
    t("jr-1817-constitucionalismo", "Absolutismo e revolução: 1817 e o constitucionalismo", "1808–1821", cap5, cob,
      "A oitava parte acompanha o embate entre o absolutismo de D. João VI e as ideias republicanas e constitucionais que sacudiram o Brasil e Portugal.",
      [
        { h: "O refúgio de D. João", p: "Fugindo de Napoleão, a corte chegou em 1808 com D. João VI e Carlota Joaquina. A Abertura dos Portos às Nações Amigas quebrou o pacto colonial; depois vieram criou o Banco do Brasil, a Imprensa Régia, o Jardim Botânico e a Biblioteca. Em 1815 o Brasil virou Reino Unido de Portugal, Brasil e Algarves." },
        { h: "A reação do absolutismo", p: "O peso dos impostos para sustentar a corte e os privilégios dos portugueses irritaram as províncias, sobretudo o Nordeste, em crise com a queda do açúcar e do algodão." },
        { h: "A Revolução Pernambucana (1817)", p: "Comerciantes, padres e militares proclamaram uma república no Recife, com liberdade de imprensa e de culto. O movimento se espalhou para Paraíba e Rio Grande do Norte, mas foi esmagado em 75 dias; líderes como o padre Roma e Domingos José Martins foram executados." },
        { h: "A adesão do Ceará e de Alagoas", p: "A revolta não ficou só no Recife. No Ceará, padres e famílias liberais como os Alencar aderiram com armas; a repressão levou ao patíbulo líderes como Padre Mororó e Tristão Gonçalves, que voltariam à luta na Confederação do Equador (1824)." },
        { h: "O constitucionalismo", p: "A Revolução Liberal do Porto (1820) exigiu uma Constituição e a volta do rei. D. João regressou em 1821, deixando D. Pedro como regente. As Cortes de Lisboa tentaram recolonizar o Brasil, o que levou à Independência." },
      ],
      ["1817 é a 'data magna' de Pernambuco, comemorada em 6 de março.", "D. João VI ficou 13 anos no Brasil.", "Mito: D. João não era só glutão e medroso — foi um político hábil que salvou a dinastia."]),
  ],
  "br-primeiro-reinado-regencias": [
    t("jr-imperio-democracia", "O Império e os progressos da democracia", "1822–1840", cap3, mus,
      "A nona parte vê o Império como uma marcha, lenta e cheia de recuos, rumo à democracia: da Constituinte à abdicação e às Regências.",
      [
        { h: "A Independência não foi pacífica", p: "Depois do Grito do Ipiranga (1822), orientado por José Bonifácio, D. Pedro I precisou de guerras na Bahia, no Piauí, no Maranhão e na Cisplatina contra tropas portuguesas fiéis às Cortes de Lisboa. O 2 de Julho de 1823 marca a vitória na Bahia." },
        { h: "A Constituinte de 1823", p: "Eleita para escrever a Constituição, foi dissolvida à força por D. Pedro I em novembro de 1823 ('Noite da Agonia'). A Constituição de 1824 foi outorgada com o Poder Moderador, que dava ao imperador a palavra final." },
        { h: "A Confederação do Equador (1824)", p: "Contra a Constituição Outorgada de 1824 e o Poder Moderador, Pernambuco, Ceará, Paraíba e Rio Grande do Norte proclamaram uma confederação republicana, continuando o ideário de 1817. Frei Caneca, seu principal ideólogo, foi executado em 1825." },
        { h: "A abdicação", p: "Guerra da Cisplatina perdida, crise econômica, a morte de Líbero Badaró e a Noite das Garrafadas (1831) isolaram o imperador. Em 7 de abril de 1831 ele abdicou em favor do filho de 5 anos." },
        { h: "O Sete de Abril e Evaristo da Veiga", p: "Ribeiro destaca o jornalista Evaristo da Veiga, do jornal Aurora Fluminense, líder dos liberais moderados, como símbolo de uma opinião pública que nascia." },
        { h: "A Regência", p: "Feijó criou a Guarda Nacional; o Ato Adicional (1834) deu autonomia às províncias. Explodiram revoltas: Cabanagem, Sabinada, Balaiada, Malês e Farroupilha. O Golpe da Maioridade (1840) pôs D. Pedro II no trono aos 14 anos." },
      ],
      ["Poder Moderador: herança da teoria de Benjamin Constant.", "Revolta dos Malês (1835): levante de africanos muçulmanos em Salvador.", "A Farroupilha durou dez anos (1835–1845)."]),
  ],
  "br-segundo-reinado": [
    t("jr-paraguai-abolicao", "Guerra do Paraguai, abolição e República", "1864–1889", cap5, red,
      "Ribeiro termina sua obra com a Guerra do Paraguai e as duas grandes transformações que encerraram o Império: a abolição e a República.",
      [
        { h: "O Segundo Reinado", p: "Sob D. Pedro II, a pacificação interna foi obra de estadistas como o Marquês de Paraná, com a política de Conciliação, e de militares como o Duque de Caxias. O café do Vale do Paraíba e do Oeste Paulista financiou ferrovias, telégrafo e a modernização das cidades." },
        { h: "A Guerra do Paraguai (1864–1870)", p: "Solano López invadiu Mato Grosso e a Argentina. Brasil, Argentina e Uruguai formaram a Tríplice Aliança. Batalhas como Riachuelo (1865) e Tuiuti (1866), e a liderança de Caxias, levaram à vitória; López morreu em Cerro Corá (1870). O Paraguai perdeu grande parte da população." },
        { h: "Consequências", p: "O Exército saiu fortalecido e crítico da monarquia; soldados negros que lutaram expuseram a contradição da escravidão; o Império se endividou com bancos ingleses." },
        { h: "A abolição", p: "Lei Eusébio de Queirós (1850), do Ventre Livre (1871), dos Sexagenários (1885) e, enfim, a Lei Áurea, assinada pela princesa Isabel em 13 de maio de 1888. Joaquim Nabuco, André Rebouças, Luís Gama e José do Patrocínio lideraram o movimento; as fugas em massa tornaram a escravidão insustentável." },
        { h: "A República", p: "Militares positivistas, cafeicultores paulistas e ex-senhores ressentidos com a abolição sem indenização se uniram. Em 15 de novembro de 1889, o marechal Deodoro da Fonseca proclamou a República; a família imperial partiu para o exílio." },
        { h: "Curiosidades e mitos: a abolição como 'presente'", p: "A Lei Áurea não foi um gesto de bondade de uma princesa: foi o resultado de décadas de luta de escravizados, quilombolas e abolicionistas. E não trouxe terras, escola nem indenização aos libertos, o que deixou marcas até hoje." },
      ],
      ["A Lei Áurea tinha apenas dois artigos.", "Deodoro era monarquista e amigo do imperador.", "A obra de João Ribeiro foi publicada em 1900 e usada nas escolas por décadas."]),
  ],
  "br-republica-velha": [
    t("jr-republica", "A República: da Espada à política dos governadores", "1889–1902", cap5, cob,
      "No capítulo final da obra (pp. 416–448), João Ribeiro analisa os primeiros anos do regime republicano: a reorganização do Estado, as crises financeiras, as revoltas armadas e a consolidação do poder das elites agrárias.",
      [
        { h: "O Governo Provisório", p: "Após a Proclamação da República, o Governo Provisório chefiado pelo Marechal Deodoro da Fonseca separou a Igreja do Estado, instituiu o casamento e o registro civil, decretou a 'grande naturalização' dos imigrantes residentes no país e transformou as antigas províncias em estados." },
        { h: "A Constituição de 1891", p: "Inspirada no modelo dos Estados Unidos, a Constituição de 1891 criou uma república federativa e presidencialista, com estados autônomos, três poderes independentes e voto aberto para homens alfabetizados maiores de 21 anos. Mulheres, analfabetos e praças continuaram excluídos." },
        { h: "O Encilhamento", p: "Ministro da Fazenda, Rui Barbosa ampliou o crédito e autorizou bancos a emitir moeda sem lastro para estimular a indústria. O resultado foi o Encilhamento: onda de especulação na Bolsa, empresas de fachada, inflação acelerada e falências em série." },
        { h: "A República da Espada (1889–1894)", p: "Em conflito com o Congresso, Deodoro tentou fechá-lo em novembro de 1891 e acabou renunciando. O vice, Marechal Floriano Peixoto, assumiu sem convocar nova eleição, como previa a Constituição, e governou com mão de ferro, o que lhe valeu o apelido de 'Marechal de Ferro'." },
        { h: "A Revolta da Armada (1893–1894)", p: "Liderada pelo almirante Custódio de Melo e depois por Saldanha da Gama, a Marinha se levantou na baía de Guanabara contra o governo autoritário de Floriano. Os navios rebeldes bombardearam o Rio de Janeiro, mas a revolta foi derrotada em 1894." },
        { h: "A Revolução Federalista (1893–1895)", p: "No Rio Grande do Sul, os federalistas ou 'maragatos', liderados por Gaspar Silveira Martins, enfrentaram os 'pica-paus', republicanos de Júlio de Castilhos apoiados pelo governo federal. A guerra se espalhou por Santa Catarina e Paraná e ficou marcada pela degola de prisioneiros." },
        { h: "A Guerra de Canudos (1896–1897)", p: "No sertão da Bahia, milhares de sertanejos pobres seguiram o líder religioso Antônio Conselheiro e formaram o arraial de Belo Monte. Vista pelo governo e pela imprensa como ameaça à República, a comunidade resistiu a quatro expedições militares e foi destruída em outubro de 1897." },
        { h: "A consolidação: a República Oligárquica", p: "Com os presidentes civis paulistas Prudente de Morais (1894–1898) e Campos Sales (1898–1902), o poder passou às elites cafeeiras. Campos Sales criou a Política dos Governadores: o governo federal apoiava as oligarquias estaduais e estas elegiam deputados aliados. Na base do sistema estava o coronelismo, o controle dos votos pelos grandes proprietários de terra." },
      ],
      ["O manuscrito original da Constituição de 1891 está no Arquivo Histórico do Senado Federal.", "Prudente de Morais foi o primeiro presidente civil e o primeiro eleito pelo voto direto.", "O fotógrafo Flávio de Barros registrou a quarta expedição a Canudos em 1897."]),
  ],
};

/** Insere os temas de João Ribeiro após cada tema-base correspondente. */
export function withRibeiro(base: StudyTopic[]): StudyTopic[] {
  return base.flatMap((b) => [b, ...(RIBEIRO_AFTER[b.id] ?? [])]);
}
