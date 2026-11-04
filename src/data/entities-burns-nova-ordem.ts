import type { Entity, EntityMedia, EntityType, MythCard, NomenclatureCard } from "@/data/entities";

/** Fichas clicáveis e quadros do trecho de Burns "Uma Nova Ordem Mundial (1900–1945)". */
export function BURNS_NOVA_ORDEM_ENTITIES(): Entity[] {
  const ph = (t: string, caption: string): EntityMedia => ({ url: `https://placehold.co/600x400?text=${encodeURIComponent(t)}`, caption: caption + " Imagem provisória." });
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media: EntityMedia[], type: EntityType): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    // África
    p("abdullah-hassan", "Mohammed Abdullah Hassan", ["Mohammed Abdullah Hassan"], "Líder religioso e poeta somali (1856–1920) que comandou os dervixes contra britânicos, italianos e etíopes por cerca de vinte anos.", ["Os britânicos o apelidaram de 'Mad Mullah'."], [ph("Taleh", "Ruínas da fortaleza dervixe de Taleh (Somália).")], "person"),
    p("hereros", "Hereros", ["hereros"], "Povo pastor da Namíbia vítima, com os namas, do primeiro genocídio do século XX (1904–1908), cometido pelas tropas coloniais alemãs.", [], [ph("Hereros", "Sobreviventes hereros após a fuga pelo deserto do Omaheke (c. 1907).")], "tribe"),
    p("von-trotha", "Lothar von Trotha", ["Lothar von Trotha"], "General alemão (1848–1920) que assinou em 1904 a ordem de extermínio dos hereros.", [], [ph("Von Trotha", "Fotografia de Lothar von Trotha (c. 1904).")], "person"),
    p("maji-maji", "Rebelião Maji Maji", ["Rebelião Maji Maji"], "Levante (1905–1907) de povos da África Oriental Alemã contra o cultivo forçado de algodão, esmagado com uma política de fome.", [], [ph("Maji Maji", "Memorial Maji Maji em Songea (Tanzânia).")], "event"),
    p("uniao-sul-africana", "União Sul-Africana", ["União Sul-Africana"], "Domínio britânico autônomo (1910–1961) que uniu Cabo, Natal, Transvaal e Orange e institucionalizou a segregação racial.", ["Virou República da África do Sul em 1961."], [ph("União Sul-Africana", "Union Buildings, Pretória (1913).")], "government"),
    p("cna", "Congresso Nacional Africano", ["Congresso Nacional Africano"], "Partido fundado em 1912 para defender os direitos dos negros sul-africanos; liderou a luta contra o apartheid e governa o país desde 1994.", ["Nelson Mandela foi seu presidente."], [ph("CNA", "Fundadores do Congresso Nacional dos Nativos Sul-Africanos (1912).")], "party"),
    p("haile-selassie", "Haile Selassie", ["Haile Selassie"], "Regente (1916) e imperador da Etiópia (1930–1974), símbolo da resistência africana à ocupação italiana; deposto por militares em 1974.", ["Discursou na Liga das Nações em 1936 pedindo ajuda contra a Itália."], [ph("Haile Selassie", "Fotografia de Haile Selassie (c. 1934).")], "person"),
    p("rastafari", "Movimento rastafári", ["rastafári"], "Movimento religioso surgido na Jamaica nos anos 1930 que venera Haile Selassie e valoriza a herança africana.", [], [ph("Rastafári", "Bandeira e cores rastafári (verde, amarelo e vermelho).")], "text"),
    // Otomanos e Oriente Médio
    p("guerras-balcanicas", "Guerras Balcânicas", ["Guerras Balcânicas"], "Duas guerras (1912–1913) em que os Estados balcânicos tomaram quase todos os territórios europeus otomanos e depois brigaram entre si.", [], [ph("Guerras Balcânicas", "Tropas búlgaras em Adrianópolis (1913).")], "event"),
    p("sevres", "Tratado de Sèvres", ["Tratado de Sèvres"], "Tratado de 1920 que desmembrava o Império Otomano; rejeitado pelos nacionalistas turcos, foi substituído pelo de Lausanne (1923).", [], [ph("Sèvres", "Mapa do Tratado de Sèvres (1920).")], "text"),
    p("mehmed-vi", "Mehmed VI", ["Mehmed VI"], "Último sultão otomano (1918–1922), exilado após a abolição do sultanato.", [], [ph("Mehmed VI", "Fotografia de Mehmed VI deixando o palácio de Dolmabahçe (1922).")], "person"),
    p("ataturk", "Mustafa Kemal Atatürk", ["Mustafa Kemal"], "General e fundador da República da Turquia (1881–1938), presidente de 1923 até a morte, autor de reformas laicas e modernizadoras.", ["Destacou-se na defesa de Galípoli (1915)."], [ph("Atatürk", "Atatürk ensinando o alfabeto latino (1928).")], "person"),
    p("balfour", "Declaração Balfour", ["Declaração de Balfour"], "Carta de 1917 do chanceler britânico Arthur Balfour a Lord Rothschild apoiando um 'lar nacional para o povo judeu' na Palestina.", [], [ph("Balfour", "Original da Declaração Balfour (1917). Biblioteca Britânica.")], "text"),
    p("haganah", "Haganah", ["Haganah"], "Organização militar judaica (1920–1948) na Palestina sob mandato; deu origem às Forças de Defesa de Israel.", [], [ph("Haganah", "Membros da Haganah (década de 1940).")], "party"),
    p("sionismo", "Sionismo", ["movimento sionista"], "Movimento nacional judaico, organizado por Theodor Herzl a partir de 1897, que defendia um Estado judeu na Terra de Israel.", [], [ph("Basileia 1897", "Delegados do Primeiro Congresso Sionista, Basileia (1897).")], "party"),
    // China e Japão
    p("boxers", "Rebelião dos Boxers", ["Rebelião dos Boxers"], "Levante antiestrangeiro e anticristão (1899–1901) no Norte da China, esmagado por uma coalizão de oito potências.", [], [ph("Boxers", "Membro da Sociedade dos Punhos Justos e Harmoniosos (1900).")], "event"),
    p("cixi", "Cixi", ["Cixi"], "Imperatriz-viúva (1835–1908) que controlou a corte Qing por quase cinco décadas e apoiou os boxers em 1900.", [], [ph("Cixi", "Fotografia da imperatriz-viúva Cixi, Yu Xunling (c. 1903).")], "person"),
    p("sun-yat-sen", "Sun Yat-sen", ["Sun Yat-Sen", "Sun Yat-sen"], "Médico e revolucionário (1866–1925), 'pai da China moderna', primeiro presidente provisório da República e fundador do Kuomintang.", ["Seus 'Três Princípios do Povo': nacionalismo, democracia e bem-estar."], [ph("Sun Yat-sen", "Fotografia de Sun Yat-sen (c. 1912).")], "person"),
    p("kuomintang", "Kuomintang", ["Kuomintang"], "Partido Nacionalista Chinês, fundado em 1912; governou a China até 1949 e depois Taiwan.", [], [ph("Kuomintang", "Emblema do Kuomintang.")], "party"),
    p("puyi", "Puyi", ["Puyi"], "Último imperador da China (1906–1967), abdicou aos 6 anos e foi depois governante-fantoche de Manchukuo.", ["Terminou a vida como jardineiro em Pequim."], [ph("Puyi", "Puyi como imperador de Manchukuo (c. 1934).")], "person"),
    p("manchukuo", "Manchukuo", ["Manchukuo"], "Estado-fantoche criado pelo Japão na Manchúria (1932–1945).", [], [ph("Manchukuo", "Cartaz de propaganda de Manchukuo (década de 1930).")], "government"),
    p("nanquim-1937", "Massacre de Nanquim", ["Estupro de Nanquim", "Massacre de Nanquim"], "Matança e estupro em massa de civis e prisioneiros chineses por tropas japonesas após a tomada de Nanquim (1937–1938).", [], [ph("Nanquim", "Memorial do Massacre de Nanquim (China).")], "disaster"),
    p("pearl-harbor", "Ataque a Pearl Harbor", ["Pearl Harbor"], "Ataque aéreo japonês de 7 de dezembro de 1941 à frota dos EUA no Havaí, que levou os Estados Unidos à Segunda Guerra.", [], [ph("Pearl Harbor", "O encouraçado USS Arizona em chamas (1941). Arquivos Nacionais dos EUA.")], "event"),
    p("hiroshima", "Bombas de Hiroshima e Nagasaki", ["Hiroshima"], "Bombardeios atômicos dos EUA (6 e 9 de agosto de 1945) que mataram mais de 200 mil pessoas até o fim daquele ano.", [], [ph("Hiroshima", "Cúpula da Bomba Atômica, Hiroshima. Patrimônio Mundial da UNESCO.")], "disaster"),
    p("mao", "Mao Zedong", ["Mao Zedong"], "Líder comunista (1893–1976) que comandou a Longa Marcha e fundou a República Popular da China em 1949.", ["Suas políticas posteriores, como o Grande Salto Adiante, causaram milhões de mortes."], [ph("Mao", "Mao Zedong em Yan'an (c. 1938).")], "person"),
    p("chiang", "Chiang Kai-shek", ["Chiang Kai-shek"], "Líder do Kuomintang (1887–1975) que unificou a China em 1928 e, derrotado em 1949, governou Taiwan.", [], [ph("Chiang", "Fotografia de Chiang Kai-shek (c. 1940).")], "person"),
    p("longa-marcha", "Longa Marcha", ["Longa Marcha"], "Retirada militar comunista (1934–1935) de Jiangxi a Shaanxi, cerca de 10 mil km, que consolidou a liderança de Mao.", [], [ph("Longa Marcha", "Ponte Luding, sobre o rio Dadu (China).")], "event"),
    // Índia
    p("cni", "Congresso Nacional Indiano", ["Congresso Nacional Indiano"], "Partido fundado em 1885 que liderou a independência da Índia e governou o país por décadas.", [], [ph("CNI", "Primeira sessão do Congresso Nacional Indiano, Bombaim (1885).")], "party"),
    p("gandhi", "Mohandas Gandhi", ["Mohandas Gandhi", "Gandhi"], "Advogado e líder (1869–1948) da luta não violenta (satyagraha) pela independência da Índia, assassinado em 1948.", ["Viveu 21 anos na África do Sul.", "O 2 de outubro, seu aniversário, é o Dia Internacional da Não Violência."], [ph("Gandhi", "Gandhi na Marcha do Sal (1930).")], "person"),
    p("amritsar", "Massacre de Amritsar", ["Amritsar"], "Massacre de manifestantes desarmados no jardim de Jallianwala Bagh (13/4/1919) por tropas do general Dyer.", [], [ph("Jallianwala Bagh", "Memorial de Jallianwala Bagh, Amritsar (Índia).")], "disaster"),
    p("liga-muculmana", "Liga Muçulmana", ["Liga Muçulmana"], "Partido fundado em 1906 que, sob Muhammad Ali Jinnah, liderou a criação do Paquistão.", [], [ph("Jinnah", "Muhammad Ali Jinnah (c. 1945).")], "party"),
  ];
}

export const BURNS_NOVA_ORDEM_CARDS: Record<string, (MythCard | NomenclatureCard)[]> = {
  "ic-resistencia-africana": [
    { kind: "myth", myth: "Os africanos aceitaram a colonização sem resistir.", fact: "Houve resistência em quase todo o continente — dervixes, hereros, namas, Maji Maji, ashantis, zulus, etíopes. A maioria foi vencida pela superioridade militar europeia, não pela passividade." },
  ],
  "ic-uniao-sul-africana-etiopia": [
    { kind: "nomenclature", wrong: "A Etiópia foi a única nação africana nunca colonizada", right: "Etiópia e Libéria escaparam da partilha", why: "A Libéria também manteve a independência, e a Etiópia ficou ocupada pela Itália entre 1936 e 1941." },
  ],
  "ic-fim-otomano": [
    { kind: "nomenclature", wrong: "Protetorados britânicos e franceses", right: "Mandatos da Liga das Nações", why: "Síria, Líbano, Palestina, Transjordânia e Iraque foram entregues como mandatos, uma figura jurídica criada após a Primeira Guerra." },
  ],
  "ic-palestina-sionismo": [
    { kind: "myth", myth: "A ONU criou o Estado de Israel em 1948.", fact: "A ONU aprovou a partilha da Palestina em novembro de 1947; o Estado de Israel foi proclamado por David Ben-Gurion em 14 de maio de 1948." },
  ],
  "ic-boxers-1911": [
    { kind: "nomenclature", wrong: "Boxers", right: "Punhos Justos e Harmoniosos (Yihequan)", why: "'Boxers' foi o apelido dado pelos ocidentais por causa das artes marciais praticadas pelos membros da sociedade." },
  ],
  "ic-independencia-india": [
    { kind: "myth", myth: "A independência da Índia foi totalmente pacífica.", fact: "O movimento de Gandhi era não violento, mas a partição de 1947 foi acompanhada de massacres entre hindus, muçulmanos e siques, com centenas de milhares de mortos e cerca de 15 milhões de deslocados." },
  ],
};
