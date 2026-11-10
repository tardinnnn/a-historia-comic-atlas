import { BURNS_REV_ENTITIES, BURNS_REV_CARDS } from "@/data/entities-burns-rev";
import { BURNS_AMERICAS_ENTITIES, BURNS_AMERICAS_CARDS } from "@/data/entities-burns-americas";
import { BURNS_NOVA_ORDEM_ENTITIES, BURNS_NOVA_ORDEM_CARDS } from "@/data/entities-burns-nova-ordem";
import { BURNS_EUROPA_ENTITIES, BURNS_EUROPA_CARDS } from "@/data/entities-burns-europa";
import { BURNS_ENTREGUERRAS_ENTITIES, BURNS_ENTREGUERRAS_CARDS } from "@/data/entities-burns-entreguerras";
import { LEGOFF_ENTITIES, LEGOFF_CARDS } from "@/data/entities-legoff";
import { HOBSBAWM_ENTITIES, HOBSBAWM_CARDS } from "@/data/entities-hobsbawm";
import { CARDOSO_ENTITIES, CARDOSO_CARDS } from "@/data/entities-cardoso";
import { HARARI_ENTITIES, HARARI_CARDS, LUIS_XIV_IMG, TAJ_MAHAL_IMG } from "@/data/entities-harari";
export type EntityType = "person" | "government" | "party" | "civilization" | "tribe" | "event" | "disaster" | "biology" | "text";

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
      { url: "https://placehold.co/600x400?text=Tiradentes+Esquartejado", caption: "“Tiradentes Esquartejado” (1893), Pedro Américo — representação dramática do martírio de Tiradentes após a sentença da Inconfidência Mineira. Museu Mariano Procópio (Juiz de Fora, MG). Imagem provisória." },
    ],
    myth: "A imagem de Tiradentes com barbas longas e cabelos compridos foi criada após a Proclamação da República para assemelhá-lo visualmente a Jesus Cristo, já que como alferes e preso ele tinha a barba raspada.",
  },
  {
    id: "inconfidencia-mineira", type: "event", name: "Inconfidência Mineira",
    match: ["Inconfidência Mineira"],
    summary: "Conspiração de 1788–1789 em Vila Rica contra a cobrança de impostos e o domínio português, inspirada no Iluminismo e na independência dos EUA.",
    facts: ["Responsáveis diretos: poetas, padres, militares e ricos devedores da Coroa.", "Denunciada por Joaquim Silvério dos Reis antes de começar.", "Consequência: degredo para a África de vários réus e execução de Tiradentes."],
    media: [{ url: "https://placehold.co/600x400?text=Vila+Rica", caption: "Vila Rica (Ouro Preto) no século XVIII — imagem provisória" }, { url: "https://placehold.co/600x400?text=Museu+da+Inconfid%C3%AAncia", caption: "Edifício histórico da antiga Casa de Câmara e Cadeia de Vila Rica, atual Museu da Inconfidência (Ouro Preto, MG). Imagem provisória." }],
  },
  {
    id: "derrama", type: "event", name: "Derrama",
    match: ["Derrama"],
    summary: "Cobrança forçada dos impostos atrasados sobre o ouro, quando a meta de 100 arrobas anuais do quinto não era atingida.",
    facts: ["O quinto correspondia a 20% do ouro extraído.", "O anúncio da derrama seria o sinal para o levante."],
    media: [{ url: "https://placehold.co/600x400?text=Casa+de+Fundi%C3%A7%C3%A3o", caption: "Casa de Fundição e barras de ouro quintadas — imagem provisória" }],
  },
  ...DESCOBRIMENTO_ENTITIES(),
  ...EXPLORACOES_ENTITIES(),
  ...GOVERNO_GERAL_ENTITIES(),
  ...INVASOES_ENTITIES(),
  ...FORMACAO_ENTITIES(),
  ...FRONTEIRAS_ENTITIES(),
  ...AUTONOMIA_ENTITIES(),
  ...IMPERIO_ENTITIES(),
  ...JOANINO_ENTITIES(),
  ...REPUBLICA_ENTITIES(),
  ...LOCAL_ENTITIES(),
  ...ANTIGA_ENTITIES(),
  ...EXTREMO_ORIENTE_ENTITIES(),
  ...EGEU_AMERICAS_ENTITIES(),
  ...MUNDO_ANTIGO_ENTITIES(),
  ...IDADE_MEDIA_ENTITIES(),
  ...BURNS_MOVIMENTO_ENTITIES(),
  ...BURNS_MUNDO_MOVIMENTO_2_ENTITIES(),
  ...BURNS_REV_ENTITIES(),
  ...BURNS_AMERICAS_ENTITIES(),
  ...BURNS_NOVA_ORDEM_ENTITIES(),
  ...BURNS_EUROPA_ENTITIES(),
  ...BURNS_ENTREGUERRAS_ENTITIES(),
  ...HARARI_ENTITIES(),
  ...LEGOFF_ENTITIES(),
  ...HOBSBAWM_ENTITIES(),
  ...CARDOSO_ENTITIES(),
];

function INVASOES_ENTITIES(): Entity[] {
  const ph = (t: string) => `https://placehold.co/600x400?text=${encodeURIComponent(t)}`;
  const post = { url: ph("Frans Post"), caption: "Paisagem do Pernambuco holandês registrada por Frans Post no governo de Nassau — Instituto Ricardo Brennand / Mauritshuis. Imagem provisória." };
  const guar = { url: ph("Batalha dos Guararapes"), caption: "“Batalha dos Guararapes” (1879), Victor Meirelles — Museu Nacional de Belas Artes (RJ). Imagem provisória." };
  const rio = { url: ph("Funda\u00e7\u00e3o do Rio"), caption: "“Fundação do Rio de Janeiro” (1881), Antônio Firmino Monteiro — Museu Histórico Nacional (RJ). Imagem provisória." };
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media = [post], type: EntityType = "person"): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("ravardiere", "Daniel de La Touche (La Ravardière)", ["La Ravardière"], "Nobre francês que liderou a França Equinocial e fundou São Luís do Maranhão em 1612.", ["Rendeu-se em 1615."], [rio]),
    p("salvador-correia-velho", "Salvador Correia de Sá, o Velho", ["Salvador Correia de Sá, o Velho"], "Sobrinho de Mem de Sá (c. 1540–1631), primeiro governador da capitania do Rio de Janeiro após a expulsão dos franceses (1568).", ["Governou o Rio duas vezes.", "Avô de Salvador Correia de Sá e Benevides."], [rio], "person"),
    p("arariboia", "Araribóia", ["Araribóia"], "Chefe temiminó aliado dos portugueses na tomada do Rio (1567); recebeu terras do outro lado da baía, origem de Niterói.", ["Batizado Martim Afonso de Sousa."], [rio], "person"),
    p("urucumirim", "Uruçumirim", ["Uruçumirim"], "Aldeia fortificada de franceses e Tamoios na atual praia do Flamengo, tomada em 20 de janeiro de 1567.", ["Na batalha, Estácio de Sá foi ferido mortalmente."], [rio], "event"),
    p("paranapua", "Paranapuã", ["Paranapuã"], "Nome tupi da atual Ilha do Governador, último reduto de franceses e Tamoios na Guanabara (1567).", ["O nome atual vem do governador Salvador Correia de Sá, que teve terras ali."], [rio], "event"),
    p("morro-castelo", "Morro do Castelo", ["Morro do Castelo"], "Morro onde o Rio de Janeiro foi refundado em 1567; derrubado em 1922.", ["Ali ficavam o colégio dos jesuítas e a primeira Sé."], [rio], "event"),
    p("cristovao-de-barros", "Cristóvão de Barros", ["Cristóvão de Barros"], "Militar e capitão-mor da armada que levou Mem de Sá ao Rio (1567); depois conquistou Sergipe (1590).", ["Filho de Antônio Cardoso de Barros."], [rio], "person"),
    p("sa-de-miranda", "Sá de Miranda", ["Sá de Miranda"], "Poeta português (1481–1558) que trouxe a poesia renascentista italiana para Portugal; irmão de Mem de Sá.", ["Introduziu o soneto em língua portuguesa."], [rio], "person"),
    p("paz-iperoig", "Paz de Iperoig", ["Paz de Iperoig", "Iperoig"], "Trégua negociada em 1563 por Nóbrega e Anchieta com os Tamoios em Iperoig, atual Ubatuba (SP).", ["Anchieta ficou meses como refém.", "A trégua foi rompida pouco depois."], [rio], "event"),
    p("boles", "Jean de Cointa, senhor de Bolés", ["senhor de Bolés", "Bolés"], "Francês letrado da França Antártica, acusado de heresia e preso pelos jesuítas no Brasil.", ["A tradição de que foi executado no Rio em 1567 é contestada; documentos o mostram enviado à Inquisição de Lisboa."], [rio], "person"),
    p("luis-da-gra", "Luís da Grã", ["Luís da Grã"], "Jesuíta português, segundo provincial da Companhia de Jesus no Brasil (1559–1570).", ["Atuou em Piratininga e na Bahia."], [rio], "person"),
    p("simao-vasconcelos", "Simão de Vasconcelos", ["Simão de Vasconcelos"], "Jesuíta e cronista (1597–1671), autor da Crônica da Companhia de Jesus do Estado do Brasil (1663) e de uma vida de Anchieta.", ["Suas obras misturam documentos e relatos de milagres."], [rio], "person"),
    p("d-sebastiao", "D. Sebastião", ["D. Sebastião"], "Rei de Portugal (1557–1578) que desapareceu na batalha de Alcácer-Quibir, no Marrocos.", ["Deu origem ao sebastianismo, a crença no retorno do rei."], [rio], "person"),
    p("uniao-iberica", "União Ibérica", ["União Ibérica"], "Período (1580–1640) em que Portugal e seu império tiveram os mesmos reis da Espanha.", ["Terminou com a Restauração de 1640 e D. João IV."], [rio], "government"),
    p("riffault", "Jacques Riffault", ["Jacques Riffault"], "Armador de Dieppe que comerciou com os Tupinambás do Maranhão desde 1594 e preparou a França Equinocial.", ["Contou com o apoio de Henrique IV."], [rio], "person"),
    p("guaxenduba", "Batalha de Guaxenduba", ["Guaxenduba"], "Vitória de Jerônimo de Albuquerque sobre os franceses no Maranhão, em novembro de 1614.", ["Levou a uma trégua e, depois, à rendição francesa de 1615."], [rio], "event"),
    p("alexandre-moura", "Alexandre de Moura", ["Alexandre de Moura"], "Capitão-mor que chegou ao Maranhão com reforços em 1615 e obteve a rendição de La Ravardière.", ["Rompeu a trégua firmada por Jerônimo de Albuquerque."], [rio], "person"),
    p("castelo-branco", "Francisco Caldeira Castelo Branco", ["Francisco Caldeira Castelo Branco"], "Militar português que fundou Belém do Pará em 12 de janeiro de 1616, com o Forte do Presépio.", ["Foi deposto por colonos em 1618."], [rio], "person"),
    p("frutuoso-barbosa", "Frutuoso Barbosa", ["Frutuoso Barbosa"], "Comerciante e militar que liderou, por terra, a conquista da Paraíba nos anos 1580.", ["Foi o primeiro capitão-mor da Paraíba."], [rio], "person"),
    p("filipeia", "Filipeia de Nossa Senhora das Neves", ["Filipeia"], "Cidade fundada em 1585 na Paraíba em honra de Filipe II; hoje João Pessoa.", ["Teve também o nome holandês de Frederikstadt."], [rio], "event"),
    p("cristovao-lins", "Cristóvão Lins", ["Cristóvão Lins"], "Fidalgo de origem alemã que ocupou o norte de Alagoas no fim do século XVI e fundou engenhos em Porto Calvo.", ["Ribeiro o chama de Linz."], [rio], "person"),
    p("luis-de-brito", "Luís de Brito de Almeida", ["Luís de Brito"], "Governador do norte do Brasil, com sede na Bahia, durante a divisão de 1572–1578.", ["Comandou a conquista do sertão baiano e do rio Real."], [rio], "person"),
    p("antonio-salema", "Antônio Salema", ["Antônio Salema"], "Jurista e governador do sul do Brasil, com sede no Rio, durante a divisão de 1573–1577.", ["Comandou a guerra contra os Tamoios de Cabo Frio (1575)."], [rio], "person"),
    p("marcos-teixeira", "D. Marcos Teixeira", ["D. Marcos Teixeira", "Marcos Teixeira"], "Bispo do Brasil (1622–1624) que comandou a resistência contra os holandeses depois da queda de Salvador.", ["Morreu em outubro de 1624, durante o cerco."], [rio], "person"),
    p("fradique", "D. Fradique de Toledo Osório", ["D. Fradique de Toledo", "D. Fradique"], "Almirante espanhol que comandou a Jornada dos Vassalos e retomou Salvador em 1625.", ["Foi elogiado pelos próprios holandeses por sua clemência."], [rio], "person"),
    p("jornada-vassalos", "Jornada dos Vassalos", ["Jornada dos Vassalos"], "Armada luso-espanhola de cerca de 52 navios e 12 mil homens que retomou a Bahia em 1625.", ["Retratada no quadro de Juan Bautista Maíno (Museu do Prado)."], [rio], "event"),
    p("van-dorth", "Johan van Dorth", ["Johan van Dorth", "van Dorth"], "Primeiro governador holandês de Salvador (1624), morto numa emboscada.", ["Morreu em luta com o capitão Francisco Padilha."], [rio], "person"),
    p("mendonca-furtado-diogo", "Diogo de Mendonça Furtado", ["Diogo de Mendonça Furtado"], "Governador-geral do Brasil (1621–1624), preso pelos holandeses na queda de Salvador.", ["Foi levado prisioneiro para a Holanda."], [rio], "person"),
    p("lancaster", "James Lancaster", ["James Lancaster"], "Corsário e mercador inglês que ocupou o Recife por cerca de um mês em 1595.", ["Depois comandou a primeira viagem da Companhia Inglesa das Índias Orientais (1601)."], [rio], "person"),
    p("cavendish", "Thomas Cavendish", ["Thomas Cavendish"], "Corsário inglês que tomou e incendiou Santos (1591–1592).", ["Foi o terceiro navegador a dar a volta ao mundo."], [rio], "person"),
    p("tregua-doze", "Trégua dos Doze Anos", ["Trégua dos Doze Anos"], "Cessar-fogo entre Espanha e Províncias Unidas (Holanda) de 1609 a 1621.", ["Seu fim levou à criação da Companhia das Índias Ocidentais."], [rio], "event"),
    p("bagnuolo", "Conde de Bagnuolo", ["Bagnuolo", "San Felice"], "Giovanni Vincenzo San Felice, militar napolitano a serviço da Espanha, ativo na restauração da Bahia e na guerra de Pernambuco.", ["Comandou tropas no Nordeste até 1640."], [rio], "person"),
    p("relacao-bahia", "Tribunal da Relação da Bahia", ["Tribunal da Relação da Bahia", "Relação da Bahia"], "Primeiro tribunal de apelação do Brasil, criado em 1609 em Salvador, com dez desembargadores previstos; oito chegaram de início.", ["Foi extinto em 1626 e restabelecido em 1652."], [rio], "government"),
    p("padroado", "Padroado", ["padroado"], "Acordo pelo qual o papa concedia ao rei de Portugal a nomeação de bispos e o sustento da Igreja nas colônias.", ["Durou no Brasil até a separação entre Igreja e Estado, em 1890."], [rio], "government"),
    p("montalvao", "Marquês de Montalvão", ["marquês de Montalvão"], "D. Jorge de Mascarenhas, primeiro governador do Brasil com título de vice-rei (1640–1641).", ["Foi deposto após a Restauração por suspeita de fidelidade à Espanha."], [rio], "person"),
    p("garcia-davila", "Garcia d'Ávila", ["Garcia d'Ávila", "Casa da Torre"], "Colono que chegou com Tomé de Sousa (1549) e fundou a Casa da Torre, em Tatuapara (BA), origem do maior latifúndio de gado do Nordeste.", ["Os d'Ávila dominaram terras do litoral baiano ao Piauí."], [rio], "person"),
    p("diogo-meneses", "D. Diogo de Meneses", ["D. Diogo de Meneses"], "Governador-geral (1608–1612) em cujo governo foi instalado o Tribunal da Relação da Bahia.", ["Governou o norte durante a divisão de 1608–1612."], [rio], "person"),
    p("francisco-sousa-gov", "D. Francisco de Sousa", ["D. Francisco de Sousa"], "Governador-geral (1591–1602) e depois superintendente das minas do sul, apelidado \"das manhas\"; morreu em São Paulo em 1611.", ["Incentivou bandeiras em busca de ouro e prata."], [rio], "person"),
    p("ordenacoes-filipinas", "Ordenações Filipinas", ["Ordenações Filipinas"], "Código de leis português promulgado em 1603, sob Filipe II de Portugal.", ["Vigorou no Brasil em matéria civil até o Código Civil de 1916."], [rio], "government"),
    p("guerra-barbaros", "Guerra dos Bárbaros", ["Guerra dos Bárbaros"], "Conjunto de guerras (c. 1683–1713) entre colonos e povos indígenas do sertão nordestino pela posse das terras de gado.", ["Envolveu bandeirantes paulistas como Domingos Jorge Velho."], [rio], "event"),
    p("knivet", "Anthony Knivet", ["Anthony Knivet", "Knivet"], "Marinheiro inglês da expedição de Cavendish (1591), prisioneiro dos portugueses no Brasil, que narrou entradas e anos de vida entre indígenas.", ["Seu relato foi publicado por Samuel Purchas em 1625."], [rio], "person"),
    p("martim-correia-sa", "Martim Correia de Sá", ["Martim Correia de Sá"], "Filho de Salvador Correia de Sá, o Velho; comandou a entrada de 1597 ao sertão de São Paulo e Minas e depois governou o Rio.", ["Pai de Salvador Correia de Sá e Benevides."], [rio], "person"),
    p("braco-de-peixe", "Braço de Peixe", ["Braço de Peixe"], "Chefe tabajara do São Francisco que, traído por colonos de Pernambuco, matou-os e libertou 7 mil cativos (fim do séc. XVI).", ["Aliou-se depois aos Potiguaras na Paraíba."], [rio], "person"),
    p("frei-vicente", "Frei Vicente do Salvador", ["Frei Vicente do Salvador", "frei Vicente"], "Franciscano baiano (1564–c. 1636), autor da primeira História do Brasil escrita por um nascido aqui (1627).", ["O manuscrito só foi publicado em 1888, por Capistrano de Abreu."], [rio], "person"),
    p("derby", "Orville Derby", ["Orville Derby"], "Geólogo norte-americano (1851–1915) que trabalhou no Brasil e estudou os roteiros das antigas bandeiras.", ["Dirigiu o Serviço Geológico de São Paulo."], [rio], "person"),
    p("teodoro-sampaio", "Teodoro Sampaio", ["Teodoro Sampaio"], "Engenheiro, geógrafo e historiador baiano (1855–1937), filho de uma mulher escravizada, autor de O Tupi na Geografia Nacional.", ["Acompanhou a expedição ao São Francisco de 1879."], [rio], "person"),
    p("moribeca", "Belchior Dias Moreia (Moribeca)", ["Belchior Dias Moreia", "Melchior Dias"], "Sertanista baiano, descendente de Caramuru, que disse ter achado minas de prata no sertão e nunca revelou o lugar.", ["A lenda inspirou o romance As Minas de Prata, de José de Alencar."], [rio], "person"),
    p("sabarabucu", "Sabarabuçu", ["Sabarabuçu", "Itaberaba-açu"], "Serra lendária \"resplandecente\" de prata e esmeraldas no sertão, procurada pelas bandeiras paulistas por quase um século.", ["O nome sobrevive em Sabará (MG)."], [rio], "event"),
    p("tourinho-seb", "Sebastião Fernandes Tourinho", ["Sebastião Fernandes Tourinho"], "Sertanista de Porto Seguro que, por volta de 1573, subiu o rio Doce e trouxe notícias de pedras verdes.", ["Sua viagem alimentou a lenda da Serra das Esmeraldas."], [rio], "person"),
    p("glimmer", "Wilhelm Glimmer", ["Wilhelm Glimmer"], "Holandês de São Vicente que participou de uma bandeira por volta de 1601–1602 e deixou um roteiro em latim.", ["O roteiro foi publicado por Piso e Marcgrave (1648)."], [rio], "person"),
    p("nicolau-barreto", "Nicolau Barreto", ["Nicolau Barreto"], "Sertanista que comandou uma grande bandeira paulista em 1602, rumo ao sertão do Paraná ou do São Francisco.", ["A bandeira voltou com muitos indígenas escravizados."], [rio], "person"),
    p("antao-goncalves", "Antão Gonçalves", ["Antão Gonçalves"], "Navegador português que, em 1441, capturou moradores da costa do Saara e iniciou o tráfico de escravizados africanos para Portugal.", ["Em 1442 trocou cativos por dez africanos negros."], [rio], "person"),
    p("ovando", "Nicolás de Ovando", ["Nicolás de Ovando"], "Governador espanhol de Hispaniola (1502–1509), autorizado a levar africanos escravizados para a ilha.", ["Seu governo foi marcado pela violência contra os Taínos."], [rio], "person"),
    p("jurupixunas", "Jurupixunas", ["Jurupixunas"], "Povo do rio Negro e do Japurá, de rosto tatuado de preto, levado em massa pelas tropas de resgate.", ["O nome significa \"boca preta\" em tupi."], [rio], "tribe"),
    p("ribeiro-rocha", "Manuel Ribeiro Rocha", ["Manuel Ribeiro Rocha"], "Padre e jurista de Salvador, autor de O Etíope Resgatado (1758), que condenou o tráfico como ilegal e pecado.", ["Ribeiro o chama de \"primeiro abolicionista\"."], [rio], "person"),
    p("azeredo-coutinho", "Azeredo Coutinho", ["Azeredo Coutinho"], "Bispo e economista (1742–1821) que defendeu o tráfico de africanos em obra de 1798.", ["Fundou o Seminário de Olinda."], [rio], "person"),
    p("castro-alves", "Castro Alves", ["Castro Alves"], "Poeta baiano (1847–1871), o \"poeta dos escravos\", autor de O Navio Negreiro e Vozes d'África.", ["Morreu aos 24 anos, de tuberculose."], [rio], "person"),
    p("banzo", "Banzo", ["banzo"], "Tristeza profunda e apatia que atingia africanos escravizados, levando muitos à morte.", ["A palavra pode vir do quimbundo mbanzu, \"lembrança\"."], [rio], "event"),
    p("libambo", "Libambo", ["libambo"], "Corrente que prendia pelo pescoço os cativos nas marchas até os portos africanos.", ["Palavra de origem quimbunda."], [rio], "event"),
    p("rei-congo", "Coroação do Rei do Congo", ["Rei do Congo"], "Festa das irmandades negras com coroação de reis e rainhas, origem das congadas.", ["Ligada às irmandades de Nossa Senhora do Rosário."], [rio], "event"),
    p("tomas-mercado", "Frei Tomás de Mercado", ["Tomás de Mercado"], "Dominicano espanhol (c. 1525–1575) que denunciou, em 1569, as crueldades do tráfico de africanos.", ["Escreveu Suma de Tratos y Contratos."], [rio], "person"),
    p("la-condamine", "Charles-Marie de La Condamine", ["La Condamine"], "Cientista francês que desceu o Amazonas em 1743 e descreveu as missões e a borracha.", ["Participou da expedição que mediu o grau do meridiano no Equador."], [rio], "person"),
    p("commissum-nobis", "Bula Commissum Nobis", ["Commissum Nobis"], "Bula do papa Urbano VIII (1639) que proibiu escravizar indígenas sob pena de excomunhão.", ["Sua leitura provocou a expulsão dos jesuítas de São Paulo em 1640."], [rio], "event"),
    p("botada-padres", "Botada dos padres", ["botada dos padres"], "Expulsão dos jesuítas de São Paulo por colonos amotinados em 1640.", ["Os padres só voltaram de fato em 1653."], [rio], "event"),
    p("baltasar-sousa", "Baltasar de Sousa Pereira", ["Baltasar de Sousa Pereira"], "Governador do Maranhão (1652–1655) que tentou aplicar a lei de liberdade indígena de 1652.", ["Teve de suspendê-la diante do motim de São Luís."], [rio], "person"),
    p("royal-african", "Royal African Company", ["Royal African Company"], "Companhia inglesa de comércio fundada em 1672, que levou mais africanos escravizados às Américas do que qualquer outra empresa inglesa.", ["Tinha o duque de York, futuro Jaime II, entre os acionistas."], [rio], "government"),
    p("coligny", "Almirante Coligny", ["Almirante Coligny"], "Gaspard de Coligny, almirante francês e líder huguenote que apoiou a França Antártica.", ["Morreu no Massacre da Noite de São Bartolomeu (1572)."], [rio]),
    p("lery", "Jean de Léry", ["Jean de Léry"], "Calvinista francês que viveu na França Antártica e descreveu os Tupinambás em sua 'Viagem à Terra do Brasil' (1578).", ["Fonte essencial da etnografia do século XVI."], [rio]),
    p("abbeville", "Claude d'Abbeville", ["Claude d'Abbeville"], "Frade capuchinho que registrou a França Equinocial e os povos do Maranhão.", ["Levou indígenas tupinambás a Paris em 1613."], [rio]),
    p("mem-de-sa", "Mem de Sá", ["Mem de Sá"], "Terceiro governador-geral (1558–1572), irmão do poeta Sá de Miranda; atacou a França Antártica em 1560 e comandou a vitória de 1567 no Rio.", ["Tio de Estácio de Sá."], [rio]),
    p("estacio-de-sa", "Estácio de Sá", ["Estácio de Sá"], "Fundador da cidade de São Sebastião do Rio de Janeiro (1º de março de 1565), ferido em Uruçumirim em 20 de janeiro de 1567 e morto cerca de um mês depois.", ["Atingido por uma flecha no rosto."], [rio]),
    p("jeronimo-albuquerque", "Jerônimo de Albuquerque", ["Jerônimo de Albuquerque"], "Militar luso-brasileiro, filho de português e indígena, que comandou a expulsão dos franceses do Maranhão.", ["Recebeu o título de Maranhão no nome."], [rio]),
    p("matias-albuquerque", "Matias de Albuquerque", ["Matias de Albuquerque"], "Comandante da resistência ao invasor holandês em Pernambuco a partir do Arraial do Bom Jesus.", ["Usou táticas de guerrilha."], [guar]),
    p("fernandes-vieira", "João Fernandes Vieira", ["João Fernandes Vieira"], "Senhor de engenho que liderou a Insurreição Pernambucana contra os holandeses (1645).", ["Endividado com a Companhia."], [guar]),
    p("vidal-negreiros", "André Vidal de Negreiros", ["André Vidal de Negreiros"], "Militar paraibano, um dos líderes da Insurreição Pernambucana e vencedor dos Guararapes.", ["Depois governou o Maranhão e Angola."], [guar]),
    p("henrique-dias", "Henrique Dias", ["Henrique Dias"], "Líder negro que comandou um terço de soldados negros contra os holandeses.", ["Recebeu honrarias da Coroa."], [guar]),
    p("camarao", "Filipe Camarão (Antônio Filipe Camarão)", ["Filipe Camarão", "Camarão"], "Líder potiguara que comandou tropas indígenas na luta contra os holandeses.", ["Morreu em 1648, após a primeira Batalha dos Guararapes."], [guar]),
    p("nassau", "Maurício de Nassau", ["Maurício de Nassau", "Nassau"], "Conde alemão que governou a Nova Holanda (1637–1644) pela Companhia das Índias Ocidentais.", ["Urbanizou o Recife e fundou Mauritzstadt.", "Trouxe Piso, Marcgraf e Frans Post."]),
    p("willekens", "Jacob Willekens", ["Jacob Willekens"], "Almirante holandês que comandou a frota que tomou Salvador em 1624.", ["Partiu com cerca de 26 navios."]),
    p("piet-heyn", "Piet Heyn", ["Piet Heyn"], "Corsário e almirante holandês da invasão da Bahia; famoso por capturar a frota da prata espanhola em 1628.", ["Herói naval na Holanda."]),
    p("pater", "Adrião Pater", ["Adrião Pater"], "Almirante holandês que comandou a frota que tomou Olinda e Recife em 1630.", ["Morreu em combate naval em 1631."]),
    p("schkoppe", "Sigismund von Schkoppe", ["Sigismund von Schkoppe"], "Comandante militar holandês em Pernambuco, que assinou a Capitulação do Taborda (1654).", ["Lutou guiado por Calabar."], [guar]),
    p("calabar", "Domingos Fernandes Calabar", ["Calabar"], "Senhor de terras pernambucano que passou para o lado holandês e foi executado pelos portugueses em 1635.", ["Sua 'traição' é revista pela historiografia."]),
    p("franca-antartica", "França Antártica", ["França Antártica"], "Colônia francesa na baía de Guanabara (1555–1567), refúgio de huguenotes.", ["Expulsa por Mem de Sá e Estácio de Sá."], [rio], "event"),
    p("franca-equinocial", "França Equinocial", ["França Equinocial"], "Colônia francesa no Maranhão (1612–1615) que fundou São Luís.", ["Sua expulsão abriu caminho para Belém."], [rio], "event"),
    p("forte-coligny", "Forte Coligny", ["Forte Coligny"], "Fortaleza francesa na ilha de Serigipe (atual Villegaignon), na Guanabara.", ["Atacado por Mem de Sá em 1560."], [rio], "event"),
    p("sao-luis", "São Luís do Maranhão", ["São Luís do Maranhão", "São Luís"], "Única capital brasileira fundada por franceses, em 1612.", ["Nomeada em honra de Luís XIII."], [rio], "event"),
    p("wic", "Companhia das Índias Ocidentais (WIC)", ["Companhia das Índias Ocidentais"], "Empresa holandesa de comércio e guerra que financiou as invasões da Bahia e de Pernambuco.", ["Fundada em 1621."], [post], "government"),
    p("bom-jesus", "Arraial do Bom Jesus", ["Arraial do Bom Jesus"], "Fortificação de resistência luso-brasileira entre Recife e Olinda.", ["Caiu em 1635."], [guar], "event"),
    p("mauritzstadt", "Mauritzstadt (Cidade Maurícia)", ["Mauritzstadt"], "Cidade planejada por Nassau na ilha de Antônio Vaz, no Recife.", ["Teve palácios, pontes e jardim botânico."], [post], "event"),
    p("guararapes", "Batalhas dos Guararapes", ["Batalhas dos Guararapes"], "Vitórias luso-brasileiras de 1648 e 1649 que decidiram a Insurreição Pernambucana.", ["Consideradas marco de origem do Exército Brasileiro."], [guar], "event"),
    p("taborda", "Capitulação do Taborda", ["Capitulação do Taborda"], "Rendição holandesa assinada em janeiro de 1654, encerrando a ocupação de Pernambuco.", ["A Holanda reconheceu a perda em 1661."], [guar], "event"),
  ];
}


function GOVERNO_GERAL_ENTITIES(): Entity[] {
  const ph = (t: string) => `https://placehold.co/600x400?text=${encodeURIComponent(t)}`;
  const ssa = { url: ph("Funda\u00e7\u00e3o de Salvador"), caption: "Vista da fundação da Cidade do Salvador na Cidade Alta — Museu de Arte da Bahia / Biblioteca Nacional. Imagem provisória." };
  const anch = { url: ph("Anchieta"), caption: "O Padre José de Anchieta, pioneiro da gramática tupi e dos colégios jesuítas — Museu Anchieta (Pátio do Colégio, SP). Imagem provisória." };
  const naufr = { url: ph("Naufr\u00e1gio de Sardinha"), caption: "O naufrágio do primeiro bispo do Brasil, D. Pero Fernandes Sardinha, perto do rio Cururipe, em 1556 — IHGB. Imagem provisória." };
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media = [ssa], type: EntityType = "person"): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("tome-de-sousa", "Tomé de Sousa", ["Tomé de Sousa"], "Primeiro governador-geral do Brasil (1549–1553); fundou Salvador, organizou finanças e defesa e trouxe os primeiros jesuítas.", ["Instituiu o serviço militar obrigatório.", "Chegou com cerca de mil pessoas."]),
    p("duarte-da-costa", "Duarte da Costa", ["Duarte da Costa"], "Segundo governador-geral (1553–1558), cujo governo foi marcado por conflitos internos, revolta indígena e a chegada dos franceses ao Rio.", ["Entrou em choque com o bispo Sardinha."], [naufr]),
    p("alvaro-da-costa", "Álvaro da Costa", ["Álvaro da Costa"], "Filho do governador Duarte da Costa, protagonista do conflito com o bispo Sardinha.", ["O conflito envolvia o controle e o tratamento de colonos e indígenas."], [naufr]),
    p("pero-borges", "Pero Borges", ["Pero Borges"], "Primeiro ouvidor-mor do Brasil, responsável pela justiça no governo de Tomé de Sousa.", ["Chegou com a armada de 1549."]),
    p("pero-gois", "Pero Góis da Silveira", ["Pero Góis da Silveira"], "Ex-donatário da capitania de São Tomé, nomeado capitão-mor da costa no Governo-Geral.", ["Responsável pela defesa do litoral."]),
    p("nobrega", "Manuel da Nóbrega", ["Manuel da Nóbrega"], "Chefe dos primeiros jesuítas no Brasil (1549); organizou aldeamentos e colégios e atuou como diplomata entre colonos e indígenas.", ["Participou da fundação de São Paulo (1554).", "Negociou a Paz de Iperoig com os Tamoios (1563)."], [anch]),
    p("anchieta", "José de Anchieta", ["José de Anchieta", "Anchieta"], "Jesuíta canário, autor da primeira gramática da língua tupi e cofundador de São Paulo de Piratininga.", ["Canonizado em 2014.", "Escreveu poemas e peças de teatro para a catequese."], [anch]),
    p("sardinha", "D. Pero Fernandes Sardinha", ["Pero Fernandes Sardinha", "Sardinha"], "Primeiro bispo do Brasil (1552). Após conflito com o governador, naufragou em 1556 perto do rio Cururipe e foi morto pelos Caetés.", ["Sua morte foi usada para decretar 'guerra justa' contra os Caetés."], [naufr]),
    p("azpilcueta", "Azpilcueta Navarro", ["Azpilcueta Navarro"], "Jesuíta navarro que foi dos primeiros a pregar em tupi e a explorar o sertão baiano.", ["Integrou o grupo de Nóbrega em 1549."], [anch]),
    p("leonardo-nunes", "Leonardo Nunes", ["Leonardo Nunes"], "Jesuíta que atuou em São Vicente, chamado pelos indígenas de 'Abarebebê' (padre voador) por suas viagens.", ["Fundou um dos primeiros colégios do sul."], [anch]),
    p("cunhambebe", "Cunhambebe", ["Cunhambebe"], "Líder tupinambá do litoral entre Rio e São Paulo, chefe da grande resistência indígena aos portugueses.", ["Aliou-se aos franceses.", "Base da Confederação dos Tamoios."], [ssa], "person"),
    p("villegaignon", "Nicolas Durand de Villegaignon", ["Villegaignon"], "Oficial francês que fundou a França Antártica na baía de Guanabara em 1555.", ["Os franceses foram expulsos por Mem de Sá e Estácio de Sá."]),
    p("governo-geral", "Governo-Geral", ["Governo-Geral", "governo-geral"], "Sistema criado em 1548 para centralizar a administração e a defesa da colônia diante do fracasso das capitanias.", ["Tinha ouvidor-mor, provedor-mor e capitão-mor."], [ssa], "government"),
    p("salvador", "Cidade do Salvador (Bahia)", ["Cidade do Salvador"], "Primeira cidade planejada e primeira capital do Brasil (1549–1763), erguida na Cidade Alta com muralhas defensivas.", ["Não nasceu como vila espontânea."], [ssa], "event"),
    p("caicaras-taipas", "Caiçaras e Taipas", ["caiçaras", "taipa"], "Cercas de paus (caiçaras) e muros de barro socado (taipa) usados nas defesas das primeiras vilas e de Salvador.", ["Técnicas de construção indígenas e portuguesas combinadas."], [ssa], "event"),
    p("trafico-guine", "Tráfico Negreiro de Guiné", ["Tráfico Negreiro de Guiné"], "Comércio de africanos escravizados da costa da Guiné para os engenhos de açúcar do Brasil.", ["Cresceu à medida que se expandiam os engenhos."], [ssa], "event"),
    p("bispado", "Bispado do Brasil", ["Bispado do Brasil"], "Primeira diocese do Brasil, criada em 1551 com sede em Salvador.", ["Primeiro bispo: D. Pero Fernandes Sardinha."], [naufr], "government"),
  ];
}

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
    p("colombo", "Cristóvão Colombo", ["Cristóvão Colombo", "Colombo"], "Navegador genovês (c. 1451–1506) a serviço dos Reis Católicos da Espanha; em 1492 chegou às Antilhas tentando alcançar a Ásia pelo oeste.", ["Morreu acreditando ter chegado à Ásia.", "Ribeiro o chama de místico tenaz, que via a descoberta como obra providencial."]),
    p("ojeda", "Alonso de Ojeda", ["Alonso de Ojeda", "Ojeda"], "Navegador espanhol que, em 1499, explorou a costa norte da América do Sul, com Américo Vespúcio a bordo.", ["Ribeiro diz que tocou o extremo norte do Brasil; hoje isso é discutido."]),
    p("bartolomeu-dias", "Bartolomeu Dias", ["Bartolomeu Dias"], "Navegador português que, em 1488, contornou o extremo sul da África, o Cabo das Tormentas, depois chamado da Boa Esperança.", ["Só percebeu que tinha contornado a África ao subir para o norte.", "Integrou a armada de Cabral e morreu num naufrágio em 1500."]),
    p("gil-eanes", "Gil Eanes", ["Gil Eanes"], "Navegador português que dobrou o Cabo Bojador em 1434 (Ribeiro diz 1433), desfazendo o medo medieval do 'mar tenebroso'.", ["Abriu caminho à exploração da costa africana ao sul."]),
    p("zarco", "João Gonçalves Zarco", ["Zarco"], "Navegador português que, com Tristão Vaz Teixeira, ocupou a ilha da Madeira (c. 1419–1420).", ["A Madeira tornou-se grande produtora de açúcar, modelo para o Brasil."]),
    p("covilha", "Pero da Covilhã", ["Peres da Covilhã", "Pero da Covilhã"], "Agente de D. João II enviado por terra, com Afonso de Paiva, ao Oriente e à Etiópia (1487).", ["Chegou à Índia e acabou seus dias na Etiópia.", "Afonso de Paiva morreu no caminho, no Cairo."]),
    p("preste-joao", "Preste João", ["Preste João"], "Rei cristão lendário que a Europa medieval situava na Ásia e, depois, na Etiópia; os portugueses buscavam-no como aliado contra os muçulmanos.", ["O reino cristão real era a Etiópia, mas nunca correspondeu à lenda."], [atlas], "government"),
    p("joao-ii", "D. João II", ["D. João II"], "Rei de Portugal (1481–1495), o 'Príncipe Perfeito', que planejou a rota da Índia por mar e terra.", ["Negociou o Tratado de Tordesilhas (1494)."]),
    p("juan-de-la-cosa", "Juan de la Cosa", ["Juan de la Cosa"], "Navegador e cartógrafo espanhol que acompanhou Colombo e Ojeda; autor do mapa-múndi de 1500, o mais antigo a mostrar a América.", ["Morreu em 1510, em combate com indígenas na atual Colômbia."]),
    p("solis", "Juan Díaz de Solís", ["Juan Díaz de Solís", "Solís"], "Navegador espanhol que viajou com Pinzón (1508–1509) e, em 1516, chegou ao Rio da Prata, onde foi morto por indígenas.", ["Sucedeu Vespúcio como piloto-mor da Espanha."]),
    p("alexandre-vi", "Alexandre VI", ["Alexandre VI"], "Papa espanhol (Rodrigo Bórgia, 1492–1503) que, pela bula Inter Caetera (1493), dividiu as terras a descobrir entre Espanha e Portugal.", ["A linha papal ficava 100 léguas a oeste dos Açores e de Cabo Verde."]),
    p("tordesilhas", "Tratado de Tordesilhas (1494)", ["Tratado de Tordesilhas", "Tordesilhas"], "Acordo entre Portugal e Espanha que fixou a linha de demarcação 370 léguas a oeste de Cabo Verde, dando a Portugal as terras a leste dela.", ["Substituiu a linha da bula de 1493, mais desfavorável a Portugal.", "Foi revogado pelo Tratado de Madri (1750)."], [atlas], "event"),
    p("pororoca", "Pororoca", ["pororoca"], "Onda que sobe da foz do Amazonas e de outros rios quando a maré cheia encontra a correnteza; Pinzón foi o primeiro europeu a descrevê-la.", ["O nome vem do tupi e significa 'estrondo'."], [atlas], "event"),
    p("d-manuel", "D. Manuel I", ["D. Manuel I", "D. Manuel"], "Rei de Portugal (1495–1521), o 'Venturoso', em cujo reinado Vasco da Gama chegou à Índia e Cabral chegou ao Brasil.", ["Entregou pessoalmente a bandeira da Ordem de Cristo a Cabral.", "Recebeu a carta de Pero Vaz de Caminha."]),
    p("monte-pascoal", "Monte Pascoal", ["Monte Pascoal"], "Monte de 536 m no sul da Bahia, primeira terra avistada pela armada de Cabral, em 22 de abril de 1500.", ["O nome vem da semana da Páscoa.", "Hoje é parque nacional e território do povo Pataxó."], [missa], "event"),
    p("coroa-vermelha", "Ilhéu da Coroa Vermelha", ["Coroa Vermelha"], "Ilhéu da Baía Cabrália (Santa Cruz Cabrália, BA) onde foi celebrada a primeira missa, em 26 de abril de 1500.", ["Ribeiro e a maioria dos estudiosos o identificam pela descrição de Caminha."], [missa], "event"),
    p("nicolau-coelho", "Nicolau Coelho", ["Nicolau Coelho"], "Navegador português, companheiro de Vasco da Gama, que comandou um dos navios de Cabral e fez o primeiro contato com os indígenas.", ["Trocou presentes com os nativos na praia, em 23 de abril."]),
    p("diogo-dias", "Diogo Dias", ["Diogo Dias"], "Navegador português, irmão de Bartolomeu Dias, que ia na armada de Cabral e depois avistou Madagascar (1500).", ["Ribeiro o chama, por engano, de Pero Dias."]),
    p("mestre-joao", "Mestre João", ["Mestre João"], "Físico, cirurgião e astrônomo da armada de Cabral; mediu a latitude da nova terra e descreveu o Cruzeiro do Sul.", ["Sua carta ao rei é de 1º de maio de 1500, como a de Caminha."]),
    p("duarte-pacheco", "Duarte Pacheco Pereira", ["Duarte Pacheco"], "Navegador e cosmógrafo português, autor do Esmeraldo de Situ Orbis, em que sugere conhecer terras a oeste já em 1498.", ["Alguns autores o apontam como inspirador da rota de Cabral."]),
    p("gaspar-lemos", "Gaspar de Lemos", ["Gaspar de Lemos"], "Comandante do navio que, segundo a maioria dos cronistas, levou a Lisboa a notícia da chegada ao Brasil e a carta de Caminha.", ["Gaspar Correia cita André Gonçalves no lugar dele."]),
    p("varnhagen", "Francisco Adolfo de Varnhagen", ["Varnhagen"], "Historiador e diplomata (1816–1878), Visconde de Porto Seguro, autor da História Geral do Brasil, considerado o pai da historiografia brasileira.", ["Defendeu que Cabral desembarcou na atual Porto Seguro, o que Ribeiro contesta."]),
    p("rocha-pita", "Sebastião da Rocha Pita", ["Rocha Pita"], "Historiador baiano (1660–1738), autor da História da América Portuguesa (1730).", ["Divulgou a versão das tempestades que teriam desviado Cabral, sem base nos documentos do século XVI."]),
    p("calendario-gregoriano", "Calendário gregoriano", ["Gregório XIII"], "Reforma do calendário feita pelo papa Gregório XIII em 1582, que suprimiu dez dias (de 4 para 15 de outubro) e mudou a regra dos anos bissextos.", ["Portugal adotou-a logo em 1582.", "A Rússia só a adotou em 1918."], [atlas], "event"),
    p("pau-brasil", "Pau-brasil", ["pau-brasil", "pau brasil"], "Árvore da Mata Atlântica (Paubrasilia echinata) de madeira vermelha usada para tingir tecidos; seu comércio deu nome ao país.", ["Foi monopólio da Coroa portuguesa.", "Hoje é espécie ameaçada de extinção."], [atlas], "biology"),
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

function EXPLORACOES_ENTITIES(): Entity[] {
  const ph = (t: string) => `https://placehold.co/600x400?text=${encodeURIComponent(t)}`;
  const mapa = { url: ph("Terra Brasilis"), caption: "Mapa 'Terra Brasilis', do Atlas Miller (1519) — Biblioteca Nacional da França. Imagem provisória." };
  const povos = { url: ph("Povos indigenas"), caption: "Aquarela de povos indígenas, Viagem pelo Brasil, de Spix e Martius (1823–1831). Imagem provisória." };
  const capit = { url: ph("Capitanias"), caption: "Mapa das capitanias hereditárias, de Luís Teixeira (c. 1586) — Biblioteca da Ajuda (Lisboa). Imagem provisória." };
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media = [mapa], type: EntityType = "person"): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("goncalo-coelho", "Gonçalo Coelho", ["Gonçalo Coelho"], "Navegador português apontado por muitos autores como comandante da expedição de 1501–1502 e, com certeza, da de 1503–1504, ambas com Américo Vespúcio.", ["Ribeiro diz que não se sabe quem comandou a frota de 1501.", "Na viagem de 1503–1504 foi fundada a feitoria de Cabo Frio."]),
    p("fernao-noronha", "Fernão de Noronha", ["Fernão de Noronha"], "Mercador cristão-novo de Lisboa que liderou o consórcio que arrendou o comércio do pau-brasil (1502).", ["Recebeu a ilha que hoje leva seu nome, a primeira capitania doada no Brasil (1504).", "O contrato obrigava a mandar navios e explorar a costa."]),
    p("nau-bretoa", "Nau Bretoa", ["nau Bretoa"], "Navio do consórcio de Fernão de Noronha cuja viagem de 1511 ao Cabo Frio deixou o mais antigo diário de bordo conhecido de uma carga de pau-brasil.", ["Levou cerca de 5 mil toras, animais e 36 indígenas escravizados.", "Ribeiro a data, por engano, de 1519."], [mapa], "event"),
    p("santa-rita-durao", "Frei José de Santa Rita Durão", ["Santa Rita Durão"], "Frade e poeta mineiro (1722–1784), autor do poema épico Caramuru (1781), sobre Diogo Álvares Correia e Paraguaçu.", ["É um dos primeiros poemas a tomar o indígena como tema.", "Idealizou Paraguaçu como mulher branca e cristã."]),
    p("gaffarel", "Paul Gaffarel", ["Paul Gaffarel"], "Historiador francês (1843–1920) que estudou a presença francesa no Brasil e retomou lendas sobre viagens pré-colombianas.", ["Ribeiro o cita a propósito da lenda de João Ramalho."]),
    p("bartira", "Bartira (Isabel Dias)", ["Bartira"], "Filha do chefe tupiniquim Tibiriçá e companheira de João Ramalho; batizada Isabel Dias.", ["Sua família foi base das alianças que sustentaram a vila de São Vicente e São Paulo."], [povos]),
    p("tibirica", "Tibiriçá", ["Tibiriçá"], "Chefe tupiniquim do planalto de Piratininga, aliado de João Ramalho e dos jesuítas; batizado Martim Afonso.", ["Defendeu São Paulo no ataque indígena de 1562.", "Morreu no mesmo ano, de doença."], [povos]),
    p("martius", "Carl Friedrich Philipp von Martius", ["Martius"], "Naturalista alemão (1794–1868) que percorreu o Brasil com Spix (1817–1820) e escreveu sobre botânica e povos indígenas.", ["Autor da Flora Brasiliensis.", "Em 1844 escreveu 'Como se deve escrever a história do Brasil', sobre a mistura de três povos."], [povos]),
    p("ehrenreich", "Paul Ehrenreich", ["Paul Ehrenreich", "Ehrenreich"], "Etnólogo alemão (1855–1914) que acompanhou von den Steinen ao Xingu (1887–1888) e estudou os Karajá e os Botocudos.", ["Propôs uma das primeiras classificações dos povos sul-americanos."], [povos]),
    p("von-den-steinen", "Karl von den Steinen", ["Karl von den Steinen", "von den Steinen"], "Médico e etnólogo alemão (1855–1929) que liderou as expedições ao Xingu de 1884 e 1887–1888, fundadoras da etnologia brasileira.", ["Estudou os Bakairi e outros povos do alto Xingu.", "Ribeiro grafa o nome como 'von den Stein'."], [povos]),
    p("nimuendaju", "Curt Nimuendajú", ["Curt Nimuendajú"], "Etnólogo alemão naturalizado brasileiro (1883–1945) que viveu décadas entre povos indígenas e estudou os Guarani e os Jê.", ["Adotou o nome guarani Nimuendajú.", "Fez o Mapa Etno-Histórico do Brasil (1944)."], [povos]),
    p("sambaquis", "Sambaquis", ["sambaquis"], "Grandes montes de conchas, ossos e terra erguidos por povos pescadores no litoral, alguns com cerca de 8 mil anos.", ["Serviam de marco, moradia e cemitério.", "Ribeiro os via como vestígio de uma 'raça pré-histórica desconhecida'."], [povos], "civilization"),
    p("lingua-geral", "Língua geral", ["língua geral"], "Língua de base tupi usada por colonos, mestiços, jesuítas e indígenas no Brasil colonial.", ["Anchieta publicou sua gramática em 1595.", "Pombal proibiu seu uso em 1758; o nheengatu, sua forma amazônica, ainda é falado."], [povos], "text"),
    p("mundurucus", "Mundurucus", ["Mundurucus"], "Povo de língua tupi do vale do Tapajós, famoso guerreiro e mestre na arte plumária.", ["Hoje os Munduruku lutam contra o garimpo ilegal em suas terras."], [povos], "tribe"),
    p("tamoios", "Tamoios", ["Tamoios"], "Nome dado aos Tupinambás do litoral entre o Rio de Janeiro e São Paulo, aliados dos franceses.", ["Formaram a Confederação dos Tamoios (1554–1567)."], [povos], "tribe"),
    p("potiguaras", "Potiguaras", ["Potiguara", "potiguares"], "Povo tupi do litoral da Paraíba e do Rio Grande do Norte, aliado dos franceses no século XVI.", ["Vivem até hoje na Baía da Traição (PB)."], [povos], "tribe"),
    p("kayapos", "Kayapós", ["Kayapós"], "Povo de língua jê do Pará e de Mato Grosso, conhecido pelas aldeias circulares e pela defesa da floresta.", ["O líder Raoni tornou-se símbolo internacional da causa indígena."], [povos], "tribe"),
    p("xavantes", "Xavantes", ["Xavantes"], "Povo de língua jê de Mato Grosso, que só aceitou o contato permanente com não indígenas na década de 1940.", ["São cerca de 20 mil pessoas hoje."], [povos], "tribe"),
    p("bakairis", "Bakairis", ["Bakairis"], "Povo de língua karib de Mato Grosso, estudado por von den Steinen nas expedições ao Xingu.", ["Vivem hoje nas Terras Indígenas Bakairi e Santana."], [povos], "tribe"),
    p("bororos", "Bororos", ["Bororos"], "Povo de Mato Grosso famoso pelas aldeias circulares e por rituais funerários complexos.", ["Foram estudados por Claude Lévi-Strauss na década de 1930."], [povos], "tribe"),
    p("karajas", "Karajás", ["Karajás"], "Povo da Ilha do Bananal e do rio Araguaia, conhecido pelas bonecas de cerâmica ritxòkò.", ["As bonecas Karajá são patrimônio cultural do Brasil desde 2012."], [povos], "tribe"),
    p("kiriris", "Kiriris", ["Kiriris"], "Povo do sertão da Bahia, aldeado por jesuítas no século XVII, que Ribeiro julgava extinto.", ["Hoje vivem na Terra Indígena Kiriri, em Banzaê (BA)."], [povos], "tribe"),
    p("capistrano", "Capistrano de Abreu", ["Capistrano de Abreu"], "Historiador cearense (1853–1927), autor de Capítulos de História Colonial (1907), que renovou o estudo do Brasil colonial.", ["Valorizou o sertão, os caminhos e a ocupação do interior.", "Era amigo e fonte frequente de João Ribeiro."]),
    p("nuno-manuel", "D. Nuno Manuel", ["D. Nuno Manuel"], "Fidalgo português que, com o mercador Cristóvão de Haro, armou expedições à costa sul do Brasil e ao Prata (c. 1511–1514).", ["Capistrano de Abreu atribui a essa armada o reconhecimento do Rio da Prata antes de Solís."]),
    p("mairs-peros", "Mairs e perós", ["mairs"], "Nomes tupis para franceses ('mair') e portugueses ('peró'), que marcavam alianças indígenas rivais no século XVI.", ["Tupinambás apoiavam os mairs; Tupiniquins, os perós."], [povos], "event"),
    p("joao-iii", "D. João III", ["D. João III"], "Rei de Portugal (1521–1557), o 'Piedoso', que criou as capitanias hereditárias (1534) e o Governo-Geral (1548).", ["Trouxe a Inquisição e os jesuítas para Portugal e o Brasil."], [capit], "government"),
    p("pero-lopes", "Pero Lopes de Sousa", ["Pero Lopes de Sousa", "Pero Lopes"], "Navegador, irmão de Martim Afonso, autor do Diário da Navegação (1530–1532), primeiro relato detalhado do litoral sul.", ["Recebeu as capitanias de Santo Amaro, Santana e Itamaracá.", "Morreu num naufrágio perto de Madagascar (1539)."], [capit]),
    p("diogo-leite", "Diogo Leite", ["Diogo Leite"], "Navegador da expedição de Martim Afonso que, com duas caravelas, explorou o litoral norte até o rio Gurupi (1531).", ["Ribeiro o considera o primeiro a revelar a curva atlântica do Brasil numa só viagem."]),
    p("francisco-chaves", "Francisco Chaves", ["Francisco Chaves"], "Degredado que vivia em Cananeia e servia de intérprete ('língua'); prometeu guiar uma entrada em busca de prata.", ["A entrada de Pero Lobo, com 80 homens, foi destruída pelos Carijós (1531)."]),
    p("santo-andre", "Santo André da Borda do Campo", ["Santo André da Borda do Campo"], "Povoação de João Ramalho no planalto paulista, elevada a vila por Tomé de Sousa em 1553.", ["Foi extinta em 1560, e seus moradores mudados para São Paulo."], [capit], "civilization"),
    p("diogo-gouveia", "Diogo de Gouveia", ["Diogo de Gouveia"], "Teólogo português (c. 1471–1557), reitor do Colégio de Santa Bárbara em Paris, que aconselhou D. João III a povoar o Brasil.", ["Indicou os primeiros jesuítas ao rei."]),
    p("duarte-coelho", "Duarte Coelho Pereira", ["Duarte Coelho"], "Fidalgo e militar com experiência na Ásia, donatário de Pernambuco (1534), a capitania mais próspera.", ["Fundou Olinda (1535) e incentivou os engenhos de açúcar.", "Chamava sua terra de Nova Lusitânia."], [capit]),
    p("bras-cubas", "Brás Cubas", ["Brás Cubas", "Braz Cubas"], "Fidalgo português (c. 1507–1592), procurador de Martim Afonso de Sousa, que fundou a vila de Santos (1546).", ["Construiu a Santa Casa de Misericórdia de Santos, uma das primeiras do Brasil.", "A tradição atribui a ele a introdução do monjolo."], [capit], "person"),
    p("luis-de-gois", "Luís de Góis", ["Luís de Góis"], "Colono de São Vicente, irmão do cronista Damião de Góis, cuja carta a D. João III (12 de maio de 1548) pediu socorro contra os franceses.", ["Mais tarde entrou para a Companhia de Jesus."], [capit], "person"),
    p("orellana", "Francisco de Orellana", ["Francisco de Orellana", "Orellana"], "Conquistador espanhol (c. 1511–1546), primeiro europeu a descer o rio Amazonas de ponta a ponta (1541–1542).", ["O nome do rio vem das mulheres guerreiras que ele disse ter enfrentado.", "Morreu na foz do rio, na segunda expedição."], [capit], "person"),
    p("el-dorado", "El Dorado", ["El Dorado"], "Lenda de um reino de ouro na América do Sul, inspirada num ritual muísca da lagoa de Guatavita (Colômbia), em que o chefe se cobria de pó de ouro.", ["Motivou dezenas de expedições espanholas, inglesas e portuguesas."], [capit], "event"),
    p("cardoso-barros", "Antônio Cardoso de Barros", ["Antônio Cardoso de Barros"], "Primeiro provedor-mor da Fazenda do Brasil (1549), ex-donatário do Ceará, que nunca colonizou.", ["Morreu com o bispo Sardinha no naufrágio de 1556."], [capit], "person"),
    p("luis-de-melo", "Luís de Melo da Silva", ["Luís de Melo"], "Fidalgo que em 1554 liderou uma expedição ao Maranhão em busca de minas; a armada naufragou.", ["Escapou com poucos companheiros para as Antilhas."], [capit], "person"),
    p("monjolo", "Monjolo", ["monjolo"], "Pilão movido a água usado para descascar e moer grãos, comum nas fazendas brasileiras.", ["Ribeiro registra o nome indígena Enguaguaçu."], [capit], "event"),
    p("ordenacoes", "Ordenações do Reino", ["Ordenações"], "Códigos de leis de Portugal (Afonsinas, Manuelinas e Filipinas); o Livro V tratava dos crimes e das penas.", ["As Ordenações Filipinas vigoraram no Brasil em matéria civil até 1916."], [capit], "government"),
    p("hanao", "Hanão, o Navegador", ["Hanão"], "Navegador cartaginês (séc. VI ou V a.C.) que explorou a costa ocidental da África; seu relato sobrevive em grego.", ["Do relato vem a palavra gorila."], [capit], "person"),
    p("pierre-dailly", "Pierre d'Ailly", ["Pierre d'Ailly"], "Cardeal e teólogo francês (1351–1420), autor do Imago Mundi, livro de geografia muito anotado por Colombo.", ["O exemplar de Colombo está na Biblioteca Colombina, em Sevilha."], [capit], "person"),
    p("pereira-coutinho", "Francisco Pereira Coutinho", ["Francisco Pereira Coutinho"], "Donatário da Bahia que chegou em 1536 e, após revolta de colonos e Tupinambás, naufragou em Itaparica e foi morto num ritual antropofágico (data mais citada: 1547).", ["Sua capitania foi comprada pela Coroa para sediar o Governo-Geral."], [capit]),
    p("tourinho", "Pero do Campo Tourinho", ["Pero do Campo Tourinho"], "Donatário de Porto Seguro, acusado de heresia pelos colonos e levado preso à Inquisição de Lisboa (1546).", ["Foi absolvido, mas não voltou ao Brasil."], [capit]),
    p("joao-de-barros", "João de Barros", ["João de Barros"], "Historiador português (1496–1570), autor das Décadas da Ásia, que recebeu com Aires da Cunha a capitania do Maranhão.", ["A expedição de 1535 naufragou e matou Aires da Cunha."], [capit]),
    p("sesmarias", "Sesmarias", ["sesmarias"], "Lotes de terra doados para cultivo, segundo a lei portuguesa de 1375, do rei D. Fernando; no Brasil, deram origem aos latifúndios.", ["O sistema só acabou em 1822.", "A Lei de Terras de 1850 passou a exigir compra."], [capit], "event"),
    p("la-pelerine", "La Pèlerine", ["La Pèlerine"], "Navio francês de Marselha que tomou e arrasou a feitoria portuguesa de Pernambuco em 1531; foi capturado na volta.", ["O episódio levou Portugal a acelerar a colonização."], [capit], "event"),
  ];
}

function FORMACAO_ENTITIES(): Entity[] {
  const ph = (t: string) => `https://placehold.co/600x400?text=${encodeURIComponent(t)}`;
  const band = { url: ph("Bandeirantes"), caption: "Representação dos bandeirantes paulistas em expedição rumo ao interior — obras de Henrique Bernardelli e Benedito Calixto, Museu Paulista da USP (Museu do Ipiranga). Imagem provisória." };
  const ouro = { url: ph("Lavagem de ouro"), caption: "O trabalho de extração do ouro de aluvião nas minas do século XVIII — gravuras de Carlos Julião e Rugendas, Biblioteca Nacional / Museu da Inconfidência. Imagem provisória." };
  const rio = { url: ph("Duguay-Trouin no Rio"), caption: "A tomada do Rio de Janeiro por Duguay-Trouin (1711), gravura francesa do século XVIII — Biblioteca Nacional da França. Imagem provisória." };
  const navio = { url: ph("Navio negreiro"), caption: "“Navio negreiro” (c. 1835), Johann Moritz Rugendas — condições do transporte transatlântico de africanos escravizados. Museu Afro Brasil. Imagem provisória." };
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media = [band], type: EntityType = "person"): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("raposo-tavares", "Antônio Raposo Tavares", ["Antônio Raposo Tavares", "Raposo Tavares"], "Bandeirante paulista que destruiu missões jesuíticas no Guairá, Paraná e Itatin e fez uma das maiores expedições do continente (1648–1651).", ["Chegou à Amazônia e voltou pelo rio Amazonas."]),
    p("fernao-dias", "Fernão Dias Pais", ["Fernão Dias Pais", "Fernão Dias"], "O 'caçador de esmeraldas': bandeirante que percorreu Minas (1674–1681) e abriu caminho para a descoberta do ouro.", ["Encontrou turmalinas, não esmeraldas."]),
    p("borba-gato", "Manuel de Borba Gato", ["Manuel de Borba Gato", "Borba Gato"], "Bandeirante, genro de Fernão Dias, ligado às primeiras descobertas de ouro em Sabará.", ["Sua estátua em São Paulo virou alvo de debate em 2021."]),
    p("anhanguera", "Bartolomeu Bueno da Silva (Anhanguera)", ["Bartolomeu Bueno da Silva", "Anhanguera"], "Bandeirante que explorou Goiás; o apelido 'diabo velho' vem da lenda de ter ameaçado incendiar rios com aguardente.", ["Seu filho homônimo descobriu ouro em Goiás (1725)."]),
    p("jorge-velho", "Domingos Jorge Velho", ["Domingos Jorge Velho"], "Bandeirante contratado para combater indígenas no Nordeste e destruir o Quilombo dos Palmares (1694).", ["Retratado por Benedito Calixto."]),
    p("gabriel-soares", "Gabriel Soares de Sousa", ["Gabriel Soares de Sousa"], "Senhor de engenho e cronista, autor do 'Tratado Descritivo do Brasil' (1587); morreu buscando minas no sertão baiano.", []),
    p("dias-adorno", "Antônio Dias Adorno", ["Antônio Dias Adorno"], "Explorador do sertão baiano no século XVI, em busca de pedras preciosas.", []),
    p("vieira", "Padre Antônio Vieira", ["Padre Antônio Vieira", "Antônio Vieira"], "Jesuíta, pregador e diplomata; defendeu os indígenas contra os colonos no Maranhão e Grão-Pará e foi expulso em 1661.", ["Autor dos célebres 'Sermões'."]),
    p("montoya", "Padre Antônio Ruiz de Montoya", ["Antônio Ruiz de Montoya", "Ruiz de Montoya"], "Jesuíta peruano que liderou as missões do Guairá e conduziu o êxodo guarani após os ataques paulistas.", ["Escreveu gramática e dicionário guarani."]),
    p("bekman", "Manuel Beckman", ["Manuel Beckman", "Manuel Bekman", "Beckman"], "Senhor de engenho que liderou a Rebelião de Bekman (1684) contra a Companhia de Comércio do Maranhão e os jesuítas.", ["Foi enforcado em São Luís em 2 de novembro de 1685, com Jorge de Sampaio.", "Foi entregue às autoridades pelo afilhado Lázaro de Melo."]),
    p("nunes-viana", "Manuel Nunes Viana", ["Manuel Nunes Viana"], "Líder dos emboabas, aclamado governador das minas durante a Guerra dos Emboabas.", []),
    p("felipe-santos", "Felipe dos Santos", ["Felipe dos Santos"], "Tropeiro executado após a Revolta de Vila Rica (1720), contra as Casas de Fundição.", [], [ouro]),
    p("vieira-melo", "Bernardo Vieira de Melo", ["Bernardo Vieira de Melo"], "Senhor de Olinda que, na Guerra dos Mascates, chegou a propor uma república.", ["Morreu preso em Lisboa."]),
    p("amador-bueno", "Amador Bueno", ["Amador Bueno"], "Paulista aclamado rei em 1641, após a Restauração portuguesa; recusou o título e se manteve fiel a D. João IV.", []),
    p("bandeiras", "Entradas e Bandeiras", ["Entradas e Bandeiras", "entradas e bandeiras"], "Expedições ao interior: entradas eram oficiais; bandeiras, particulares e sobretudo paulistas, em busca de indígenas e metais.", [], [band], "event"),
    p("sao-francisco", "Sertão do Rio São Francisco", ["Sertão do Rio São Francisco", "rio São Francisco"], "O 'rio dos vaqueiros' ou 'dos currais', eixo da expansão pecuária pelo sertão.", [], [band], "civilization"),
    p("emboabas", "Guerra dos Emboabas", ["Guerra dos Emboabas"], "Conflito (1707–1709) entre paulistas e 'emboabas' — portugueses e colonos de outras regiões — pelo controle das lavras.", ["Episódio do Capão da Traição (1709)."], [ouro], "event"),
    p("mascates", "Guerra dos Mascates", ["Guerra dos Mascates"], "Conflito (1710–1711) entre a aristocracia de Olinda e os comerciantes portugueses do Recife.", [], [band], "event"),
    p("rebeliao-bekman", "Revolta de Beckman", ["Revolta de Beckman", "Rebelião de Beckman", "Rebelião de Bekman"], "Revolta no Maranhão (1684) contra o monopólio da Companhia de Comércio e a ação jesuítica.", [], [band], "event"),
    p("quinto", "Quinto do Ouro", ["Quinto do Ouro"], "Imposto que reservava à Coroa 20% do ouro extraído.", [], [ouro], "government"),
    p("estrada-real", "Estrada Real", ["Estrada Real"], "Caminhos oficiais que ligavam as minas aos portos de Paraty e do Rio de Janeiro.", [], [ouro], "government"),
    p("tumbeiros", "Tumbeiros (navios negreiros)", ["tumbeiros", "Tumbeiros"], "Navios do tráfico transatlântico, apelidados assim pela alta mortalidade a bordo.", [], [navio], "event"),
    p("guaira", "Missões Jesuíticas (Guairá)", ["Missões Jesuíticas (Guairá)", "Guairá"], "Reduções guarani no atual Paraná, destruídas pelas bandeiras paulistas por volta de 1628–1632.", [], [band], "civilization"),
    p("castro-caldas", "Sebastião de Castro e Caldas", ["Sebastião de Castro e Caldas", "Castro e Caldas"], "Governador de Pernambuco que elevou o Recife a vila (1710), foi ferido num atentado e fugiu para a Bahia no início da Guerra dos Mascates.", []),
    p("bispo-alvares-costa", "D. Manuel Álvares da Costa", ["Manuel Álvares da Costa"], "Bispo de Olinda que governou Pernambuco durante a Guerra dos Mascates, oscilando entre os dois lados.", []),
    p("joao-da-mota", "João da Mota", ["João da Mota"], "Militar que comandou a defesa do Recife leal ao rei em 1711.", []),
    p("maia-da-gama", "João da Maia da Gama", ["João da Maia da Gama"], "Capitão-mor da Paraíba que apoiou o Recife na Guerra dos Mascates; depois governou o Maranhão.", []),
    p("machado-mendonca", "Félix José Machado de Mendonça", ["Félix José Machado de Mendonça"], "Governador de Pernambuco que chegou em outubro de 1711 e encerrou a Guerra dos Mascates.", []),
    p("henriques", "Terço dos Henriques", ["Henriques"], "Regimento de soldados negros criado na guerra holandesa e nomeado em homenagem a Henrique Dias.", [], [band], "government"),
    p("amaral-coutinho", "Bento do Amaral Coutinho", ["Bento do Amaral Coutinho", "Amaral Coutinho"], "Chefe emboaba responsável pela matança de paulistas rendidos no Capão da Traição (1709).", [], [ouro]),
    p("lencastre", "D. Fernando Martins Mascarenhas de Lencastre", ["Mascarenhas de Lencastre"], "Governador do Rio de Janeiro (1705–1709) que foi às minas durante a Guerra dos Emboabas e recuou diante de Nunes Viana.", [], [ouro]),
    p("albuquerque-coelho", "Antônio de Albuquerque Coelho de Carvalho", ["Antônio de Albuquerque Coelho de Carvalho", "Antônio de Albuquerque"], "Governador que pacificou as minas depois da Guerra dos Emboabas e primeiro governador da capitania de São Paulo e Minas do Ouro (1709).", ["Em 1711 levou tropas de Minas para socorrer o Rio de Janeiro."], [ouro]),
    p("amador-bueno-veiga", "Amador Bueno da Veiga", ["Amador Bueno da Veiga"], "Chefe da expedição paulista de vingança contra os emboabas no rio das Mortes (1709).", [], [ouro]),
    p("duclerc", "Jean-François Duclerc", ["Jean-François Duclerc", "Duclerc"], "Oficial francês que atacou o Rio de Janeiro em 1710, foi derrotado, preso e assassinado em 1711.", [], [rio]),
    p("duguay-trouin", "René Duguay-Trouin", ["René Duguay-Trouin", "Duguay-Trouin"], "Corsário e oficial francês que tomou o Rio de Janeiro em setembro de 1711 e só a devolveu mediante resgate.", ["Os armadores da expedição lucraram 92%, segundo suas memórias."], [rio]),
    p("castro-morais", "Francisco de Castro Morais", ["Francisco de Castro Morais", "Castro Morais"], "Governador do Rio de Janeiro durante os ataques de 1710 e 1711; condenado a degredo perpétuo pela rendição da cidade.", [], [rio]),
    p("bento-amaral-gurgel", "Bento do Amaral Gurgel", ["Bento do Amaral Gurgel"], "Comandante dos estudantes que resistiram a Duclerc no Rio de Janeiro em 1710.", [], [rio]),
    p("maquines", "Gaspar da Costa de Ataíde (o Maquinês)", ["Gaspar da Costa de Ataíde", "Maquinês"], "Comandante da frota portuguesa no Rio que, em 1711, incendiou os próprios navios diante de Duguay-Trouin.", [], [rio]),
    p("companhia-maranhao", "Companhia de Comércio do Maranhão", ["Companhia de Comércio do Maranhão"], "Companhia criada em 1682 com o monopólio do comércio do Estado do Maranhão, incluindo o fornecimento de africanos escravizados. Seu mau serviço provocou a Revolta de Beckman.", ["Foi extinta em 1685, depois da revolta."], [band], "government"),
    p("gomes-freire-1685", "Gomes Freire de Andrade (governador do Maranhão)", ["Gomes Freire"], "Militar português que chegou a São Luís em maio de 1685, desfez sem combate a Revolta de Beckman e governou o Estado do Maranhão até 1687. Homônimo do futuro conde de Bobadela.", ["Comprou em leilão os bens confiscados de Beckman e os devolveu à família."]),
    p("jorge-sampaio", "Jorge de Sampaio", ["Jorge de Sampaio"], "Um dos líderes da Revolta de Beckman, enforcado com ele em São Luís em 1685.", []),
    p("sa-meneses", "Francisco de Sá de Meneses", ["Francisco de Sá de Meneses"], "Governador do Estado do Maranhão durante a Revolta de Beckman; ficou em Belém e evitou que o movimento chegasse ao Pará.", []),
    p("braco-de-prata", "Antônio de Sousa de Meneses (Braço de Prata)", ["Antônio de Sousa de Meneses", "Braço de Prata"], "Governador-geral do Brasil (1682–1684), apelidado assim pela prótese de prata que usava no lugar do braço perdido em combate. Perseguiu jesuítas e famílias de Salvador depois do assassinato do alcaide-mor Francisco Teles de Meneses (1683).", ["Foi alvo das sátiras de Gregório de Matos."]),
    p("marques-minas", "Marquês das Minas", ["marquês das Minas", "Marquês das Minas"], "António Luís de Sousa, governador-geral do Brasil (1684–1687), que pacificou Salvador depois do governo do Braço de Prata.", []),
    p("juiz-do-povo", "Juiz do povo", ["juiz do povo", "Juiz do povo", "juízes do povo", "Juízes do povo"], "Representante eleito pelos ofícios mecânicos e pelo povo das cidades, com assento na Câmara. Em Salvador, liderou o Motim do Maneta (1711) e foi extinto logo depois.", [], [band], "government"),
    p("maneta", "Motim do Maneta", ["Motim do Maneta", "Maneta"], "Revolta urbana de Salvador (1711) contra um imposto de 10% sobre as importações e o aumento do sal; o nome vem do apelido do comerciante João de Figueiredo Costa.", ["Os amotinados derrubaram a casa do contratador do sal."], [band], "event"),
    p("peschel", "Oscar Peschel", ["Peschel"], "Geógrafo alemão (1826–1875), autor de obras de história da geografia e das descobertas, citado por Ribeiro.", []),
    p("herckmans", "Elias Herckmans", ["Elias Herckmans", "Herckmans"], "Militar, cronista e poeta holandês que, em 1641, liderou por ordem de Nassau uma expedição de 173 pessoas em busca de minas no sertão da Paraíba.", ["Escreveu uma descrição da capitania da Paraíba (1639)."]),
    p("matias-beck", "Matias Beck", ["Matias Beck", "Mathias Beck"], "Comandante holandês que foi ao Ceará em 1649 buscar prata e ergueu o forte Schoonenborch, origem de Fortaleza.", ["Deixou um diário da expedição."]),
    p("barbalho-bezerra", "Agostinho Barbalho Bezerra", ["Barbalho Bezerra"], "Militar encarregado de buscar as esmeraldas do rio Doce na década de 1660; morreu antes de realizar a expedição.", []),
    p("castel-blanco", "D. Rodrigo de Castel Blanco", ["Rodrigo de Castel Blanco", "Castel Blanco"], "Fidalgo espanhol a serviço da Coroa portuguesa como administrador das minas, morto em 1682 numa disputa com Borba Gato.", [], [ouro]),
    p("garcia-rodrigues-pais", "Garcia Rodrigues Pais", ["Garcia Rodrigues Pais"], "Filho de Fernão Dias Pais; continuou as buscas do pai e abriu o Caminho Novo (c. 1698–1707), que ligou as minas ao Rio de Janeiro.", [], [ouro]),
    p("arzao", "Antônio Rodrigues Arzão", ["Antônio Rodrigues Arzão", "Arzão"], "Sertanista de Taubaté que, em 1693, levou a Vitória (ES) uma das primeiras amostras de ouro das futuras Minas Gerais.", [], [ouro]),
    p("bueno-siqueira", "Bartolomeu Bueno de Siqueira", ["Bartolomeu Bueno de Siqueira"], "Bandeirante, cunhado de Arzão, que achou ouro em Itaverava (1694–1695), perto da futura Vila Rica.", [], [ouro]),
    p("carlos-pedroso", "Carlos Pedroso da Silveira", ["Carlos Pedroso da Silveira", "Carlos Pedroso"], "Paulista que levou o primeiro ouro de Minas ao governador do Rio e recebeu o encargo de montar a casa de fundição de Taubaté.", [], [ouro]),
    p("pais-de-sande", "Antônio Pais de Sande", ["Antônio Pais de Sande"], "Governador do Rio de Janeiro (1693–1695) que recebeu as primeiras amostras do ouro das minas.", [], [ouro]),
    p("capao-traicao", "Capão da Traição", ["Capão da Traição"], "Episódio da Guerra dos Emboabas (1709) em que paulistas que se haviam rendido foram mortos pelos emboabas, perto do rio das Mortes.", [], [ouro], "event"),
    p("turmalina", "Turmalinas de Fernão Dias", ["turmalinas"], "As 'esmeraldas' que a bandeira de Fernão Dias encontrou eram, na verdade, turmalinas verdes, de pouco valor na época.", [], [ouro], "biology"),
  ];
}

function FRONTEIRAS_ENTITIES(): Entity[] {
  const ph = (t: string) => `https://placehold.co/600x400?text=${encodeURIComponent(t)}`;
  const mapa = { url: ph("Mapa das Cortes"), caption: "O “Mapa das Cortes” (1749), usado por Alexandre de Gusmão para negociar o Tratado de Madri em 1750. Mapoteca do Itamaraty (Rio de Janeiro). Imagem provisória." };
  const miss = { url: ph("Sao Miguel das Missoes"), caption: "Ruínas de São Miguel Arcanjo, palco dos conflitos decorrentes da troca de territórios prevista no Tratado de Madri. Museu das Missões (São Miguel das Missões, RS). Imagem provisória." };
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media = [mapa], type: EntityType = "person"): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("gusmao", "Alexandre de Gusmão", ["Alexandre de Gusmão"], "Diplomata nascido em Santos (1695–1753), secretário de D. João V e principal negociador do Tratado de Madri, baseado no uti possidetis.", ["É chamado de 'avô da diplomacia brasileira'."]),
    p("pombal", "Marquês de Pombal (Sebastião José de Carvalho e Melo)", ["Marquês de Pombal", "Pombal"], "Ministro de D. José I (1750–1777) que centralizou o governo, expulsou os jesuítas e reformou a administração colonial.", ["Reconstruiu Lisboa após o terremoto de 1755."]),
    p("bobadela", "Gomes Freire de Andrade (Conde de Bobadela)", ["Gomes Freire de Andrade"], "Governador do Rio de Janeiro e comissário português na demarcação do Sul; comandou as tropas na Guerra Guaranítica.", []),
    p("contestado-franco", "Contestado franco-brasileiro", ["Contestado"], "Território entre o Amapá e o Oiapoque disputado com a França, neutro desde 1841 e dado ao Brasil pela arbitragem suíça de 1900.", ["A defesa brasileira foi feita pelo barão do Rio Branco."], [mapa], "event"),
    p("pirara", "Questão do Pirara", ["Pirara"], "Disputa de fronteira com a Guiana Inglesa, neutralizada em 1842 e decidida pela arbitragem do rei da Itália em 1904, que deu à Inglaterra a maior parte da área.", ["Joaquim Nabuco defendeu o Brasil."], [mapa], "event"),
    p("hanau", "Guiana de Hanau", ["Hanau"], "Projeto de colônia alemã na Guiana, combinado em 1669 entre o conde de Hanau e a Companhia holandesa das Índias Ocidentais; nunca foi ocupada.", [], [mapa], "event"),
    p("felix-de-lima", "Manuel Félix de Lima", ["Manuel Félix de Lima"], "Comerciante que, em 1742, desceu do Mato Grosso pelo Guaporé, Mamoré e Madeira até Belém, abrindo a rota fluvial entre as duas regiões.", [], [mapa]),
    p("cerveira", "Visconde de Vila Nova de Cerveira", ["Vila Nova de Cerveira"], "Tomás da Silva Teles, embaixador português em Madri que assinou o Tratado de Madri (1750).", [], [mapa]),
    p("carvajal", "José de Carvajal y Lancáster", ["Carvajal"], "Ministro espanhol de Fernando VI que negociou e assinou o Tratado de Madri (1750).", [], [mapa]),
    p("valdelirios", "Marquês de Valdelírios", ["Valdelírios"], "Comissário espanhol da demarcação do Sul depois do Tratado de Madri.", [], [miss]),
    p("iturriaga", "José de Iturriaga", ["Iturriaga"], "Comissário espanhol da demarcação do Norte depois do Tratado de Madri.", [], [mapa]),
    p("el-pardo", "Tratado de El Pardo (1761)", ["Tratado de El Pardo"], "Acordo que anulou o Tratado de Madri e restabeleceu a situação anterior.", [], [mapa], "event"),
    p("manuel-lobo", "D. Manuel Lobo", ["Manuel Lobo"], "Governador do Rio de Janeiro que fundou a Colônia do Sacramento em 1680; foi preso pelos espanhóis e morreu em Buenos Aires.", [], [mapa]),
    p("caiboate", "Batalha de Caiboaté", ["Caiboaté"], "Massacre de cerca de 1.500 Guarani pelos exércitos de Portugal e da Espanha em 10 de fevereiro de 1756, que encerrou a Guerra Guaranítica.", [], [miss], "event"),
    p("ceballos", "D. Pedro de Ceballos", ["Pedro de Ceballos", "Ceballos"], "Governador de Buenos Aires e primeiro vice-rei do Rio da Prata; tomou Sacramento (1762 e 1777), o Rio Grande (1763) e Santa Catarina (1777).", [], [mapa]),
    p("cleveland-palmas", "Questão de Palmas", ["Grover Cleveland"], "Disputa com a Argentina sobre o oeste de Santa Catarina e do Paraná, decidida a favor do Brasil pelo presidente dos EUA, Grover Cleveland, em 1895.", ["O barão do Rio Branco defendeu o Brasil."], [mapa], "event"),
    p("petropolis-1903", "Tratado de Petrópolis", ["Tratado de Petrópolis"], "Acordo de 1903 pelo qual o Brasil comprou o Acre da Bolívia por 2 milhões de libras e com a promessa de construir a ferrovia Madeira-Mamoré.", [], [mapa], "event"),
    p("clemente-xiv", "Papa Clemente XIV", ["Clemente XIV"], "Papa (1769–1774) que extinguiu a Companhia de Jesus em 1773.", [], [miss]),
    p("terremoto-lisboa", "Terremoto de Lisboa (1755)", ["terremoto de 1755"], "Terremoto, maremoto e incêndio que destruíram Lisboa em 1º de novembro de 1755; a reconstrução da Baixa deu fama a Pombal.", [], [mapa], "disaster"),
    p("joao-v", "D. João V", ["D. João V"], "Rei de Portugal (1706–1750) no auge do ouro mineiro; seu reinado preparou o Tratado de Madri.", ["Apelidado de 'o Magnânimo'."], [mapa], "government"),
    p("jose-i", "D. José I", ["D. José I"], "Rei de Portugal (1750–1777) que entregou o governo ao Marquês de Pombal.", [], [mapa], "government"),
    p("sepe", "Sepé Tiaraju", ["Sepé Tiaraju"], "Líder guarani da missão de São Miguel que resistiu à troca dos Sete Povos; morreu em combate em 1756.", ["Atribui-se a ele o grito 'Esta terra tem dono!'.", "Herói da Pátria por lei de 2009."], [miss]),
    p("madri", "Tratado de Madri (1750)", ["Tratado de Madri"], "Acordo entre Portugal e Espanha que revogou Tordesilhas e desenhou fronteiras próximas às atuais.", ["Anulado pelo Tratado de El Pardo (1761)."], [mapa], "event"),
    p("uti", "Princípio do Uti Possidetis", ["uti possidetis"], "Princípio jurídico de que a terra pertence a quem a ocupa de fato.", [], [mapa], "government"),
    p("ildefonso", "Tratado de Santo Ildefonso (1777)", ["Santo Ildefonso"], "Revisão do Tratado de Madri: Portugal perdeu Sacramento e os Sete Povos, mas manteve a Amazônia.", [], [mapa], "event"),
    p("sacramento", "Colônia do Sacramento", ["Colônia do Sacramento", "Sacramento"], "Povoação portuguesa no rio da Prata (1680), no atual Uruguai, disputada com a Espanha por quase um século.", [], [mapa], "civilization"),
    p("sete-povos", "Sete Povos das Missões", ["Sete Povos das Missões", "Sete Povos"], "Sete reduções guarani a leste do rio Uruguai, trocadas por Sacramento em 1750.", [], [miss], "civilization"),
    p("expulsao-jesuitas", "Expulsão dos Jesuítas (1759)", ["Companhia de Jesus", "expulsou os jesuítas"], "Medida de Pombal que retirou a Companhia de Jesus de Portugal e de suas colônias.", [], [miss], "event"),
  ];
}

function AUTONOMIA_ENTITIES(): Entity[] {
  const casa = { url: "https://placehold.co/600x400?text=Museu+da+Inconfid%C3%AAncia", caption: "Edifício histórico da antiga Casa de Câmara e Cadeia de Vila Rica, atual Museu da Inconfidência (Ouro Preto, MG). Imagem provisória." };
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], type: EntityType = "person"): Entity => ({ id, type, name, match, summary, facts, media: [casa] });
  return [
    p("claudio-manuel", "Cláudio Manuel da Costa", ["Cláudio Manuel da Costa"], "Poeta árcade e jurista de Vila Rica, um dos intelectuais da Inconfidência. Morreu na prisão em 1789, em circunstâncias até hoje discutidas.", ["Oficialmente, suicídio; muitos historiadores suspeitam de assassinato."]),
    p("gonzaga", "Tomás Antônio Gonzaga", ["Tomás Antônio Gonzaga"], "Poeta e ouvidor de Vila Rica, autor de 'Marília de Dirceu' e provável autor das 'Cartas Chilenas'. Condenado ao degredo em Moçambique.", ["Morreu em Moçambique por volta de 1810."]),
    p("alvarenga", "Alvarenga Peixoto", ["Alvarenga Peixoto"], "Poeta, advogado e minerador, inconfidente degredado para Angola, onde morreu em 1792.", ["Casado com a poeta Bárbara Heliodora."]),
    p("barbacena", "Visconde de Barbacena", ["Visconde de Barbacena", "Barbacena"], "Governador de Minas Gerais (1788–1797). Ao saber da denúncia, suspendeu a derrama e mandou prender os conspiradores.", ["A suspensão da derrama tirou do movimento seu pretexto para o levante."], "government"),
    p("joaquim-da-maia", "José Joaquim da Maia", ["José Joaquim da Maia"], "Estudante carioca em Montpellier que, como 'Vendek', procurou Thomas Jefferson em 1786–1787 pedindo apoio à independência do Brasil. Morreu em 1788.", []),
    p("jefferson", "Thomas Jefferson", ["Thomas Jefferson", "Jefferson"], "Autor da Declaração de Independência dos EUA, ministro em Paris (1785–1789) e depois presidente (1801–1809). Encontrou-se com José Joaquim da Maia em Nîmes, em 1787.", []),
    p("alvares-maciel", "José Álvares Maciel", ["José Álvares Maciel", "Álvares Maciel"], "Inconfidente formado em Coimbra que estudou química e mineração na Inglaterra; condenado ao degredo em Angola, onde morreu.", []),
    p("vidal-barbosa", "Domingos Vidal Barbosa", ["Domingos Vidal Barbosa"], "Médico formado em Bordeaux, inconfidente condenado ao degredo em Cabo Verde.", []),
    p("freire-andrade-paula", "Francisco de Paula Freire de Andrade", ["Francisco de Paula Freire de Andrade"], "Tenente-coronel comandante dos Dragões de Minas, inconfidente condenado ao degredo em Angola.", []),
    p("iturbide", "Agustín de Iturbide", ["Iturbide"], "Militar criollo coroado imperador do México como Agustín I (1822–1823).", []),
    p("racismo-cientifico", "Racismo científico", ["racismo científico"], "Conjunto de teorias dos séculos XIX e XX que classificavam povos em raças superiores e inferiores. Foi abandonado pela ciência: a genética mostra que não existem raças humanas biológicas hierarquizáveis.", [], "text"),
    p("iluminismo-americas", "Iluminismo nas Américas", ["ideias iluministas", "livros iluministas", "Iluminismo"], "Circulação de ideias de liberdade, razão e governo representativo, trazidas por estudantes de Coimbra e Montpellier e pelo exemplo da independência dos EUA (1776).", ["Os inconfidentes liam a Constituição dos estados norte-americanos."], "event"),
  ];
}

function IMPERIO_ENTITIES(): Entity[] {
  const ipiranga = { url: "https://placehold.co/600x400?text=Independ%C3%AAncia+ou+Morte", caption: "“Independência ou Morte!” (1888), Pedro Américo — representação monumental da proclamação às margens do Ipiranga. Acervo: Museu Paulista da USP. Imagem provisória." };
  const guerra = { url: "https://placehold.co/600x400?text=Batalha+do+Ava%C3%AD", caption: "“Batalha do Avaí” (1872–1877), Pedro Américo, e “Batalha do Riachuelo”, Victor Meirelles — epopeia pictórica da Guerra do Paraguai. Acervo: MNBA (RJ). Imagem provisória." };
  const bernardelli = { url: "https://placehold.co/600x400?text=Proclama%C3%A7%C3%A3o+da+Rep%C3%BAblica", caption: "“Proclamação da República” (1893), Henrique Bernardelli — o Marechal Deodoro da Fonseca à frente das tropas no Campo de Santana, em 15 de novembro de 1889. Acervo: Museu Histórico Nacional (RJ). Imagem provisória." };
  const aurea = { url: "https://placehold.co/600x400?text=Lei+%C3%81urea", caption: "Documento oficial e registros fotográficos da extinção da escravidão no Brasil em 1888. Acervo: Arquivo Nacional e Museu Imperial (Petrópolis). Imagem provisória." };
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media: EntityMedia[], type: EntityType = "person"): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("d-pedro-ii", "D. Pedro II", ["D. Pedro II"], "Segundo e último imperador do Brasil (1840–1889). Assumiu aos 14 anos pelo Golpe da Maioridade e governou quase meio século, até ser deposto e exilado.", ["Morreu em Paris em 1891.", "Patrono de ciências, fotografia e do Instituto Histórico."], [aurea], "government"),
    p("d-pedro-i", "D. Pedro I", ["D. Pedro I"], "Proclamou a Independência em 1822, dissolveu a Constituinte e outorgou a Constituição de 1824. Abdicou em 1831 e voltou a Portugal, onde reinou como D. Pedro IV.", ["Morreu em 1834, aos 35 anos."], [ipiranga], "government"),
    p("princesa-isabel", "Princesa Isabel", ["Princesa Isabel"], "Herdeira do trono e regente durante as viagens de D. Pedro II. Assinou a Lei do Ventre Livre (1871) e a Lei Áurea (1888).", ["Chamada 'a Redentora' pelos abolicionistas."], [aurea]),
    p("jose-bonifacio", "José Bonifácio de Andrada e Silva", ["José Bonifácio"], "Cientista e estadista santista, o 'Patriarca da Independência'. Ministro de D. Pedro I, defendeu a unidade territorial e o fim gradual da escravidão.", ["Foi exilado após a dissolução da Constituinte.", "Tutor de D. Pedro II após 1831."], [ipiranga]),
    p("marques-parana", "Marquês de Paraná", ["Marquês de Paraná"], "Honório Hermeto Carneiro Leão, chefe do Gabinete da Conciliação (1853–1856), que aproximou liberais e conservadores.", ["Símbolo da estabilidade do Segundo Reinado."], [aurea]),
    p("rio-branco-visconde", "Visconde do Rio Branco", ["Visconde do Rio Branco"], "José Maria da Silva Paranhos, chefe do gabinete mais longo do Império (1871–1875), responsável pela Lei do Ventre Livre.", ["Pai do Barão do Rio Branco."], [aurea]),
    p("frei-caneca", "Frei Caneca", ["Frei Caneca"], "Frade carmelita e jornalista, principal ideólogo da Confederação do Equador. Condenado à forca, foi fuzilado em 1825 porque nenhum carrasco aceitou enforcá-lo.", ["Editava o jornal 'Typhis Pernambucano'."], [ipiranga]),
    p("bento-goncalves", "Bento Gonçalves", ["Bento Gonçalves"], "Estancieiro e militar gaúcho, líder da Revolução Farroupilha e presidente da República Rio-Grandense.", ["A guerra terminou com a Paz de Ponche Verde (1845)."], [guerra]),
    p("nabuco", "Joaquim Nabuco", ["Joaquim Nabuco"], "Deputado, diplomata e escritor pernambucano, grande voz parlamentar do abolicionismo; autor de 'O Abolicionismo' (1883).", ["Fundador da Sociedade Brasileira Contra a Escravidão."], [aurea]),
    p("patrocinio", "José do Patrocínio", ["José do Patrocínio"], "Jornalista e orador negro, filho de uma escravizada, um dos líderes da campanha abolicionista no Rio de Janeiro.", ["Chamado 'Tigre da Abolição'."], [aurea]),
    p("luiz-gama", "Luiz Gama", ["Luiz Gama"], "Poeta e advogado autodidata, vendido como escravo pelo próprio pai aos 10 anos. Libertou nos tribunais centenas de pessoas escravizadas.", ["Morreu em 1882, seis anos antes da Abolição."], [aurea]),
    p("caxias", "Duque de Caxias (Luís Alves de Lima e Silva)", ["Duque de Caxias", "Caxias"], "Militar que reprimiu a Balaiada e pacificou a Farroupilha; comandou as forças aliadas na Guerra do Paraguai. Patrono do Exército.", ["Único duque brasileiro não pertencente à família imperial."], [guerra]),
    p("deodoro", "Marechal Deodoro da Fonseca", ["Deodoro da Fonseca", "Deodoro"], "Militar alagoano que liderou o golpe de 15 de novembro de 1889 e foi o primeiro presidente do Brasil.", ["Renunciou em 1891."], [bernardelli]),
    p("benjamin-constant-br", "Benjamin Constant Botelho de Magalhães", ["Benjamin Constant Botelho"], "Militar e professor positivista da Escola Militar, articulador da adesão do Exército à República. Não confundir com o pensador franco-suíço Benjamin Constant, teórico do Poder Moderador.", ["Ministro da Guerra e da Instrução no Governo Provisório."], [guerra]),
    p("charles-stuart", "Sir Charles Stuart", ["Sir Charles Stuart"], "Diplomata britânico que negociou o tratado de 29 de agosto de 1825, pelo qual Portugal reconheceu a independência do Brasil.", ["O Brasil pagou 2 milhões de libras a Portugal."], [ipiranga]),
    p("araujo-lima", "Pedro de Araújo Lima (Marquês de Olinda)", ["Araújo Lima"], "Político pernambucano, chefe do primeiro gabinete parlamentar (1827), um dos fundadores do Partido Conservador e regente do Império de 1837 a 1840.", [], [ipiranga]),
    p("noite-garrafadas", "Noite das Garrafadas (março de 1831)", ["Noite das Garrafadas"], "Choques de rua no Rio, entre 13 e 15 de março de 1831, entre brasileiros exaltados e portugueses que festejavam a volta de D. Pedro I de Minas.", ["Prenúncio da abdicação, menos de um mês depois."], [ipiranga], "event"),
    p("libero-badaro", "Líbero Badaró", ["Líbero Badaró"], "Jornalista e médico italiano, crítico de D. Pedro I, assassinado em São Paulo em novembro de 1830.", ["Sua morte inflamou a oposição ao imperador."], [ipiranga]),
    p("evaristo-veiga", "Evaristo da Veiga", ["Evaristo da Veiga"], "Livreiro e jornalista carioca, redator da Aurora Fluminense e líder dos liberais moderados depois do 7 de abril.", ["Nunca saiu do Brasil nem fez parte do governo.", "Morreu pobre em 1837, aos 37 anos."], [ipiranga]),
    p("aurora-fluminense", "Aurora Fluminense", ["Aurora Fluminense"], "Jornal de Evaristo da Veiga (1827–1835), o mais influente do Primeiro Reinado e da Regência, defensor da monarquia constitucional.", [], [ipiranga], "text"),
    p("feijo", "Diogo Antônio Feijó", ["Diogo Antônio Feijó", "Feijó"], "Padre paulista, ministro da Justiça que criou a Guarda Nacional (1831) e regente único do Império (1835–1837).", ["Renunciou em 1837.", "Foi preso na revolta liberal de 1842."], [ipiranga]),
    p("guarda-nacional", "Guarda Nacional", ["Guarda Nacional"], "Milícia de cidadãos com renda criada em agosto de 1831 para manter a ordem no lugar de um Exército visto como indisciplinado.", ["Seus postos de coronel deram origem ao 'coronelismo'."], [ipiranga], "government"),
    p("cabanagem", "Cabanagem (1835–1840)", ["Cabanagem"], "Grande revolta popular no Pará, de indígenas, mestiços e pobres das cabanas ribeirinhas, que chegou a tomar Belém.", ["Estima-se que tenha matado de 30 a 40 mil pessoas."], [guerra], "event"),
    p("batista-campos", "Cônego Batista Campos", ["Batista Campos"], "Padre e jornalista paraense, líder nativista contra os portugueses e inspirador da Cabanagem; morreu em 1834.", [], [guerra]),
    p("cabanada", "Cabanada (1832–1835)", ["Cabanada"], "Guerra nas matas entre Pernambuco e Alagoas, de pequenos lavradores, indígenas e escravizados fugidos que pediam a volta de D. Pedro I.", ["Não confundir com a Cabanagem do Pará."], [guerra], "event"),
    p("pinto-madeira", "Joaquim Pinto Madeira", ["Pinto Madeira"], "Coronel restaurador do Cariri cearense que se rebelou contra a abdicação (1831–1832); foi executado em 1834.", [], [guerra]),
    p("soares-andrea", "Francisco José de Sousa Soares de Andréa", ["Soares Andréa"], "Militar português a serviço do Brasil que retomou Belém dos cabanos em 1836 e depois governou o Rio Grande do Sul na Farroupilha.", [], [guerra]),
    p("bento-manuel", "Bento Manuel Ribeiro", ["Bento Manuel Ribeiro", "Bento Manuel"], "Caudilho gaúcho que trocou de lado várias vezes na Farroupilha, decisivo ora para os imperiais, ora para os farrapos.", [], [guerra]),
    p("sousa-netto", "Antônio de Sousa Netto", ["Antônio de Sousa Netto"], "General farroupilha que proclamou a República Rio-Grandense em 11 de setembro de 1836, depois da vitória do Seival.", [], [guerra]),
    p("republica-juliana", "República Juliana (1839)", ["República Juliana"], "República proclamada pelos farrapos em Laguna (SC), em julho de 1839, com participação de Giuseppe e Anita Garibaldi; durou poucos meses.", [], [guerra], "government"),
    p("david-canabarro", "David Canabarro", ["David Canabarro"], "Comandante farroupilha no fim da guerra; foi surpreendido em Porongos (1844) e negociou a paz de Ponche Verde.", [], [guerra]),
    p("porongos", "Massacre de Porongos (1844)", ["Porongos"], "Ataque surpresa imperial, em 14 de novembro de 1844, em que foram massacrados os Lanceiros Negros farroupilhas.", ["Uma carta atribuída a Caxias sugere um acordo com Canabarro; sua autenticidade é discutida."], [guerra], "disaster"),
    p("lanceiros-negros", "Lanceiros Negros", ["Lanceiros Negros"], "Corpos de cavalaria farroupilha formados por homens negros escravizados, com promessa de liberdade.", ["Foram as maiores vítimas de Porongos."], [guerra], "tribe"),
    p("bernardo-vasconcelos", "Bernardo Pereira de Vasconcelos", ["Bernardo Pereira de Vasconcelos"], "Jurista mineiro, liberal que virou líder do 'Regresso' conservador; como ministro, fundou o Colégio Pedro II (1837).", [], [ipiranga]),
    p("colegio-pedro-ii", "Colégio Pedro II", ["Colégio Pedro II"], "Escola secundária pública fundada no Rio em 2 de dezembro de 1837, modelo do ensino no Império.", ["Ribeiro foi professor lá; em 1900 se chamava Ginásio Nacional."], [ipiranga], "text"),
    p("rafael-tobias", "Rafael Tobias de Aguiar", ["Rafael Tobias de Aguiar"], "Brigadeiro paulista aclamado presidente pelos liberais revoltosos de Sorocaba em 1842.", ["Era companheiro da Marquesa de Santos, com quem se casou."], [guerra]),
    p("praieira", "Revolução Praieira (1848–1849)", ["Praieira"], "Revolta liberal em Pernambuco contra os conservadores e o comércio português, último grande levante do Império.", ["Manifesto ao Mundo (1849): voto livre, imprensa livre e fim do Poder Moderador."], [guerra], "event"),
    p("nunes-machado", "Joaquim Nunes Machado", ["Nunes Machado"], "Deputado, o mais popular dos praieiros, morto em combate no ataque ao Recife em fevereiro de 1849.", [], [guerra]),
    p("pedro-ivo", "Pedro Ivo Veloso da Silveira", ["Pedro Ivo"], "Capitão praieiro que resistiu nas matas até 1850, fugiu da Fortaleza da Laje e morreu a caminho da Europa em 1852.", ["Inspirou um poema de Castro Alves."], [guerra]),
    p("rosas", "Juan Manuel de Rosas", ["Juan Manuel de Rosas"], "Caudilho que governou Buenos Aires com poderes ditatoriais (1829–1832 e 1835–1852); derrotado em Monte Caseros, exilou-se na Inglaterra.", ["Sua polícia política era a Mazorca."], [guerra]),
    p("urquiza", "Justo José de Urquiza", ["Justo José de Urquiza", "Urquiza"], "Governador de Entre Ríos que se aliou ao Brasil contra Rosas e depois foi presidente da Confederação Argentina.", [], [guerra]),
    p("oribe", "Manuel Oribe", ["Manuel Oribe", "Oribe"], "Líder blanco uruguaio, aliado de Rosas, que sitiou Montevidéu de 1843 a 1851 (o 'Grande Sítio').", [], [guerra]),
    p("monte-caseros", "Batalha de Monte Caseros (1852)", ["Monte Caseros"], "Vitória de Urquiza, Brasil e Uruguai sobre Rosas, em 3 de fevereiro de 1852, perto de Buenos Aires.", [], [guerra], "event"),
    p("venancio-flores", "Venancio Flores", ["Venancio Flores"], "Caudilho colorado uruguaio que, com apoio brasileiro, derrubou os blancos em 1865 e governou o Uruguai na Tríplice Aliança; assassinado em 1868.", [], [guerra]),
    p("tamandare", "Almirante Tamandaré", ["Tamandaré"], "Joaquim Marques Lisboa, comandante da esquadra no Uruguai e no início da Guerra do Paraguai. Patrono da Marinha.", [], [guerra]),
    p("solano-lopez", "Francisco Solano López", ["Francisco Solano López", "Solano López"], "Presidente-ditador do Paraguai (1862–1870), que entrou em guerra contra Brasil, Argentina e Uruguai e morreu em Cerro Corá.", ["Frase atribuída: 'Muero con mi patria'."], [guerra]),
    p("triplice-alianca", "Tratado da Tríplice Aliança (1865)", ["Tratado da Tríplice Aliança", "Tríplice Aliança"], "Acordo secreto de 1º de maio de 1865 entre Brasil, Argentina e Uruguai contra o Paraguai, que já previa a divisão de territórios paraguaios.", ["Publicado pelo governo britânico em 1866."], [guerra], "text"),
    p("mitre", "Bartolomé Mitre", ["Bartolomé Mitre", "Mitre"], "Presidente da Argentina (1862–1868) e comandante-geral dos aliados até 1868.", ["Ordenou o ataque fracassado de Curupaiti."], [guerra]),
    p("barroso", "Francisco Manuel Barroso (Barão do Amazonas)", ["Francisco Manuel Barroso", "Barroso"], "Almirante, nascido em Lisboa, que venceu a Batalha Naval do Riachuelo em 11 de junho de 1865.", [], [guerra]),
    p("riachuelo", "Batalha Naval do Riachuelo (1865)", ["Riachuelo"], "Vitória da esquadra brasileira sobre a paraguaia no rio Paraná, que garantiu aos aliados o controle dos rios.", ["Data magna da Marinha do Brasil."], [guerra], "event"),
    p("uruguaiana", "Rendição de Uruguaiana (1865)", ["Uruguaiana"], "Rendição da coluna paraguaia de Estigarribia, em 18 de setembro de 1865, presenciada por D. Pedro II.", [], [guerra], "event"),
    p("osorio", "General Osório (Marquês do Herval)", ["Osório"], "Manuel Luís Osório, general gaúcho que comandou os brasileiros na travessia do Passo da Pátria e em Tuiuti (1866). Patrono da Cavalaria.", [], [guerra]),
    p("tuiuti", "Batalha de Tuiuti (24 de maio de 1866)", ["Tuiuti"], "A maior batalha campal da história da América do Sul, vencida pelos aliados contra o ataque paraguaio.", [], [guerra], "event"),
    p("curupaiti", "Batalha de Curupaiti (1866)", ["Curupaiti"], "Ataque aliado fracassado às trincheiras paraguaias, em 22 de setembro de 1866, com mais de 4 mil baixas.", [], [guerra], "disaster"),
    p("humaita", "Fortaleza de Humaitá", ["Humaitá"], "Principal fortaleza paraguaia, numa curva do rio Paraguai; sua passagem pela esquadra em 19 de fevereiro de 1868 decidiu a guerra.", [], [guerra]),
    p("inhauma", "Visconde de Inhaúma", ["Inhaúma"], "Joaquim José Inácio, almirante que comandou a esquadra brasileira de 1866 a 1869, incluindo a passagem de Humaitá.", [], [guerra]),
    p("voluntarios-patria", "Voluntários da Pátria", ["Voluntários da Pátria"], "Batalhões criados em 1865 para a guerra; muitos 'voluntários' foram recrutados à força, e escravizados foram libertados para lutar no lugar de senhores.", [], [guerra], "government"),
    p("dezembrada", "Dezembrada (1868)", ["Lomas Valentinas"], "Série de batalhas de Caxias em dezembro de 1868 (Itororó, Avaí, Lomas Valentinas) que destruiu o exército paraguaio.", [], [guerra], "event"),
    p("conde-deu", "Conde d'Eu", ["Conde d'Eu"], "Gastão de Orléans, príncipe francês marido da princesa Isabel, comandante na fase final da Guerra do Paraguai (1869–1870).", [], [guerra]),
    p("acosta-nu", "Batalha de Acosta Ñu (Campo Grande, 1869)", ["Acosta Ñu"], "Combate de 16 de agosto de 1869 em que lutaram muitas crianças paraguaias; a data é o Dia das Crianças no Paraguai.", [], [guerra], "disaster"),
    p("cerro-cora", "Cerro Corá (1870)", ["Cerro Corá"], "Local onde Solano López foi morto, em 1º de março de 1870, encerrando a guerra.", [], [guerra], "event"),
    p("eusebio-queiros", "Lei Eusébio de Queirós (1850)", ["Lei Eusébio de Queirós"], "Lei que acabou de fato com o tráfico de africanos escravizados para o Brasil, sob pressão britânica.", ["Uma lei de 1831 já proibia o tráfico, mas não era cumprida: foi a lei 'para inglês ver'."], [aurea], "text"),
    p("ventre-livre", "Lei do Ventre Livre (1871)", ["Lei do Ventre Livre"], "Lei de 28 de setembro de 1871 que declarou livres os filhos de escravizadas nascidos a partir dela.", ["Os senhores podiam usar o trabalho dessas crianças até os 21 anos."], [aurea], "text"),
    p("sexagenarios", "Lei dos Sexagenários (Saraiva-Cotegipe, 1885)", ["Lei Saraiva-Cotegipe", "Sexagenários"], "Lei que libertava escravizados com mais de 60 anos, com obrigação de trabalhar mais alguns anos como indenização.", ["Poucos escravizados chegavam a essa idade."], [aurea], "text"),
    p("andre-reboucas", "André Rebouças", ["André Rebouças"], "Engenheiro negro baiano, abolicionista, que defendia dar terras aos libertos; acompanhou D. Pedro II no exílio.", [], [aurea]),
    p("joao-alfredo", "João Alfredo Correia de Oliveira", ["João Alfredo"], "Senador conservador pernambucano, chefe do gabinete que aprovou a Lei Áurea em 1888.", [], [aurea]),
    p("manifesto-republicano", "Manifesto Republicano (1870)", ["Clube Republicano"], "Clube e manifesto republicanos lançados no Rio em 1870, no jornal A República.", [], [bernardelli], "party"),
    p("oliveira-lima", "Manuel de Oliveira Lima", ["Oliveira Lima"], "Historiador e diplomata pernambucano, autor de 'D. João VI no Brasil' (1908).", [], [aurea]),
    p("grito-ipiranga", "Grito do Ipiranga (1822)", ["Grito do Ipiranga"], "Proclamação da Independência por D. Pedro, em 7 de setembro de 1822, às margens do riacho do Ipiranga, em São Paulo.", ["A independência só foi reconhecida por Portugal em 1825, mediante indenização."], [ipiranga], "event"),
    p("constituicao-1824", "Constituição Outorgada de 1824", ["Constituição Outorgada de 1824", "Constituição de 1824"], "Primeira Constituição do Brasil, imposta pelo imperador após dissolver a Constituinte. Criou o Poder Moderador e o voto censitário.", ["Foi a Constituição mais duradoura do país (65 anos)."], [ipiranga], "government"),
    p("ato-adicional", "Ato Adicional de 1834", ["Ato Adicional"], "Reforma constitucional liberal da Regência que criou as Assembleias Provinciais e a Regência Una.", ["Parcialmente revogado pela Lei de Interpretação (1840)."], [ipiranga], "government"),
    p("confederacao-equador", "Confederação do Equador", ["Confederação do Equador"], "Movimento republicano de 1824 em Pernambuco e províncias vizinhas contra o absolutismo do Poder Moderador, continuidade do ideário de 1817.", ["Reprimida com execuções, entre elas a de Frei Caneca."], [ipiranga], "event"),
    p("farroupilha", "Revolução Farroupilha", ["Farroupilha"], "Guerra dos Farrapos (1835–1845), revolta de estancieiros gaúchos contra impostos sobre o charque, que proclamou a República Rio-Grandense.", ["A mais longa revolta do Império."], [guerra], "event"),
    p("guerra-paraguai", "Guerra do Paraguai", ["Guerra do Paraguai"], "Conflito (1864–1870) da Tríplice Aliança — Brasil, Argentina e Uruguai — contra o Paraguai de Solano López. A vitória fortaleceu o Exército como ator político.", ["O Paraguai perdeu grande parte de sua população masculina."], [guerra], "event"),
    p("lei-aurea", "Lei Áurea (1888)", ["Lei Áurea"], "Lei de 13 de maio de 1888, assinada pela Princesa Isabel, que extinguiu a escravidão no Brasil — último país das Américas a fazê-lo.", ["Não previu indenização nem integração dos libertos."], [aurea], "event"),
    p("proclamacao-republica", "Proclamação da República (1889)", ["Proclamação da República"], "Golpe militar de 15 de novembro de 1889, liderado por Deodoro, que derrubou a monarquia, somando o desgaste com fazendeiros escravocratas e o positivismo no Exército.", ["A família imperial foi exilada dois dias depois."], [bernardelli], "event"),
  ];
}

function JOANINO_ENTITIES(): Entity[] {
  const chegada = { url: "https://placehold.co/600x400?text=Desembarque+da+Corte+1808", caption: "Desembarque da Corte portuguesa no Rio de Janeiro (1808), evento que transformou o estatuto político do Brasil. Acervo: Museu Histórico Nacional (RJ). Imagem provisória." };
  const bandeira = { url: "https://placehold.co/600x400?text=Bandeira+de+1817", caption: "A bandeira da Revolução de 1817, símbolo da república proclamada em Pernambuco. Acervo: Museu do Estado de Pernambuco (MEPE). Imagem provisória." };
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media: EntityMedia[], type: EntityType = "person"): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("d-joao-vi", "D. João VI", ["D. João VI", "D. João"], "Príncipe regente e depois rei de Portugal. Transferiu a Corte para o Rio de Janeiro em 1808, fugindo das tropas de Napoleão, e governou daqui por 13 anos.", ["Elevou o Brasil a Reino Unido em 1815.", "Voltou a Portugal em 1821, pressionado pela Revolução do Porto."], [chegada], "government"),
    p("d-pedro", "Príncipe D. Pedro", ["D. Pedro"], "Filho de D. João VI, ficou como príncipe regente do Brasil em 1821, quando o pai regressou a Lisboa.", ["Proclamaria a Independência em 1822 e se tornaria D. Pedro I."], [chegada]),
    p("carlota-joaquina", "Carlota Joaquina", ["Carlota Joaquina"], "Infanta espanhola e rainha consorte de Portugal, esposa de D. João VI. Veio com a Corte em 1808 e teve projetos políticos próprios no Rio da Prata.", ["Ligada às correntes absolutistas da Corte."], [chegada]),
    p("padre-roma", "Padre Roma (José Inácio Ribeiro de Abreu e Lima)", ["Padre Roma", "padre Roma"], "Ex-padre e emissário da Revolução de 1817, enviado à Bahia para espalhar o movimento; preso ao desembarcar e fuzilado em Salvador.", ["O nome 'José Martiniano de Alencar' citado no material pertence a outro revolucionário de 1817, pai do romancista José de Alencar — confirmar."], [bandeira]),
    p("domingos-martins", "Domingos José Martins", ["Domingos José Martins"], "Comerciante capixaba ligado ao comércio inglês, um dos chefes do governo provisório republicano de 1817. Executado em Salvador.", ["Membro de lojas maçônicas do Recife."], [bandeira]),
    p("padre-mororo", "Padre Mororó", ["Padre Mororó"], "Gonçalo Inácio de Loiola Albuquerque e Melo, padre cearense e liberal. Participou dos movimentos de 1817 e da Confederação do Equador; executado em Fortaleza em 1825.", ["Exemplo de que a adesão cearense não foi 'palavrosa'."], [bandeira]),
    p("tristao-goncalves", "Tristão Gonçalves", ["Tristão Gonçalves"], "Tristão Gonçalves de Alencar Araripe, líder liberal cearense em 1817 e depois presidente da província na Confederação do Equador; morto em combate em 1824.", ["Irmão de José Martiniano de Alencar."], [bandeira]),
    p("abertura-portos", "Abertura dos Portos às Nações Amigas (1808)", ["Abertura dos Portos", "Abriu os portos"], "Carta régia de 28 de janeiro de 1808, assinada em Salvador, que permitiu o comércio direto do Brasil com nações amigas e quebrou o pacto colonial.", ["A Inglaterra foi a grande beneficiada.", "Os tratados de 1810 deram tarifas preferenciais aos ingleses."], [chegada], "event"),
    p("reino-unido", "Reino Unido de Portugal, Brasil e Algarves", ["Reino Unido"], "Elevação do Brasil, em 1815, à condição de reino ao lado de Portugal, deixando oficialmente de ser colônia.", ["Facilitou a presença de Portugal no Congresso de Viena."], [chegada], "government"),
    p("revolucao-1817", "Revolução Pernambucana de 1817", ["Revolução Pernambucana", "1817"], "Revolta republicana e emancipatória iniciada no Recife, contra os impostos cobrados para sustentar a Corte no Rio e inspirada no liberalismo. Instalou um governo provisório, mas foi reprimida em cerca de 75 dias.", ["Espalhou-se pela Paraíba, Rio Grande do Norte, Ceará e Alagoas.", "Data magna de Pernambuco: 6 de março."], [bandeira], "event"),
    p("armitage", "John Armitage", ["Armitage"], "Comerciante inglês que viveu no Rio e publicou em 1836 a 'História do Brasil' de 1808 a 1831, fonte usada por Ribeiro sobre a corte de D. João.", [], [chegada]),
    p("cairu", "Visconde de Cairu (José da Silva Lisboa)", ["Cairu"], "Economista e político baiano (1756–1835), defensor do livre comércio e conselheiro na Abertura dos Portos de 1808.", [], [chegada]),
    p("conceicao-veloso", "Frei José Mariano da Conceição Veloso", ["Conceição Veloso"], "Naturalista mineiro (1742–1811), autor da 'Flora Fluminensis' e diretor da tipografia do Arco do Cego, em Lisboa.", [], [chegada]),
    p("hipolito-da-costa", "Hipólito José da Costa", ["Hipólito da Costa"], "Jornalista nascido na Colônia do Sacramento (1774–1823); publicou em Londres o Correio Braziliense (1808–1822), primeiro jornal brasileiro, fora da censura.", [], [chegada]),
    p("morais-silva", "Antônio de Morais Silva", ["Morais, o lexicógrafo"], "Dicionarista carioca (1755–1824), autor do 'Dicionário da Língua Portuguesa' (1789), base dos dicionários posteriores.", [], [chegada]),
    p("artigas", "José Gervasio Artigas", ["Artigas"], "Caudilho oriental (1764–1850), líder federalista da Banda Oriental, considerado herói nacional do Uruguai. Derrotado em 1820, exilou-se no Paraguai.", [], [chegada]),
    p("elio", "Francisco Javier de Elío", ["Xavier Elio"], "Militar espanhol, vice-rei do Rio da Prata em Montevidéu (1811), que pediu ajuda às tropas portuguesas contra os revolucionários.", [], [chegada]),
    p("lecor", "Carlos Frederico Lecor", ["Lecor"], "General português que comandou a invasão da Banda Oriental (1816–1817) e governou a Cisplatina; depois visconde de Laguna.", [], [chegada]),
    p("cisplatina", "Província Cisplatina", ["Província Cisplatina", "Cisplatina"], "Nome da Banda Oriental (atual Uruguai) incorporada ao Reino Unido em 1821 e ao Império em 1822; independente em 1828.", ["A Guerra da Cisplatina (1825–1828) terminou com a criação do Uruguai, sob mediação britânica."], [chegada], "event"),
    p("olivenca", "Olivença", ["Olivença"], "Vila portuguesa tomada pela Espanha em 1801; Portugal nunca reconheceu a perda e ainda a reivindica oficialmente.", [], [chegada], "event"),
    p("caetano-pinto", "Caetano Pinto de Miranda Montenegro", ["Caetano Pinto de Miranda Montenegro", "Caetano Pinto"], "Magistrado e governador de Pernambuco (1804–1817), depois Marquês da Praia Grande. Refugiou-se no forte do Brum e capitulou diante da revolta de 1817.", ["Partiu para o Rio logo após a capitulação.", "Mais tarde foi ministro da Justiça no Império."], [bandeira]),
    p("barros-lima", "José de Barros Lima, o 'Leão Coroado'", ["Barros Lima", "Leão Coroado"], "Capitão de artilharia que matou a espada o brigadeiro Barbosa de Castro em 6 de março de 1817, dando início à revolução.", ["Foi enforcado no Recife depois da derrota."], [bandeira]),
    p("joao-ribeiro-pessoa", "Padre João Ribeiro Pessoa", ["João Ribeiro Pessoa", "padre João Ribeiro"], "Padre e professor de desenho no Seminário de Olinda, membro da junta de 1817 em nome do clero.", ["Suicidou-se quando a república caiu, em maio de 1817.", "Seu corpo foi desenterrado e a cabeça exposta pelos realistas."], [bandeira]),
    p("miguelinho", "Padre Miguelinho (Miguel Joaquim de Almeida e Castro)", ["Padre Miguelinho", "padre Miguelinho"], "Padre potiguar, secretário do governo revolucionário de 1817.", ["Fuzilado em Salvador em 12 de junho de 1817."], [bandeira]),
    p("teotonio-jorge", "Domingos Teotônio Jorge", ["Domingos Teotônio Jorge", "Teotônio Jorge"], "Capitão de artilharia e chefe das armas da República de 1817, o 'árbitro da situação'.", ["Fugiu com cerca de dois mil homens no fim do cerco.", "Preso e enforcado no Recife em 1817."], [bandeira]),
    p("jose-luis-mendonca", "José Luís de Mendonça", ["José Luís de Mendonça", "Luís de Mendonça"], "Advogado, membro moderado da junta de 1817 e redator do 'Preciso'.", ["Fuzilado em Salvador em junho de 1817."], [bandeira]),
    p("preciso", "O 'Preciso' (1817)", ["Preciso"], "Manifesto da República de 1817, primeiro impresso feito em Pernambuco, numa pequena tipografia de um comerciante inglês.", ["Pregava a união: 'sois portugueses, sois brasileiros, sois americanos'.", "Foi escrito por José Luís de Mendonça sob ameaça."], [bandeira], "text"),
    p("conde-dos-arcos", "Conde dos Arcos (Marcos de Noronha e Brito)", ["Conde dos Arcos"], "Último vice-rei do Brasil e governador da Bahia em 1817, quando mandou fuzilar o Padre Roma e enviou tropas contra Pernambuco.", ["Depois foi ministro e conselheiro de D. Pedro em 1821."], [chegada]),
    p("rodrigo-lobo", "Rodrigo José Ferreira Lobo", ["Rodrigo Lobo"], "Comandante da esquadra que bloqueou o Recife em 1817 e exigiu a rendição sem condições.", [], [bandeira]),
    p("luis-do-rego", "Luís do Rego Barreto", ["Luís do Rego", "Luiz do Rego"], "Governador de Pernambuco depois de 1817. Pediu a anistia e, em 1821, aderiu aos constitucionalistas de Lisboa.", ["Foi forçado a deixar Pernambuco pela Junta de Goiana, em 1821."], [bandeira]),
    p("jose-martiniano-alencar", "José Martiniano de Alencar", ["José Martiniano de Alencar"], "Seminarista cearense que proclamou a república no Crato em maio de 1817; foi preso e levado à Bahia.", ["Mais tarde senador e presidente do Ceará.", "Pai do romancista José de Alencar."], [bandeira]),
    p("beresford", "William Carr Beresford", ["Beresford"], "Marechal britânico que comandou o exército português e governou Portugal na ausência do rei. Foi barrado pela Revolução do Porto em 1820.", [], [chegada]),
    p("gomes-freire-1817", "Gomes Freire de Andrade (general, 1817)", ["Gomes Freire d'Andrade"], "General português acusado de chefiar a conspiração de Lisboa contra Beresford; enforcado em outubro de 1817.", ["Não confundir com o Conde de Bobadela, governador do Rio no século XVIII."], [chegada]),
    p("macamboa", "Macambôa", ["Macambôa"], "Advogado que, com oficiais portugueses, liderou o levante de 26 de fevereiro de 1821 no Rio pela Constituição.", [], [chegada]),
    p("praca-comercio", "Massacre da Praça do Comércio (1821)", ["Praça do Comércio"], "Ataque de tropas portuguesas, na madrugada de 22 de abril de 1821, à assembleia de eleitores reunida no prédio da Bolsa do Rio.", ["Ribeiro fala em três mortos e mais de vinte feridos."], [chegada], "event"),
    p("palmela", "Conde de Palmela", ["Conde de Palmela"], "Diplomata português (Pedro de Sousa Holstein) que aconselhou a volta de D. João VI a Lisboa em 1821.", [], [chegada]),
    p("silvestre-pinheiro", "Silvestre Pinheiro Ferreira", ["Silvestre Pinheiro"], "Filósofo e ministro de D. João VI, contrário à volta do rei e favorável a mandar D. Pedro a Lisboa.", [], [chegada]),
    p("dia-do-fico", "Dia do Fico (9 de janeiro de 1822)", ["dia depois chamado do fico", "Fico"], "Dia em que D. Pedro anunciou que ficaria no Brasil, desobedecendo às Cortes de Lisboa.", ["Ribeiro data o episódio em 22 de janeiro, mas foi no dia 9."], [chegada], "event"),
    p("jose-clemente", "José Clemente Pereira", ["José Clemente"], "Magistrado nascido em Portugal, presidente do Senado da Câmara do Rio, que entregou a D. Pedro o pedido do Fico.", [], [chegada]),
    p("goncalves-ledo", "Joaquim Gonçalves Ledo", ["Gonçalves Ledo"], "Jornalista e maçom, redator do Revérbero Constitucional Fluminense e um dos articuladores da Independência.", ["Rival de José Bonifácio."], [chegada]),
    p("reverbero", "Revérbero Constitucional Fluminense", ["Reverbero"], "Jornal de Gonçalves Ledo e Januário da Cunha Barbosa (1821–1822) que defendeu a autonomia do Brasil.", [], [chegada], "text"),
    p("avilez", "Jorge de Avilez", ["Jorge de Avilez", "Avilez"], "General português da Divisão Auxiliadora que ocupou o Morro do Castelo em janeiro de 1822 e acabou capitulando.", [], [chegada]),
    p("cochrane", "Lord Thomas Cochrane", ["Lord Cochrane", "Cochrane"], "Almirante escocês, veterano das independências do Chile e do Peru, primeiro almirante da esquadra brasileira.", ["Garantiu a adesão do Maranhão em 1823.", "Recebeu o título de Marquês do Maranhão."], [chegada]),
    p("labatut", "Pierre Labatut", ["Labatut"], "General francês contratado por D. Pedro para comandar o Exército Pacificador na Bahia (1822–1823).", ["Foi substituído por José Joaquim de Lima e Silva."], [chegada]),
    p("madeira-melo", "Inácio Luís Madeira de Melo", ["General Madeira", "Madeira de Melo"], "General português que resistiu em Salvador até deixar a cidade em 2 de julho de 1823.", [], [chegada]),
    p("grenfell", "John Pascoe Grenfell", ["Grenfell", "Grenffel"], "Oficial britânico da Marinha brasileira que obteve a adesão do Pará em 1823 fingindo anunciar uma grande esquadra.", ["Em Belém, ficou ligado à tragédia do brigue Palhaço, onde morreram centenas de presos."], [chegada]),
    p("antonio-carlos", "Antônio Carlos Ribeiro de Andrada", ["Antônio Carlos"], "Irmão de José Bonifácio, veterano de 1817 e orador de maior prestígio da Constituinte de 1823, onde dirigiu a comissão do projeto de Constituição.", ["Foi preso e deportado para a França após a dissolução da Assembleia."], [chegada]),
    p("martim-francisco", "Martim Francisco Ribeiro de Andrada", ["Martim Francisco"], "Irmão de José Bonifácio, ministro da Fazenda (1822–1823) e deputado exaltado da Constituinte.", ["Deportado com os irmãos em novembro de 1823."], [chegada]),
    p("montezuma-br", "Francisco Jê Acaiaba de Montezuma", ["Jê Acaiaba de Montezuma"], "Jornalista e deputado baiano, aliado dos Andradas na Constituinte; deportado em 1823. Mais tarde foi ministro e Visconde de Jequitinhonha.", ["Adotou o nome indígena e o de Montezuma por nativismo; nasceu Francisco Gomes Brandão."], [chegada]),
    p("noite-agonia", "Noite da Agonia (11–12 de novembro de 1823)", ["Noite da Agonia"], "Sessão permanente da Constituinte enquanto tropas cercavam a Assembleia; terminou com a dissolução por D. Pedro I e a prisão dos Andradas.", [], [chegada], "event"),
    p("david-pamplona", "David Pamplona Corte Real", ["David Pamplona", "Pamplona"], "Boticário açoriano espancado por oficiais portugueses em 1823, acusado de escrever na Sentinela; o caso precipitou a crise da Constituinte.", [], [chegada]),
    p("o-tamoio", "O Tamoio (jornal)", ["O Tamoio"], "Jornal dos Andradas (1823) que fazia oposição radical ao governo; o nome lembrava os indígenas aliados dos franceses contra os portugueses.", [], [chegada], "text"),
    p("constituicao-mandioca", "Constituição da Mandioca", ["Constituição da Mandioca"], "Apelido do projeto da Constituinte de 1823, que media a renda exigida dos eleitores em alqueires de farinha de mandioca.", ["Nunca entrou em vigor."], [chegada], "text"),
    p("poder-moderador", "Poder Moderador", ["Poder Moderador"], "Quarto poder da Constituição de 1824, exclusivo do imperador: nomeava senadores e ministros, dissolvia a Câmara e suspendia magistrados.", ["Inspirado no 'poder neutro' de Benjamin Constant."], [chegada], "government"),
    p("paes-andrade", "Manuel de Carvalho Paes de Andrade", ["Paes de Andrade"], "Veterano de 1817 e presidente de Pernambuco que proclamou a Confederação do Equador em 2 de julho de 1824.", ["Fugiu num navio inglês e voltou ao Brasil depois de 1831."], [chegada]),
    p("pais-barreto", "Francisco Pais Barreto (Marquês do Recife)", ["Pais Barreto", "Marquês do Recife"], "Senhor de engenho pernambucano nomeado presidente da província em 1824; chefiou os voluntários monarquistas contra a Confederação do Equador.", [], [chegada]),
    p("lima-silva-francisco", "Francisco de Lima e Silva", ["Francisco de Lima e Silva"], "General que comandou as tropas contra a Confederação do Equador (1824); pai do futuro Duque de Caxias e depois regente do Império.", [], [chegada]),
    p("tristao-araripe", "Tristão Gonçalves de Alencar Araripe", ["Tristão Gonçalves de Alencar Araripe", "Tristão Araripe"], "Líder cearense da Confederação do Equador, morto em combate em 1824. Era filho de Bárbara de Alencar.", [], [chegada]),
    p("ratcliff", "João Guilherme Ratcliff", ["João Guilherme Ratcliff", "Ratcliff"], "Nascido em Portugal, participou da Confederação do Equador e foi enforcado no Rio de Janeiro em 1825.", [], [chegada]),
    p("revolucao-porto", "Revolução Liberal do Porto (1820)", ["Revolução do Porto"], "Movimento constitucionalista português que exigiu uma Constituição, a volta de D. João VI e a retomada do controle sobre o Brasil, levando à crise final da união luso-brasileira.", ["As Cortes de Lisboa tentaram recolonizar o Brasil."], [chegada], "event"),
  ];
}

/** Blocos especiais por tema (id do tema → cartões). */
function LOCAL_ENTITIES(): Entity[] {
  const ph = (t: string, caption: string): EntityMedia => ({ url: "https://placehold.co/600x400?text=" + encodeURIComponent(t), caption: caption + " Imagem provisória." });
  const amazonas = ph("Amazonia colonial", "Cartografia colonial do rio Amazonas e das missões religiosas do Grão-Pará (séculos XVII–XVIII). Acervo: Biblioteca Nacional (RJ).");
  const pernambuco = ph("Recife colonial", "Vista do Recife e de Olinda no período pós-holandês, em gravuras e mapas coloniais. Acervo: Instituto Arqueológico, Histórico e Geográfico Pernambucano.");
  const palmares = ph("Serra da Barriga", "Serra da Barriga, em União dos Palmares (AL), sede do Parque Memorial Quilombo dos Palmares, tombado pelo IPHAN.");
  const bahia = ph("Salvador colonial", "Salvador e o Recôncavo baiano em cartografia dos séculos XVII–XVIII. Acervo: Arquivo Público do Estado da Bahia.");
  const sertao = ph("Bandeiras no sertao", "“Partida da Monção” (1897), de Almeida Júnior — as expedições fluviais rumo a Cuiabá. Acervo: Museu Paulista (USP).");
  const minas = ph("Distrito Diamantino", "Lavras de diamantes no Tejuco (Diamantina) em aquarelas de viajantes do século XIX. Acervo: Museu do Diamante (IBRAM), Diamantina.");
  const sul = ph("Litoral do Sul", "Mapas do litoral de Santa Catarina e da barra do Rio Grande no século XVIII. Acervo: Arquivo Histórico Ultramarino (Lisboa) e Biblioteca Nacional.");
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media: EntityMedia[], type: EntityType = "person"): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("estado-maranhao", "Estado do Maranhão (1621)", ["Estado do Maranhão"], "Unidade administrativa criada por Filipe III em 1621, separada do Estado do Brasil e ligada diretamente a Lisboa. Ia do Ceará à Amazônia, com sede em São Luís e depois em Belém.", ["Os ventos e as correntes tornavam mais fácil navegar de São Luís para Lisboa do que para Salvador.", "Em 1751 virou Estado do Grão-Pará e Maranhão, com sede em Belém."], [amazonas], "government"),
    p("coelho-carvalho", "Francisco Coelho de Carvalho", ["Francisco Coelho de Carvalho"], "Primeiro governador do Estado do Maranhão, empossado em 1626, com sede em São Luís.", ["Governou até morrer, em 1636."], [amazonas]),
    p("bento-maciel", "Bento Maciel Parente", ["Bento Maciel Parente"], "Militar e sertanista que explorou o litoral norte e o Amazonas no início do século XVII. Ribeiro o lembra pelo terror e pela crueldade contra os povos indígenas.", ["Foi governador do Maranhão (1638) e recebeu a capitania do Cabo do Norte (atual Amapá)."], [amazonas]),
    p("pedro-teixeira", "Pedro Teixeira", ["Pedro Teixeira"], "Militar português que, em 1637–1639, comandou a primeira expedição a subir o rio Amazonas até Quito e voltar, com cerca de 2 mil pessoas, a maioria indígenas remeiros.", ["Na volta fincou um marco de posse portuguesa no rio Napo.", "O jesuíta Cristóbal de Acuña escreveu o relato da viagem de volta."], [amazonas]),
    p("companhia-grao-para", "Companhia Geral do Grão-Pará e Maranhão", ["Companhia Geral do Grão-Pará e Maranhão"], "Companhia de comércio criada por Pombal em 1755, com monopólio do tráfego entre a Amazônia e Lisboa. Estimulou arroz, cacau e algodão e trouxe milhares de africanos escravizados para a região.", ["Foi extinta em 1777–1778, depois da queda de Pombal."], [amazonas], "government"),
    p("diretorio-indios", "Diretório dos Índios", ["Diretório dos Índios"], "Lei pombalina (1757) que tirou as aldeias da direção dos missionários e as entregou a diretores leigos, impôs o português e obrigou o trabalho indígena para colonos e para a Coroa.", ["Ribeiro o chamou de 'escravidão disfarçada'.", "Foi abolido em 1798."], [amazonas], "government"),
    p("mendonca-furtado-fx", "Francisco Xavier de Mendonça Furtado", ["Mendonça Furtado, irmão de Pombal", "Francisco Xavier de Mendonça Furtado"], "Irmão do Marquês de Pombal e governador do Grão-Pará e Maranhão a partir de 1751. Executou as reformas pombalinas na Amazônia e as demarcações do Tratado de Madri no Norte.", ["Entrou em choque direto com os jesuítas da região."], [amazonas], "government"),
    p("domingos-afonso", "Domingos Afonso Sertão (Mafrense)", ["Domingos Afonso Sertão"], "Criador de gado português que, fugindo das secas e dos ataques indígenas na margem do São Francisco, ocupou as cabeceiras do Parnaíba a partir de 1674 e iniciou a colonização do Piauí.", ["Chegou a ter dezenas de fazendas, legadas aos jesuítas e confiscadas pela Coroa em 1759."], [sertao]),
    p("soares-moreno", "Martim Soares Moreno", ["Martim Soares Moreno"], "Militar português considerado o fundador do Ceará. Conviveu com os indígenas, aprendeu sua língua e fundou o forte que deu origem a Fortaleza (1612–1613).", ["Inspirou o personagem Martim do romance 'Iracema' (1865), de José de Alencar."], [amazonas]),
    p("ibiapaba", "Missão da Serra da Ibiapaba", ["Serra da Ibiapaba"], "Missão jesuítica fundada em 1655 entre o Ceará e o Piauí. A partir dela os padres estenderam aldeamentos que deram origem a muitas povoações cearenses.", ["Antônio Vieira escreveu um relato sobre a missão."], [amazonas], "event"),
    p("papel-forte", "O Papel Forte (1648)", ["Papel Forte"], "Parecer do Padre Antônio Vieira a D. João IV aconselhando entregar Pernambuco aos holandeses para obter a paz e preservar o resto do império português.", ["Argumento central: 'Portugal precisava de homens e não de terras'.", "O rei não seguiu o conselho e os pernambucanos venceram nos Guararapes."], [pernambuco], "event"),
    p("xumbergas", "Jerônimo de Mendonça Furtado (Xumbergas)", ["Jerônimo de Mendonça Furtado", "Xumbergas"], "Governador de Pernambuco deposto em 1666 por senhores locais, que o cercaram de espadas durante uma procissão do Santíssimo Sacramento e o prenderam em nome do rei, da nobreza e do povo.", ["Acusado sem provas de querer entregar a terra aos franceses.", "Enviado a Lisboa, foi condenado ao degredo na Índia sem ser ouvido."], [pernambuco], "government"),
    p("reis-magos", "Forte dos Reis Magos", ["Forte dos Reis Magos"], "Fortaleza em forma de estrela construída na foz do rio Potengi a partir de 1598, origem da cidade de Natal (RN).", ["Foi tomado pelos holandeses em 1633 e rebatizado Castelo Keulen."], [pernambuco], "event"),
    p("cabedelo", "Fortaleza do Cabedelo", ["Cabedelo"], "Fortificação erguida na foz do rio Paraíba durante a conquista de 1584, que garantiu a colonização portuguesa da Paraíba contra franceses e Potiguaras.", ["Hoje se chama Fortaleza de Santa Catarina."], [pernambuco], "event"),
    p("palmares", "Quilombo dos Palmares", ["Quilombo dos Palmares", "Palmares"], "Maior e mais duradouro quilombo das Américas, formado na Serra da Barriga (atual Alagoas) por volta de 1600. Reuniu milhares de pessoas em vários mocambos e resistiu a dezenas de expedições por quase um século.", ["Foi destruído entre 1694 e 1695 pelas tropas de Domingos Jorge Velho.", "Teve líderes como Ganga Zumba e Zumbi."], [palmares], "civilization"),
    p("zumbi", "Zumbi dos Palmares", ["Zumbi"], "Último líder do Quilombo dos Palmares. Recusou o acordo de paz de Ganga Zumba com o governo e resistiu até ser morto em emboscada em 20 de novembro de 1695.", ["O 20 de novembro é o Dia Nacional de Zumbi e da Consciência Negra, feriado nacional desde 2024."], [palmares]),
    p("capitaes-mato", "Capitães do mato", ["capitães do mato", "Capitães do mato"], "Caçadores de escravizados fugidos, pagos por captura e autorizados por regimentos especiais a usar violência quase sem limites.", ["Muitos eram homens livres pobres, mestiços ou ex-escravizados."], [palmares], "government"),
    p("cristovao-barros", "Cristóvão de Barros", ["Cristóvão de Barros"], "Militar que comandou a conquista de Sergipe em 1590, derrotando os povos indígenas dos rios Real e Vaza-Barris e fundando São Cristóvão.", ["São Cristóvão foi a capital de Sergipe até 1855."], [bahia]),
    p("joao-amaro", "João Amaro Maciel Parente", ["João Amaro"], "Bandeirante paulista contratado na década de 1670 para a guerra contra os indígenas do sertão baiano, onde matou e escravizou milhares de pessoas.", ["Deu nome ao arraial de João Amaro, na Bahia."], [bahia]),
    p("aleixo-garcia", "Aleixo Garcia", ["Aleixo Garcia"], "Náufrago português que, por volta de 1524, atravessou o interior com guias guaranis pelo caminho do Peabiru e chegou às fronteiras do Império Inca.", ["Foi morto na volta, com a prata que levava."], [sertao]),
    p("pascoal-moreira", "Pascoal Moreira Cabral", ["Pascoal Moreira Cabral"], "Bandeirante que, em 1718–1719, encontrou ouro no rio Coxipó e fundou o arraial que deu origem a Cuiabá (MT).", ["A notícia desencadeou as monções, viagens fluviais de São Paulo a Cuiabá."], [sertao]),
    p("paiaguas", "Paiaguás e Guaicurus", ["Paiaguás", "Guaicurus"], "Povos do Pantanal e do rio Paraguai. Os Paiaguás eram canoeiros temidos e os Guaicurus, cavaleiros; ambos atacaram as monções que iam para Cuiabá.", ["Os Guaicurus ficaram conhecidos como 'índios cavaleiros'."], [sertao], "tribe"),
    p("rodrigo-cesar", "Rodrigo César de Meneses", ["Rodrigo César de Meneses"], "Primeiro governador da capitania de São Paulo após a separação de Minas (1721). Foi a Cuiabá em 1726 para organizar a cobrança do ouro.", ["Elevou o arraial de Cuiabá a vila em 1727."], [sertao], "government"),
    p("lourenco-almeida", "D. Lourenço de Almeida", ["Lourenço de Almeida"], "Primeiro governador da capitania de Minas Gerais (1721–1732), após a separação de São Paulo.", ["Em seu governo foram reconhecidos oficialmente os diamantes do Serro do Frio."], [minas], "government"),
    p("capitacao", "Imposto de capitação", ["capitação"], "Imposto cobrado por escravizado empregado na mineração, criado para substituir o quinto e reduzir o contrabando de ouro. Vigorou em Minas de 1735 a 1751.", ["Era pago mesmo quando a lavra não rendia nada."], [minas], "government"),
    p("distrito-diamantino", "Distrito Diamantino", ["diamantes do Serro do Frio", "Distrito Diamantino"], "Região do Tejuco (atual Diamantina, MG) onde foram encontrados diamantes nos anos 1720. A partir de 1740 a extração virou monopólio da Coroa, sob controle rígido.", ["O nome 'garimpeiro' vem dos que se escondiam nas grimpas das serras.", "O centro de Diamantina é Patrimônio Mundial da UNESCO."], [minas], "event"),
    p("joao-fernandes", "João Fernandes de Oliveira", ["João Fernandes de Oliveira"], "Contratador que arrematou o primeiro contrato de exploração de diamantes (1740). Seu filho homônimo, também contratador, viveu com Chica da Silva no Tejuco.", ["A família acumulou uma das maiores fortunas do império português."], [minas]),
    p("caldeira-brant", "Felisberto Caldeira Brant", ["Felisberto Caldeira Brant"], "Contratador dos diamantes acusado de desvios. Foi preso, enviado a Lisboa e morreu na prisão.", ["Seu caso mostra o rigor do monopólio da Coroa."], [minas]),
    p("eschwege", "Wilhelm Ludwig von Eschwege", ["Von Eschwege", "Eschwege"], "Geólogo alemão a serviço de Portugal no Brasil (1810–1821). Calculou a produção total de ouro do Brasil colonial e estudou as minas de Minas Gerais.", ["Calculou mais de 63 mil arrobas de ouro até 1820."], [minas]),
    p("vasco-coutinho", "Vasco Fernandes Coutinho", ["Vasco Fernandes Coutinho"], "Donatário da capitania do Espírito Santo (1534). Gastou sua fortuna em guerras contra os indígenas e morreu pobre.", ["Fundou Vila Velha, a primeira povoação capixaba."], [sul]),
    p("goitacazes", "Goitacazes", ["Goitacazes"], "Povo do norte fluminense e sul capixaba, famoso como corredor e nadador, que resistiu longamente à ocupação portuguesa.", ["Deram nome aos Campos dos Goitacazes (Campos, RJ)."], [sul], "tribe"),
    p("salvador-correia", "Salvador Correia de Sá e Benevides", ["Salvador Correia de Sá"], "Governador do Rio de Janeiro que, em 1648, comandou a expedição armada no Rio que retomou Luanda (Angola) dos holandeses.", ["A ação garantiu o tráfico de africanos escravizados para o Brasil."], [sul], "government"),
    p("dias-velho", "Francisco Dias Velho", ["Francisco Dias Velho"], "Bandeirante paulista que fundou uma povoação na ilha de Santa Catarina, origem de Florianópolis. Foi morto por piratas por volta de 1687.", ["Florianópolis se chamou Nossa Senhora do Desterro até 1894."], [sul]),
    p("brito-peixoto", "Domingos de Brito Peixoto", ["Domingos de Brito Peixoto"], "Bandeirante vicentino que fundou Laguna (SC), ponto de partida da ocupação portuguesa do extremo sul.", ["De Laguna saíram as expedições para achar um caminho por terra até Sacramento."], [sul]),
    p("acorianos", "Imigração açoriana", ["açorianos"], "Vinda de casais dos Açores e da Madeira, sobretudo entre 1748 e 1756, para povoar Santa Catarina e o Rio Grande do Sul.", ["Deixaram marcas na arquitetura, na renda de bilro e na festa do Divino."], [sul], "event"),
    p("silva-paes", "José da Silva Paes", ["José da Silva Paes"], "Brigadeiro e engenheiro militar que fundou em 1737 o presídio Jesus-Maria-José, na barra do Rio Grande, origem da cidade de Rio Grande (RS).", ["Também planejou as fortalezas da ilha de Santa Catarina."], [sul], "government"),
    p("gedeon-morris", "Gedeon Morris de Jonge", ["Gedeon Morris de Jonge", "Gedeon Morris"], "Holandês que conheceu de perto o Estado do Maranhão e sugeriu à Companhia das Índias Ocidentais conquistá-lo.", [], [amazonas]),
    p("berredo", "Bernardo Pereira de Berredo", ["Bernardo Pereira de Berredo"], "Governador do Maranhão (1718–1722) e autor dos Anais Históricos do Estado do Maranhão (1749).", [], [amazonas]),
    p("wallace", "Alfred Russel Wallace", ["Alfred Russel Wallace"], "Naturalista inglês (1823–1913) que viajou pelo Amazonas entre 1848 e 1852 e formulou, junto com Darwin, a teoria da seleção natural.", [], [amazonas]),
    p("barros-rego", "André de Barros Rego", ["André de Barros Rego"], "Líder pernambucano que prendeu o governador Mendonça Furtado em 1666.", [], [pernambuco]),
    p("capitao-do-mato", "Capitão do mato", ["capitães do mato", "capitão do mato"], "Caçador de escravizados fugidos, pago por captura, com amplos poderes dados pelas leis coloniais.", [], [palmares], "government"),
    p("vasco-cesar", "Vasco Fernandes César de Meneses", ["Vasco Fernandes César de Meneses"], "Vice-rei do Brasil (1720–1735), a partir de quem todo governador-geral passou a ter o título de vice-rei.", [], [bahia]),
    p("conde-assumar", "Conde de Assumar", ["conde de Assumar"], "D. Pedro de Almeida, governador de São Paulo e Minas (1717–1721), que reprimiu a Revolta de Vila Rica (1720).", [], [sertao]),
    p("moncoes", "Monções", ["monções"], "Expedições fluviais que, no século XVIII, levavam gente e mercadorias de São Paulo a Cuiabá pelos rios Tietê, Paraná e Paraguai.", [], [sertao], "event"),
    p("garimpeiros", "Garimpeiros", ["garimpeiros"], "Mineradores clandestinos de diamantes que fugiam dos fiscais pelas 'grimpas' das serras; daí o nome.", [], [minas], "event"),
    p("real-extracao", "Real Extração", ["Real Extração"], "Administração direta dos diamantes pela Coroa, criada por Pombal em 1771 no lugar dos contratos.", [], [minas], "government"),
  ];
}

function REPUBLICA_ENTITIES(): Entity[] {
  const proclamacao = { url: "https://placehold.co/600x400?text=Proclama%C3%A7%C3%A3o+da+Rep%C3%BAblica", caption: "“Proclamação da República” (1893), Henrique Bernardelli — o Marechal Deodoro da Fonseca à frente das tropas no Campo de Santana, em 15 de novembro de 1889. Acervo: Museu Histórico Nacional (RJ). Imagem provisória." };
  const canudos = { url: "https://placehold.co/600x400?text=Canudos+1897", caption: "Registros fotográficos das tropas federais e das ruínas do arraial de Canudos em 1897, por Flávio de Barros, durante a quarta expedição militar. Acervo: Museu da República (RJ) e Biblioteca Nacional. Imagem provisória." };
  const const1891 = { url: "https://placehold.co/600x400?text=Constitui%C3%A7%C3%A3o+de+1891", caption: "Manuscrito original da Constituição da República dos Estados Unidos do Brasil de 1891, marco jurídico do regime republicano e federativo. Acervo: Arquivo Histórico do Senado Federal (Brasília). Imagem provisória." };
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media: EntityMedia[], type: EntityType = "person"): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("floriano", "Marechal Floriano Peixoto", ["Floriano Peixoto", "Floriano"], "Militar alagoano, vice de Deodoro, assumiu a presidência em 1891 após a renúncia do titular e governou até 1894 sem convocar nova eleição. Reprimiu duramente a Revolta da Armada e a Revolução Federalista.", ["Apelidado de 'Marechal de Ferro' e 'Consolidador da República'."], [proclamacao], "government"),
    p("prudente-morais", "Prudente de Morais", ["Prudente de Morais"], "Advogado paulista e primeiro presidente civil do Brasil (1894–1898), eleito pelo voto direto. Seu governo enfrentou a Guerra de Canudos e sofreu um atentado em 1897.", ["Marca a passagem do poder dos militares para as oligarquias cafeeiras."], [canudos], "government"),
    p("campos-sales", "Campos Sales", ["Campos Sales"], "Cafeicultor paulista e presidente de 1898 a 1902. Renegociou a dívida externa (Funding Loan) e criou a Política dos Governadores, base da República Oligárquica.", ["Seu governo adotou forte política de corte de gastos e recolhimento de moeda."], [const1891], "government"),
    p("rui-barbosa", "Rui Barbosa", ["Rui Barbosa"], "Jurista e político baiano, ministro da Fazenda do Governo Provisório e principal redator da Constituição de 1891. Sua política de crédito fácil desencadeou o Encilhamento.", ["Representou o Brasil na Conferência de Haia (1907), onde ficou conhecido como 'Águia de Haia'."], [const1891]),
    p("antonio-conselheiro", "Antônio Conselheiro", ["Antônio Conselheiro"], "Antônio Vicente Mendes Maciel, pregador leigo cearense que percorreu o sertão nordestino e fundou o arraial de Belo Monte (Canudos), na Bahia, reunindo milhares de sertanejos pobres.", ["Morreu em setembro de 1897, pouco antes da destruição do arraial."], [canudos]),
    p("custodio-melo", "Custódio de Melo", ["Custódio de Melo"], "Almirante e ex-ministro da Marinha que liderou a Revolta da Armada contra Floriano Peixoto em 1893.", ["Depois de deixar a baía de Guanabara, tentou unir-se aos federalistas no Sul."], [proclamacao]),
    p("silveira-martins", "Gaspar Silveira Martins", ["Silveira Martins"], "Político gaúcho, liberal do Império e líder dos federalistas ('maragatos') contra o governo de Júlio de Castilhos no Rio Grande do Sul.", ["Defendia o parlamentarismo."], [proclamacao]),
    p("constituicao-1891", "Constituição de 1891", ["Constituição de 1891"], "Primeira Constituição republicana do Brasil, inspirada no modelo dos Estados Unidos: federalismo, presidencialismo, separação entre Igreja e Estado e voto aberto para homens alfabetizados.", ["Mulheres e analfabetos não podiam votar."], [const1891], "government"),
    p("encilhamento", "O Encilhamento", ["Encilhamento"], "Crise econômica de 1890–1891, causada pela emissão de moeda sem lastro e pela expansão do crédito para acelerar a industrialização, que gerou especulação, inflação e falências.", ["O nome vem do momento em que se encilhavam os cavalos antes das corridas — imagem das apostas na Bolsa."], [const1891], "event"),
    p("revolta-armada", "Revolta da Armada", ["Revolta da Armada"], "Levante da Marinha (1893–1894) na baía de Guanabara contra o governo autoritário de Floriano Peixoto.", ["Os navios rebeldes bombardearam a capital."], [proclamacao], "event"),
    p("revolucao-federalista", "Revolução Federalista", ["Revolução Federalista"], "Guerra civil (1893–1895) no Sul entre 'maragatos' federalistas e 'pica-paus' republicanos de Júlio de Castilhos, apoiados pelo governo federal.", ["Estima-se cerca de 10 mil mortos, muitos por degola."], [proclamacao], "event"),
    p("guerra-canudos", "Guerra de Canudos", ["Guerra de Canudos", "Canudos"], "Conflito (1896–1897) no sertão da Bahia entre o arraial de Antônio Conselheiro e o Exército republicano, que só venceu na quarta expedição.", ["Narrada por Euclides da Cunha em 'Os Sertões' (1902).", "Milhares de sertanejos foram mortos."], [canudos], "event"),
    p("politica-governadores", "Política dos Governadores", ["Política dos Governadores"], "Acordo criado por Campos Sales: o presidente apoiava as oligarquias estaduais e estas garantiam a eleição de deputados aliados ao governo federal.", ["Base da chamada política do café com leite."], [const1891], "government"),
    p("coronelismo", "Coronelismo", ["coronelismo", "Coronelismo"], "Sistema de poder local da Primeira República em que grandes proprietários — os 'coronéis' — controlavam os votos do interior por favores, dependência e violência.", ["Estudado por Victor Nunes Leal em 'Coronelismo, Enxada e Voto' (1949)."], [canudos], "government"),
  ];
}

function ANTIGA_ENTITIES(): Entity[] {
  const ph = (t: string, caption: string): EntityMedia => ({ url: `https://placehold.co/600x400?text=${encodeURIComponent(t)}`, caption: caption + " Imagem provisória." });
  const ur = ph("Estandarte de Ur", "Estandarte de Ur (c. 2600 a.C.), painel de madrepérola e lápis-lazúli com cenas de guerra e paz. Acervo: Museu Britânico (Londres).");
  const sargao = ph("Cabeça de Sargão", "Cabeça de bronze atribuída a Sargão da Acádia (c. 2300 a.C.), achada em Nínive. Acervo: Museu do Iraque (Bagdá).");
  const codigo = ph("Código de Hamurábi", "Estela de basalto do Código de Hamurábi (c. 1754 a.C.), com o rei diante do deus Shamash. Acervo: Museu do Louvre (Paris).");
  const ishtar = ph("Portão de Ishtar", "Portão de Ishtar da Babilônia, da época de Nabucodonosor II, em tijolos vitrificados azuis. Acervo: Museu de Pérgamo (Berlim).");
  const assur = ph("Leão de Assurbanipal", "Relevos da caçada ao leão do palácio de Assurbanipal em Nínive (c. 645 a.C.). Acervo: Museu Britânico (Londres).");
  const lamassu = ph("Lamassu de Khorsabad", "Lamassu (touro alado) do palácio de Sargão II em Khorsabad (c. 710 a.C.). Acervo: Museu do Louvre (Paris).");
  const hattusa = ph("Portão dos Leões de Hattusa", "Portão dos Leões de Hattusa, capital hitita (séc. XIV a.C.), Boğazkale, Turquia. Sítio do Patrimônio Mundial da UNESCO.");
  const kadesh = ph("Kadesh - Abu Simbel", "Relevo da Batalha de Kadesh no templo de Abu Simbel, encomendado por Ramsés II. Egito.");
  const narmer = ph("Paleta de Narmer", "Paleta de Narmer (c. 3100 a.C.), associada à unificação do Egito. Acervo: Museu Egípcio (Cairo).");
  const hatshepsut = ph("Hatshepsut", "Estátua sentada de Hatshepsut (c. 1479–1458 a.C.). Acervo: Metropolitan Museum of Art (Nova York).");
  const tut = ph("Máscara de Tutankhamon", "Máscara funerária de ouro de Tutankhamon (c. 1323 a.C.), descoberta por Howard Carter em 1922. Acervo: Grande Museu Egípcio (Gizé).");
  const ramses = ph("Medinet Habu", "Relevos do templo de Ramsés III em Medinet Habu, que mostram a guerra contra os Povos do Mar. Luxor, Egito.");
  const tiro = ph("Ruínas de Tiro", "Ruínas romanas e fenícias de Tiro, no atual Líbano. Sítio do Patrimônio Mundial da UNESCO.");
  const cartago = ph("Cartago", "Ruínas de Cartago, perto de Túnis (Tunísia). Sítio do Patrimônio Mundial da UNESCO.");
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media: EntityMedia[], type: EntityType = "person"): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("sargao-ii", "Sargão II", ["Sargão II"], "Rei da Assíria (722–705 a.C.) que mudou a capital para Nínive e conquistou Damasco e Israel, deportando 30 mil israelitas.", ["Construiu o palácio de Dur-Sharrukin (Khorsabad).", "A deportação deu origem à lenda das Dez Tribos Perdidas."], [lamassu], "government"),
    p("sargao-acadia", "Sargão da Acádia", ["Sargão, rei da Acádia", "Sargão I", "Sargão, o Grande"], "Rei da Acádia que, por volta de 2350 a.C., dominou todas as cidades sumérias e formou o primeiro grande império da região, da Síria ao golfo Pérsico.", ["Sua dinastia caiu por volta de 2200 a.C."], [sargao], "government"),
    p("ur", "Ur", ["Ur,", "de Ur "], "Cidade-Estado suméria, a maior por volta de 3000 a.C., com cerca de 40 mil habitantes. Seus reis restauraram o poder sumério depois de 2150 a.C., até o saque pelos elamitas por volta de 2000 a.C.", ["Segundo a Bíblia, terra de origem de Abraão."], [ur], "civilization"),
    p("hamurabi", "Hamurábi", ["Hammurabi", "Hamurábi", "Hamurabi"], "Rei da Babilônia (c. 1795–1750 a.C.) que unificou o Sul da Mesopotâmia e parte da Assíria e instituiu o mais famoso código de leis da Antiguidade.", ["Promoveu as ciências e a escolarização.", "O código tem 282 leis."], [codigo], "government"),
    p("nabucodonosor", "Nabucodonosor II", ["Nabucodonosor II"], "Rei caldeu da Babilônia (604–562 a.C.) que conquistou a Assíria e a Palestina, destruiu o Templo de Jerusalém e reconstruiu a capital.", ["A tradição lhe atribui os Jardins Suspensos."], [ishtar], "government"),
    p("assurbanipal", "Assurbanipal", ["Assurbanipal"], "Último grande rei assírio (668–627 a.C.), governou do golfo Pérsico ao Egito e criou em Nínive a primeira biblioteca organizada do Oriente Médio.", ["O Museu Britânico guarda 20.720 tabuletas dessa biblioteca.", "Entre elas está a Epopeia de Gilgamesh."], [assur], "government"),
    p("ninive", "Nínive", ["Nínive"], "Capital da Assíria desde Sargão II, às margens do Tigre, perto da atual Mossul (Iraque). Foi destruída em 612 a.C. por medos e caldeus.", [], [assur], "civilization"),
    p("hititas", "Hititas", ["hititas", "hitita"], "Povo guerreiro da Anatólia que formou uma das grandes potências da Era do Bronze, com capital em Hattusa, e rivalizou com Egito, Babilônia e Assíria.", ["Pioneiros na produção de ferro em larga escala."], [hattusa], "civilization"),
    p("hattusa", "Hattusa", ["Hattusa"], "Capital do Império Hitita, perto da atual Boğazkale (Turquia). Em 1906 ali se encontraram 10 mil tabuletas cuneiformes.", [], [hattusa], "civilization"),
    p("suppiluliuma", "Suppiluliuma I", ["Suppiluliuma"], "Grande rei hitita que, por volta de 1380 a.C., estendeu o império pela Síria quase até Canaã.", [], [hattusa], "government"),
    p("muwatalli", "Muwatalli II", ["Muwatalli"], "Rei hitita que enfrentou Ramsés II na Batalha de Kadesh, na disputa pela Síria.", [], [kadesh], "government"),
    p("kadesh", "Batalha de Kadesh", ["Batalha de Kadesh"], "Grande batalha de carros de guerra entre hititas e egípcios na Síria (c. 1300 a.C., hoje datada em 1274 a.C.).", ["Terminou sem vencedor claro, mas Ramsés II a celebrou como vitória.", "Anos depois, os dois impérios assinaram um dos primeiros tratados de paz conhecidos."], [kadesh], "event"),
    p("povos-mar", "Povos do Mar", ["Povos do Mar"], "Coalizão misteriosa de grupos vindos do Mediterrâneo oriental que, por volta de 1200 a.C., ajudou a derrubar o Império Hitita e atacou o Egito.", [], [ramses], "tribe"),
    p("menes", "Menés", ["Menés"], "Faraó que, segundo a tradição, unificou o Alto e o Baixo Egito (c. 3200–3100 a.C.). Muitos estudiosos o identificam com Narmer.", [], [narmer], "government"),
    p("hatshepsut", "Hatshepsut", ["Hatshepsut"], "Uma das poucas mulheres a governar o Egito como faraó (c. 1479–1458 a.C.), no Novo Império. Promoveu grandes obras e expedições comerciais.", ["Seu templo funerário fica em Deir el-Bahari."], [hatshepsut], "government"),
    p("tutankhamon", "Tutankhamon", ["Tutankhamon", "Tutancâmon"], "Rei-menino do Novo Império (c. 1332–1323 a.C.) que restaurou o culto aos deuses tradicionais após Akhenaton.", ["Sua tumba quase intacta foi descoberta em 1922 no vale dos Reis."], [tut], "government"),
    p("ramses-iii", "Ramsés III", ["Ramsés III"], "Considerado o último grande faraó (morreu c. 1070 a.C., segundo Burns). Repeliu os Povos do Mar; depois dele o Egito se dividiu em pequenos reinos.", [], [ramses], "government"),
    p("ramses-ii", "Ramsés II", ["Ramsés II"], "Faraó do Novo Império (c. 1279–1213 a.C.) que lutou contra os hititas em Kadesh e ergueu templos como Abu Simbel.", [], [kadesh], "government"),
    p("hicsos", "Hicsos", ["hicsos"], "Povo estrangeiro, provavelmente vindo da Palestina, que tomou o poder no Egito no fim do Médio Império e trouxe cavalos e carros de guerra.", [], [narmer], "tribe"),
    p("tiro", "Tiro", ["Tiro"], "Principal cidade fenícia, famosa pela púrpura. Foi saqueada por Alexandre, o Grande, em 332 a.C.", [], [tiro], "civilization"),
    p("cartago", "Cartago", ["Cartago"], "Colônia fenícia fundada em 814 a.C. na atual Tunísia, depois grande potência do Mediterrâneo ocidental e rival de Roma.", ["Destruída pelos romanos em 146 a.C."], [cartago], "civilization"),
  ];
}

function EXTREMO_ORIENTE_ENTITIES(): Entity[] {
  const ph = (t: string, caption: string): EntityMedia => ({ url: `https://placehold.co/600x400?text=${encodeURIComponent(t)}`, caption: caption + " Imagem provisória." });
  const rei = ph("Rei-Sacerdote", "Estátua do 'Rei-Sacerdote' de Mohenjo-Daro (c. 2000 a.C.), em pedra-sabão. Acervo: Museu Nacional do Paquistão (Karachi).");
  const mohenjo = ph("Mohenjo-Daro", "Ruínas de Mohenjo-Daro e o Grande Banho, província de Sindh (Paquistão). Sítio do Patrimônio Mundial da UNESCO.");
  const selo = ph("Selo do Indo", "Selo de pedra-sabão com unicórnio e sinais da escrita do Indo. Acervo: Museu Nacional de Nova Délhi.");
  const dholavira = ph("Dholavira", "Reservatórios e cidadela de Dholavira, Gujarat (Índia). Sítio do Patrimônio Mundial da UNESCO.");
  const rigveda = ph("Rigveda", "Manuscrito do Rigveda em sânscrito (devanágari, séc. XIX). Acervo: Instituto Bhandarkar (Pune), Memória do Mundo da UNESCO.");
  const osso = ph("Osso oracular", "Casco de tartaruga com inscrição oracular da dinastia Shang (c. 1200 a.C.). Acervo: Museu Nacional da China (Pequim).");
  const bronze = ph("Bronze Shang", "Vaso ritual de bronze (ding) da dinastia Shang. Acervo: Museu de Xangai.");
  const yinxu = ph("Yinxu - Anyang", "Sítio de Yinxu, última capital Shang, em Anyang (Henan). Sítio do Patrimônio Mundial da UNESCO.");
  const erlitou = ph("Erlitou", "Sítio de Erlitou (Henan), associado por parte dos arqueólogos à dinastia Xia.");
  const zhou = ph("Bronze Zhou", "Vaso de bronze com inscrição da dinastia Zhou Ocidental. Acervo: Museu de Baoji (Shaanxi).");
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media: EntityMedia[], type: EntityType): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("harappa", "Harappa", ["Harappa"], "Uma das maiores cidades da civilização do Vale do Indo, no atual Paquistão, com 30 a 40 mil habitantes. Deu nome à 'civilização harappiana'.", ["Foi o primeiro sítio da civilização do Indo a ser identificado, na década de 1920."], [selo], "civilization"),
    p("mohenjo-daro", "Mohenjo-Daro", ["Mohenjo-Daro"], "Grande cidade do Vale do Indo, no atual Paquistão, famosa pelas ruas em grade, pelas casas de tijolo cozido e pelos esgotos que corriam sob as ruas.", ["Quase todas as casas tinham vaso sanitário ligado ao esgoto.", "O 'Grande Banho' é uma das construções mais conhecidas."], [mohenjo, rei], "civilization"),
    p("dholavira", "Dholavira", ["Dholavira"], "Cidade do Vale do Indo no atual estado de Gujarat (Índia), conhecida pelos reservatórios de água escavados na rocha.", [], [dholavira], "civilization"),
    p("arianos", "Arianos (indo-arianos)", ["arianos"], "Povos da Ásia Central, falantes de uma forma antiga de sânscrito, que chegaram ao Norte da Índia por volta de 1500 a.C. Criavam cavalos e gado e viviam em tribos.", ["'Ariano' significava 'nobre'.", "Hoje o termo designa um grupo linguístico, não uma raça."], [rigveda], "tribe"),
    p("vedas", "Vedas", ["Vedas"], "Quatro livros sagrados escritos em sânscrito durante a Era Védica (c. 1500–800 a.C.), considerados os antecessores históricos do hinduísmo.", ["São o Rigveda, o Samaveda, o Yajurveda e o Atharvaveda."], [rigveda], "text"),
    p("rigveda", "Rigveda", ["Rigveda"], "O mais antigo dos Vedas: hinos aos deuses Indra, Agni e Surya. É a principal fonte sobre a vida dos arianos.", [], [rigveda], "text"),
    p("xia", "Dinastia Xia", ["Xia"], "Primeira dinastia chinesa citada pela tradição, que teria surgido por volta de 2100 a.C. no vale do rio Amarelo. Sua existência ainda é discutida.", ["Alguns arqueólogos a associam ao sítio de Erlitou."], [erlitou], "government"),
    p("shang", "Dinastia Shang", ["Shang"], "Dinastia chinesa (c. 1600–1046 a.C.; 1766 a.C. pela data tradicional) conhecida pelos bronzes, pelo jade e pelos ossos oraculares, origem da escrita chinesa.", ["O reino teria cerca de 650 mil km²."], [bronze, osso], "government"),
    p("anyang", "Anyang", ["Anyang"], "Cidade da província de Henan, na China, onde fica Yinxu, a última capital da dinastia Shang.", ["Ali foram achados milhares de ossos oraculares."], [yinxu], "civilization"),
    p("ossos-oraculares", "Ossos oraculares", ["ossos oraculares"], "Cascos de tartaruga e ossos de animais que os Shang aqueciam para prever o futuro. As rachaduras eram lidas e as perguntas e respostas eram gravadas neles.", ["São os registros mais antigos da escrita chinesa.", "Mais de 100 mil peças já foram encontradas."], [osso], "text"),
    p("zhou", "Dinastia Zhou", ["Zhou"], "Dinastia chinesa (c. 1046–256 a.C.), a mais longa da história do país. Criou a ideia do 'Mandato do Céu' e viu nascer o confucionismo e o taoísmo.", ["Em 771 a.C. a capital passou de Hao para Luoyang."], [zhou], "government"),
    p("luoyang", "Luoyang", ["Luoyang"], "Cidade às margens do rio Amarelo que se tornou capital dos Zhou em 771 a.C. Depois foi capital de várias outras dinastias.", [], [zhou], "civilization"),
    p("cinco-classicos", "Cinco Clássicos", ["Cinco Clássicos"], "Conjunto de obras reunidas na época Zhou (poesia, história, ritos, adivinhação e crônicas) que formam a base do ensino confucionista.", ["Incluem o Livro das Mutações (I Ching) e o Livro das Odes."], [zhou], "text"),
  ];
}

function EGEU_AMERICAS_ENTITIES(): Entity[] {
  const ph = (t: string, caption: string): EntityMedia => ({ url: `https://placehold.co/600x400?text=${encodeURIComponent(t)}`, caption: caption + " Imagem provisória." });
  const cnossos = ph("Palácio de Cnossos", "Ruínas restauradas do Palácio de Cnossos, perto de Heraklion (Creta).");
  const touro = ph("Afresco do Salto do Touro", "Afresco do salto sobre o touro, de Cnossos (c. 1450 a.C.). Acervo: Museu Arqueológico de Heraklion.");
  const lineara = ph("Linear A", "Tabuleta de argila com escrita Linear A, de Hagia Triada. Acervo: Museu Arqueológico de Heraklion.");
  const evans = ph("Arthur Evans", "Retrato de Sir Arthur Evans, por William Richmond (1907). Acervo: Museu Ashmolean (Oxford).");
  const thera = ph("Akrotiri - Santorini", "Sítio de Akrotiri, cidade soterrada pela erupção de Thera, Santorini (Grécia).");
  const agamenon = ph("Máscara de Agamenon", "Máscara funerária de ouro dita 'de Agamenon', dos túmulos de poço de Micenas (c. 1550 a.C.). Acervo: Museu Arqueológico Nacional (Atenas).");
  const leoes = ph("Porta dos Leões - Micenas", "Porta dos Leões de Micenas (c. 1250 a.C.), Peloponeso. Sítio do Patrimônio Mundial da UNESCO.");
  const linearb = ph("Linear B", "Tabuleta em Linear B do palácio de Pilos. Acervo: Museu Arqueológico Nacional (Atenas).");
  const troia = ph("Troia", "Muralhas de Troia (Hisarlik, Turquia). Sítio do Patrimônio Mundial da UNESCO.");
  const cabeca = ph("Cabeça olmeca", "Cabeça colossal olmeca nº 1 de San Lorenzo. Acervo: Museu de Antropologia de Xalapa (Veracruz, México).");
  const laventa = ph("La Venta", "Parque-Museu La Venta, Villahermosa (Tabasco, México), com esculturas trazidas do sítio olmeca.");
  const chavin = ph("Chavín de Huántar", "Templo de Chavín de Huántar, Áncash (Peru). Sítio do Patrimônio Mundial da UNESCO.");
  const lanzon = ph("Lanzón", "Monólito Lanzón, nas galerias de Chavín de Huántar (Peru).");
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media: EntityMedia[], type: EntityType): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("minoicos", "Minoicos", ["minoicos", "minoica"], "Civilização da ilha de Creta (c. 3000–1450 a.C.), a primeira da Europa. Rica pelo comércio marítimo, construiu grandes palácios e criou a escrita Linear A.", ["O nome vem do lendário rei Minos, dado por Arthur Evans."], [cnossos, touro], "civilization"),
    p("cnossos", "Cnossos", ["Cnossos"], "Maior palácio minoico, em Creta, descoberto em 1900 por Arthur Evans. É associado ao labirinto do Minotauro.", ["Parte do palácio foi reconstruída em concreto por Evans, o que ainda gera polêmica."], [cnossos, touro], "civilization"),
    p("arthur-evans", "Arthur Evans", ["Arthur Evans"], "Arqueólogo inglês (1851–1941) que escavou Cnossos a partir de 1900 e revelou ao mundo a civilização minoica.", ["Criou os nomes 'minoico', 'Linear A' e 'Linear B'."], [evans], "person"),
    p("minotauro", "Minotauro", ["Minotauro"], "Monstro da lenda grega, metade homem e metade touro, preso no labirinto do rei Minos em Creta e morto por Teseu.", ["O touro era sagrado para os minoicos."], [touro], "text"),
    p("linear-a", "Linear A", ["Linear A"], "Escrita de sinais silábicos dos minoicos, usada em Creta. Ainda não foi decifrada.", [], [lineara], "text"),
    p("thera", "Erupção de Thera", ["Thera"], "Enorme erupção vulcânica na ilha de Thera (Santorini), datada por Burns em c. 1500 a.C. e por estudos recentes em c. 1600 a.C. Provocou um maremoto que devastou o litoral de Creta.", ["Soterrou a cidade de Akrotiri, a 'Pompeia do Egeu'."], [thera], "disaster"),
    p("micenicos", "Micênicos (aqueus)", ["micênicos"], "Povo guerreiro e comerciante da Grécia continental (c. 1600–1120 a.C.), com cidades fortificadas como Micenas, Tirinto e Pilos.", ["Usavam a escrita Linear B, uma forma antiga de grego."], [leoes, agamenon], "civilization"),
    p("micenas", "Micenas", ["Micenas"], "Cidadela fortificada na planície de Argos que deu nome à civilização micênica. Famosa pela Porta dos Leões e pelos túmulos de poço.", ["A lenda a liga ao rei Agamenon."], [leoes, agamenon], "civilization"),
    p("pilos", "Pilos", ["Pilos"], "Cidade micênica no Peloponeso. Seu palácio guardava centenas de tabuletas em Linear B.", [], [linearb], "civilization"),
    p("linear-b", "Linear B", ["Linear B"], "Escrita dos micênicos, adaptada da Linear A para uma forma antiga de grego. Foi decifrada em 1952 por Michael Ventris.", ["Os textos citam Zeus, Poseidon e outros deuses gregos."], [linearb], "text"),
    p("troia", "Troia", ["Troia"], "Cidade na costa egeia da Anatólia (atual Turquia), cenário da guerra narrada por Homero na Ilíada.", ["Heinrich Schliemann escavou o sítio de Hisarlik a partir de 1870."], [troia], "civilization"),
    p("olmecas", "Olmecas", ["olmecas", "olmeca"], "Primeira civilização da Mesoamérica (c. 1500–400 a.C.), nas terras baixas do golfo do México. Criou cabeças colossais de pedra e um estilo artístico ligado ao jaguar.", ["Sua língua é desconhecida."], [cabeca], "civilization"),
    p("la-venta", "La Venta", ["La Venta"], "Grande sítio cerimonial olmeca, no atual estado de Tabasco (México), com pirâmide de terra e cabeças colossais. Durou até cerca de 400 a.C.", [], [laventa, cabeca], "civilization"),
    p("chavin", "Chavín de Huántar", ["Chavín de Huántar"], "Centro cerimonial nos Andes do Peru, sede da civilização chavín (c. 900–200 a.C.) e provável centro de peregrinação.", ["Ali foram achadas cerca de duzentas esculturas de pedra."], [chavin, lanzon], "civilization"),
  ];
}

function MUNDO_ANTIGO_ENTITIES(): Entity[] {
  const ph = (t: string, caption: string): EntityMedia => ({ url: `https://placehold.co/600x400?text=${encodeURIComponent(t)}`, caption: caption + " Imagem provisória." });
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media: EntityMedia[], type: EntityType): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("ciro", "Ciro II, o Grande", ["Ciro II", "Ciro, o Grande"], "Rei persa (559–530/529 a.C.) que fundou o Império Aquemênida, conquistou medos, Lídia e Babilônia e permitiu a volta dos judeus a Jerusalém.", ["O Cilindro de Ciro registra sua política de tolerância."], [ph("Cilindro de Ciro", "Cilindro de Ciro (c. 539 a.C.), em argila com escrita cuneiforme. Acervo: Museu Britânico (Londres).")], "government"),
    p("dario-i", "Dario I", ["Dario I ", "Dario I,"], "Rei persa (522–486 a.C.) que organizou o império em satrapias, criou impostos regulares, a moeda dárico e uma grande estrada de Susa à Anatólia.", ["Mandou construir Persépolis."], [ph("Persépolis", "Escadaria da Apadana de Persépolis, com relevos de povos tributários. Fars, Irã. Patrimônio Mundial da UNESCO.")], "government"),
    p("xerxes", "Xerxes I", ["Xerxes"], "Rei persa (486–465 a.C.), sucessor de Dario. Incendiou Atenas em 480 a.C., mas foi derrotado em Salamina no mesmo ano.", [], [ph("Portão de Xerxes", "Portão de Todas as Nações, de Xerxes, em Persépolis (Irã).")], "government"),
    p("maratona", "Batalha de Maratona", ["Batalha de Maratona"], "Vitória dos atenienses sobre o exército persa de Dario I em 490 a.C., na planície de Maratona.", ["A lenda do mensageiro que correu até Atenas deu nome à prova de corrida."], [ph("Planície de Maratona", "Túmulo (soros) dos atenienses mortos em Maratona, Ática (Grécia).")], "event"),
    p("zoroastrismo", "Zoroastrismo", ["zoroastrismo"], "Religião iraniana atribuída a Zaratustra, baseada na luta entre o bem (Ahura Mazda) e o mal. Influenciou judaísmo, cristianismo e islamismo.", ["Ainda é praticado por pequenas comunidades no Irã e na Índia (parses)."], [ph("Faravahar", "Símbolo Faravahar em relevo de Persépolis (Irã).")], "text"),
    p("partas", "Partas (dinastia arsácida)", ["partas"], "Povo do Nordeste do Irã que, a partir de 247 a.C., formou um império do Eufrates ao Indo, rival de Roma, até 224 d.C.", ["Famosos pelo 'disparo parta' dos arqueiros a cavalo."], [ph("Arqueiro parta", "Relevo de arqueiro a cavalo parta. Acervo: Museu Nacional do Irã (Teerã).")], "civilization"),
    p("carras", "Batalha de Carras", ["Batalha de Carras"], "Derrota romana diante dos partas em 53 a.C., perto da atual Harran (Turquia). Crasso morreu, e só cerca de 10 mil de 44 mil romanos escaparam.", [], [ph("Harran", "Ruínas de Harran, antiga Carras (Turquia).")], "event"),
    p("crasso", "Marco Licínio Crasso", ["Crasso"], "Político romano riquíssimo, membro do Primeiro Triunvirato com César e Pompeu. Morreu na derrota de Carras, em 53 a.C.", [], [ph("Busto de Crasso", "Busto atribuído a Crasso. Acervo: Museu do Louvre (Paris).")], "person"),
    p("ctesifonte", "Ctesifonte", ["Ctesifonte"], "Capital dos partas e depois dos sassânidas, às margens do Tigre, perto da atual Bagdá (Iraque).", ["O arco do palácio Taq Kasra ainda está de pé."], [ph("Taq Kasra", "Arco Taq Kasra, do palácio sassânida de Ctesifonte (Iraque).")], "civilization"),
    p("ardacher", "Ardacher I", ["Ardacher I"], "Senhor da guerra de Fars que derrubou os partas em 224 d.C. e fundou o Império Sassânida.", [], [ph("Relevo de Ardacher", "Relevo da investidura de Ardacher I em Naqsh-e Rostam (Irã).")], "government"),
    p("sapor-i", "Sapor I", ["Sapor I"], "Rei sassânida (240/242–272 d.C.) que venceu os romanos em Edessa (260) e capturou o imperador Valeriano.", [], [ph("Triunfo de Sapor", "Relevo do triunfo de Sapor I sobre Valeriano, Naqsh-e Rostam (Irã).")], "government"),
    p("valeriano", "Valeriano", ["Valeriano"], "Imperador romano (253–260) capturado pelos sassânidas na Batalha de Edessa. Foi o único imperador romano feito prisioneiro.", [], [ph("Triunfo de Sapor", "Relevo de Naqsh-e Rostam com Valeriano diante de Sapor I (Irã).")], "government"),
    p("cosroes-i", "Cosroés I", ["Cosroés I"], "Rei sassânida (531–579) que reforçou o poder central, reorganizou os impostos e protegeu sábios e filósofos.", [], [ph("Taça de Cosroés", "'Taça de Cosroés', ouro e cristal. Acervo: Biblioteca Nacional da França (Paris).")], "government"),
    p("davi", "Rei Davi", ["Davi ("], "Rei hebreu (c. 1006–962 a.C., segundo Burns) que venceu os filisteus, unificou as tribos e fez de Jerusalém a capital.", ["A Estela de Tel Dan cita a 'Casa de Davi'."], [ph("Estela de Tel Dan", "Estela de Tel Dan (séc. IX a.C.). Acervo: Museu de Israel (Jerusalém).")], "government"),
    p("hiram", "Hiram de Tiro", ["Hiram"], "Rei fenício de Tiro, aliado de Davi e Salomão, que forneceu cedro e artesãos para Jerusalém.", [], [ph("Tiro", "Ruínas de Tiro (Líbano). Patrimônio Mundial da UNESCO.")], "government"),
    p("abraao", "Abraão", ["Abraão"], "Patriarca bíblico, considerado ancestral comum de judeus, cristãos e muçulmanos. Sua existência histórica não é comprovada.", [], [ph("Abraão", "'Abraão e os três anjos', ícone bizantino. Acervo: Museu Bizantino (Atenas).")], "person"),
    p("filisteus", "Filisteus", ["filisteus"], "Um dos Povos do Mar, fixado no litoral sul de Canaã por volta de 1175 a.C. Deram nome à 'Palestina'.", [], [ph("Cerâmica filisteia", "Cerâmica filisteia de Ashdod. Acervo: Museu de Israel (Jerusalém).")], "tribe"),
    p("piye", "Piye", ["Piye"], "Rei de Cuche que conquistou o Egito por volta de 727–715 a.C. e iniciou a dinastia dos 'faraós negros'.", [], [ph("Estela de Piye", "Estela da vitória de Piye, de Gebel Barkal. Acervo: Museu Egípcio (Cairo).")], "government"),
    p("napata", "Napata", ["Napata"], "Primeira capital do novo Reino de Cuche, aos pés do monte sagrado Gebel Barkal (Sudão).", [], [ph("Gebel Barkal", "Gebel Barkal e o sítio de Napata (Sudão). Patrimônio Mundial da UNESCO.")], "civilization"),
    p("meroe", "Meroé", ["Meroé"], "Capital de Cuche a partir de c. 591 a.C., às margens do Nilo, famosa pelas pirâmides e pela fundição de ferro.", ["Tem mais de 200 pirâmides."], [ph("Pirâmides de Meroé", "Pirâmides de Meroé (Sudão). Patrimônio Mundial da UNESCO.")], "civilization"),
    p("axum", "Axum", ["Axum"], "Reino da atual Etiópia e Eritreia que dominou o comércio do mar Vermelho e destruiu Meroé por volta de 350 d.C.", ["Adotou o cristianismo no século IV."], [ph("Estelas de Axum", "Estelas de Axum (Etiópia). Patrimônio Mundial da UNESCO.")], "civilization"),
    p("anibal", "Aníbal", ["Aníbal"], "General cartaginês (247–183 a.C.) que cruzou os Alpes com elefantes e venceu os romanos em Canas, em 216 a.C.", ["É estudado até hoje em escolas militares."], [ph("Busto de Aníbal", "Busto atribuído a Aníbal. Acervo: Museu Arqueológico Nacional (Nápoles).")], "person"),
    p("canas", "Batalha de Canas", ["em Canas"], "Vitória de Aníbal sobre Roma em 216 a.C., no sul da Itália, com cerca de 60 mil romanos mortos. Exemplo clássico de cerco ao inimigo.", [], [ph("Canas", "Sítio da batalha de Canas, Apúlia (Itália).")], "event"),
    p("dido", "Dido", ["Dido"], "Rainha lendária que, fugindo de Tiro, teria fundado Cartago. Sua história é contada na Eneida, de Virgílio.", [], [ph("Dido", "'A morte de Dido', de Guercino (1631). Acervo: Galeria Spada (Roma).")], "person"),
    p("guerras-punicas", "Guerras Púnicas", ["Guerras Púnicas"], "Três guerras entre Roma e Cartago (264–146 a.C.) pelo controle do Mediterrâneo ocidental, terminadas com a destruição de Cartago.", [], [ph("Cartago", "Ruínas de Cartago (Tunísia). Patrimônio Mundial da UNESCO.")], "event"),
    p("filipe-ii", "Filipe II da Macedônia", ["Filipe II"], "Rei da Macedônia (359–336 a.C.) que reformou o exército e dominou a Grécia em Queroneia. Pai de Alexandre.", [], [ph("Túmulo de Filipe II", "Túmulos reais de Vergina (Aigai), Grécia. Patrimônio Mundial da UNESCO.")], "government"),
    p("alexandre", "Alexandre, o Grande", ["Alexandre, o Grande", "Alexandre III"], "Rei da Macedônia (336–323 a.C.), aluno de Aristóteles, que conquistou o Império Persa, o Egito e chegou à Índia, espalhando a cultura grega.", ["Morreu na Babilônia aos 32 anos."], [ph("Mosaico de Alexandre", "Mosaico de Alexandre na Batalha de Isso, de Pompeia. Acervo: Museu Arqueológico Nacional (Nápoles).")], "government"),
    p("isso", "Batalha de Isso", ["Batalha de Isso"], "Vitória de Alexandre sobre Dario III em 333 a.C., no sudeste da atual Turquia.", [], [ph("Mosaico de Alexandre", "Mosaico de Alexandre, de Pompeia. Acervo: Museu Arqueológico Nacional (Nápoles).")], "event"),
    p("alexandria", "Alexandria", ["Alexandria"], "Cidade fundada por Alexandre no Egito (332/331 a.C.), capital dos Ptolomeus, famosa pela Biblioteca e pelo Farol.", [], [ph("Alexandria", "Gravura do Farol de Alexandria, uma das Sete Maravilhas.")], "civilization"),
    p("ptolomeu", "Ptolomeu I", ["Ptolomeu"], "General de Alexandre que governou o Egito (323–285 a.C.) e fundou a dinastia ptolomaica, cuja última rainha foi Cleópatra.", [], [ph("Moeda de Ptolomeu", "Moeda com retrato de Ptolomeu I. Acervo: Museu Britânico (Londres).")], "government"),
    p("pericles", "Péricles", ["Péricles"], "Estadista ateniense (c. 495–429 a.C.) que liderou Atenas no auge da democracia e mandou construir o Partenon.", [], [ph("Busto de Péricles", "Busto de Péricles, cópia romana. Acervo: Museu Britânico (Londres).")], "person"),
    p("partenon", "Partenon", ["Partenon"], "Templo de Atena na Acrópole de Atenas (447–432 a.C.), símbolo da arquitetura clássica.", [], [ph("Partenon", "Partenon, Acrópole de Atenas. Patrimônio Mundial da UNESCO.")], "civilization"),
    p("pitagoras", "Pitágoras", ["Pitágoras"], "Filósofo e matemático grego (c. 570–495 a.C.) que via nos números o princípio de tudo.", [], [ph("Pitágoras", "Busto de Pitágoras, cópia romana. Acervo: Museus Capitolinos (Roma).")], "person"),
    p("etruscos", "Etruscos", ["etruscos"], "Povo da Etrúria (atual Toscana) que dominou a Itália central nos séculos VII e VI a.C. e influenciou profundamente Roma.", ["A língua etrusca não é indo-europeia."], [ph("Sarcófago dos Esposos", "Sarcófago dos Esposos, de Cerveteri (séc. VI a.C.). Acervo: Museu Nacional Etrusco (Roma).")], "civilization"),
    p("tarquinio", "Tarquínio, o Soberbo", ["Tarquínio"], "Último rei de Roma, de origem etrusca, expulso em 509 a.C., segundo a tradição, por sua tirania.", [], [ph("Tarquínio", "Gravura de Tarquínio, o Soberbo (séc. XVI).")], "government"),
    p("cumas", "Batalha de Cumas", ["Batalha de Cumas"], "Vitória naval de gregos de Siracusa e Cumas sobre a frota etrusca em 474 a.C., que marcou o início do declínio etrusco.", [], [ph("Elmo de Hierão", "Elmo etrusco dedicado por Hierão de Siracusa após Cumas. Acervo: Museu Britânico (Londres).")], "event"),
    p("julio-cesar", "Júlio César", ["Júlio César"], "General e político romano (100–44 a.C.) que conquistou a Gália, venceu a guerra civil e virou ditador vitalício. Foi assassinado por senadores.", [], [ph("Busto de César", "Busto de Júlio César (Túsculo). Acervo: Museu de Antiguidades (Turim).")], "person"),
    p("otaviano", "Otaviano Augusto", ["Otaviano", "Otávio"], "Filho adotivo de César, venceu Marco Antônio e Cleópatra em Áccio e foi o primeiro imperador romano (27 a.C.–14 d.C.).", [], [ph("Augusto de Prima Porta", "Estátua de Augusto de Prima Porta. Acervo: Museus Vaticanos.")], "government"),
    p("cleopatra", "Cleópatra VII", ["Cleópatra"], "Última rainha ptolomaica do Egito (51–30 a.C.), aliada de César e de Marco Antônio. Após Áccio, o Egito virou província romana.", [], [ph("Busto de Cleópatra", "Busto de Cleópatra VII. Acervo: Altes Museum (Berlim).")], "government"),
    p("trajano", "Trajano", ["Trajano"], "Imperador romano (98–117) sob o qual o império atingiu sua maior extensão.", [], [ph("Coluna de Trajano", "Coluna de Trajano (113 d.C.), Roma.")], "government"),
    p("adriano", "Adriano", ["Adriano"], "Imperador romano (117–138) que parou a expansão e construiu a Muralha de Adriano, no Norte da Britânia.", [], [ph("Muralha de Adriano", "Muralha de Adriano, Northumberland (Inglaterra). Patrimônio Mundial da UNESCO.")], "government"),
    p("constantino", "Constantino", ["Constantino "], "Imperador romano (306–337) que deu liberdade aos cristãos (313), reunificou o império e fundou Constantinopla.", [], [ph("Cabeça de Constantino", "Cabeça colossal de Constantino. Acervo: Museus Capitolinos (Roma).")], "government"),
    p("diocleciano", "Diocleciano", ["Diocleciano"], "Imperador romano (284–305) que criou a Tetrarquia, tabelou preços e promoveu a última grande perseguição aos cristãos.", [], [ph("Tetrarcas", "Grupo dos Tetrarcas, em pórfiro, Basílica de São Marcos (Veneza).")], "government"),
    p("odoacro", "Odoacro", ["Odoacro"], "Chefe germânico que, em 476, depôs Rômulo Augústulo, último imperador romano do Ocidente, e governou a Itália.", [], [ph("Moeda de Odoacro", "Moeda de Odoacro cunhada em Ravena. Acervo: Museu Britânico (Londres).")], "government"),
    p("jesus", "Jesus de Nazaré", ["Jesus"], "Pregador judeu da Galileia (c. 4 a.C.–30 d.C.), crucificado por ordem de Pôncio Pilatos. Os cristãos o veem como o Messias, o Cristo.", ["É citado também por historiadores não cristãos, como Flávio Josefo e Tácito."], [ph("Catacumbas", "Pintura do Bom Pastor nas catacumbas de Priscila (séc. III), Roma.")], "person"),
    p("paulo", "Paulo de Tarso", ["Paulo de Tarso"], "Judeu da Ásia Menor, fabricante de tendas, que se converteu e espalhou o cristianismo entre os não judeus. Morreu em Roma por volta de 64–67.", [], [ph("São Paulo", "Afresco de São Paulo nas catacumbas de Santa Tecla (séc. IV), Roma.")], "person"),
    p("pilatos", "Pôncio Pilatos", ["Pôncio Pilatos"], "Governador romano da Judeia (26–36 d.C.) que ordenou a crucificação de Jesus.", ["A 'Pedra de Pilatos', achada em Cesareia em 1961, confirma seu cargo."], [ph("Pedra de Pilatos", "Pedra de Pilatos, de Cesareia Marítima. Acervo: Museu de Israel (Jerusalém).")], "government"),
    p("sinedrio", "Sinédrio", ["Sinédrio"], "Mais alto conselho e tribunal judaico de Jerusalém, formado por sacerdotes e sábios.", [], [ph("Jerusalém", "Maquete de Jerusalém no tempo do Segundo Templo. Museu de Israel (Jerusalém).")], "government"),
    p("celtas", "Celtas", ["celtas"], "Povos indo-europeus da Idade do Ferro que ocuparam grande parte da Europa entre c. 700 a.C. e a conquista romana.", ["Gauleses, gálatas e bretões eram celtas."], [ph("Caldeirão de Gundestrup", "Caldeirão de Gundestrup, prata (séc. II–I a.C.). Acervo: Museu Nacional da Dinamarca (Copenhague).")], "civilization"),
    p("hallstatt", "Hallstatt", ["Hallstatt"], "Vila da Áustria onde foram achados túmulos celtas de c. 700 a.C., que deram nome à primeira fase da cultura celta.", [], [ph("Hallstatt", "Hallstatt e o lago, Alta Áustria. Patrimônio Mundial da UNESCO.")], "civilization"),
    p("la-tene", "Cultura La Tène", ["La Tène"], "Fase da cultura celta (c. 450–50 a.C.), batizada a partir de um sítio na Suíça, com arte de espirais e animais estilizados.", [], [ph("Escudo de Battersea", "Escudo de Battersea, estilo La Tène. Acervo: Museu Britânico (Londres).")], "civilization"),
    p("druidas", "Druidas", ["druidas"], "Sacerdotes, juízes e sábios dos celtas, que guardavam o conhecimento pela tradição oral.", [], [ph("Druidas", "Gravura romântica de druidas (séc. XIX).")], "tribe"),
    p("qin-shi-huang", "Qin Shi Huang", ["Qin Shi Huang"], "Primeiro imperador da China (221–210 a.C.), que unificou escrita, moedas e medidas e iniciou a Grande Muralha.", [], [ph("Exército de Terracota", "Exército de Terracota, Xi'an (China). Patrimônio Mundial da UNESCO.")], "government"),
    p("terracota", "Exército de Terracota", ["Exército de Terracota"], "Cerca de 8 mil estátuas de soldados em tamanho natural enterradas junto ao túmulo de Qin Shi Huang, descobertas em 1974.", ["Cada soldado tem rosto diferente."], [ph("Exército de Terracota", "Fossa 1 do Exército de Terracota, Xi'an (China).")], "civilization"),
    p("han", "Dinastia Han", ["dinastia Han"], "Dinastia chinesa (206 a.C.–220 d.C.) que consolidou o império, adotou o confucionismo e abriu a Rota da Seda.", ["Inventou o papel."], [ph("Cavalo voador de Gansu", "Cavalo voador de bronze (dinastia Han). Acervo: Museu de Gansu (Lanzhou).")], "government"),
    p("confucio", "Confúcio", ["Confúcio"], "Filósofo chinês (c. 551–479 a.C.) que pregou a virtude, o respeito à família e à hierarquia e a educação como caminho.", [], [ph("Templo de Confúcio", "Templo de Confúcio em Qufu (China). Patrimônio Mundial da UNESCO.")], "person"),
    p("rota-seda", "Rota da Seda", ["Rota da Seda"], "Rede de caminhos de cerca de 6.500 km entre a China e o Mediterrâneo, por onde passavam seda, especiarias, ideias e religiões.", [], [ph("Rota da Seda", "Caravançará na Rota da Seda, Ásia Central.")], "event"),
    p("buda", "Sidarta Gautama, o Buda", ["Sidarta Gautama"], "Príncipe do Norte da Índia que renunciou às riquezas e, após a Iluminação, fundou o budismo. 'Buda' significa 'o Iluminado'.", [], [ph("Buda de Sarnath", "Buda pregando, de Sarnath (séc. V). Acervo: Museu Arqueológico de Sarnath (Índia).")], "person"),
    p("asoka", "Asoka", ["Asoka"], "Imperador Maurya (c. 268–232 a.C.) que, após a guerra de Kalinga, adotou o budismo e o espalhou pela Ásia.", ["O leão de seu pilar é hoje símbolo da Índia."], [ph("Capitel de Sarnath", "Capitel dos leões de Asoka, de Sarnath. Acervo: Museu de Sarnath (Índia).")], "government"),
    p("chandragupta", "Chandragupta Maurya", ["Chandragupta Maurya"], "Fundador do Império Maurya (c. 321 a.C.), que venceu Seleuco e unificou boa parte da Índia.", [], [ph("Pataliputra", "Ruínas de Pataliputra, capital Maurya, Patna (Índia).")], "government"),
    p("gupta", "Império Gupta", ["Império Gupta", "reis gupta"], "Império indiano (c. 320–550 d.C.), a 'Era de Ouro da Índia', com avanços na arte, na literatura e na matemática.", [], [ph("Grutas de Ajanta", "Pinturas das grutas de Ajanta (época gupta), Maharashtra (Índia).")], "government"),
    p("mahabharata", "Mahabharata", ["Mahabharata"], "Epopeia indiana em sânscrito, uma das mais longas do mundo, que inclui o Bhagavad Gita.", [], [ph("Mahabharata", "Manuscrito ilustrado do Mahabharata (séc. XVIII).")], "text"),
    p("paracas", "Paracas", ["paracas"], "Cultura do litoral sul do Peru famosa pelos mantos bordados e pelas múmias enterradas em túmulos de poço.", [], [ph("Manto de Paracas", "Manto bordado de Paracas. Acervo: Museu Nacional de Arqueologia (Lima).")], "civilization"),
    p("moche", "Moches", ["moche"], "Civilização da costa norte do Peru (c. 100–800 d.C.), famosa pela cerâmica, pelo ouro do Senhor de Sipán e pelas huacas.", [], [ph("Senhor de Sipán", "Tesouro do Senhor de Sipán. Museu Tumbas Reais de Sipán (Lambayeque, Peru).")], "civilization"),
    p("huaca-sol", "Huaca del Sol", ["Huaca del Sol"], "Pirâmide de adobe moche no vale de Moche (Peru), com cerca de 40 metros e milhões de tijolos.", [], [ph("Huaca del Sol", "Huaca del Sol, Trujillo (Peru).")], "civilization"),
    p("adena", "Cultura adena", ["adena"], "Povos do vale do Ohio (c. 500 a.C.–100 d.C.) que cultivavam plantas locais e erguiam montes funerários.", [], [ph("Monte da Serpente", "Monte da Serpente, Ohio (EUA).")], "civilization"),
    p("monte-serpente", "Monte da Serpente", ["Monte da Serpente"], "Monte de terra em forma de serpente com mais de 400 m, no sul de Ohio. Sua autoria (adena ou cultura posterior) ainda é debatida.", [], [ph("Monte da Serpente", "Vista aérea do Monte da Serpente, Ohio (EUA).")], "civilization"),
    p("monte-alban", "Monte Albán", ["Monte Albán"], "Cidade zapoteca no alto de uma colina de Oaxaca (México), fundada por volta de 500 a.C. e abandonada por volta de 750 d.C.", [], [ph("Monte Albán", "Grande Praça de Monte Albán, Oaxaca (México). Patrimônio Mundial da UNESCO.")], "civilization"),
  ];
}

function IDADE_MEDIA_ENTITIES(): Entity[] {
  const ph = (t: string, caption: string): EntityMedia => ({ url: `https://placehold.co/600x400?text=${encodeURIComponent(t)}`, caption: caption + " Imagem provisória." });
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media: EntityMedia[], type: EntityType): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("atila", "Átila", ["Átila"], "Rei dos hunos (c. 434–453) que devastou os Bálcãs, a Gália e a Itália. Morreu em 453, e seu império logo se desfez.", ["Foi detido na Batalha dos Campos Cataláunicos (451)."], [ph("Átila", "'Átila e suas hordas devastam a Itália', afresco de Delacroix (1847). Palácio Bourbon (Paris).")], "government"),
    p("lombardos", "Lombardos", ["lombardos"], "Povo germânico que invadiu a Itália em 568 e formou um reino até a conquista franca de 773–774. Deu nome à Lombardia.", [], [ph("Coroa de Ferro", "Coroa de Ferro dos lombardos. Catedral de Monza (Itália).")], "tribe"),
    p("clovis", "Clóvis", ["Clóvis"], "Rei dos francos (481–511) que unificou as tribos, converteu-se ao catolicismo e dominou a maior parte da Gália.", ["Foi batizado em Reims, onde depois se coroavam os reis franceses."], [ph("Batismo de Clóvis", "'O batismo de Clóvis', do Mestre de Saint Gilles (c. 1500). Galeria Nacional de Arte (Washington).")], "government"),
    p("carlos-martel", "Carlos Martel", ["Carlos Martel"], "Mordomo do Paço franco (c. 688–741) que venceu os árabes em Poitiers (732). Avô de Carlos Magno.", ["'Martel' significa 'martelo'."], [ph("Batalha de Poitiers", "'A Batalha de Poitiers', de Charles de Steuben (1837). Palácio de Versalhes.")], "person"),
    p("poitiers", "Batalha de Poitiers", ["Batalha de Poitiers", "Poitiers ("], "Vitória dos francos de Carlos Martel sobre um exército árabe vindo da Espanha, em 732, no centro-oeste da França.", ["Historiadores discutem se foi uma invasão ou uma grande incursão."], [ph("Batalha de Poitiers", "'A Batalha de Poitiers', de Charles de Steuben (1837). Palácio de Versalhes.")], "event"),
    p("carlos-magno", "Carlos Magno", ["Carlos Magno"], "Rei dos francos (768–814) coroado imperador pelo papa no Natal de 800. Ampliou o império e promoveu o Renascimento Carolíngio.", ["Sua capital era Aachen (Aix-la-Chapelle)."], [ph("Busto de Carlos Magno", "Busto-relicário de Carlos Magno (séc. XIV). Tesouro da Catedral de Aachen (Alemanha).")], "government"),
    p("ávaros", "Ávaros", ["ávaros"], "Povo nômade das estepes que dominou a planície húngara e foi destruído por Carlos Magno no fim do século VIII.", [], [ph("Tesouro ávaro", "Peças de ouro do tesouro de Nagyszentmiklós. Museu de História da Arte (Viena).")], "tribe"),
    p("vikings", "Vikings", ["vikings"], "Navegadores, piratas, mercadores e colonos escandinavos que, entre os séculos VIII e XI, atacaram e colonizaram de Dublin a Kiev e chegaram à América.", ["Os capacetes com chifres são invenção do século XIX."], [ph("Navio de Oseberg", "Navio de Oseberg (séc. IX). Museu dos Navios Vikings (Oslo).")], "tribe"),
    p("alfredo", "Alfredo, o Grande", ["Alfredo, o Grande"], "Rei de Wessex (871–899) que resistiu aos vikings e lançou as bases do reino da Inglaterra.", [], [ph("Joia de Alfredo", "Joia de Alfredo, ouro e esmalte (séc. IX). Museu Ashmolean (Oxford).")], "government"),
    p("canuto", "Canuto, o Grande", ["Canuto"], "Rei dinamarquês que governou a Inglaterra (1016–1035), a Dinamarca e a Noruega, num 'império do mar do Norte'.", [], [ph("Canuto", "Canuto e a rainha Ema no Liber Vitae de Winchester (1031). Biblioteca Britânica (Londres).")], "government"),
    p("danelaw", "Danelaw", ["Danelaw"], "Região do Norte e Leste da Inglaterra onde vigoravam as leis dos colonos dinamarqueses nos séculos IX e X.", [], [ph("Danelaw", "Mapa da Inglaterra c. 878 com o Danelaw.")], "government"),
    p("normandos", "Normandos", ["normandos"], "Descendentes dos vikings fixados na Normandia (911), que se misturaram aos francos e depois conquistaram a Inglaterra (1066) e o sul da Itália.", [], [ph("Tapeçaria de Bayeux", "Tapeçaria de Bayeux (séc. XI). Museu da Tapeçaria (Bayeux).")], "tribe"),
    p("magiares", "Magiares", ["magiares"], "Povo nômade vindo da região do Volga que se fixou na Hungria no século IX e fundou o Reino da Hungria.", [], [ph("Chegada dos húngaros", "Panorama 'A chegada dos húngaros', de Feszty Árpád (1894). Ópusztaszer (Hungria).")], "tribe"),
    p("oto-i", "Oto I", ["Oto I"], "Rei da Germânia (936–973) que venceu os magiares em Lechfeld (955) e foi coroado imperador em 962.", [], [ph("Oto I", "Estátua de Oto I e Edite. Catedral de Magdeburgo (Alemanha).")], "government"),
    p("lechfeld", "Batalha de Lechfeld", ["Batalha de Lechfeld"], "Vitória de Oto I sobre os magiares em 955, perto de Augsburgo (Alemanha), que encerrou suas incursões.", [], [ph("Lechfeld", "Iluminura da Batalha de Lechfeld, Crônica de Sigmund Meisterlin (1457).")], "event"),
    p("eslavos", "Eslavos", ["eslavos"], "Grande conjunto de povos de línguas eslavas que ocupou a Europa Central e Oriental a partir dos séculos V e VI.", ["Hoje incluem russos, poloneses, tchecos, sérvios, búlgaros e outros."], [ph("Eslavos", "'A epopeia eslava', de Alfons Mucha (1910–1928). Praga.")], "tribe"),
    p("cirilo-metodio", "Cirilo e Metódio", ["Cirilo e Metódio", "São Cirilo"], "Irmãos missionários de Tessalônica que evangelizaram os eslavos no século IX e criaram o alfabeto glagolítico.", ["São padroeiros da Europa."], [ph("Cirilo e Metódio", "Ícone de Cirilo e Metódio. Mosteiro de Rila (Bulgária).")], "person"),
    p("vladimir", "Vladimir de Kiev", ["Vladimir"], "Príncipe do Rus de Kiev (980–1015) que adotou o cristianismo ortodoxo por volta de 988 e batizou seu povo.", [], [ph("Batismo de Kiev", "'O batismo de Kiev', de Viktor Vasnetsov (séc. XIX). Catedral de São Vladimir (Kiev).")], "government"),
    p("bento", "São Bento de Núrsia", ["Bento de Núrsia"], "Monge italiano (c. 480–547) que fundou Monte Cassino e escreveu a Regra de São Bento, base do monaquismo ocidental.", ["Lema beneditino: 'ora et labora' (reza e trabalha)."], [ph("São Bento", "São Bento, afresco de Fra Angelico. Convento de São Marcos (Florença).")], "person"),
    p("patricio", "São Patrício", ["São Patrício"], "Missionário britânico do século V que difundiu o cristianismo na Irlanda; hoje é o padroeiro do país.", [], [ph("São Patrício", "Vitral de São Patrício. Catedral de São Patrício (Dublin).")], "person"),
    p("justiniano", "Justiniano I", ["Justiniano I", "Justiniano ("], "Imperador bizantino (527–565) que reconquistou parte do Ocidente, compilou o direito romano e reconstruiu Santa Sofia.", [], [ph("Mosaico de Justiniano", "Mosaico de Justiniano e sua corte (c. 547). Basílica de São Vital (Ravena).")], "government"),
    p("teodora", "Teodora", ["Teodora"], "Imperatriz bizantina, esposa de Justiniano, que o convenceu a resistir na Revolta de Nika (532).", [], [ph("Mosaico de Teodora", "Mosaico de Teodora (c. 547). Basílica de São Vital (Ravena).")], "government"),
    p("santa-sofia", "Santa Sofia", ["Santa Sofia"], "Grande basílica de Constantinopla reconstruída por Justiniano (532–537), com uma cúpula de 31 metros. Depois virou mesquita e museu.", [], [ph("Santa Sofia", "Hagia Sophia, Istambul. Patrimônio Mundial da UNESCO.")], "civilization"),
    p("grande-cisma", "Grande Cisma do Oriente", ["Grande Cisma", "Cisma Ocidente-Oriente"], "Separação, em 1054, entre a Igreja de Roma (católica) e a de Constantinopla (ortodoxa), com excomunhões mútuas revogadas em 1965.", [], [ph("Cerulário", "Miguel Cerulário em iluminura da Crônica de Escilitzes (séc. XII). Biblioteca Nacional da Espanha.")], "event"),
    p("maome", "Maomé", ["Maomé, mercador"], "Profeta do islamismo (c. 570–632), mercador de Meca. Fugiu para Medina em 622 (Hégira) e, ao morrer, a Arábia era quase toda muçulmana.", ["A tradição islâmica evita representá-lo em imagens."], [ph("Mesquita do Profeta", "Mesquita do Profeta, em Medina, onde fica seu túmulo.")], "person"),
    p("hegira", "Hégira", ["Hégira"], "Migração de Maomé de Meca para Medina, em 622, que marca o ano 1 do calendário islâmico.", [], [ph("Medina", "Vista de Medina, na Arábia Saudita.")], "event"),
    p("alcorao", "Alcorão", ["Alcorão"], "Livro sagrado do islã, com as revelações recebidas por Maomé, reunido por escrito após sua morte.", [], [ph("Manuscrito do Alcorão", "Folha do Alcorão de Birmingham (séc. VII). Universidade de Birmingham.")], "text"),
    p("abu-bakr", "Abu Bakr", ["Abu Bakr"], "Primeiro califa (632–634), sogro e companheiro de Maomé, que unificou a Arábia e iniciou a expansão islâmica.", [], [ph("Caligrafia de Abu Bakr", "Nome de Abu Bakr em caligrafia na Hagia Sophia (Istambul).")], "government"),
    p("abassidas", "Califado Abássida", ["abássidas"], "Dinastia de califas (750–1258) descendente de Abbas, tio de Maomé, que governou de Bagdá a era dourada do islã.", [], [ph("Bagdá", "Planta da cidade redonda de Bagdá (séc. VIII), reconstituição.")], "government"),
    p("bagda", "Bagdá", ["Bagdá"], "Capital abássida fundada em 762 às margens do Tigre, uma das maiores cidades do mundo medieval.", ["Foi destruída pelos mongóis em 1258."], [ph("Bagdá", "Reconstituição da cidade redonda de Bagdá.")], "civilization"),
    p("harun", "Harun al-Rashid", ["Harun al-Rashid"], "Quinto califa abássida (786–809), cuja corte em Bagdá inspirou As Mil e Uma Noites.", ["Trocou embaixadas com Carlos Magno."], [ph("Harun al-Rashid", "Harun al-Rashid em miniatura persa (séc. XVI).")], "government"),
    p("mil-e-uma-noites", "As Mil e Uma Noites", ["As Mil e Uma Noites"], "Coletânea de contos árabes, persas e indianos narrados por Sherazade, ambientados em grande parte na Bagdá abássida.", ["Aladim e Ali Babá foram acrescentados por tradutores europeus."], [ph("Mil e Uma Noites", "Manuscrito árabe das Mil e Uma Noites (séc. XIV). Biblioteca Nacional da França.")], "text"),
    p("al-mamun", "Al-Mamun", ["al-Mamun"], "Califa abássida (813–833) que patrocinou a Casa da Sabedoria, observatórios e a tradução de obras gregas.", [], [ph("Casa da Sabedoria", "Estudiosos numa biblioteca abássida, Maqamat de al-Hariri (1237). BnF (Paris).")], "government"),
    p("fatimidas", "Califado Fatímida", ["fatímidas", "fatímida"], "Califado xiita (909–1171) fundado na Tunísia, que conquistou o Egito e fundou o Cairo.", [], [ph("Al-Azhar", "Mesquita de Al-Azhar, Cairo (Egito).")], "government"),
    p("al-azhar", "Al-Azhar", ["Al-Azhar"], "Mesquita do Cairo fundada pelos fatímidas em 970, que virou uma das universidades mais antigas do mundo.", [], [ph("Al-Azhar", "Pátio da Mesquita de Al-Azhar, Cairo.")], "civilization"),
    p("saladino", "Saladino", ["Saladino"], "Sultão curdo (1137–1193) que encerrou o califado fatímida, fundou a dinastia aiúbida e retomou Jerusalém dos cruzados em 1187.", [], [ph("Saladino", "Estátua de Saladino diante da Cidadela de Damasco (Síria).")], "government"),
    p("gana", "Império de Gana", ["Império de Gana"], "Império da África Ocidental (c. 300–1100), nas terras dos atuais Mali e Mauritânia, que controlava o comércio de ouro e sal.", ["A capital era Koumbi Saleh."], [ph("Koumbi Saleh", "Ruínas de Koumbi Saleh (Mauritânia).")], "civilization"),
    p("bantos", "Povos bantos", ["banto"], "Centenas de povos africanos que falam línguas do grupo banto, espalhadas do oeste ao sul e ao leste da África.", ["Muitos africanos trazidos ao Brasil falavam línguas bantas."], [ph("Expansão banto", "Mapa da expansão banto.")], "tribe"),
    p("suaili", "Suaíli", ["suaíli"], "Língua e cultura da costa oriental da África, de base banto com muitas palavras árabes, ligada ao comércio do oceano Índico.", [], [ph("Kilwa Kisiwani", "Ruínas de Kilwa Kisiwani (Tanzânia). Patrimônio Mundial da UNESCO.")], "tribe"),
    p("tang", "Dinastia Tang", ["dinastia Tang"], "Dinastia chinesa (618–907) de grande prosperidade, com capital em Changan, famosa pela poesia, pela porcelana e pela impressão.", [], [ph("Cavalo Tang", "Cavalo de cerâmica sancai (dinastia Tang). Museu de Xangai.")], "government"),
    p("changan", "Changan", ["Changan"], "Capital Tang (atual Xi'an), com cerca de 1 milhão de habitantes, ponto final da Rota da Seda.", [], [ph("Pagode do Grande Ganso", "Pagode do Grande Ganso Selvagem, Xi'an (China).")], "civilization"),
    p("shotoku", "Príncipe Shotoku", ["Shotoku"], "Regente japonês (574–622) que fortaleceu o budismo e criou um governo centralizado inspirado na China.", [], [ph("Horyu-ji", "Templo Horyu-ji, fundado por Shotoku. Nara (Japão). Patrimônio Mundial da UNESCO.")], "government"),
    p("taika", "Reformas Taika", ["Taika"], "Reformas iniciadas em 645 que organizaram o Estado japonês em moldes chineses, com terras e funcionários sob a corte.", [], [ph("Nara", "Palácio Heijo reconstruído, Nara (Japão).")], "event"),
    p("xintoismo", "Xintoísmo", ["xintoísmo"], "Religião tradicional do Japão, baseada no culto à natureza, aos espíritos (kami) e aos ancestrais.", [], [ph("Santuário de Ise", "Santuário de Ise, dedicado a Amaterasu (Japão).")], "text"),
    p("fujiwara", "Clã Fujiwara", ["Fujiwara"], "Família aristocrática que dominou a corte japonesa como regentes durante o período Heian.", [], [ph("Byodo-in", "Templo Byodo-in, construído pelos Fujiwara. Uji (Japão).")], "government"),
    p("mahmud", "Mahmud de Ghazni", ["Mahmud"], "Sultão gaznávida (998–1030) que conquistou a Pérsia oriental e fez campanhas no Norte da Índia, levando o islã à região.", [], [ph("Minarete de Ghazni", "Minarete de Ghazni (séc. XII), Afeganistão.")], "government"),
    p("teotihuacan", "Teotihuacán", ["Teotihuacán"], "Grande cidade do México central (auge 250–650), com cerca de 150 mil habitantes, as Pirâmides do Sol e da Lua e a Avenida dos Mortos.", ["Os astecas lhe deram o nome de 'Cidade dos Deuses'."], [ph("Teotihuacán", "Avenida dos Mortos e Pirâmide do Sol, Teotihuacán (México). Patrimônio Mundial da UNESCO.")], "civilization"),
    p("piramide-sol", "Pirâmide do Sol", ["Pirâmide do Sol"], "Maior pirâmide de Teotihuacán, com cerca de 225 m de lado e 65 m de altura.", [], [ph("Pirâmide do Sol", "Pirâmide do Sol, Teotihuacán (México).")], "civilization"),
    p("tiahuanaco", "Tiahuanaco", ["Tiahuanaco"], "Centro cerimonial e cidade perto do lago Titicaca (Bolívia), famoso pela Porta do Sol.", [], [ph("Porta do Sol", "Porta do Sol, Tiwanaku (Bolívia). Patrimônio Mundial da UNESCO.")], "civilization"),
    p("huari", "Huari (Wari)", ["Huari"], "Capital de um império andino perto de Ayacucho (Peru), no auge entre os séculos VII e IX.", [], [ph("Huari", "Ruínas de Huari, Ayacucho (Peru).")], "civilization"),
    p("tikal", "Tikal", ["Tikal"], "Uma das maiores cidades maias, na floresta do Petén (Guatemala), com templos-pirâmide de mais de 60 m.", [], [ph("Tikal", "Templo do Grande Jaguar, Tikal (Guatemala). Patrimônio Mundial da UNESCO.")], "civilization"),
    p("codices-maias", "Códices maias", ["códices"], "Livros maias pintados em papel de casca de árvore. Só quatro sobreviveram, entre eles o Códice de Dresden.", [], [ph("Códice de Dresden", "Códice de Dresden. Biblioteca Estadual da Saxônia (Dresden).")], "text"),
    p("quetzalcoatl", "Quetzalcoatl", ["Quetzalcoatl"], "A 'Serpente Emplumada', divindade cultuada em toda a Mesoamérica, de Teotihuacán aos astecas.", [], [ph("Templo de Quetzalcoatl", "Templo da Serpente Emplumada, Teotihuacán (México).")], "text"),
    p("tollan", "Tollan (Tula)", ["Tollan"], "Capital tolteca perto da atual Tula (Hidalgo, México), famosa pelos 'Atlantes', colunas em forma de guerreiros.", [], [ph("Atlantes de Tula", "Atlantes de Tula, Hidalgo (México).")], "civilization"),
    p("chichen-itza", "Chichén Itzá", ["Chichén Itzá"], "Cidade maia de Iucatã (México) com influência tolteca, famosa pela pirâmide de Kukulcán.", [], [ph("Chichén Itzá", "Pirâmide de Kukulcán, Chichén Itzá (México). Patrimônio Mundial da UNESCO.")], "civilization"),
    p("chac-mool", "Chac Mool", ["Chac Mool"], "Esculturas de figuras reclinadas com um prato sobre a barriga, provavelmente para oferendas.", [], [ph("Chac Mool", "Chac Mool de Chichén Itzá. Museu Nacional de Antropologia (Cidade do México).")], "civilization"),
  ];
}

function BURNS_MOVIMENTO_ENTITIES(): Entity[] {
  const ph = (t: string, caption: string): EntityMedia => ({ url: `https://placehold.co/600x400?text=${encodeURIComponent(t)}`, caption: caption + " Imagem provisória." });
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media: EntityMedia[], type: EntityType): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("tugril", "Tugril Beg", ["Tugril Beg"], "Fundador do Império Seljúcida, nomeado sultão pelo califa abássida em Bagdá (1055).", [], [ph("Torre de Tugril", "Torre de Tugril (séc. XII), Ray (Irã).")], "government"),
    p("alp-arslan", "Alp Arslan", ["Alp Arslan"], "Sultão seljúcida (1063–1072) que venceu os bizantinos em Manzikert e capturou o imperador Romano IV.", [], [ph("Alp Arslan", "Miniatura de Alp Arslan com Romano IV (séc. XV). Biblioteca Nacional da França.")], "government"),
    p("manzikert", "Batalha de Manzikert", ["Batalha de Manzikert"], "Vitória seljúcida sobre Bizâncio em 1071, no leste da Anatólia, que abriu a Ásia Menor aos turcos.", [], [ph("Manzikert", "Iluminura da Batalha de Manzikert, 'Des cas des nobles hommes' (séc. XV). BnF.")], "event"),
    p("omar-khayyam", "Omar Khayyam", ["Omar Khayyam"], "Matemático, astrônomo e poeta persa (1048–1131), autor do Rubaiyat e reformador do calendário persa.", [], [ph("Túmulo de Khayyam", "Mausoléu de Omar Khayyam, Nishapur (Irã).")], "person"),
    p("urbano-ii", "Urbano II", ["Urbano II"], "Papa (1088–1099) que convocou a Primeira Cruzada no Concílio de Clermont, em 1095.", [], [ph("Concílio de Clermont", "Urbano II em Clermont, iluminura do Livre des Passages d'Outre-mer (c. 1490). BnF.")], "person"),
    p("ricardo-i", "Ricardo Coração de Leão", ["Ricardo I, 'Coração", "Ricardo Coração de Leão"], "Rei da Inglaterra (1189–1199) que liderou a Terceira Cruzada e enfrentou Saladino.", ["Passou só cerca de seis meses de seu reinado na Inglaterra."], [ph("Túmulo de Ricardo I", "Efígie de Ricardo I na Abadia de Fontevraud (França).")], "government"),
    p("barba-ruiva-frederico", "Frederico I Barba Ruiva", ["Frederico I, 'Barba Ruiva'", "Frederico Barba-Ruiva"], "Imperador do Sacro Império (1155–1190) que morreu afogado num rio da Anatólia a caminho da Terceira Cruzada.", [], [ph("Frederico I", "Frederico Barba Ruiva como cruzado, miniatura (1188). Biblioteca do Vaticano.")], "government"),
    p("acre", "Acre", ["capturaram Acre", "caiu Acre"], "Porto da Palestina (atual Akko, Israel), principal base cruzada após 1191. Sua queda, em 1291, encerrou as Cruzadas.", [], [ph("Acre", "Cidade velha de Akko (Israel). Patrimônio Mundial da UNESCO.")], "civilization"),
    p("almoravidas", "Almorávidas", ["almorávidas"], "Dinastia berbere muçulmana (c. 1040–1147) que fundou Marrakech e dominou do Saara à Espanha.", [], [ph("Marrakech", "Mesquita Koutoubia, Marrakech (Marrocos).")], "government"),
    p("almoadas", "Almôadas", ["almôadas"], "Dinastia berbere (1121–1269) que sucedeu os almorávidas e governou o Magreb e Al-Andalus até Las Navas de Tolosa.", [], [ph("Giralda", "Giralda, antigo minarete almôada de Sevilha (Espanha).")], "government"),
    p("navas-tolosa", "Batalha de Las Navas de Tolosa", ["Las Navas de Tolosa"], "Vitória cristã sobre os almôadas em 1212, na Sierra Morena, decisiva para a Reconquista.", [], [ph("Las Navas de Tolosa", "'A Batalha de Las Navas de Tolosa', de Francisco de Paula Van Halen (1864). Senado (Madri).")], "event"),
    p("nasridas", "Nasridas", ["nasrida"], "Última dinastia muçulmana da Península Ibérica, que governou Granada de 1238 a 1492 e construiu a Alhambra.", [], [ph("Alhambra", "Pátio dos Leões, Alhambra de Granada (Espanha). Patrimônio Mundial da UNESCO.")], "government"),
    p("mali", "Império do Mali", ["Império do Mali"], "Império mandinga da África Ocidental (c. 1235–1600), grande produtor de ouro e senhor das rotas do Saara.", [], [ph("Djinguereber", "Mesquita de Djinguereber, Timbuctu (Mali). Patrimônio Mundial da UNESCO.")], "civilization"),
    p("sundiata", "Sundiata Keita", ["Sundiata Keita"], "Fundador do Império do Mali (c. 1235), herói da epopeia mandinga cantada pelos griôs.", [], [ph("Epopeia de Sundiata", "Griô mandinga tocando kora, África Ocidental.")], "government"),
    p("mansa-musa", "Mansa Musa", ["Mansa Musa"], "Imperador do Mali (c. 1312–1337) famoso pela riqueza; sua peregrinação a Meca em 1324 derrubou o preço do ouro no Cairo.", [], [ph("Atlas Catalão", "Mansa Musa no Atlas Catalão (1375). Biblioteca Nacional da França.")], "government"),
    p("songhai", "Império Songhai", ["Songhai"], "Império da África Ocidental (c. 1464–1591), centrado em Gao, o maior império africano de sua época.", [], [ph("Túmulo de Askia", "Túmulo de Askia, Gao (Mali). Patrimônio Mundial da UNESCO.")], "civilization"),
    p("sonni-ali", "Sonni Ali", ["Sonni Ali"], "Primeiro grande imperador de Songhai (1464–1492), que conquistou Timbuctu e Djenné.", [], [ph("Rio Níger", "Rio Níger perto de Gao (Mali).")], "government"),
    p("timbuctu", "Timbuctu", ["Timbuctu"], "Cidade do Mali à beira do Saara, centro comercial e de estudos islâmicos, com milhares de manuscritos antigos.", [], [ph("Manuscritos de Timbuctu", "Manuscritos do Instituto Ahmed Baba, Timbuctu (Mali).")], "civilization"),
    p("ife", "Ifé", ["Ifé"], "Cidade sagrada dos iorubás, no sudoeste da Nigéria, famosa pelas cabeças naturalistas de latão e terracota.", [], [ph("Cabeça de Ifé", "Cabeça de latão de Ifé (séc. XIV–XV). Museu Britânico (Londres).")], "civilization"),
    p("benim", "Reino do Benim", ["Benim"], "Reino do sul da Nigéria, com capital em Edo, famoso pelos bronzes. Saqueado pelos britânicos em 1897.", ["Não é o mesmo que o país Benim."], [ph("Bronzes do Benim", "Placa de bronze do Benim (séc. XVI). Museu Britânico (Londres).")], "civilization"),
    p("grande-zimbabue", "Grande Zimbábue", ["Grande Zimbábue"], "Cidade de pedra dos xonas (séculos XI–XV), no atual Zimbábue, centro do comércio de ouro com o Índico.", ["Suas muralhas chegam a 11 m de altura, sem argamassa."], [ph("Grande Zimbábue", "Grande Recinto do Grande Zimbábue. Patrimônio Mundial da UNESCO.")], "civilization"),
    p("osman", "Osman I", ["Osman"], "Fundador do Império Otomano (c. 1299–1324), bei de um pequeno emirado da Anatólia.", [], [ph("Osman I", "Retrato de Osman I, miniatura otomana (séc. XVI). Palácio Topkapi (Istambul).")], "government"),
    p("mehmed-ii", "Mehmed II", ["Mehmed II"], "Sultão otomano (1451–1481) que conquistou Constantinopla em 1453 e a fez capital.", [], [ph("Mehmed II", "Retrato de Mehmed II por Gentile Bellini (1480). National Gallery (Londres).")], "government"),
    p("suleiman", "Suleiman, o Magnífico", ["Suleiman"], "Sultão otomano (1520–1566) sob o qual o império chegou ao auge; venceu em Mohács e reorganizou as leis.", [], [ph("Mesquita Süleymaniye", "Mesquita de Süleymaniye, de Sinan, Istambul (Turquia).")], "government"),
    p("hayreddin", "Hayreddin Barba Ruiva", ["Hayreddin"], "Corsário e almirante otomano (c. 1478–1546) que dominou o Mediterrâneo a serviço de Suleiman.", [], [ph("Barba Ruiva", "Retrato de Hayreddin Barbarossa (séc. XVI). Museu do Louvre (Paris).")], "person"),
    p("lepanto", "Batalha de Lepanto", ["Batalha de Lepanto"], "Grande batalha naval (1571) em que a Santa Liga venceu a frota otomana na costa da Grécia.", ["Miguel de Cervantes lutou nela e perdeu o movimento da mão esquerda."], [ph("Lepanto", "'A Batalha de Lepanto', de Paolo Veronese (c. 1572). Galeria da Academia (Veneza).")], "event"),
    p("viena-1683", "Cerco de Viena (1683)", ["cercaram Viena", "cercou Viena"], "Cerco otomano à capital austríaca em 1683, rompido por João III Sobieski; marcou o fim da expansão turca na Europa.", [], [ph("Sobieski em Viena", "'Sobieski em Viena', de Jan Matejko (1883). Museus Vaticanos.")], "event"),
    p("safavidas", "Safávidas", ["safávidas"], "Dinastia persa (1501–1736) que impôs o xiismo no Irã e fez de Isfahan uma das cidades mais belas do mundo islâmico.", [], [ph("Isfahan", "Praça Naqsh-e Jahan, Isfahan (Irã). Patrimônio Mundial da UNESCO.")], "government"),
    p("ismail-i", "Ismail I", ["Ismail I"], "Primeiro xá safávida (1501–1524), que unificou a Pérsia e impôs o xiismo.", [], [ph("Ismail I", "Retrato de Ismail I (séc. XVI). Galeria Uffizi (Florença).")], "government"),
    p("abbas-i", "Abbas I, o Grande", ["Abbas I"], "Xá safávida (1588–1629) que reorganizou o exército, retomou Ormuz e embelezou Isfahan.", [], [ph("Abbas I", "Retrato de Abbas I por Bishandas (c. 1618). Museu Britânico (Londres).")], "government"),
    p("isfahan", "Isfahan", ["Isfahan"], "Capital safávida desde 1598, famosa pela Praça Naqsh-e Jahan, mesquitas e pontes.", [], [ph("Isfahan", "Mesquita do Xá, Isfahan (Irã).")], "civilization"),
  ];
}

function BURNS_MUNDO_MOVIMENTO_2_ENTITIES(): Entity[] {
  const ph = (t: string, caption: string): EntityMedia => ({ url: `https://placehold.co/600x400?text=${encodeURIComponent(t)}`, caption: caption + " Imagem provisória." });
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media: EntityMedia[], type: EntityType): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    p("hastings", "Batalha de Hastings", ["Batalha de Hastings"], "Vitória dos normandos de Guilherme sobre o rei anglo-saxão Haroldo II em 1066, que mudou a história da Inglaterra.", [], [ph("Tapeçaria de Bayeux", "Cena da morte de Haroldo, Tapeçaria de Bayeux. Museu da Tapeçaria (Bayeux).")], "event"),
    p("guilherme-conquistador", "Guilherme, o Conquistador", ["Guilherme, o Conquistador"], "Duque da Normandia que conquistou a Inglaterra em 1066 e reinou até 1087.", [], [ph("Tapeçaria de Bayeux", "Guilherme na Tapeçaria de Bayeux (séc. XI).")], "government"),
    p("domesday", "Domesday Book", ["Domesday Book"], "Grande recenseamento de terras, pessoas e bens da Inglaterra feito em 1086 por ordem de Guilherme, o Conquistador.", [], [ph("Domesday Book", "Domesday Book. Arquivos Nacionais (Kew, Londres).")], "text"),
    p("hansa", "Liga Hanseática", ["Liga Hanseática"], "Aliança de cidades mercantis do Báltico e do mar do Norte (séculos XIII–XVII), liderada por Lübeck.", [], [ph("Holstentor", "Portão Holstentor, Lübeck (Alemanha). Patrimônio Mundial da UNESCO.")], "government"),
    p("medici", "Família Medici", ["Medici"], "Família de banqueiros que governou Florença e patrocinou artistas do Renascimento; teve papas e rainhas da França.", [], [ph("Palácio Medici", "Palácio Medici-Riccardi, Florença (Itália).")], "party"),
    p("azincourt", "Batalha de Azincourt", ["Batalha de Azincourt"], "Vitória dos arqueiros ingleses de Henrique V sobre a cavalaria francesa em 1415.", [], [ph("Azincourt", "Iluminura da Batalha de Azincourt, Crônica de Enguerrand de Monstrelet (séc. XV). BnF.")], "event"),
    p("joana-darc", "Joana d'Arc", ["Joana d'Arc"], "Camponesa francesa (c. 1412–1431) que liderou a libertação de Orléans; queimada aos 19 anos e canonizada em 1920.", [], [ph("Joana d'Arc", "Miniatura de Joana d'Arc (c. 1450–1500). Arquivos Nacionais (Paris).")], "person"),
    p("gengis-khan", "Gengis Khan", ["Gengis Khan"], "Fundador do Império Mongol (c. 1162–1227), proclamado 'governante universal' em 1206.", [], [ph("Gengis Khan", "Retrato de Gengis Khan (séc. XIV). Museu do Palácio Nacional (Taipé).")], "government"),
    p("kublai", "Kublai Khan", ["Kublai"], "Neto de Gengis Khan, conquistou a China Song e fundou a dinastia Yuan (1271–1294), com capital em Pequim.", [], [ph("Kublai Khan", "Retrato de Kublai Khan (séc. XIII). Museu do Palácio Nacional (Taipé).")], "government"),
    p("marco-polo", "Marco Polo", ["Marco Polo"], "Mercador veneziano (1254–1324) que viveu na corte de Kublai e descreveu a China em O Livro das Maravilhas.", [], [ph("Marco Polo", "Marco Polo em iluminura do Livro das Maravilhas (c. 1410). BnF.")], "person"),
    p("tamerlao", "Tamerlão", ["Tamerlão"], "Conquistador turco-mongol (1336–1405) que dominou da Anatólia à Índia e fez de Samarcanda sua capital.", [], [ph("Gur-e-Amir", "Mausoléu Gur-e-Amir, túmulo de Tamerlão, Samarcanda (Uzbequistão).")], "government"),
    p("samarcanda", "Samarcanda", ["Samarcanda"], "Cidade da Rota da Seda no atual Uzbequistão, capital de Tamerlão, famosa pela praça do Registão.", [], [ph("Registão", "Praça do Registão, Samarcanda. Patrimônio Mundial da UNESCO.")], "civilization"),
    p("caffa", "Cerco de Caffa", ["Caffa"], "Cerco mongol ao porto genovês de Caffa, na Crimeia (1346), ligado à chegada da Peste Negra à Europa.", [], [ph("Feodósia", "Fortaleza genovesa de Feodósia (antiga Caffa), Crimeia.")], "event"),
    p("tenochtitlan", "Tenochtitlán", ["Tenochtitlán"], "Capital asteca fundada c. 1325 numa ilha do lago Texcoco, com talvez 200 mil habitantes; sobre ela se ergueu a Cidade do México.", [], [ph("Templo Maior", "Ruínas do Templo Maior, Cidade do México.")], "civilization"),
    p("montezuma", "Montezuma II", ["Montezuma"], "Imperador asteca (1502–1520) capturado por Cortés; morreu durante a conquista espanhola.", [], [ph("Montezuma", "Retrato de Montezuma II, Códice Durán (séc. XVI). Biblioteca Nacional da Espanha.")], "government"),
    p("itzcoatl", "Itzcoatl", ["Itzcoatl"], "Governante asteca (1428–1440) que formou a Tríplice Aliança e fez de Tenochtitlán a potência do México central.", [], [ph("Códice", "Itzcoatl no Códice Mendoza. Biblioteca Bodleiana (Oxford).")], "government"),
    p("cortes", "Hernán Cortés", ["Hernán Cortés"], "Conquistador espanhol (1485–1547) que derrubou o Império Asteca em 1521.", [], [ph("Cortés", "Retrato de Hernán Cortés (séc. XVI). Museu Naval (Madri).")], "person"),
    p("pachacuti", "Pachacuti", ["Pachacuti"], "Imperador inca (1438–1471) que transformou Cusco num império e mandou construir Machu Picchu.", [], [ph("Machu Picchu", "Machu Picchu (Peru). Patrimônio Mundial da UNESCO.")], "government"),
    p("cusco", "Cusco", ["Cusco"], "Capital do Império Inca, nos Andes peruanos, famosa pelas muralhas de pedra encaixada sem argamassa.", [], [ph("Sacsayhuamán", "Muralhas de Sacsayhuamán, Cusco (Peru).")], "civilization"),
    p("quipu", "Quipu", ["quipu"], "Sistema de cordões com nós usado pelos incas para registrar números e informações.", [], [ph("Quipu", "Quipu inca. Museu Larco (Lima).")], "text"),
    p("atahualpa", "Atahualpa", ["Atahualpa"], "Último imperador inca, capturado por Pizarro em 1532 e executado em 1533 apesar do resgate pago.", [], [ph("Atahualpa", "Retrato de Atahualpa (séc. XVIII). Museu Brooklyn (Nova York).")], "government"),
    p("pizarro", "Francisco Pizarro", ["Francisco Pizarro"], "Conquistador espanhol (c. 1478–1541) que derrubou o Império Inca e fundou Lima.", [], [ph("Pizarro", "Retrato de Francisco Pizarro, de Amable-Paul Coutan (1835). Versalhes.")], "person"),
    p("champlain", "Samuel de Champlain", ["Samuel de Champlain"], "Explorador francês que fundou Quebec em 1608, o 'pai da Nova França'.", [], [ph("Quebec", "Cidade velha de Quebec (Canadá). Patrimônio Mundial da UNESCO.")], "person"),
    p("jamestown", "Jamestown", ["Jamestown"], "Primeiro povoado inglês permanente na América do Norte (1607), na Virgínia.", [], [ph("Jamestown", "Reconstrução do forte de Jamestown, Virgínia (EUA).")], "civilization"),
    p("mayflower", "Mayflower", ["Mayflower"], "Navio que levou os 'peregrinos' puritanos à América em 1620, onde fundaram Plymouth.", [], [ph("Mayflower II", "Réplica Mayflower II, Plymouth, Massachusetts (EUA).")], "event"),
    p("abel-tasman", "Abel Tasman", ["Abel Tasman"], "Navegador holandês que chegou à Tasmânia e à Nova Zelândia em 1642.", [], [ph("Abel Tasman", "Retrato de Abel Tasman (séc. XVII). Museu Nacional da Austrália.")], "person"),
    p("maoris", "Maoris", ["maoris"], "Povo polinésio que chegou à Nova Zelândia por volta do século XIII e desenvolveu uma cultura própria.", [], [ph("Wharenui", "Casa de reunião maori (wharenui), Waitangi (Nova Zelândia).")], "tribe"),
    p("magalhaes", "Fernão de Magalhães", ["Fernão de Magalhães"], "Navegador português (1480–1521) a serviço da Espanha que liderou a primeira volta ao mundo, morto nas Filipinas.", [], [ph("Magalhães", "Retrato de Fernão de Magalhães (séc. XVI). Museu Naval (Madri).")], "person"),
    p("nobunaga", "Oda Nobunaga", ["Oda Nobunaga"], "Daimiô (1534–1582) que iniciou a unificação do Japão com armas de fogo e derrubou o xogunato Ashikaga.", [], [ph("Nobunaga", "Retrato de Oda Nobunaga, de Kano Motohide (séc. XVI). Templo Chokoji (Toyota).")], "government"),
    p("hideyoshi", "Toyotomi Hideyoshi", ["Toyotomi Hideyoshi"], "General (1537–1598) que completou a unificação do Japão e invadiu a Coreia.", [], [ph("Castelo de Osaka", "Castelo de Osaka, construído por Hideyoshi (Japão).")], "government"),
    p("ieyasu", "Tokugawa Ieyasu", ["Tokugawa Ieyasu"], "Fundador do xogunato Tokugawa (1603), que governou o Japão até 1868.", [], [ph("Nikko Toshogu", "Santuário Toshogu, túmulo de Ieyasu, Nikko (Japão).")], "government"),
    p("samurais", "Samurais", ["samurais"], "Guerreiros da elite japonesa, a serviço dos daimiôs e do xogum, guiados pelo código do bushido.", [], [ph("Armadura samurai", "Armadura samurai (séc. XVI). Museu Nacional de Tóquio.")], "tribe"),
    p("zheng-he", "Zheng He", ["Zheng He"], "Almirante chinês muçulmano (1371–1433) que comandou sete grandes expedições Ming até a costa da África.", [], [ph("Navio do tesouro", "Réplica de navio do tesouro de Zheng He, Nanquim (China).")], "person"),
    p("cidade-proibida", "Cidade Proibida", ["Cidade Proibida"], "Palácio imperial de Pequim, construído pelos Ming (1406–1420) e usado por 24 imperadores.", [], [ph("Cidade Proibida", "Cidade Proibida, Pequim. Patrimônio Mundial da UNESCO.")], "civilization"),
    p("ming", "Dinastia Ming", ["dinastia Ming"], "Dinastia chinesa (1368–1644) que expulsou os mongóis, ergueu a Cidade Proibida e exportou porcelana para o mundo.", [], [ph("Porcelana Ming", "Vaso de porcelana azul e branca Ming. Museu do Palácio (Pequim).")], "government"),
    p("babur", "Babur", ["Babur"], "Fundador do Império Mogol (1483–1530), vencedor da Batalha de Panipat (1526). Escreveu memórias, o Baburnama.", [], [ph("Baburnama", "Miniatura do Baburnama (séc. XVI). Museu Nacional (Nova Délhi).")], "government"),
    p("akbar", "Akbar", ["Akbar"], "Imperador mogol (1556–1605) conhecido pela tolerância religiosa e pela administração eficiente.", [], [ph("Fatehpur Sikri", "Fatehpur Sikri, cidade de Akbar (Índia). Patrimônio Mundial da UNESCO.")], "government"),
    p("taj-mahal", "Taj Mahal", ["Taj Mahal"], "Mausoléu de mármore em Agra, construído pelo xá Jahan (1632–1653) para a esposa Mumtaz Mahal.", [], [{ url: TAJ_MAHAL_IMG, caption: "Taj Mahal, Agra (Índia): cultura indiana 'autêntica' ou criação do imperialismo muçulmano? Reprodução do livro Sapiens, de Yuval Noah Harari." }], "civilization"),
    p("guru-nanak", "Guru Nanak", ["Guru Nanak"], "Fundador do siquismo (1469–1539), que pregava um Deus único e a igualdade entre as pessoas.", [], [ph("Templo Dourado", "Templo Dourado (Harmandir Sahib), Amritsar (Índia).")], "person"),
    p("luis-xiv", "Luís XIV", ["Luís XIV"], "Rei da França (1643–1715), o Rei-Sol, modelo do absolutismo, que construiu Versalhes.", ["Seu reinado de 72 anos é o mais longo de um monarca europeu."], [{ url: LUIS_XIV_IMG, caption: "Retrato de Luís XIV, de Hyacinthe Rigaud (1701). Museu do Louvre. Masculinidade no século XVIII: peruca, meia-calça, salto alto e espada." }], "government"),
    p("richelieu", "Cardeal Richelieu", ["Richelieu"], "Primeiro-ministro de Luís XIII (1624–1642) que fortaleceu o poder real e a França.", [], [ph("Richelieu", "Retrato do cardeal Richelieu, de Philippe de Champaigne (c. 1640). National Gallery (Londres).")], "government"),
    p("cromwell", "Oliver Cromwell", ["Cromwell"], "Líder parlamentarista que venceu Carlos I e governou a Inglaterra como Lorde Protetor (1653–1658).", [], [ph("Cromwell", "Retrato de Oliver Cromwell, de Samuel Cooper (1656). National Portrait Gallery (Londres).")], "government"),
    p("lutero", "Martinho Lutero", ["Lutero"], "Monge alemão (1483–1546) cujas 95 Teses (1517) iniciaram a Reforma Protestante.", [], [ph("Lutero", "Retrato de Lutero, de Lucas Cranach (1529).")], "person"),
    p("calvino", "João Calvino", ["Calvino"], "Teólogo francês (1509–1564) que liderou a Reforma em Genebra e defendeu a predestinação.", [], [ph("Calvino", "Retrato de João Calvino (séc. XVI). Museu Internacional da Reforma (Genebra).")], "person"),
    p("erasmo", "Erasmo de Roterdã", ["Erasmo"], "Humanista holandês (1466–1536), autor de Elogio da Loucura, crítico dos abusos da Igreja.", [], [ph("Erasmo", "Retrato de Erasmo, de Hans Holbein (1523). National Gallery (Londres).")], "person"),
    p("leonardo", "Leonardo da Vinci", ["Leonardo da Vinci"], "Pintor, engenheiro e cientista italiano (1452–1519), autor da Mona Lisa e de A Última Ceia.", [], [ph("Mona Lisa", "Mona Lisa (c. 1503–1519). Museu do Louvre (Paris).")], "person"),
  ];
}

export const TOPIC_CARDS: Record<string, (MythCard | NomenclatureCard)[]> = {
  "jr-paraguai-abolicao": [
    { kind: "myth", myth: "A Guerra do Paraguai começou só por ambição de Solano López.", fact: "López atacou primeiro, mas a crise começou com a intervenção do Brasil no Uruguai em 1864, que o próprio Ribeiro chama de 'injusta'. A guerra nasceu das disputas pelo Prata entre todos os países da região." },
    { kind: "myth", myth: "A Lei do Ventre Livre acabou com a escravidão.", fact: "Ribeiro chega a dizer isso, mas a escravidão durou mais 17 anos: os filhos das escravizadas ficavam sob o poder dos senhores até os 21 anos, e quem já era escravizado continuou assim até 1888." },
    { kind: "myth", myth: "A Praieira foi apenas uma revolta de xenófobos contra os portugueses.", fact: "Havia hostilidade aos comerciantes portugueses, mas o Manifesto ao Mundo (1849) também pedia voto livre e universal, liberdade de imprensa e o fim do Poder Moderador." },
  ],
  ...BURNS_REV_CARDS,
  ...BURNS_AMERICAS_CARDS,
  ...BURNS_NOVA_ORDEM_CARDS,
  ...BURNS_EUROPA_CARDS,
  ...BURNS_ENTREGUERRAS_CARDS,
  ...HARARI_CARDS,
  ...LEGOFF_CARDS,
  ...HOBSBAWM_CARDS,
  ...CARDOSO_CARDS,
  "im-mongois": [
    { kind: "myth", myth: "Os mongóis eram só bárbaros destruidores.", fact: "Foram muito violentos, mas também protegeram a Rota da Seda, criaram um correio a cavalo e toleravam várias religiões. A chamada Pax Mongolica ligou a China à Europa." },
  ],
  "im-crise-xiv": [
    { kind: "myth", myth: "As pessoas da Idade Média achavam que a Terra era plana.", fact: "Os sábios medievais sabiam que a Terra é redonda, como Aristóteles e Ptolomeu ensinavam. A ideia de que todos acreditavam numa Terra plana foi espalhada no século XIX." },
  ],
  "imo-astecas": [
    { kind: "nomenclature", wrong: "Astecas (nome que eles usavam)", right: "Mexicas", why: "O povo se chamava mexica, de onde vem 'México'. 'Asteca', de Aztlán, sua terra de origem lendária, ficou popular a partir do século XIX." },
    { kind: "myth", myth: "Cortés venceu os astecas só com algumas centenas de espanhóis.", fact: "Dezenas de milhares de guerreiros indígenas, como os tlaxcaltecas, lutaram ao lado dos espanhóis, e a varíola matou grande parte de Tenochtitlán antes do cerco final." },
  ],
  "imo-incas": [
    { kind: "nomenclature", wrong: "Incas (para todo o povo)", right: "Inca era o título do imperador; o império se chamava Tawantinsuyu", why: "Os europeus estenderam o título do governante a todo o povo, que falava quíchua e reunia muitas etnias." },
  ],
  "imo-japao-unificado": [
    { kind: "myth", myth: "Os samurais lutavam só com espadas e desprezavam armas de fogo.", fact: "Após 1543, os japoneses produziram arcabuzes em massa, e Oda Nobunaga venceu a Batalha de Nagashino (1575) graças a eles." },
  ],
  "imo-oceania": [
    { kind: "nomenclature", wrong: "Descoberta da Austrália (1606)", right: "Primeiro registro europeu da Austrália", why: "Os aborígenes vivem lá há pelo menos 50 mil anos. Os holandeses apenas foram os primeiros europeus a registrá-la." },
  ],
  "im-cruzadas": [
    { kind: "myth", myth: "As Cruzadas foram apenas uma guerra religiosa de cristãos contra muçulmanos.", fact: "Também houve interesses comerciais, como o de Veneza, que desviou a 4ª Cruzada para saquear Constantinopla, cidade cristã. Judeus da Renânia e cristãos orientais também foram vítimas." },
  ],
  "im-mali-songhai": [
    { kind: "myth", myth: "A África não tinha Estados nem escrita antes dos europeus.", fact: "Mali e Songhai tinham governos organizados, exércitos e moedas, e Timbuctu guardava milhares de manuscritos em árabe sobre direito, astronomia e medicina." },
  ],
  "im-africa-reinos": [
    { kind: "myth", myth: "O Grande Zimbábue foi construído por fenícios ou árabes.", fact: "Essa ideia foi espalhada por colonos europeus no século XIX. A arqueologia mostra que a cidade foi erguida pelos ancestrais do povo xona." },
  ],
  "imo-otomanos": [
    { kind: "nomenclature", wrong: "Turcos (para todo o Império Otomano)", right: "Otomanos", why: "O império reunia turcos, árabes, gregos, armênios, eslavos, judeus e outros povos; 'otomano' indica a dinastia, não uma etnia." },
  ],
  "imo-consequencias-coloniais": [
    { kind: "nomenclature", wrong: "Escravos", right: "Pessoas escravizadas", why: "A expressão lembra que a escravidão foi imposta a pessoas livres, e não uma condição natural delas." },
  ],
  "im-segundas-invasoes": [
    { kind: "myth", myth: "Os vikings usavam capacetes com chifres.", fact: "Nenhum capacete viking com chifres foi encontrado. A imagem nasceu no século XIX, com figurinos de ópera e pinturas românticas." },
    { kind: "myth", myth: "Os vikings eram apenas saqueadores.", fact: "Também eram agricultores, artesãos e grandes comerciantes, com rotas que iam de Dublin a Bagdá." },
  ],
  "im-francos": [
    { kind: "myth", myth: "Carlos Magno era um homem plenamente letrado.", fact: "Ele falava latim e incentivou as escolas, mas, segundo seu biógrafo Eginhardo, tentou aprender a escrever já adulto e não conseguiu." },
  ],
  "im-germanicos": [
    { kind: "nomenclature", wrong: "Invasões bárbaras", right: "Migrações dos povos germânicos", why: "'Bárbaro' era o nome dado pelos romanos a quem não falava latim ou grego. Muitos desses povos já viviam e lutavam dentro do império havia gerações." },
  ],
  "im-islamismo": [
    { kind: "myth", myth: "O islã se espalhou apenas pela espada.", fact: "As conquistas foram militares, mas a conversão dos povos foi lenta: no Egito e na Pérsia, a maioria só se tornou muçulmana séculos depois, e cristãos e judeus podiam manter sua fé pagando um imposto." },
  ],
  "im-africa": [
    { kind: "nomenclature", wrong: "Gana (o país atual)", right: "Império de Gana, nos atuais Mali e Mauritânia", why: "A atual República de Gana adotou o nome em 1957 em homenagem ao antigo império, mas fica mais ao sul e não tem ligação direta com ele." },
  ],
  "im-maias": [
    { kind: "myth", myth: "Os maias desapareceram misteriosamente.", fact: "O que entrou em colapso foram as cidades das terras baixas, por volta de 800–950. Os maias continuaram em Iucatã e na Guatemala, e hoje cerca de 6 milhões de pessoas falam línguas maias." },
    { kind: "myth", myth: "O calendário maia previa o fim do mundo em 2012.", fact: "Em 2012 apenas terminava um grande ciclo do calendário, como uma virada de milênio. Nenhum texto maia fala em fim do mundo." },
  ],
  "im-bizancio": [
    { kind: "nomenclature", wrong: "Império Bizantino (nome usado na época)", right: "Império Romano (do Oriente)", why: "Seus habitantes se chamavam de romanos. O nome 'bizantino' foi criado por estudiosos europeus no século XVI, a partir de Bizâncio, antigo nome de Constantinopla." },
  ],
  "ia-persas": [
    { kind: "myth", myth: "Os persas eram bárbaros despóticos, como contam os gregos.", fact: "A imagem vem sobretudo de autores gregos, inimigos da Pérsia. O império era bem administrado, tinha estradas, correio e moeda e costumava respeitar religiões e costumes locais." },
  ],
  "ia-partas-sassanidas": [
    { kind: "myth", myth: "Roma não tinha rivais à sua altura.", fact: "Partas e sassânidas enfrentaram Roma por séculos, derrotaram Crasso em Carras e chegaram a capturar o imperador Valeriano." },
  ],
  "ia-cuche": [
    { kind: "nomenclature", wrong: "Cuche como 'colônia do Egito'", right: "Reino de Cuche, Estado africano independente", why: "Cuche teve capitais, escrita e reis próprios e chegou a governar o Egito como a 25ª dinastia." },
  ],
  "ia-cartago": [
    { kind: "myth", myth: "Os romanos salgaram a terra de Cartago para nada mais crescer.", fact: "Nenhuma fonte antiga fala em sal. A história surgiu no século XIX; Roma até reconstruiu Cartago como cidade romana." },
  ],
  "ia-grecia-polis": [
    { kind: "myth", myth: "A democracia ateniense dava voz a todo o povo.", fact: "Só votavam homens adultos, livres e filhos de atenienses. Mulheres, escravos, crianças e estrangeiros, a grande maioria, ficavam de fora." },
  ],
  "ia-etruscos": [
    { kind: "myth", myth: "Os etruscos vieram da Ásia Menor, como dizia Heródoto.", fact: "É uma das teorias antigas. Estudos de DNA de 2021 indicam que eram descendentes de populações que já viviam na Itália, embora falassem uma língua não indo-europeia." },
  ],
  "ia-roma-imperio": [
    { kind: "myth", myth: "Nero tocou lira enquanto Roma pegava fogo.", fact: "Tácito diz que Nero estava fora de Roma no início do incêndio de 64 e organizou socorro. A cena da lira é um boato da época, repetido por autores hostis." },
  ],
  "ia-cristianismo": [
    { kind: "myth", myth: "Constantino tornou o cristianismo a religião oficial do império.", fact: "Constantino deu liberdade de culto (313) e favoreceu os cristãos. A religião só virou oficial com Teodósio, em 380." },
  ],
  "ia-celtas": [
    { kind: "myth", myth: "Os celtas construíram Stonehenge.", fact: "Stonehenge foi erguido entre c. 3000 e 1500 a.C., muito antes da chegada da cultura celta às Ilhas Britânicas." },
    { kind: "myth", myth: "Os gauleses usavam capacetes com chifres.", fact: "A imagem é invenção do século XIX, popularizada por pinturas e quadrinhos. Os capacetes celtas reais quase nunca tinham chifres." },
  ],
  "ia-maurya-gupta": [
    { kind: "nomenclature", wrong: "Algarismos arábicos", right: "Algarismos indo-arábicos", why: "O sistema foi criado na Índia; os árabes o adotaram e o levaram à Europa." },
  ],
  "ia-americas-classicas": [
    { kind: "nomenclature", wrong: "Índios mogollon", right: "Povos mogollon (indígenas)", why: "O termo 'índio' nasceu do erro de Colombo. Hoje se prefere 'indígena' ou o nome de cada povo." },
  ],
  "ia-grecia-origens": [
    { kind: "myth", myth: "A erupção de Thera destruiu de vez a civilização minoica e deu origem à lenda de Atlântida.", fact: "Creta se recuperou da erupção e continuou próspera por gerações; o fim veio com o domínio micênico, por volta de 1450 a.C. A ligação com Atlântida é só uma hipótese." },
    { kind: "myth", myth: "A Guerra de Troia aconteceu como Homero conta na Ilíada.", fact: "Escavações mostram que Troia existiu e foi destruída mais de uma vez, mas não há prova de uma guerra de dez anos. Burns lembra que Homero provavelmente exagerou muito a expedição." },
  ],
  "ia-olmecas-chavin": [
    { kind: "nomenclature", wrong: "Olmecas (nome que eles usavam)", right: "Olmecas, nome dado pelos arqueólogos", why: "'Olmeca' vem do náuatle dos astecas e significa 'povo da terra da borracha'. Não se sabe como eles se chamavam, nem que língua falavam." },
  ],
  "ia-india": [
    { kind: "myth", myth: "Os arianos invadiram e destruíram a civilização do Indo.", fact: "O declínio das cidades do Indo começou por volta de 1900 a.C., antes da chegada dos arianos. Hoje se fala em migrações graduais, e não em uma grande invasão; clima, rios e solo pesaram mais." },
    { kind: "nomenclature", wrong: "Raça ariana", right: "Povos indo-arianos (grupo de línguas)", why: "'Ariano' indica quem falava línguas indo-arianas, como o sânscrito. A ideia de uma 'raça ariana' superior foi inventada no século XIX e usada pelo nazismo." },
  ],
  "ia-china": [
    { kind: "myth", myth: "A dinastia Xia está comprovada como a primeira dinastia chinesa.", fact: "Não há textos da própria época que citem os Xia. Os arqueólogos discutem se o sítio de Erlitou corresponde a ela; os primeiros registros escritos são dos Shang." },
    { kind: "myth", myth: "O feudalismo chinês dos Zhou era igual ao europeu.", fact: "Havia senhores locais e laços de lealdade, mas baseados em parentesco e rituais, não em contratos de vassalagem como na Europa medieval. Por isso muitos historiadores evitam a palavra 'feudal'." },
  ],
  "ia-mesopotamia-povos": [
    { kind: "myth", myth: "Os Jardins Suspensos da Babilônia são um fato comprovado.", fact: "Nenhuma escavação na Babilônia encontrou vestígios seguros dos jardins, e os textos babilônicos não os citam. Alguns pesquisadores acham que ficavam em Nínive." },
    { kind: "myth", myth: "As Dez Tribos de Israel desapareceram misteriosamente.", fact: "A deportação pelos assírios sob Sargão II é histórica. Os deportados se misturaram a outros povos do império; o 'desaparecimento' é uma lenda posterior." },
  ],
  "ia-egito-periodos": [
    { kind: "myth", myth: "As pirâmides foram construídas por escravos.", fact: "Vilas de trabalhadores escavadas em Gizé mostram equipes organizadas, alimentadas e enterradas com honras perto das pirâmides. O trabalho era duro e matou muitos, mas não era escravo." },
  ],
  "ia-hititas": [
    { kind: "myth", myth: "Os hititas inventaram o ferro e o guardaram em segredo.", fact: "Objetos de ferro existiam antes deles. Os hititas foram pioneiros em produzi-lo em maior escala, mas o metal só se espalhou depois do colapso do século XII a.C." },
  ],
  "ia-fenicios": [
    { kind: "nomenclature", wrong: "Fenícios (nome que eles usavam)", right: "Cananeus, ou pelo nome de cada cidade (tírios, sidônios)", why: "'Fenícia' é um nome grego, ligado à púrpura. Os próprios habitantes se identificavam pela cidade de origem." },
  ],
  "jr-historia-local": [
    { kind: "myth", myth: "Zumbi se atirou de um penhasco para não ser capturado.", fact: "É uma lenda que Ribeiro repete. Zumbi resistiu depois da queda do quilombo de Macaco (1694) e foi morto numa emboscada em 20 de novembro de 1695, hoje Dia da Consciência Negra." },
    { kind: "myth", myth: "Palmares foi uma lenda exagerada, como escreveu João Ribeiro.", fact: "Documentos coloniais e escavações arqueológicas na Serra da Barriga confirmam um quilombo de milhares de pessoas que resistiu por quase cem anos. A visão de Ribeiro reflete o preconceito de 1900." },
    { kind: "myth", myth: "O Diretório de Pombal libertou os indígenas da Amazônia.", fact: "A lei declarava a liberdade, mas entregava as aldeias a diretores leigos que exploravam o trabalho indígena. O próprio Ribeiro a chamou de 'escravidão disfarçada'." },
    { kind: "myth", myth: "O Brasil colonial era um único país governado de Salvador.", fact: "O Estado do Maranhão respondia direto a Lisboa, e cada região teve economia e conflitos próprios. A unidade do governo-geral foi, nas palavras de Ribeiro, 'ilusória e fugaz'." },
    { kind: "nomenclature", wrong: "Selvagens / gentio", right: "Povos indígenas (pelo nome de cada povo)", why: "Ribeiro usa termos de 1900 que tratam os indígenas como inferiores. Hoje se usa o nome próprio de cada povo, como Paiaguá, Guaicuru ou Goitacá." },
  ],
  "jr-republica": [
    { kind: "myth", myth: "Canudos era uma conspiração monarquista contra a República.", fact: "A imprensa republicana e a historiografia inicial difundiram essa versão, mas Canudos foi um movimento comunitário e messiânico de sobrevivência sertaneja diante da miséria e do abandono social." },
    { kind: "myth", myth: "O Encilhamento foi pura incapacidade administrativa.", fact: "Foi resultado de uma tentativa de industrialização rápida com expansão do crédito bancário sem lastro, o que gerou forte especulação financeira e inflação acelerada." },
  ],
  "jr-imperio-democracia": [
    { kind: "myth", myth: "D. Pedro II disse 'Quero já!' ao ser consultado sobre a maioridade.", fact: "A frase é tradição repetida por Ribeiro, mas não há registro seguro dela. A maioridade foi uma manobra dos liberais para voltar ao poder, aprovada em 23 de julho de 1840." },
    { kind: "myth", myth: "A Farroupilha acabou com a rendição dos farrapos derrotados.", fact: "Terminou num acordo, a paz de Ponche Verde (1845), com anistia e manutenção dos postos dos chefes. Os mais punidos foram os Lanceiros Negros, massacrados em Porongos em 1844." },
    { kind: "myth", myth: "A Regência foi só um tempo de anarquia.", fact: "Houve revoltas graves, mas também a criação da Guarda Nacional, do Código do Processo, do Ato Adicional e do Colégio Pedro II, e o país não se dividiu. Ribeiro a chama de 'era da maior virilidade' da monarquia." },
    { kind: "myth", myth: "A Independência do Brasil foi uma transição pacífica.", fact: "Exigiu guerras na Bahia, no Piauí, no Maranhão e na Cisplatina contra tropas portuguesas fiéis às Cortes de Lisboa." },
    { kind: "myth", myth: "O 7 de setembro foi o ato oficial que tornou o Brasil independente.", fact: "O grito do Ipiranga não gerou nenhum documento oficial. A ruptura já vinha nos decretos e manifestos de agosto de 1822, e o novo Estado se firmou com a aclamação de 12 de outubro e a guerra de 1822–1824." },
    { kind: "myth", myth: "A Constituição de 1824 foi votada pelos representantes do povo.", fact: "A Constituinte eleita foi dissolvida à força em novembro de 1823. A Carta de 1824 foi escrita por uma comissão escolhida pelo imperador e outorgada por ele." },
    { kind: "myth", myth: "A Confederação do Equador foi um levante isolado.", fact: "O movimento de 1824 em Pernambuco, Ceará e províncias vizinhas continuou o ideário republicano e liberal de 1817 contra o absolutismo do Poder Moderador de D. Pedro I." },
  ],
  "jr-1817-constitucionalismo": [
    { kind: "myth", myth: "D. João VI era apenas um rei glutão, medroso e incapaz.", fact: "Esse retrato vem da propaganda liberal e de autores como Ribeiro. Historiadores como Oliveira Lima mostram um governante hábil, que preservou a dinastia e o império e lançou as bases do Estado no Brasil." },
    { kind: "myth", myth: "Montevidéu caiu depois de um longo cerco em 1817.", fact: "As tropas de Lecor entraram na cidade em janeiro de 1817 praticamente sem resistência; a guerra de verdade foi contra as guerrilhas de Artigas, até 1820." },
    { kind: "myth", myth: "A República de 1817 queria acabar com a escravidão.", fact: "O governo provisório pregava igualdade, mas manteve a escravidão para não perder o apoio dos senhores de engenho, prometendo apenas uma abolição 'lenta e regular' no futuro." },
    { kind: "myth", myth: "D. João VI disse ao filho 'põe a coroa sobre a tua cabeça'.", fact: "A frase é tradição. Ela só aparece numa carta posterior de D. Pedro, escrita quando lhe convinha mostrar que a separação tinha a bênção do pai, e não há como confirmar que foi dita." },
    { kind: "myth", myth: "A adesão do Ceará e do Nordeste às revoltas liberais foi superficial e 'palavrosa'.", fact: "Como retificou Araripe Júnior na 2.ª edição, houve combates sangrentos e execuções no patíbulo de líderes como Padre Mororó e Tristão Gonçalves." },
  ],
  "jr-fronteiras-pombal": [
    { kind: "myth", myth: "O Tratado de Madri foi obra de diplomatas espanhóis e portugueses de Lisboa.", fact: "O principal autor foi o brasileiro Alexandre de Gusmão, nascido em Santos, secretário de D. João V, que defendeu o princípio da posse efetiva das terras." },
    { kind: "myth", myth: "Sacramento era vista como parte futura do Brasil.", fact: "A Colônia do Sacramento foi usada por Portugal como moeda de troca diplomática para garantir a posse da Bacia Amazônica e do interior do Centro-Oeste no Tratado de Madri." },
    { kind: "myth", myth: "Pombal foi o libertador dos indígenas.", fact: "A lei de 1757 proibiu a escravidão indígena, mas o objetivo principal era torná-los vassalos pagadores de impostos e desmontar o poder das missões jesuíticas." },
  ],
  "jr-rebelioes-nativistas": [
    { kind: "myth", myth: "Na Guerra dos Mascates, Olinda lutou pela independência do Brasil.", fact: "A ideia de república foi de uma minoria e logo abandonada. O conflito era local: dívidas, cargos municipais e a autonomia do Recife. Os dois lados acabaram se dizendo leais ao rei." },
    { kind: "myth", myth: "Duguay-Trouin tomou o Rio porque a cidade não tinha defesas.", fact: "Havia fortalezas, uma frota e cerca de 3 mil homens, e Lisboa tinha avisado do ataque. A cidade caiu por erros de comando: a frota foi incendiada pelo próprio comandante, e o governador não organizou a resistência." },
    { kind: "myth", myth: "A Revolta de Beckman queria a independência do Maranhão.", fact: "Os rebeldes queriam acabar com o monopólio da Companhia e com o poder dos jesuítas sobre os indígenas, e prometiam mandar um procurador ao rei. Era uma revolta local, sem projeto de separação de Portugal." },
  ],
  "jr-formacao-bandeiras": [
    { kind: "myth", myth: "Fernão Dias encontrou as esmeraldas que procurava.", fact: "As pedras verdes eram turmalinas. A importância da bandeira foi outra: os pousos e roças que deixou e o caminho que abriu ajudaram, pouco depois, a descoberta do ouro." },
    { kind: "myth", myth: "A escravidão no Brasil foi branda, corrigida pela bondade dos senhores.", fact: "Ribeiro defende essa ideia em 1900, mas ela é rejeitada pela historiografia: havia castigos físicos rotineiros, baixa expectativa de vida e resistência constante. Alforrias, irmandades e festas foram conquistas e estratégias dos próprios escravizados." },
    { kind: "myth", myth: "Os portugueses trocaram os indígenas pelos africanos porque os indígenas eram preguiçosos.", fact: "Pesaram as epidemias que mataram os indígenas, as leis e os jesuítas que limitavam sua escravização e o lucro do tráfico atlântico. Mesmo assim, a escravização indígena continuou no norte e no sertão." },
    { kind: "myth", myth: "As bandeiras eram feitas por heróis brancos paulistas.", fact: "A maioria dos bandeirantes eram mamelucos, e os indígenas, livres ou escravizados, formavam a maior parte das tropas, como guias, carregadores e guerreiros. Muitas bandeiras tinham como objetivo principal escravizar indígenas." },
    { kind: "myth", myth: "As minas de prata de Moribeca foram encontradas e escondidas.", fact: "Nunca se achou prova delas. A lenda nasceu de fracassos como o de Gabriel Soares e da busca por um 'novo Potosí'; o ouro, e não a prata, é que seria achado em Minas no fim do século XVII." },
    { kind: "myth", myth: "Os sertanejos são descendentes quase só de europeus, de 'tipo étnico mais puro'.", fact: "É a visão racial de Ribeiro em 1900. A população do sertão é profundamente mestiça, com forte ascendência indígena e africana, e muitos vaqueiros eram indígenas, mestiços e negros." },
    { kind: "myth", myth: "A expansão do gado foi uma ocupação pacífica de terras vazias.", fact: "O sertão era habitado. O avanço dos currais provocou guerras longas com os povos indígenas, como a Guerra dos Bárbaros (c. 1683–1713)." },
    { kind: "myth", myth: "Os bandeirantes eram cavaleiros europeus de botas de cano alto.", fact: "Eram em maioria mamelucos, andavam descalços, vestiam gibões de algodão acolchoado, falavam a língua geral tupi e usavam táticas indígenas nas matas." },
    { kind: "myth", myth: "A Guerra dos Emboabas foi uma luta contra estrangeiros europeus.", fact: "Foi um conflito entre paulistas, primeiros a explorar as minas, e colonos vindos de Portugal e de outras partes do Brasil — os 'emboabas' — pelo controle das lavras de ouro." },
    { kind: "myth", myth: "As minas de prata de Robério Dias existiam no sertão.", fact: "Por mais de um século se buscou o 'Sabarabuçu'; muitas amostras eram só galena ou minérios brilhantes. A busca, porém, ajudou a mapear o interior." },
  ],
  "jr-inconfidencia": [
    { kind: "myth", myth: "Os povos mestiços não têm capacidade de se governar, como escreveu Ribeiro.", fact: "É uma tese do racismo científico do século XIX, hoje rejeitada. As dificuldades políticas da América Latina vêm da história: escravidão, concentração de terras e herança colonial." },
    { kind: "myth", myth: "Tiradentes tinha barba e cabelos longos, como Cristo.", fact: "Não há retrato feito em vida. A imagem foi construída pela República após 1889; como alferes e preso, ele provavelmente tinha barba e cabeça raspadas." },
  ],
  "jr-franceses-holandeses": [
    { kind: "myth", myth: "Os holandeses atacaram o Brasil só por causa da guerra religiosa contra a Espanha.", fact: "A guerra pesou, mas Ribeiro e a historiografia atual destacam o comércio: o açúcar, as rotas atlânticas e a luta contra o monopólio ibérico. A WIC era uma empresa de acionistas que buscava lucro." },
    { kind: "myth", myth: "Anchieta ajudou o carrasco a executar o herege Bolés no Rio de Janeiro.", fact: "A história vem do cronista Simão de Vasconcelos, quase um século depois. Documentos indicam que Bolés foi enviado à Inquisição de Lisboa e degredado para a Índia; o próprio Ribeiro admite a dúvida em nota." },
    { kind: "myth", myth: "Os portugueses nunca deram nomes de datas aos lugares, por isso o Rio de Janeiro seria uma descoberta francesa.", fact: "Os portugueses batizaram boa parte do litoral pelo calendário dos santos em 1501–1502, e a baía recebeu o nome em 1º de janeiro de 1502." },
    { kind: "myth", myth: "Estácio de Sá morreu antes de Mem de Sá chegar para salvar o Rio.", fact: "Ribeiro conta assim, mas Estácio foi ferido justamente na batalha de Uruçumirim, em 20 de janeiro de 1567, ao lado das tropas trazidas pelo tio, e morreu semanas depois." },
    { kind: "myth", myth: "Calabar foi um simples traidor da pátria.", fact: "A colônia não tinha unidade nacional consolidada, e parte da população via o governo holandês como alternativa mais próspera e menos despótica que a ibérica." },
    { kind: "myth", myth: "Os franceses vieram ao Brasil por motivos religiosos.", fact: "Embora abrigassem calvinistas e católicos, os projetos franceses eram movidos sobretudo por armadores de Dieppe e Honfleur, interessados em quebrar o monopólio do pau-brasil e das especiarias." },
    { kind: "myth", myth: "A luta contra os holandeses mostrou um nacionalismo brasileiro.", fact: "Brancos, indígenas (terço de Camarão) e negros (terço de Henrique Dias) se uniram por alianças estratégicas e pontuais, não por um sentimento nacional como o entendemos hoje." },
  ],
  "jr-terra-habitantes": [
    { kind: "myth", myth: "Os indígenas não trabalhavam porque eram preguiçosos.", fact: "Plantavam roças, pescavam, caçavam e construíam aldeias. O que recusavam era o trabalho escravo nos engenhos, um regime estranho e violento. A ideia de 'índio preguiçoso' serviu para justificar a escravidão africana e indígena." },
    { kind: "myth", myth: "Os povos indígenas chegaram ao Brasil pouco antes dos portugueses.", fact: "Ribeiro achava que as grandes migrações cabiam num século. A arqueologia mostra ocupação de pelo menos 12 mil anos, como na região de Lagoa Santa (MG), onde foi achado o crânio de 'Luzia'." },
  ],
  "jr-capitanias": [
    { kind: "myth", myth: "As capitanias hereditárias foram um fracasso total.", fact: "Só Pernambuco e São Vicente prosperaram, mas Ribeiro as chama de 'a salvação certa da colônia': garantiram a ocupação inicial da costa sem gastos da Coroa. O sistema não acabou em 1548; foi limitado pelo Governo-Geral e só extinto no século XVIII, com Pombal." },
    { kind: "myth", myth: "As capitanias hereditárias trouxeram o feudalismo ao Brasil.", fact: "Os donatários tinham poderes quase senhoriais, como escreve Ribeiro, mas a terra era voltada a produzir açúcar e pau-brasil para o mercado europeu, com trabalho escravo. Por isso a maioria dos historiadores fala em um sistema mercantil, e não feudal." },
  ],
  "jr-governo-geral": [
    { kind: "myth", myth: "Orellana deu ao rio o nome Amazonas porque lutou contra as Amazonas gregas.", fact: "O nome vem do relato de frei Gaspar de Carvajal sobre mulheres guerreiras indígenas, comparadas às Amazonas da mitologia grega. Não se sabe se eram mulheres ou guerreiros de cabelos longos; o episódio mistura fato e lenda." },
    { kind: "myth", myth: "A briga entre o bispo Sardinha e Álvaro da Costa foi só um desentendimento religioso.", fact: "Foi uma crise política e moral profunda sobre o controle e o tratamento dado aos colonos e aos indígenas." },
    { kind: "myth", myth: "A morte do bispo pelos Caetés foi apenas uma tragédia isolada.", fact: "O episódio foi usado pela Coroa e pelos colonos para decretar 'guerra justa' e escravizar sistematicamente os Caetés." },
    { kind: "myth", myth: "Salvador nasceu como uma vila espontânea.", fact: "Foi a primeira cidade planejada do Brasil, com forte defesa na Cidade Alta por medo de ataques indígenas e estrangeiros." },
  ],
  "jr-descobrimento": [
    { kind: "myth", myth: "Caramuru dominou os indígenas porque eles se assustaram com um tiro de espingarda.", fact: "A cena do tiro é lenda. Diogo Álvares ganhou influência pelo casamento com Paraguaçu e pelas alianças de parentesco com os Tupinambás, que contavam muito na sociedade indígena." },
    { kind: "myth", myth: "O Brasil foi descoberto em 3 de maio.", fact: "A tradição fixou o dia da Invenção da Santa Cruz, mas a carta de Caminha confirma que a terra foi avistada em 22 de abril de 1500. Nem a reforma do calendário explica a diferença: com os dez dias suprimidos, 22 de abril viraria 2 de maio, e cronistas já falavam em 3 de maio antes de 1582." },
    { kind: "myth", myth: "Cabral chegou por acaso, desviado por tempestades.", fact: "O afastamento da costa africana foi a 'volta do mar', manobra planejada para aproveitar ventos e explorar terras dentro do limite do Tratado de Tordesilhas." },
    { kind: "myth", myth: "Na Idade Média, todos achavam que a Terra era plana.", fact: "Os eruditos sabiam desde a Antiguidade que a Terra era esférica. O debate com Colombo era sobre o tamanho do planeta: ele subestimou a distância até a Ásia." },
    { kind: "myth", myth: "O nome Brasil vem da ilha lendária Hy-Brasil, dos mapas medievais.", fact: "O país herdou o nome do pau-brasil. A palavra 'brasil' já designava na Europa uma madeira de tinta vermelha da Ásia, por causa da cor de brasa; a ilha lendária tem origem gaélica e não tem relação com o país." },
    { kind: "myth", myth: "A linha de Tordesilhas foi traçada porque a Igreja negava que a Terra fosse redonda.", fact: "Ribeiro repete essa ideia, mas a Igreja aceitava a esfericidade da Terra. O problema era técnico: não se sabia medir a longitude, e o tratado não definia onde ficava a linha do outro lado do globo — o que gerou a disputa pelas Molucas." },
    { kind: "myth", myth: "Os portugueses foram os primeiros europeus a chegar.", fact: "Pinzón e Diego de Lepe tocaram a costa norte meses antes, no início de 1500; a posse coube a Portugal por causa de Tordesilhas." },
  ],
};

export const BRASIL_NOMENCLATURE: NomenclatureCard[] = [
  { kind: "nomenclature", wrong: "Índio", right: "Indígena", why: "“Índio” nasce do erro de Colombo, que pensava estar nas Índias, e apaga a diversidade de mais de 300 povos. “Indígena” significa originário do lugar." },
  { kind: "nomenclature", wrong: "Descobrimento", right: "Chegada / Invasão portuguesa", why: "A terra já era habitada por milhões de pessoas; “descobrimento” adota apenas o ponto de vista europeu." },
];

export const entityById = (id: string) => ENTITIES.find((e) => e.id === id);
