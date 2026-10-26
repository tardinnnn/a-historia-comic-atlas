export type Chapter = { id: number; title: string };

/** Grandes eras exibidas na leitura; `parts` = blocos de conteúdo (0 = Pré-História) que compõem cada era. */
export const CHAPTERS: (Chapter & { parts: number[] })[] = [
  { id: 1, title: "Pré-História", parts: [0] },
  { id: 2, title: "Idade Antiga", parts: [1] },
  { id: 3, title: "Idade Média", parts: [3] },
  { id: 4, title: "Idade Moderna", parts: [4] },
  { id: 5, title: "Idade Contemporânea", parts: [5] },
  { id: 6, title: "História do Brasil", parts: [7] },
];

/** Era (1–5) a que pertence um bloco de conteúdo. */
export const eraOf = (part: number) => CHAPTERS.find((c) => c.parts.includes(part))!.id;

export type TimelineEvent = {
  id: string;
  chapter: number;
  title: string;
  period: string;
  year: number; // ano de referência para ordenar (negativo = a.C.)
  summary: string;
  details: string[];
};

const ev = (chapter: number, title: string, period: string, year: number, summary: string, details: string[]): TimelineEvent => ({
  id: `${chapter}-${title.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-")}`,
  chapter, title, period, year, summary, details,
});

const RAW: TimelineEvent[] = [
  // PRÉ-HISTÓRIA
  ev(0, "Os primeiros humanos", "c. 7 milhões–300 mil anos atrás", -3000000, "Na África surgem os hominídeos, ancestrais que andavam sobre duas pernas.", ["Australopithecus, como a famosa 'Lucy' (c. 3,2 milhões de anos), já caminhava ereto.", "O Homo habilis fabricou as primeiras ferramentas de pedra lascada.", "O Homo erectus dominou o fogo e saiu da África rumo à Ásia e à Europa."]),
  ev(0, "Paleolítico: a Idade da Pedra Lascada", "c. 2,5 milhões–10 mil a.C.", -300000, "O Homo sapiens surge e se espalha pelo planeta vivendo da caça e da coleta.", ["Grupos nômades seguiam os animais e as estações em busca de alimento.", "Os neandertais conviveram com o Homo sapiens na Europa até cerca de 40 mil anos atrás.", "Pinturas rupestres como as de Lascaux (França) e da Serra da Capivara (Brasil)."]),
  ev(0, "Neolítico: a Revolução Agrícola", "c. 10.000–4000 a.C.", -10000, "A agricultura e a domesticação de animais fixam os humanos à terra.", ["Começa no Crescente Fértil com trigo e cevada; depois arroz na China e milho na América.", "Surgem aldeias permanentes como Jericó e Çatalhüyük.", "Pedra polida, cerâmica e tecelagem mudam o cotidiano."]),
  ev(0, "Idade dos Metais", "c. 4000–1000 a.C.", -4000, "Cobre, bronze e ferro transformam ferramentas, armas e comércio.", ["O bronze (cobre + estanho) dá nome a uma era de guerreiros e trocas.", "Monumentos de pedra como Stonehenge marcam o calendário e o sagrado.", "As aldeias crescem até virar as primeiras cidades — e a escrita encerra a Pré-História."]),
  // CAPÍTULO 1
  ev(1, "Suméria", "c. 4500–1900 a.C.", -4500, "Primeira civilização urbana da Mesopotâmia, entre o Tigre e o Eufrates.", ["Cidades-Estado como Ur, Uruk e Lagash, cada uma com seu zigurate e deus protetor.", "Inventou a escrita cuneiforme (c. 3200 a.C.), a roda e o sistema sexagesimal.", "Epopeia de Gilgamesh e o império acádio de Sargão (c. 2334 a.C.), o primeiro império conhecido."]),
  ev(1, "Antigo Egito: o Antigo Império", "c. 2686–2181 a.C.", -2686, "Era das pirâmides, após a unificação do Alto e Baixo Egito por Menés (c. 3100 a.C.).", ["Faraó visto como deus vivo; administração centralizada e escribas.", "Pirâmide de degraus de Djoser (arquiteto Imhotep) e a Grande Pirâmide de Quéops em Gizé.", "Termina com secas, enfraquecimento do poder real e o Primeiro Período Intermediário."]),
  ev(1, "Antigo Egito: o Médio e o Novo Império", "c. 2055–1069 a.C.", -2055, "Reunificação, expansão militar e auge imperial do Egito.", ["Médio Império: reformas, literatura clássica e obras de irrigação no Faium.", "Invasão dos hicsos; o Novo Império expulsa-os e conquista Núbia e Levante.", "Hatshepsut, Aquenáton (culto a Aton), Tutancâmon e Ramsés II, que enfrentou os hititas em Kadesh (1274 a.C.)."]),
  ev(1, "Babilônia", "c. 1894–539 a.C.", -1894, "Cidade mesopotâmica que se tornou centro de poder e cultura.", ["Hamurábi (c. 1792–1750 a.C.) unificou a Mesopotâmia e criou seu célebre código de leis.", "Neobabilônia de Nabucodonosor II: Jardins Suspensos, Portão de Ishtar e cativeiro dos judeus.", "Conquistada por Ciro, o Grande, da Pérsia, em 539 a.C."]),
  ev(1, "Império Hitita", "c. 1600–1180 a.C.", -1600, "Potência da Anatólia, com capital em Hattusa.", ["Pioneiros no uso do ferro e dos carros de guerra leves.", "Batalha de Kadesh contra o Egito e o primeiro tratado de paz registrado (c. 1259 a.C.).", "Colapsou na crise da Idade do Bronze, ligada aos 'Povos do Mar'."]),
  ev(1, "Assíria", "c. 2025–609 a.C.", -2025, "Império militarista do norte da Mesopotâmia, com capitais em Assur e Nínive.", ["Exército profissional, cerco com máquinas e deportações em massa de povos.", "Assurbanipal reuniu em Nínive uma grande biblioteca de tabuletas.", "Destruída por babilônios e medos em 612–609 a.C."]),
  ev(1, "Fenícia", "c. 1500–300 a.C.", -1500, "Cidades marítimas do atual Líbano: Tiro, Sídon e Biblos.", ["Grandes navegadores e comerciantes de cedro e púrpura.", "Criaram o alfabeto fonético que deu origem ao grego e ao latino.", "Fundaram colônias no Mediterrâneo, como Cartago (c. 814 a.C.)."]),
  ev(1, "A Civilização do Vale do Indo", "c. 3300–1300 a.C.", -3300, "Civilização urbana do atual Paquistão e noroeste da Índia.", ["Cidades planejadas como Harappa e Mohenjo-Daro, com esgotos e ruas em grade.", "Escrita ainda não decifrada e pesos padronizados.", "Declinou possivelmente por mudanças climáticas e no curso dos rios."]),
  ev(1, "A Era Védica e o Hinduísmo", "c. 1500–500 a.C.", -1500, "Chegada dos povos indo-arianos e formação da religião hindu.", ["Os Vedas, hinos em sânscrito, são os textos sagrados mais antigos.", "Surge o sistema de castas (varnas): brâmanes, xátrias, vaixás e sudras.", "Upanixades desenvolvem as ideias de karma, samsara e moksha."]),
  ev(1, "A Antiga Civilização Chinesa", "c. 1600–256 a.C.", -1600, "Dinastias Shang e Zhou no vale do Rio Amarelo.", ["Os Shang usavam ossos oraculares, origem da escrita chinesa, e bronze refinado.", "Os Zhou criaram a ideia do 'Mandato do Céu' para legitimar o poder.", "Período dos Reinos Combatentes antecede a unificação."]),
  ev(1, "A Civilização Minoica", "c. 2700–1450 a.C.", -2700, "Primeira grande civilização europeia, na ilha de Creta.", ["Palácio de Cnossos, afrescos coloridos e o salto sobre touros.", "Escrita Linear A, ainda não decifrada; potência marítima comercial.", "Enfraquecida pela erupção de Thera e dominada pelos micênicos."]),
  ev(1, "A Civilização Micênica", "c. 1600–1100 a.C.", -1600, "Cultura guerreira da Grécia continental.", ["Cidadelas fortificadas como Micenas, com a Porta dos Leões.", "Escrita Linear B, uma forma antiga de grego.", "Base dos mitos da Guerra de Troia narrados por Homero."]),
  ev(1, "As Civilizações Olmeca e Chavín", "c. 1500–200 a.C.", -1500, "Primeiras culturas complexas da Mesoamérica e dos Andes.", ["Olmecas: cabeças colossais de basalto, culto ao jaguar e jogo de bola.", "Considerados a 'cultura-mãe' da Mesoamérica: calendário e escrita inicial.", "Chavín de Huántar, no Peru, foi centro religioso com templos e esculturas."]),
  // CAPÍTULO 2
  ev(2, "O Império Aquemênida", "550–330 a.C.", -550, "Primeiro Império Persa, fundado por Ciro, o Grande.", ["Ciro libertou os judeus da Babilônia; Dario I organizou as satrapias.", "Estrada Real, moeda padronizada e capital cerimonial em Persépolis.", "Guerras Médicas contra os gregos; conquistado por Alexandre."]),
  ev(2, "O Império Parta", "247 a.C.–224 d.C.", -247, "Dinastia arsácida que dominou o Irã e a Mesopotâmia.", ["Cavaleiros arqueiros famosos pelo 'tiro parta'.", "Derrotou Roma em Carras (53 a.C.).", "Controlava trechos da Rota da Seda."]),
  ev(2, "O Império Sassânida", "224–651 d.C.", 224, "Último império persa antes do Islã.", ["Zoroastrismo como religião oficial.", "Longas guerras contra Roma e Bizâncio.", "Conquistado pelos árabes muçulmanos no século VII."]),
  ev(2, "Os Hebreus e seu \"Deus Único e Verdadeiro\"", "c. 1200–586 a.C.", -1200, "Povo do monoteísmo que deu origem ao judaísmo.", ["Tradições de Abraão, Moisés e o Êxodo; reinos de Saul, Davi e Salomão.", "Templo de Jerusalém; divisão em reinos de Israel e Judá.", "Exílio na Babilônia (586 a.C.) e consolidação da Torá."]),
  ev(2, "O Nascimento do Cristianismo", "c. 30–380 d.C.", 30, "Religião baseada nos ensinamentos de Jesus de Nazaré.", ["Crucificação na Judeia romana; Paulo de Tarso espalha a fé.", "Perseguições até o Édito de Milão de Constantino (313).", "Teodósio torna-o religião oficial do Império em 380."]),
  ev(2, "O Reino de Cuche", "c. 1070 a.C.–350 d.C.", -1070, "Reino núbio ao sul do Egito, no atual Sudão.", ["Os faraós negros da 25ª dinastia governaram o Egito.", "Capitais em Napata e Meroé, com centenas de pirâmides.", "Centro de metalurgia do ferro; caiu diante de Axum."]),
  ev(2, "A Era Cartaginesa", "814–146 a.C.", -814, "Potência comercial fenícia no norte da África.", ["Dominou o Mediterrâneo ocidental.", "Guerras Púnicas contra Roma; Aníbal cruzou os Alpes com elefantes.", "Destruída por Roma em 146 a.C."]),
  ev(2, "O Budismo", "c. 528 a.C.", -528, "Ensinamentos de Siddhartha Gautama, o Buda.", ["Quatro Nobres Verdades e o Caminho Óctuplo para o fim do sofrimento.", "Rejeição das castas e busca do nirvana.", "Expandiu-se pela Ásia após o apoio do imperador Asoka."]),
  ev(2, "Os Impérios Maurya e Gupta e a Era Dourada da Índia", "321 a.C.–550 d.C.", -321, "Unificação da Índia e auge cultural.", ["Chandragupta Maurya fundou o império; Asoka converteu-se ao budismo.", "Os Gupta (320–550) promoveram ciência, arte e literatura.", "Sistema decimal e o conceito do zero."]),
  ev(2, "As Dinastias Chin e Han da China e Confúcio", "551 a.C.–220 d.C.", -221, "Unificação da China e base do Estado imperial.", ["Confúcio (551–479 a.C.) pregou ordem, hierarquia e virtude.", "Qin Shi Huang unificou a China em 221 a.C.: Grande Muralha e Exército de Terracota.", "Os Han criaram exames para o serviço público, o papel e a Rota da Seda."]),
  ev(2, "Os Etruscos e a Fundação de Roma", "c. 800–509 a.C.", -753, "Cultura italiana que influenciou a Roma nascente.", ["Lenda de Rômulo e Remo e fundação em 753 a.C.", "Reis etruscos governaram Roma.", "Expulsão de Tarquínio, o Soberbo, em 509 a.C."]),
  ev(2, "A Grécia Antiga e o Nascimento da Democracia", "c. 800–338 a.C.", -508, "Pólis gregas, filosofia e governo do povo.", ["Clístenes instaurou a democracia em Atenas (508 a.C.).", "Vitórias em Maratona e Salamina; era de Péricles e do Partenon.", "Sócrates, Platão e Aristóteles; Guerra do Peloponeso contra Esparta."]),
  ev(2, "Alexandre, o Grande e o Período Helenista", "336–31 a.C.", -336, "Conquistas macedônicas da Grécia à Índia.", ["Alexandre derrotou a Pérsia e fundou Alexandria.", "Após sua morte (323 a.C.), o império se dividiu entre generais.", "Biblioteca de Alexandria; fusão das culturas grega e oriental."]),
  ev(2, "A República Romana", "509–27 a.C.", -509, "Governo de cônsules e Senado.", ["Conflito entre patrícios e plebeus; Lei das Doze Tábuas.", "Expansão pelo Mediterrâneo após as Guerras Púnicas.", "Guerras civis, Júlio César e seu assassinato em 44 a.C."]),
  ev(2, "O Império Romano", "27 a.C.–476 d.C.", -27, "Roma governada por imperadores.", ["Augusto inicia a Pax Romana.", "Estradas, aquedutos e direito romano.", "Divisão do Império e queda do Ocidente em 476."]),
  ev(2, "Os Celtas", "c. 800 a.C.–100 d.C.", -800, "Povos da Europa central e ocidental.", ["Culturas de Hallstatt e La Tène, metalurgia refinada.", "Druidas e tradição oral.", "Conquistados por Roma na Gália e Britânia."]),
  ev(2, "Culturas Peruanas", "c. 200 a.C.–700 d.C.", -200, "Paracas, Nazca e Moche nos Andes e na costa.", ["Linhas de Nazca no deserto.", "Cerâmica realista e tumbas reais moches, como a do Senhor de Sipán.", "Irrigação avançada."]),
  ev(2, "Outras Culturas nas Américas", "c. 1000 a.C.–1000 d.C.", -1000, "Povos da América do Norte e Caribe.", ["Construtores de montes de Adena e Hopewell.", "Povos ancestrais pueblo no sudoeste.", "Agricultura de milho, feijão e abóbora."]),
  // CAPÍTULO 3
  ev(3, "Axum, o Império de Gana e a Migração dos Bantos", "c. 100–1240 d.C.", 100, "Reinos africanos e grandes movimentos populacionais.", ["Axum (Etiópia) adotou o cristianismo no século IV e ergueu obeliscos.", "Gana enriqueceu com o comércio transaariano de ouro e sal.", "Bantos espalharam agricultura e ferro pelo sul da África."]),
  ev(3, "O Nascimento do Islamismo", "610–750", 610, "Religião revelada a Maomé em Meca.", ["Hégira para Medina em 622, início do calendário islâmico.", "O Alcorão e os Cinco Pilares.", "Califados Rashidun e Omíada expandem-se da Espanha à Índia."]),
  ev(3, "O Califado Abássida", "750–1258", 750, "Era de ouro islâmica com capital em Bagdá.", ["Casa da Sabedoria traduziu obras gregas e persas.", "Avanços em álgebra, medicina e astronomia.", "Bagdá saqueada pelos mongóis em 1258."]),
  ev(3, "O Califado Fatímida", "909–1171", 909, "Califado xiita no norte da África e no Egito.", ["Fundou o Cairo em 969.", "Universidade de Al-Azhar.", "Derrubado por Saladino."]),
  ev(3, "A Era Dourada da China", "618–1279", 618, "Dinastias Tang e Song.", ["Poesia Tang e comércio na Rota da Seda.", "Impressão, pólvora, bússola e papel-moeda.", "Grande crescimento urbano."]),
  ev(3, "As Reformas Taika no Japão", "645", 645, "Centralização inspirada na China Tang.", ["Terras sob controle imperial.", "Burocracia e impostos padronizados.", "Capital em Nara e depois Heian (Kyoto)."]),
  ev(3, "O Império Gaznávida", "977–1186", 977, "Dinastia turca no Afeganistão e norte da Índia.", ["Mahmud de Gázni fez incursões na Índia.", "Patrocinou o poeta Ferdowsi.", "Derrotado pelos seljúcidas e gúridas."]),
  ev(3, "O Império Bizantino", "330–1453", 330, "Império Romano do Oriente com capital em Constantinopla.", ["Justiniano codificou o direito romano e ergueu a Hagia Sophia.", "Ponte cultural entre Oriente e Ocidente.", "Caiu diante dos otomanos em 1453."]),
  ev(3, "Migrações Bárbaras", "c. 376–568", 376, "Povos germânicos e hunos entram no Império Romano.", ["Godos, vândalos, francos e lombardos.", "Átila, o Huno, ameaçou Roma.", "Formação dos reinos germânicos."]),
  ev(3, "O Crescimento do Cristianismo", "c. 500–1000", 500, "Expansão da Igreja pela Europa.", ["Mosteiros preservaram o saber, como os beneditinos.", "Conversão de anglo-saxões e escandinavos.", "Poder crescente do papado."]),
  ev(3, "O Império Franco e Carlos Magno", "481–843", 800, "O reino que unificou a Europa ocidental.", ["Clóvis converteu os francos.", "Carlos Magno coroado imperador em 800.", "Renascimento carolíngio e Tratado de Verdun (843)."]),
  ev(3, "Os Vikings", "793–1066", 793, "Navegadores escandinavos.", ["Ataque a Lindisfarne em 793.", "Comércio até Constantinopla; colônias na Islândia e Groenlândia.", "Chegaram à América do Norte (Vinlândia)."]),
  ev(3, "Os Eslavos e os Magiares", "c. 600–1000", 862, "Povos que formaram a Europa oriental.", ["Rus de Kiev fundada c. 862.", "Magiares fixaram-se na Hungria.", "Alfabeto cirílico."]),
  ev(3, "O Grande Cisma", "1054", 1054, "Separação das Igrejas católica e ortodoxa.", ["Disputas sobre autoridade papal.", "Excomunhões mútuas entre Roma e Constantinopla.", "Divisão que persiste até hoje."]),
  ev(3, "A Cidade Mexicana de Teotihuacán e os Impérios de Huari e Tiahuanaco", "c. 100–1000", 100, "Grandes centros urbanos da América antiga.", ["Teotihuacán: Pirâmides do Sol e da Lua.", "Huari e Tiahuanaco nos Andes.", "Centros de comércio e religião."]),
  ev(3, "Os Maias", "c. 250–900", 250, "Cidades-Estado da Mesoamérica.", ["Tikal, Palenque e Copán.", "Guerras entre cidades.", "Colapso do período clássico."]),
  ev(3, "A Cultura Maia", "c. 250–1500", 260, "Saber e arte dos maias.", ["Escrita hieroglífica e calendário de Contagem Longa.", "Uso do zero e astronomia precisa.", "Chichén Itzá no período pós-clássico."]),
  ev(3, "Os Toltecas", "c. 900–1168", 900, "Cultura guerreira do centro do México.", ["Capital em Tula.", "Culto a Quetzalcóatl.", "Influenciou os astecas."]),
  // CAPÍTULO 4
  ev(4, "Os Almorávidas Islâmicos e os Impérios Almôadas", "1040–1269", 1040, "Dinastias berberes do norte da África e da Espanha.", ["Almorávidas fundaram Marrakesh.", "Almôadas pregaram reforma religiosa.", "Derrotados em Las Navas de Tolosa (1212)."]),
  ev(4, "Os Impérios do Mali e Songhai na África Ocidental", "1235–1591", 1235, "Impérios ricos em ouro.", ["Sundiata fundou o Mali.", "Mansa Musa peregrinou a Meca em 1324.", "Tombuctu como centro de estudos; Songhai caiu diante do Marrocos."]),
  ev(4, "Os Impérios da África Ocidental, o Grande Zimbábue e a Costa Suaíli", "c. 1000–1500", 1100, "Reinos e cidades comerciais africanas.", ["Ifé e Benin com seus bronzes.", "Muralhas de pedra do Grande Zimbábue.", "Kilwa e Mombaça no comércio do Índico."]),
  ev(4, "As Explorações Portuguesas e o Advento do Tráfico de Escravos no Atlântico", "1415–1500", 1415, "Portugal abre rotas marítimas.", ["Henrique, o Navegador; tomada de Ceuta.", "Bartolomeu Dias e Vasco da Gama.", "Início do tráfico atlântico de africanos escravizados."]),
  ev(4, "Os Turcos Seljúcidas", "1037–1194", 1037, "Dinastia turca sunita.", ["Tomaram Bagdá em 1055.", "Venceram Bizâncio em Manzikert (1071).", "Provocaram o apelo pelas Cruzadas."]),
  ev(4, "As Cruzadas", "1096–1291", 1096, "Expedições cristãs à Terra Santa.", ["Tomada de Jerusalém em 1099.", "Saladino a reconquistou em 1187.", "A Quarta Cruzada saqueou Constantinopla (1204)."]),
  ev(4, "A Ascensão do Império Otomano", "1299–1453", 1299, "Expansão a partir da Anatólia.", ["Osman I fundou a dinastia.", "Janízaros como tropa de elite.", "Maomé II conquistou Constantinopla."]),
  ev(4, "O Império Otomano: Renascimento e Declínio", "1453–1700", 1520, "Auge e estagnação.", ["Solimão, o Magnífico, governou de 1520 a 1566.", "Cerco a Viena em 1529 e 1683.", "Derrota em Lepanto (1571)."]),
  ev(4, "O Império Safávida da Pérsia", "1501–1736", 1501, "Pérsia xiita.", ["Ismail I fundou o império.", "Abbas I e a capital Isfahan.", "Rivalidade com os otomanos."]),
  ev(4, "O Japão Unificado", "1467–1603", 1603, "Do caos à unificação.", ["Era Sengoku de guerras civis.", "Nobunaga, Hideyoshi e Tokugawa Ieyasu.", "Xogunato Tokugawa e isolamento."]),
  ev(4, "O Império Mongol", "1206–1368", 1206, "O maior império terrestre contíguo.", ["Gengis Khan unificou as tribos.", "Pax Mongolica na Rota da Seda.", "Kublai Khan fundou a dinastia Yuan."]),
  ev(4, "A Dinastia Timúrida", "1370–1507", 1370, "Império de Tamerlão.", ["Conquistas brutais da Pérsia à Índia.", "Samarcanda como capital.", "Ulugh Beg e a astronomia."]),
  ev(4, "A Peste Negra", "1347–1351", 1347, "Pandemia que matou cerca de um terço da Europa.", ["Peste bubônica transmitida por pulgas de ratos.", "Veio da Ásia pelo comércio.", "Escassez de mão de obra e revoltas camponesas."]),
  ev(4, "A Dinastia Ming na China", "1368–1644", 1368, "Restauração chinesa após os mongóis.", ["Cidade Proibida em Pequim.", "Viagens de Zheng He.", "Reconstrução da Grande Muralha."]),
  ev(4, "O Império Mogol na Índia e o Siquismo", "1526–1857", 1526, "Império islâmico na Índia.", ["Babur venceu em Panipat; Akbar promoveu tolerância.", "Shah Jahan ergueu o Taj Mahal.", "Guru Nanak fundou o siquismo."]),
  ev(4, "O Feudalismo e as Conquistas Normandas", "c. 900–1100", 1066, "Sociedade de senhores e vassalos.", ["Terras em troca de serviço militar.", "Guilherme venceu em Hastings em 1066.", "Domesday Book."]),
  ev(4, "O Crescimento do Comércio", "c. 1100–1400", 1150, "Renascimento comercial europeu.", ["Feiras e corporações de ofício.", "Liga Hanseática.", "Bancos de Veneza e Florença."]),
  ev(4, "A Guerra dos Cem Anos", "1337–1453", 1337, "Conflito entre Inglaterra e França.", ["Arqueiros ingleses em Crécy e Azincourt.", "Joana d'Arc libertou Orléans.", "A França expulsou os ingleses."]),
  ev(4, "A Renascença", "c. 1350–1600", 1400, "Renascimento das artes e do saber.", ["Começou em Florença com os Médici.", "Leonardo, Michelangelo e Rafael.", "Prensa de Gutenberg (c. 1450)."]),
  ev(4, "A Reforma Protestante e a Contrarreforma", "1517–1648", 1517, "Ruptura religiosa na Europa.", ["95 Teses de Lutero.", "Calvino e Henrique VIII.", "Concílio de Trento e jesuítas."]),
  ev(4, "As Explorações Europeias e os Impérios Mercantis", "1492–1700", 1492, "Expansão europeia pelo mundo.", ["Colombo chegou à América em 1492.", "Fernão de Magalhães circum-navegou o globo.", "Companhias das Índias Orientais."]),
  ev(4, "A Monarquia Absoluta: Carlos I e Luís XIV", "1625–1715", 1643, "Reis com poder ilimitado.", ["Carlos I executado após a guerra civil inglesa (1649).", "Luís XIV, o Rei Sol.", "Palácio de Versalhes."]),
  ev(4, "Os Astecas", "1325–1521", 1325, "Império do México central.", ["Fundação de Tenochtitlán.", "Tríplice Aliança.", "Sacrifícios humanos e chinampas."]),
  ev(4, "Os Incas", "1438–1533", 1438, "Império dos Andes.", ["Pachacútec expandiu o império.", "Estradas e quipus.", "Machu Picchu."]),
  ev(4, "Os Conquistadores Espanhóis", "1519–1572", 1519, "Conquista das Américas.", ["Cortés derrubou os astecas.", "Pizarro dominou os incas.", "Doenças europeias dizimaram os nativos."]),
  ev(4, "A Nova França", "1534–1763", 1534, "Colônias francesas na América do Norte.", ["Jacques Cartier explorou o São Lourenço.", "Champlain fundou Quebec (1608).", "Perdida para a Grã-Bretanha em 1763."]),
  ev(4, "Assentamentos Europeus na América do Norte", "1607–1700", 1607, "Colonização inglesa.", ["Jamestown em 1607.", "Peregrinos do Mayflower (1620).", "Treze Colônias."]),
  ev(4, "Descobertas Europeias nas Ilhas do Pacífico", "1520–1700", 1642, "Exploração da Oceania.", ["Magalhães cruzou o Pacífico.", "Abel Tasman chegou à Tasmânia e Nova Zelândia.", "Contato com povos polinésios."]),
  // CAPÍTULO 5
  ev(5, "Os Impérios Oyo e Ashanti", "c. 1600–1900", 1670, "Reinos da África Ocidental.", ["Oyo com cavalaria iorubá.", "Ashanti e o Trono de Ouro.", "Enriquecidos com o tráfico."]),
  ev(5, "Os Europeus Exploram o Interior da África", "1788–1880", 1850, "Expedições ao interior africano.", ["Mungo Park no Níger.", "Livingstone e Stanley.", "Busca das nascentes do Nilo."]),
  ev(5, "O Tráfico de Escravos e a Abolição da Escravatura", "1500–1888", 1807, "Comércio de seres humanos e sua abolição.", ["Cerca de 12 milhões de africanos transportados.", "Grã-Bretanha proíbe o tráfico em 1807.", "Brasil abole a escravidão em 1888."]),
  ev(5, "A Disputa pela África", "1881–1914", 1884, "Partilha colonial do continente.", ["Conferência de Berlim (1884–85).", "Somente a Etiópia e a Libéria resistiram.", "Fronteiras artificiais."]),
  ev(5, "O Sul da África", "1652–1902", 1652, "Colonos, zulus e britânicos.", ["Holandeses no Cabo em 1652.", "Reino Zulu de Shaka.", "Guerras dos Bôeres."]),
  ev(5, "O Xá Nader Governa a Pérsia", "1736–1747", 1736, "Conquistador persa.", ["Expulsou afegãos e otomanos.", "Saqueou Délhi em 1739.", "Levou o Trono do Pavão."]),
  ev(5, "O Apogeu da China Manchu", "1644–1799", 1662, "Dinastia Qing.", ["Imperadores Kangxi e Qianlong.", "Maior extensão territorial.", "Recusa do comércio britânico."]),
  ev(5, "Os Britânicos na Índia", "1757–1858", 1757, "Domínio colonial.", ["Batalha de Plassey.", "Companhia das Índias Orientais.", "Revolta dos Sipaios (1857)."]),
  ev(5, "As Guerras do Ópio e a Rebelião Taiping na China", "1839–1864", 1839, "Crise do Império Qing.", ["Ópio contrabandeado pelos britânicos.", "Hong Kong cedida em 1842.", "Rebelião Taiping deixou cerca de 20 milhões de mortos."]),
  ev(5, "A Restauração Meiji no Japão", "1868", 1868, "Modernização japonesa.", ["Fim do xogunato após a chegada de Perry.", "Industrialização acelerada.", "Exército moderno."]),
  ev(5, "A Ascensão da Rússia", "1682–1796", 1682, "Rússia como potência europeia.", ["Pedro, o Grande, fundou São Petersburgo.", "Catarina, a Grande.", "Expansão ao Mar Negro."]),
  ev(5, "As Guerras dos Anos 1700 e o Surgimento da Prússia", "1701–1763", 1740, "Conflitos europeus.", ["Guerra de Sucessão Espanhola.", "Frederico, o Grande, da Prússia.", "Guerra dos Sete Anos."]),
  ev(5, "A Era do Iluminismo", "c. 1685–1815", 1750, "Razão e direitos.", ["Locke, Voltaire e Rousseau.", "Montesquieu e separação dos poderes.", "A Enciclopédia."]),
  ev(5, "A Revolução Francesa", "1789–1799", 1789, "Fim do Antigo Regime.", ["Queda da Bastilha.", "Declaração dos Direitos do Homem.", "O Terror de Robespierre."]),
  ev(5, "As Guerras Revolucionárias e Napoleônicas da França e o Congresso de Viena", "1792–1815", 1799, "Napoleão domina a Europa.", ["Código Napoleônico.", "Derrota na Rússia (1812) e em Waterloo (1815).", "Congresso de Viena."]),
  ev(5, "A Revolução Industrial", "c. 1760–1840", 1760, "Máquinas transformam a produção.", ["Máquina a vapor de Watt.", "Fábricas têxteis.", "Ferrovias."]),
  ev(5, "Sociedade Industrial, Marxismo e Revoltas", "1830–1871", 1848, "Lutas operárias.", ["Condições precárias de trabalho.", "Manifesto Comunista (1848).", "Revoluções de 1848 e Comuna de Paris."]),
  ev(5, "\"A Questão Oriental\" e a Guerra da Crimeia", "1853–1856", 1853, "Disputa pelo declínio otomano.", ["Rússia contra Grã-Bretanha, França e otomanos.", "Florence Nightingale.", "Tratado de Paris."]),
  ev(5, "Migrações Populacionais", "1815–1914", 1845, "Milhões deixam a Europa.", ["Fome da Batata na Irlanda.", "Destinos: EUA, Argentina e Brasil.", "Trabalhadores asiáticos."]),
  ev(5, "A Ascensão do Estado Nacional", "1848–1871", 1861, "Nacionalismo.", ["Unificação italiana.", "Bismarck unifica a Alemanha em 1871.", "Nacionalismos."]),
  ev(5, "A Revolução Americana", "1775–1783", 1776, "Independência dos EUA.", ["Declaração de Independência (1776).", "George Washington.", "Constituição de 1787."]),
  ev(5, "As Guerras de Independência na América Latina", "1808–1825", 1810, "Fim do domínio ibérico.", ["Simón Bolívar e San Martín.", "Independência do Brasil (1822).", "Haiti (1804) e México (1821)."]),
  ev(5, "A Expansão Norte-Americana e o \"Destino Manifesto\"", "1803–1890", 1803, "Avanço para o Oeste.", ["Compra da Louisiana.", "Guerra contra o México.", "Remoção dos povos indígenas."]),
  ev(5, "A Guerra Civil Norte-Americana", "1861–1865", 1861, "Norte contra Sul.", ["Escravidão como questão central.", "Lincoln e a Proclamação de Emancipação.", "Vitória da União."]),
  ev(5, "O Capitão James Cook e os Assentamentos Europeus na Austrália", "1770–1850", 1770, "Colonização australiana.", ["Cook chegou à Baía de Botany (1770).", "Colônia penal em 1788.", "Aborígenes desapropriados."]),
  ev(5, "A Colonização Europeia da Nova Zelândia e das Ilhas do Pacífico", "1840–1900", 1840, "Domínio no Pacífico.", ["Tratado de Waitangi com os maoris (1840).", "Guerras da Nova Zelândia.", "Anexações do Havaí e Taiti."]),
  // CAPÍTULO 6
  ev(6, "Resistência ao Domínio Colonial Europeu", "1880–1920", 1896, "Revoltas contra o colonialismo.", ["Etiópia vence a Itália em Adwa (1896).", "Revolta Maji Maji.", "Guerra Herero."]),
  ev(6, "A União Sul-Africana e o Império Etíope", "1910–1936", 1910, "Dois rumos africanos.", ["União Sul-Africana com segregação racial.", "Fundação do CNA (1912).", "Haile Selassie e a invasão italiana."]),
  ev(6, "A Dissolução do Império Otomano", "1908–1923", 1922, "Fim do império.", ["Jovens Turcos.", "Genocídio armênio.", "Atatürk funda a República da Turquia (1923)."]),
  ev(6, "A Palestina e o Movimento Sionista", "1897–1948", 1917, "Conflito territorial.", ["Theodor Herzl.", "Declaração Balfour (1917).", "Criação de Israel (1948)."]),
  ev(6, "A Rebelião dos Boxers e a Revolução Chinesa de 1911", "1899–1912", 1900, "Fim do império chinês.", ["Rebelião contra estrangeiros.", "Sun Yat-sen.", "Queda da dinastia Qing."]),
  ev(6, "A Ascensão do Japão", "1894–1941", 1905, "Japão imperialista.", ["Vitória sobre a China (1895).", "Vitória sobre a Rússia (1905).", "Invasão da Manchúria (1931)."]),
  ev(6, "A Guerra Civil Chinesa", "1927–1949", 1927, "Nacionalistas contra comunistas.", ["Chiang Kai-shek.", "A Longa Marcha de Mao.", "República Popular da China (1949)."]),
  ev(6, "A Independência da Índia", "1885–1947", 1947, "Fim do domínio britânico.", ["Congresso Nacional Indiano.", "Gandhi e a desobediência civil.", "Partição em Índia e Paquistão."]),
  ev(6, "A Tríplice Entente e a Corrida Armamentista", "1882–1914", 1907, "Alianças e militarismo.", ["Tríplice Aliança.", "Tríplice Entente.", "Corrida naval anglo-alemã."]),
  ev(6, "A Eclosão da Primeira Guerra Mundial e a Frente Ocidental", "1914–1918", 1914, "Guerra de trincheiras.", ["Assassinato de Francisco Ferdinando.", "Somme e Verdun.", "Gás e metralhadoras."]),
  ev(6, "A Frente Oriental e Outros Palcos da Guerra", "1914–1918", 1915, "Guerra global.", ["Tannenberg.", "Galípoli.", "Lawrence da Arábia."]),
  ev(6, "O Fim da Grande Guerra", "1918–1919", 1918, "Armistício e paz.", ["Entrada dos EUA.", "Armistício de 11/11/1918.", "Tratado de Versalhes."]),
  ev(6, "A Gripe Espanhola", "1918–1920", 1918.5, "Pandemia global.", ["Até 50 milhões de mortos.", "Espalhada por tropas.", "Atingiu jovens adultos."]),
  ev(6, "O Sufrágio Feminino", "1893–1928", 1893, "Direito ao voto feminino.", ["Nova Zelândia, a primeira (1893).", "Sufragistas britânicas.", "Brasil em 1932."]),
  ev(6, "A Revolução Russa e a Ascensão da União Soviética", "1917–1953", 1917, "Revolução comunista.", ["Queda do czar.", "Lênin e os bolcheviques.", "Stálin e os gulags."]),
  ev(6, "Mussolini e a Ascensão do Fascismo Italiano", "1919–1943", 1922, "Fascismo.", ["Marcha sobre Roma.", "Estado totalitário.", "Invasão da Etiópia."]),
  ev(6, "Hitler e a Alemanha Nazista", "1933–1945", 1933, "Ditadura nazista.", ["Ascensão ao poder.", "Leis de Nuremberg.", "Noite dos Cristais."]),
  ev(6, "A Guerra Civil Espanhola", "1936–1939", 1936, "Ensaio da guerra mundial.", ["Republicanos contra Franco.", "Bombardeio de Guernica.", "Ditadura franquista."]),
  ev(6, "A Segunda Guerra Mundial", "1939–1945", 1939, "Maior conflito da história.", ["Invasão da Polônia.", "Batalha da Inglaterra e Barbarossa.", "Pearl Harbor."]),
  ev(6, "O Término da Segunda Guerra Mundial", "1943–1945", 1944, "Derrota do Eixo.", ["Stalingrado.", "Dia D.", "Rendição alemã."]),
  ev(6, "A Vitória no Japão e o Holocausto", "1941–1945", 1945, "Fim da guerra e genocídio.", ["Seis milhões de judeus assassinados.", "Hiroshima e Nagasaki.", "Rendição japonesa."]),
  ev(6, "Os Vibrantes Anos Vinte, a Grande Depressão e o New Deal de Roosevelt", "1920–1939", 1929, "Prosperidade e crise.", ["Jazz e consumo.", "Quebra da bolsa de 1929.", "New Deal."]),
  ev(6, "Desdobramentos nos Países Latino-Americanos", "1910–1950", 1930, "Mudanças na América Latina.", ["Revolução Mexicana.", "Vargas no Brasil.", "Perón na Argentina."]),
  ev(6, "A Commonwealth da Austrália e o Dominion da Nova Zelândia", "1901–1931", 1901, "Autonomia no Pacífico.", ["Federação australiana (1901).", "Domínio da Nova Zelândia (1907).", "Estatuto de Westminster."]),
];

export const TIMELINE: TimelineEvent[] = [...RAW].sort((a, b) => a.year - b.year);

export const formatYear = (y: number) => (y < 0 ? `${Math.abs(Math.round(y))} a.C.` : `${Math.round(y)}`);
