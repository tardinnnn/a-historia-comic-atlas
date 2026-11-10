import cap4 from "@/assets/bg-cap4.jpg";
import cap5 from "@/assets/bg-cap5.jpg";
import cap6 from "@/assets/bg-cap6.jpg";
import b1922 from "@/assets/bg-1922.jpg";
import b1945 from "@/assets/bg-1945.jpg";
import americas from "@/assets/c1-americas.jpg";
import type { StudySources, StudyTopic } from "@/data/chapter-types";
import { withRibeiro } from "@/data/chapter-brasil-ribeiro";
import { withRepublicaDidatico } from "@/data/didatico-imperialismo-republica";

/** História do Brasil: estudo completo (Capítulo 6 da leitura). */
export const BRASIL_SOURCES: StudySources = {
  schwarcz: { book: "Brasil: Uma Biografia", author: "Lilia Schwarcz e Heloisa Starling" },
  fausto: { book: "História do Brasil", author: "Boris Fausto" },
  prous: { book: "O Brasil antes dos Brasileiros", author: "André Prous" },
  neves: { book: "Os Primeiros Americanos / Luzia", author: "Walter Neves e Luís Beethoven Piló" },
  holanda: { book: "Raízes do Brasil", author: "Sérgio Buarque de Holanda" },
  freyre: { book: "Casa-Grande & Senzala", author: "Gilberto Freyre" },
  prado: { book: "Formação do Brasil Contemporâneo", author: "Caio Prado Júnior" },
  alencastro: { book: "O Trato dos Viventes", author: "Luiz Felipe de Alencastro" },
  gomes: { book: "1808 e 1822", author: "Laurentino Gomes" },
  carvalho: { book: "Cidadania no Brasil: O Longo Caminho", author: "José Murilo de Carvalho" },
  leal: { book: "Coronelismo, Enxada e Voto", author: "Victor Nunes Leal" },
  cunha: { book: "Os Sertões", author: "Euclides da Cunha" },
  doratioto: { book: "Maldita Guerra", author: "Francisco Doratioto" },
  gaspari: { book: "Coleção A Ditadura (Envergonhada, Escancarada…)", author: "Elio Gaspari" },
  skidmore: { book: "Brasil: de Getúlio a Castelo", author: "Thomas Skidmore" },
  napolitano: { book: "1964: História do Regime Militar Brasileiro", author: "Marcos Napolitano" },
  nobre: { book: "Imobilismo em Movimento", author: "Marcos Nobre" },
  ribeiro: { book: "História do Brasil (Biblioteca Básica Brasileira)", author: "João Ribeiro" },
  sevcenko: { book: "Literatura como Missão", author: "Nicolau Sevcenko" },
  limabarreto: { book: "Vida Urbana (crônicas)", author: "Lima Barreto" },
};

const fx = { smoke: 6, fog: true, dust: 20 };
const red = "var(--vivid-red)", mus = "var(--mustard)", cob = "var(--cobalt)";
type S = { h: string; p: string };
const t = (id: string, region: string, title: string, period: string, bg: string, accent: string, intro: string, sections: S[], facts: string[], sources: string[]): StudyTopic =>
  ({ id, region, title, period, bg, accent, fx, intro, sections, facts, sources });

const BASE_TOPICS: StudyTopic[] = [
  t("br-pre-cabralino", "Território brasileiro", "O Brasil antes de 1500: povoamento e povos originários", "Antes de 1500", americas, mus,
    "Milhares de anos antes da chegada dos portugueses, o território que viria a ser o Brasil já era habitado por milhões de pessoas, de culturas, línguas e modos de vida muito diferentes.",
    [
      { h: "Origens e migração", p: "A teoria mais aceita diz que os primeiros humanos chegaram à América pela Beríngia, ponte de terra entre a Ásia e o Alasca formada na última Era Glacial. A teoria 'Clovis primeiro' datava essa chegada em cerca de 13 mil anos atrás; hoje sítios como Monte Verde (Chile) sustentam o modelo 'Pré-Clovis', com ocupação mais antiga. Hipóteses de rotas costeiras pelo Pacífico e de contatos oceânicos também são debatidas." },
      { h: "Lagoa Santa (MG)", p: "Na região de Lagoa Santa foi encontrado o crânio de Luzia, com cerca de 11.500 anos — um dos fósseis humanos mais antigos das Américas. Os grupos dessa área eram caçadores-coletores que conviveram com a megafauna (preguiças-gigantes, tatus gigantes) e enterravam seus mortos em abrigos de pedra." },
      { h: "Serra da Capivara (PI)", p: "O Parque Nacional da Serra da Capivara, Patrimônio da Humanidade, reúne milhares de pinturas rupestres da Tradição Nordeste — cenas de caça, dança, sexo e rituais. Pesquisas de Niède Guidon defenderam datas muito antigas para a ocupação humana do local, tema ainda debatido entre arqueólogos." },
      { h: "Sítios do Sul e do Sudeste", p: "Grupos caçadores-coletores se adaptaram a ambientes variados: campos, cerrados e florestas. Com a extinção da megafauna no fim da Era Glacial, passaram a depender mais da caça de animais menores, da pesca e da coleta de frutos, sementes e raízes." },
      { h: "Povos dos sambaquis", p: "Sambaquis são grandes montes de conchas, ossos e restos de alimento construídos ao longo de séculos no litoral, de Santa Catarina ao Nordeste. Seus construtores viviam da pesca e da coleta de moluscos e usavam esses montes também como cemitérios e lugares de ritual, com esculturas de pedra chamadas zoólitos." },
      { h: "Troncos linguísticos e grupos", p: "Os Tupi-Guarani dominavam boa parte do litoral (Tupinambás, Tupiniquins, Carijós, Potiguaras). Os povos do tronco Macro-Jê, chamados pelos Tupi de 'Tapuias', ocupavam o planalto central e o interior. As famílias Aruaque e Caribe predominavam no norte e na bacia amazônica." },
      { h: "Sociedades complexas da Amazônia", p: "Na Ilha de Marajó, a cultura Marajoara (c. 400–1400) construiu aterros e produziu uma cerâmica ritual e funerária sofisticada. Em Santarém, a cultura Tapajônica formou aldeias densas e extensas, com cerâmica elaborada. Esses povos criaram a Terra Preta de Índio, solo fértil resultante de séculos de manejo de resíduos e carvão." },
      { h: "Organização social indígena", p: "Não havia Estado centralizado nem propriedade privada da terra: o território era de uso coletivo. A economia era de subsistência — caça, pesca, coleta e cultivo de mandioca e milho, além do manejo da floresta. A religiosidade era animista, com papel central do pajé, e a vida comunitária baseava-se em laços de parentesco e reciprocidade." },
    ],
    ["Luzia tem cerca de 11.500 anos.", "A Serra da Capivara é Patrimônio da Humanidade.", "Terra Preta: solo fértil criado por humanos.", "Estima-se que milhões de indígenas viviam aqui em 1500."], ["prous", "neves"]),

  t("br-colonia-inicio", "Brasil Colônia", "Chegada portuguesa, açúcar e administração colonial", "1500–1640", cap4, red,
    "Depois de 1500, Portugal transformou o território em colônia de exploração: primeiro com o pau-brasil, depois com o açúcar produzido por pessoas escravizadas.",
    [
      { h: "A chegada dos portugueses (1500)", p: "Dentro da expansão marítima portuguesa, a frota de Pedro Álvares Cabral, a caminho das Índias, chegou ao litoral da atual Bahia em 22 de abril de 1500. A Carta de Pero Vaz de Caminha ao rei D. Manuel descreveu a terra e os indígenas e é considerada a 'certidão de nascimento' do Brasil." },
      { h: "Pau-brasil e período pré-colonial (1500–1530)", p: "A extração do pau-brasil, usado para tingir tecidos, era monopólio da Coroa, arrendado a particulares. Os indígenas cortavam e carregavam a madeira em troca de objetos (escambo), e os portugueses mantinham feitorias no litoral. Franceses também traficavam pau-brasil, o que levou Portugal a enviar expedições guarda-costas e, em 1530, a expedição colonizadora de Martim Afonso de Sousa." },
      { h: "Capitanias hereditárias (1534)", p: "Sem recursos para colonizar sozinha, a Coroa dividiu o território em faixas doadas a capitães donatários, que deviam povoar e defender a terra à própria custa. A maioria fracassou por falta de dinheiro, ataques indígenas e distância; Pernambuco e São Vicente prosperaram." },
      { h: "Governo-Geral (1548)", p: "Para centralizar a administração, criou-se o Governo-Geral. Tomé de Sousa, o primeiro governador, fundou Salvador em 1549, primeira capital. Com ele vieram os jesuítas, e em 1551 foi criado o primeiro bispado do Brasil." },
      { h: "Jesuítas e catequese", p: "A Companhia de Jesus, com Manuel da Nóbrega e José de Anchieta, organizou aldeamentos e missões para catequizar os indígenas. Os jesuítas se opunham à escravização indígena, o que os pôs em conflito com colonos que queriam essa mão de obra; mas as missões também destruíram modos de vida e espalharam epidemias." },
      { h: "A economia açucareira", p: "O açúcar seguiu o modelo de plantation: latifúndio, monocultura voltada à exportação e trabalho escravizado. O engenho era o centro econômico e social, com a casa-grande do senhor, a senzala dos escravizados, a capela e a moenda. A escravização indígena foi sendo substituída pelo tráfico transatlântico de africanos, muito lucrativo para comerciantes e para a Coroa." },
      { h: "União Ibérica e invasões holandesas", p: "Entre 1580 e 1640, Portugal e suas colônias ficaram sob o rei da Espanha, o que tornou sem efeito prático a linha de Tordesilhas. Inimiga da Espanha, a Holanda, por meio da Companhia das Índias Ocidentais (WIC), invadiu Salvador (1624) e depois Pernambuco (1630). Maurício de Nassau governou o Recife (1637–1644), modernizando a cidade e trazendo artistas e cientistas. A Insurreição Pernambucana (1645–1654) expulsou os holandeses, que depois levaram o açúcar para as Antilhas." },
    ],
    ["Salvador foi a primeira capital (1549).", "Estima-se que quase 5 milhões de africanos foram trazidos escravizados ao Brasil.", "Nassau governou o Recife holandês.", "A Batalha dos Guararapes ocorreu na Insurreição Pernambucana."], ["schwarcz", "fausto", "freyre", "alencastro"]),

  t("br-colonia-ouro", "Brasil Colônia", "Expansão territorial, ouro e revoltas coloniais", "1640–1817", cap4, mus,
    "No século XVIII, o centro da colônia se deslocou do litoral açucareiro para as minas do interior, e o território ganhou quase o contorno atual.",
    [
      { h: "Entradas e bandeiras", p: "As entradas eram expedições oficiais; as bandeiras, partindo sobretudo de São Paulo, eram particulares. Os bandeirantes caçavam indígenas para escravizar (preação), atacavam missões jesuíticas e quilombos e procuravam metais preciosos, avançando muito além de Tordesilhas." },
      { h: "Pecuária e drogas do sertão", p: "O gado, proibido perto dos engenhos, foi levado para o interior e se espalhou pelo Vale do São Francisco, o 'Rio dos Currais'. Na Amazônia, expedições e missões exploravam as drogas do sertão — cacau, cravo, guaraná, salsaparrilha — com mão de obra indígena." },
      { h: "Tratado de Madri (1750)", p: "Negociado com participação de Alexandre de Gusmão, aplicou o princípio do uti possidetis: a terra pertence a quem a ocupa. Portugal e Espanha substituíram Tordesilhas por limites próximos aos atuais do Brasil." },
      { h: "A mineração", p: "No fim do século XVII foi descoberto ouro em Minas Gerais, depois em Goiás e Mato Grosso, além de diamantes no Tejuco (Diamantina). Uma corrida populacional esvaziou outras regiões e fez nascer cidades como Vila Rica (Ouro Preto), com vida urbana, irmandades e a arte barroca de Aleijadinho." },
      { h: "Impostos régios e a Derrama", p: "A Coroa cobrava o quinto (20% do ouro), fundido nas casas de fundição, além da finta e da capitação (imposto por escravizado). Quando a meta anual de ouro não era atingida, ameaçava-se a derrama: cobrança forçada dos atrasados sobre a população." },
      { h: "Mudança do eixo e reformas pombalinas", p: "Em 1763 a capital passou de Salvador para o Rio de Janeiro, porto de saída do ouro. O Marquês de Pombal, ministro de D. José I, expulsou os jesuítas (1759), extinguiu as capitanias hereditárias, criou companhias de comércio monopolistas e tornou o português obrigatório no lugar da língua geral." },
      { h: "Revoltas nativistas", p: "Sem objetivo de independência, protestavam contra abusos locais: a Aclamação de Amador Bueno (1641), a Guerra dos Emboabas (1707–1709, paulistas contra forasteiros nas minas), a Guerra dos Mascates (1710–1711, Olinda contra comerciantes do Recife) e a Revolta de Vila Rica (1720), de Filipe dos Santos, contra as casas de fundição." },
      { h: "Revoltas emancipatórias", p: "A Inconfidência Mineira (1789), da elite de Vila Rica inspirada pelo Iluminismo e pela independência dos EUA, foi denunciada antes de começar; Tiradentes foi enforcado em 1792. A Conjuração Baiana ou dos Alfaiates (1798) reuniu pessoas pobres, negras e mestiças pelo fim da escravidão e da desigualdade. A Revolução Pernambucana (1817) chegou a instalar um governo republicano por cerca de dois meses." },
    ],
    ["Capital no Rio de Janeiro desde 1763.", "O quinto era 20% do ouro.", "Tiradentes foi executado em 21 de abril de 1792.", "Aleijadinho é o grande nome do barroco mineiro."], ["schwarcz", "prado", "fausto"]),

  t("br-joanino-independencia", "Brasil", "Período joanino e Independência", "1808–1822", cap5, cob,
    "A fuga da corte portuguesa para o Rio de Janeiro inverteu a relação entre metrópole e colônia e abriu caminho para a Independência.",
    [
      { h: "A vinda da família real (1808)", p: "Com a invasão de Portugal pelas tropas de Napoleão, que exigia a adesão ao Bloqueio Continental, o príncipe regente D. João e a corte embarcaram para o Brasil escoltados pela marinha britânica, chegando em 1808." },
      { h: "Abertura dos portos (1808)", p: "Ainda em Salvador, D. João decretou a abertura dos portos às nações amigas, encerrando o pacto colonial — o monopólio comercial de Portugal. Na prática, a grande beneficiada foi a Inglaterra." },
      { h: "Transformações no Rio de Janeiro", p: "A cidade virou sede do império português: foram criados o Banco do Brasil, a Imprensa Régia, o Jardim Botânico, a Biblioteca Real e escolas de medicina; a Missão Artística Francesa (1816), com Debret e Taunay, registrou e ensinou artes." },
      { h: "Tratados de 1810", p: "O Tratado de Comércio e Navegação deu aos produtos ingleses tarifa de 15%, menor que a dos próprios portugueses, consolidando a dependência econômica em relação à Inglaterra." },
      { h: "Reino Unido e Revolução do Porto", p: "Em 1815 o Brasil foi elevado a Reino Unido a Portugal e Algarves, ganhando autonomia política. A Revolução Liberal do Porto (1820) exigiu a volta de D. João VI, que partiu em 1821, e as Cortes de Lisboa tentaram reduzir o Brasil novamente à condição de colônia." },
      { h: "O processo de Independência", p: "Pressionado a voltar, D. Pedro decidiu ficar no Dia do Fico (9 de janeiro de 1822). José Bonifácio, o 'Patriarca da Independência', e a princesa Leopoldina articularam o rompimento. Em 7 de setembro de 1822, às margens do Ipiranga, D. Pedro proclamou a independência e foi aclamado imperador. Houve guerras de independência na Bahia, no Pará, no Maranhão e na Cisplatina; o 2 de Julho de 1823 é data marcante na Bahia." },
    ],
    ["Abertura dos portos: 1808.", "Reino Unido a Portugal: 1815.", "Dia do Fico: 9/1/1822.", "Independência: 7/9/1822."], ["gomes", "schwarcz", "fausto"]),

  t("br-primeiro-reinado-regencias", "Império do Brasil", "Primeiro Reinado e Período Regencial", "1822–1840", cap5, red,
    "O novo país nasceu monarquia, com um imperador autoritário e províncias rebeldes que testaram a unidade do território.",
    [
      { h: "Constituição de 1824", p: "Depois de dissolver a Assembleia Constituinte, D. Pedro I outorgou a Constituição de 1824: criou o Poder Moderador, exclusivo do imperador, acima do Executivo, Legislativo e Judiciário; o voto era censitário (por renda); o catolicismo era religião oficial, e o regime do padroado submetia a Igreja ao Estado." },
      { h: "Confederação do Equador (1824)", p: "Pernambuco e outras províncias do Nordeste reagiram ao autoritarismo e à centralização, proclamando uma república. O movimento foi reprimido, e Frei Caneca foi executado em 1825." },
      { h: "Guerra da Cisplatina (1825–1828)", p: "A província Cisplatina lutou para se separar do Brasil, apoiada pela Argentina. A guerra cara e impopular terminou com a independência do Uruguai, mediada pela Inglaterra." },
      { h: "Crise e abdicação (1831)", p: "Gastos militares, a falência do primeiro Banco do Brasil (1829), o envolvimento do imperador na sucessão portuguesa e conflitos entre brasileiros e portugueses (Noite das Garrafadas) minaram seu apoio. Em 7 de abril de 1831, D. Pedro I abdicou em favor do filho Pedro, de 5 anos." },
      { h: "Regências e instabilidade", p: "O país foi governado por regentes: a Regência Trina Provisória, a Trina Permanente, e depois as Regências Unas de Feijó e Araújo Lima. O Ato Adicional de 1834 deu mais autonomia às províncias (assembleias provinciais); depois, o 'regresso' conservador recentralizou o poder. Feijó criou a Guarda Nacional (1831)." },
      { h: "Revoltas regenciais", p: "A Cabanagem (PA, 1835–1840) reuniu indígenas, mestiços e pobres e chegou a tomar Belém. A Sabinada (BA, 1837–1838) proclamou uma república provisória. A Balaiada (MA, 1838–1841) mobilizou vaqueiros e escravizados. A Revolta dos Malês (BA, 1835) foi um levante de africanos escravizados muçulmanos em Salvador. A Farroupilha (RS/SC, 1835–1845), de estancieiros gaúchos, criou a República Rio-Grandense e foi o conflito mais longo." },
      { h: "O Golpe da Maioridade (1840)", p: "Os liberais anteciparam a maioridade de D. Pedro II, que assumiu o trono aos 14 anos, apostando que a figura do imperador pacificaria o país." },
    ],
    ["A Constituição de 1824 durou até 1889.", "Poder Moderador: exclusivo do imperador.", "Uruguai independente em 1828.", "Farroupilha durou dez anos."], ["schwarcz", "carvalho", "fausto"]),

  t("br-segundo-reinado", "Império do Brasil", "Segundo Reinado: café, escravidão e fim do Império", "1840–1889", cap5, mus,
    "Meio século de estabilidade sob D. Pedro II, sustentado pelo café e pela escravidão — até que abolição, guerra e militares derrubaram a monarquia.",
    [
      { h: "Parlamentarismo às avessas", p: "A partir de 1847 criou-se o cargo de presidente do Conselho de Ministros. Diferentemente do modelo inglês, era o imperador, pelo Poder Moderador, quem escolhia o gabinete e podia dissolver a Câmara, alternando Liberais e Conservadores no poder — partidos com pouca diferença real ('nada mais conservador que um liberal no poder')." },
      { h: "O apogeu do café", p: "O café tornou-se o principal produto de exportação, primeiro no Vale do Paraíba (RJ/SP), com mão de obra escravizada, e depois no Oeste Paulista, com terras férteis, ferrovias e imigrantes." },
      { h: "Modernização e Era Mauá", p: "O Barão de Mauá investiu em ferrovias (a primeira em 1854), estaleiros, bancos, iluminação a gás e no cabo telegráfico submarino com a Europa — mas faliu diante da concorrência e da falta de apoio do governo." },
      { h: "Fim do tráfico e Lei de Terras (1850)", p: "Pressionado pela Inglaterra (Bill Aberdeen, 1845), o Brasil aprovou a Lei Eusébio de Queirós, que proibiu o tráfico transatlântico; cresceu então o tráfico interprovincial do Nordeste para o Sudeste cafeeiro. A Lei de Terras determinou que terras públicas só seriam obtidas por compra, dificultando o acesso de imigrantes pobres e libertos à propriedade." },
      { h: "Imigração europeia", p: "O senador Vergueiro adotou o sistema de parceria, com imigrantes endividados e frequentes conflitos. Depois, o governo de São Paulo passou a subsidiar a imigração, sobretudo de italianos, com trabalho assalariado no colonato." },
      { h: "Abolição gradual e movimento abolicionista", p: "A Lei do Ventre Livre (1871) libertou os filhos de escravizadas nascidos a partir dali, e a Lei dos Sexagenários (1885) libertou os maiores de 60 anos. A abolição ganhou as ruas com Luís Gama, André Rebouças, José do Patrocínio e Joaquim Nabuco, fugas em massa e quilombos como o do Jabaquara; o Ceará aboliu a escravidão em 1884. A Lei Áurea, assinada pela princesa Isabel em 13 de maio de 1888, aboliu a escravidão sem indenizar os senhores, mas também sem terra, educação ou integração para os libertos." },
      { h: "Política externa", p: "Na Questão Christie (1862–1865), incidentes com marinheiros ingleses levaram ao rompimento temporário de relações com a Inglaterra. Na Guerra do Paraguai (1864–1870), a Tríplice Aliança (Brasil, Argentina e Uruguai) enfrentou o Paraguai de Solano López. Foi o maior conflito armado da América do Sul: o Paraguai foi arrasado, e o Exército brasileiro saiu fortalecido e politizado." },
      { h: "A crise da monarquia", p: "Na Questão Religiosa, bispos que puniram maçons foram presos pelo governo. Na Questão Militar, oficiais influenciados pelo positivismo se sentiam desvalorizados pela elite civil. Após a abolição, fazendeiros sem indenização tornaram-se os 'republicanos de 14 de maio'. O Partido Republicano Paulista (1873) crescia. Em 15 de novembro de 1889, um golpe militar liderado pelo marechal Deodoro da Fonseca proclamou a República, e a família imperial foi exilada." },
    ],
    ["O Brasil foi o último país das Américas a abolir a escravidão.", "Lei Áurea: 13/5/1888.", "Primeira ferrovia: 1854 (Mauá).", "República: 15/11/1889."], ["schwarcz", "doratioto", "alencastro", "carvalho"]),

  t("br-republica-velha", "Primeira República", "Primeira República (República Velha)", "1889–1930", b1922, cob,
    "A República nasceu sem participação popular e logo foi capturada pelas oligarquias do café, enquanto o campo e as cidades se revoltavam.",
    [
      { h: "República da Espada (1889–1894)", p: "Deodoro da Fonseca governou com a Constituição de 1891: república federativa e presidencialista, Estado laico, voto aberto para homens alfabetizados maiores de 21 anos. A política do Encilhamento, de Rui Barbosa, emitiu muito dinheiro e gerou inflação e especulação. Deodoro renunciou em 1891; Floriano Peixoto, o 'Marechal de Ferro', consolidou a República reprimindo a Revolta da Armada e a Revolução Federalista no Sul." },
      { h: "Política dos governadores e café com leite", p: "Com Campos Sales, o governo federal apoiava as oligarquias estaduais, e estas elegiam deputados fiéis ao presidente; a Comissão Verificadora 'degolava' opositores eleitos. São Paulo (café) e Minas Gerais (leite) alternaram-se, em grande parte, na presidência." },
      { h: "Coronelismo", p: "No interior, o coronel — grande proprietário — controlava os votos pelo 'voto de cabresto' (o voto era aberto), por favores, ameaças e fraudes (eleitores fantasmas, atas falsificadas), formando os 'currais eleitorais'." },
      { h: "Economia", p: "O café dominava as exportações. Pelo Convênio de Taubaté (1906), os estados compravam excedentes para sustentar os preços. A borracha viveu seu auge na Amazônia, e uma industrialização pontual surgiu em São Paulo e no Rio, com operários imigrantes." },
      { h: "Conflitos rurais", p: "Em Canudos (BA, 1896–1897), sertanejos seguidores de Antônio Conselheiro foram massacrados pelo Exército, episódio narrado em 'Os Sertões'. No Contestado (PR/SC, 1912–1916), camponeses expulsos por uma ferrovia e por uma madeireira lutaram em movimento messiânico. O cangaço, com Lampião, expressava a violência e a pobreza do sertão." },
      { h: "Conflitos urbanos e movimento operário", p: "A Revolta da Vacina (1904) explodiu no Rio contra a vacinação obrigatória de Oswaldo Cruz e as demolições da reforma urbana. A Revolta da Chibata (1910), liderada por João Cândido, enfrentou castigos físicos na Marinha. A Greve Geral de 1917 em São Paulo, de influência anarquista, parou a cidade; em 1922 foi fundado o Partido Comunista (PCB)." },
      { h: "A crise dos anos 1920", p: "O tenentismo reuniu jovens oficiais contra as oligarquias: os 18 do Forte de Copacabana (1922), a Revolta de 1924 em São Paulo e a Coluna Prestes, que percorreu cerca de 25 mil km pelo interior. A Semana de Arte Moderna (1922), com Mário e Oswald de Andrade, Anita Malfatti e Tarsila, rompeu com o academicismo." },
      { h: "Crise de 1929 e Revolução de 1930", p: "A quebra da Bolsa de Nova York derrubou o preço do café. Washington Luís (paulista) indicou outro paulista, Júlio Prestes, rompendo o café com leite. Minas, Rio Grande do Sul e Paraíba formaram a Aliança Liberal com Getúlio Vargas e João Pessoa. Derrotados nas urnas, e após o assassinato de João Pessoa, deflagraram a Revolução de 1930, que levou Vargas ao poder." },
    ],
    ["Constituição de 1891: voto aberto.", "Canudos foi destruída em 1897.", "Semana de Arte Moderna: 1922.", "Coluna Prestes: c. 25 mil km."], ["leal", "cunha", "carvalho", "fausto"]),

  t("br-era-vargas", "Brasil", "Era Vargas", "1930–1945", b1945, red,
    "Em quinze anos, Getúlio Vargas centralizou o Estado, criou as leis trabalhistas, industrializou o país e governou como ditador.",
    [
      { h: "Governo Provisório (1930–1934)", p: "Vargas fechou o Congresso, nomeou interventores nos estados e criou o Ministério do Trabalho. Em 1932, São Paulo pegou em armas na Revolução Constitucionalista, exigindo nova Constituição; foi derrotado militarmente, mas a Constituinte foi convocada." },
      { h: "Constituição de 1934", p: "Estabeleceu o voto secreto e o voto feminino (já previsto no Código Eleitoral de 1932), a Justiça Eleitoral e a Justiça do Trabalho, salário mínimo e jornada de 8 horas. Vargas foi eleito indiretamente presidente." },
      { h: "Polarização ideológica", p: "A Ação Integralista Brasileira (AIB), de Plínio Salgado, era um fascismo brasileiro ('Deus, Pátria e Família'). A Aliança Nacional Libertadora (ANL), frente antifascista com Luís Carlos Prestes, foi fechada; o levante comunista de 1935 (Intentona Comunista) fracassou e justificou forte repressão." },
      { h: "O golpe do Estado Novo (1937)", p: "O governo divulgou o Plano Cohen, um falso plano comunista, como pretexto para o golpe de 10 de novembro de 1937. A Constituição de 1937, a 'Polaca', fechou o Congresso, extinguiu os partidos e concentrou o poder no presidente." },
      { h: "Repressão e propaganda", p: "O DIP (Departamento de Imprensa e Propaganda) censurava jornais, rádio e cinema e promovia o culto a Vargas, 'pai dos pobres', com A Voz do Brasil. A polícia política de Filinto Müller prendia e torturava opositores." },
      { h: "Nacional-desenvolvimentismo e CLT", p: "O Estado investiu em indústria de base: Companhia Siderúrgica Nacional (Volta Redonda), Vale do Rio Doce, Fábrica Nacional de Motores. A CLT (1943) reuniu as leis trabalhistas, enquanto os sindicatos eram atrelados ao Estado." },
      { h: "O Brasil na Segunda Guerra", p: "Após hesitar entre Alemanha e EUA, o Brasil se aliou aos Aliados em troca de financiamento para Volta Redonda e declarou guerra ao Eixo em 1942, após ataques a navios brasileiros. A FEB (Força Expedicionária Brasileira) lutou na Itália a partir de 1944, com vitórias como Monte Castelo." },
      { h: "O fim do regime (1945)", p: "Era contraditório lutar contra o fascismo na Europa e manter uma ditadura em casa. Vargas anunciou eleições, mas o movimento queremista ('Queremos Getúlio') fez temer sua permanência, e os militares o depuseram em outubro de 1945." },
    ],
    ["Voto feminino: 1932/1934.", "CLT: 1943.", "CSN em Volta Redonda.", "Cerca de 25 mil brasileiros na FEB."], ["schwarcz", "skidmore", "fausto"]),

  t("br-republica-1946", "Brasil", "Período democrático (1946–1964)", "1946–1964", b1945, mus,
    "Dezoito anos de democracia marcados por desenvolvimento, populismo e crises — até o golpe de 1964.",
    [
      { h: "Governo Dutra (1946–1951)", p: "A Constituição de 1946 restabeleceu a democracia e as liberdades individuais. Alinhado aos EUA no início da Guerra Fria, Dutra rompeu relações com a URSS, cassou o registro do PCB e lançou o Plano SALTE (saúde, alimentação, transporte e energia)." },
      { h: "Segundo governo Vargas (1951–1954)", p: "Eleito pelo voto, Vargas adotou o nacionalismo econômico: a campanha 'O Petróleo é Nosso' levou à criação da Petrobras (1953), com monopólio estatal. A oposição da UDN, liderada por Carlos Lacerda, cresceu após o Atentado da Rua Tonelero, ligado à guarda pessoal do presidente. Pressionado, Vargas se suicidou em 24 de agosto de 1954, deixando a Carta-Testamento ('saio da vida para entrar na História')." },
      { h: "Governo JK (1956–1961)", p: "O Plano de Metas prometia '50 anos em 5', com investimentos em energia, transporte, indústria de base e automobilística (vinda de multinacionais). A meta-síntese foi Brasília, inaugurada em 1960 para interiorizar o desenvolvimento. O preço foi o aumento da dívida externa e da inflação." },
      { h: "Jânio Quadros (1961)", p: "Com a vassoura como símbolo, adotou medidas moralistas (proibiu o biquíni em concursos e brigas de galo) e uma Política Externa Independente, condecorando Che Guevara. Renunciou após sete meses, talvez esperando voltar com mais poderes." },
      { h: "Crise da posse e parlamentarismo", p: "Militares tentaram impedir a posse do vice João Goulart, visto como esquerdista. Leonel Brizola liderou a Campanha da Legalidade no Rio Grande do Sul. A solução foi o parlamentarismo (1961–1963), derrubado pelo plebiscito de 1963, que restaurou o presidencialismo." },
      { h: "Reformas de Base e golpe de 1964", p: "Jango propôs reformas agrária, urbana, educacional, tributária e eleitoral. Em reação, setores das elites, da classe média, da Igreja (Marcha da Família com Deus pela Liberdade) e dos militares, com apoio dos EUA (Operação Brother Sam), conspiraram. Entre 31 de março e 1º de abril de 1964, um golpe militar derrubou Goulart." },
    ],
    ["Petrobras: 1953.", "Brasília inaugurada em 21/4/1960.", "Jânio governou cerca de 7 meses.", "Plebiscito de 1963 restaurou o presidencialismo."], ["skidmore", "schwarcz", "fausto"]),

  t("br-ditadura", "Brasil", "Ditadura militar", "1964–1985", cap6, red,
    "Por 21 anos, generais governaram o país com censura, tortura e crescimento econômico concentrado — até a pressão popular trazer a democracia de volta.",
    [
      { h: "Atos Institucionais", p: "Os AI-1 a AI-4 cassaram mandatos, suspenderam direitos políticos, tornaram indiretas as eleições para presidente e governador e impuseram a Constituição de 1967. O AI-5 (13 de dezembro de 1968) foi o auge da repressão: fechou o Congresso, suspendeu o habeas corpus para crimes políticos e instituiu a censura prévia." },
      { h: "Bipartidarismo", p: "O AI-2 extinguiu os partidos e criou dois: a ARENA, de apoio ao governo, e o MDB, oposição consentida." },
      { h: "Castelo Branco e Costa e Silva", p: "Castelo Branco (1964–1967) estruturou o regime e lançou o PAEG, plano de ajuste econômico, e criou o SNI. Costa e Silva (1967–1969) enfrentou protestos estudantis (Passeata dos Cem Mil) e decretou o AI-5." },
      { h: "Médici: Anos de Chumbo e Milagre", p: "Sob Médici (1969–1974), a repressão chegou ao auge, com tortura e assassinatos nos DOI-CODI, combate à luta armada urbana e à Guerrilha do Araguaia. Ao mesmo tempo, o 'Milagre Econômico' trouxe crescimento acima de 10% ao ano, com endividamento externo, concentração de renda e grandes obras (Transamazônica, Ponte Rio-Niterói, Itaipu). O tricampeonato da Copa de 1970 foi usado pela propaganda ('Brasil, ame-o ou deixe-o')." },
      { h: "Geisel: abertura lenta e gradual", p: "Com a crise do petróleo (1973), o milagre acabou. Ernesto Geisel (1974–1979) iniciou a abertura 'lenta, gradual e segura', sob pressão da oposição e após mortes como a do jornalista Vladimir Herzog; revogou o AI-5 em 1978." },
      { h: "Figueiredo", p: "João Figueiredo (1979–1985) assinou a Lei da Anistia (1979), que permitiu a volta dos exilados mas também perdoou torturadores, e restabeleceu o pluripartidarismo. Enfrentou hiperinflação, crise da dívida externa e as greves do ABC, lideradas por Lula." },
      { h: "Diretas Já e redemocratização", p: "A campanha Diretas Já (1983–1984) foi uma das maiores mobilizações populares da história do país, pela Emenda Dante de Oliveira, rejeitada no Congresso. Em 1985, Tancredo Neves venceu Paulo Maluf no Colégio Eleitoral, encerrando 21 anos de regime militar." },
    ],
    ["AI-5: 13/12/1968.", "A Comissão Nacional da Verdade (2014) reconheceu 434 mortos e desaparecidos.", "Lei da Anistia: 1979.", "Diretas Já reuniram milhões nas ruas."], ["gaspari", "napolitano", "schwarcz"]),

  t("br-nova-republica", "Brasil", "Nova República", "1985–hoje", cap6, cob,
    "Desde 1985, o Brasil vive seu mais longo período democrático, com a Constituição de 1988, o fim da hiperinflação, políticas sociais e uma forte polarização política.",
    [
      { h: "Governo Sarney (1985–1990)", p: "Tancredo Neves adoeceu e morreu antes da posse, e o vice José Sarney assumiu. A Constituição de 1988, a 'Constituição Cidadã', garantiu direitos fundamentais, criou o SUS, acabou com a censura, estendeu o voto aos analfabetos e o facultou aos jovens de 16 anos. Os planos Cruzado (I e II), Bresser e Verão fracassaram contra a hiperinflação." },
      { h: "Governo Collor (1990–1992)", p: "Fernando Collor venceu Lula em 1989, na primeira eleição direta para presidente desde 1960. Abriu a economia às importações, iniciou privatizações e, no Plano Collor, confiscou as poupanças. Denúncias de corrupção envolvendo PC Farias e os protestos dos caras-pintadas levaram ao impeachment; Collor renunciou em dezembro de 1992, durante o julgamento." },
      { h: "Itamar Franco e o Plano Real (1992–1994)", p: "Com Fernando Henrique Cardoso como ministro da Fazenda, o Plano Real (URV e depois o real, em julho de 1994) finalmente controlou a inflação." },
      { h: "Governos FHC (1995–2002)", p: "FHC privatizou estatais como a Vale e o sistema Telebras, aprovou a emenda da reeleição (1997) e a Lei de Responsabilidade Fiscal (2000). Crises internacionais levaram à desvalorização do real (1999) e ao tripé macroeconômico." },
      { h: "Governos Lula (2003–2010)", p: "Com o boom das commodities e estabilidade econômica, ampliou o Bolsa Família, valorizou o salário mínimo e expandiu o acesso ao ensino superior (ProUni, REUNI). O escândalo do Mensalão (2005) abalou o governo. O Brasil ganhou projeção internacional (BRICS) e foi escolhido sede da Copa de 2014 e da Olimpíada de 2016." },
      { h: "Governos Dilma (2011–2016)", p: "Primeira mulher presidente do Brasil. As Jornadas de Junho de 2013 levaram multidões às ruas por serviços públicos e contra o sistema político. A Operação Lava Jato começou em 2014. Uma severa recessão (2014–2016) e a crise política culminaram no impeachment de 2016, por pedaladas fiscais, processo até hoje debatido." },
      { h: "Temer e Bolsonaro (2016–2022)", p: "Michel Temer aprovou o Teto de Gastos, a Reforma Trabalhista (2017) e decretou intervenção federal na segurança do Rio. Jair Bolsonaro, eleito em 2018 com a ascensão da nova direita e do conservadorismo, aprovou a Reforma da Previdência (2019), enfrentou a pandemia de COVID-19, que matou mais de 700 mil brasileiros, e protagonizou tensões institucionais e questionamentos ao sistema eleitoral." },
      { h: "Terceiro governo Lula (2023–2026)", p: "Lula venceu em 2022 a eleição mais acirrada da história. Em 8 de janeiro de 2023, apoiadores do ex-presidente invadiram e depredaram as sedes dos Três Poderes em Brasília. A Reforma Tributária (2023, regulamentada em 2024) criou o IVA dual para simplificar impostos. Em 2026, os debates giram em torno da transição ecológica, do uso de inteligência artificial na gestão pública, da reorganização do comércio internacional e do papel diplomático do Brasil no mundo." },
    ],
    ["Constituição de 1988: a mais duradoura da República.", "Plano Real: julho de 1994.", "Dois impeachments: Collor (1992) e Dilma (2016).", "8 de janeiro de 2023: ataque aos Três Poderes."], ["schwarcz", "carvalho", "nobre"]),
];
export const BRASIL_TOPICS: StudyTopic[] = withRepublicaDidatico(withRibeiro(BASE_TOPICS));
