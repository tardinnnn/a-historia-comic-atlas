import americas from "@/assets/c1-americas.jpg";
import b1922 from "@/assets/bg-1922.jpg";
import type { StudyTopic } from "@/data/chapter-types";

/**
 * Burns — "Uma Nova Ordem Mundial (1900–1945)", partes "As Américas" e "Oceania".
 * Seções extras para "A Crise de 1929 e o New Deal" e dois temas novos.
 */
type S = { h: string; p: string };

export const ENTREGUERRAS_EXTRA: Record<string, S[]> = {
  "ic-crise-1929": [
    { h: "Ford e a era do automóvel", p: "Segundo Burns, os 'Vibrantes Anos Vinte' foram de enorme crescimento econômico e agitação cultural nas cidades norte-americanas. A produção em massa alimentava o consumo, e os aparelhos domésticos se generalizaram. A indústria automobilística, liderada por Henry Ford e sua linha de montagem, cresceu tanto que, por volta de 1930, havia nos EUA cerca de um automóvel para cada cinco habitantes — proporção que a Grã-Bretanha só atingiria nos anos 1960. Aviação, arranha-céus, rádio, cinema e jazz completavam a sensação de modernidade." },
    { h: "A Depressão se espalha", p: "Depois da quebra da Bolsa de Nova York, em outubro de 1929, os bancos norte-americanos repatriaram os empréstimos feitos à Europa, e o Congresso elevou as tarifas de importação (Lei Smoot-Hawley, 1930). Os outros países retaliaram, e o comércio internacional despencou. Nos EUA, a queda no preço das colheitas empobreceu o campo; centenas de milhares de pessoas perderam a casa, e o desemprego chegou a milhões. Com a indústria parada, caiu a procura por matérias-primas, o que atingiu a África, o Extremo Oriente e a América do Sul." },
    { h: "O fundo do poço (1932–1933)", p: "Entre 1930 e 1933, cerca de 9 mil bancos norte-americanos quebraram — quase dois em cada cinco dos que existiam em 1929 (Burns fala em um quinto). O desemprego atingiu 23,6% da força de trabalho em 1932 e cerca de 25% em 1933, com uns 13 a 15 milhões de desempregados. Franklin D. Roosevelt, eleito em novembro de 1932 e empossado em março de 1933, prometeu enfrentar a crise com o 'New Deal'." },
    { h: "Obras, Previdência e a recaída de 1937", p: "O New Deal incluiu a construção de milhares de estradas, escolas, pontes e prédios públicos, frentes de trabalho para desempregados e, em 1935, a Lei de Seguridade Social, que criou aposentadorias e seguro-desemprego. A economia melhorou, mas, quando o governo cortou gastos, voltou a despencar no outono de 1937. Segundo Burns, a Depressão só terminou de fato com o rearmamento e a entrada dos EUA na Segunda Guerra Mundial, em dezembro de 1941." },
  ],
};

const AMERICA_LATINA: StudyTopic = {
  id: "ic-america-latina-1910-1945", region: "América Latina", title: "Revolução Mexicana, Vargas e o Nacionalismo Latino-Americano", period: "1910–1945",
  bg: americas, accent: "var(--vivid-red)", fx: { smoke: 15, fog: false, dust: 30 },
  intro: "Na primeira metade do século XX, a América Latina viveu uma grande revolução social no México, a ascensão de Getúlio Vargas no Brasil e uma onda de nacionalismo contra a influência econômica dos Estados Unidos.",
  sections: [
    { h: "O fim do Porfiriato", p: "Porfirio Díaz tomou o poder no México em 1876 e foi presidente quase sem interrupção desde 1877 (houve um intervalo entre 1880 e 1884). Seu governo, o 'Porfiriato', modernizou ferrovias e minas com capital estrangeiro, mas concentrou terras nas mãos de poucos fazendeiros. A reeleição fraudulenta de 1910 — Burns a chama de 'quinta', mas foi a sétima — levou Francisco Madero a convocar a revolta, e Díaz renunciou e se exilou em 1911." },
    { h: "Uma guerra civil de muitas frentes", p: "A Revolução Mexicana virou uma guerra entre várias facções: Madero foi assassinado em 1913; Emiliano Zapata, no sul, lutava pela devolução das terras aos camponeses ('Terra e Liberdade'); Pancho Villa comandava os exércitos do norte; Venustiano Carranza e Álvaro Obregón organizaram o Estado. A Constituição de 1917 previu reforma agrária, direitos trabalhistas e propriedade nacional do subsolo. A fase armada costuma ser datada de 1910 a 1920, mas houve violência até a Guerra Cristera (1926–1929). Burns estima de 2 a 3 milhões de mortos; estudos demográficos recentes falam em cerca de 1,4 milhão de mortes a mais, numa população de uns 15 milhões." },
    { h: "O partido que governou 71 anos", p: "Em 1929, o presidente Plutarco Elías Calles fundou o Partido Nacional Revolucionário, para pôr fim às disputas armadas entre generais. Rebatizado Partido da Revolução Mexicana (1938) e depois Partido Revolucionário Institucional, o PRI (1946), governou o país sem interrupção até o ano 2000, quando Vicente Fox, do Partido Ação Nacional (PAN), venceu a eleição presidencial." },
    { h: "Café, crise e a Revolução de 1930", p: "No início do século XX, o Brasil produzia cerca de três quartos do café consumido no mundo. A Grande Depressão derrubou o preço do grão e enfraqueceu as oligarquias cafeeiras. O estopim, porém, foi político: a quebra do acordo entre São Paulo e Minas, a vitória contestada de Júlio Prestes e o assassinato de João Pessoa. Em outubro de 1930, um movimento armado liderado pela Aliança Liberal levou Getúlio Vargas ao poder." },
    { h: "Os quinze anos de Vargas", p: "Vargas governou de 1930 a 1945 — como ditador declarado a partir do golpe do Estado Novo (1937). Centralizou o Estado, criou os ministérios do Trabalho e da Educação, o salário mínimo (1940) e a Consolidação das Leis do Trabalho (1943), e impulsionou a indústria de base, como a Companhia Siderúrgica Nacional. Ao mesmo tempo, censurou a imprensa, perseguiu opositores e não fez reforma agrária — os direitos trabalhistas, aliás, não chegaram aos trabalhadores rurais." },
    { h: "A APRA e a 'Indo-América'", p: "Muitos latino-americanos se ressentiam da influência dos Estados Unidos, cujas empresas exploravam petróleo, minérios e plantações e interferiam na política interna. Em 1924, o exilado peruano Víctor Raúl Haya de la Torre fundou na Cidade do México a Aliança Popular Revolucionária Americana (APRA), o 'movimento aprista', que pregava o combate ao imperialismo norte-americano e a unidade política da 'Indo-América' — os povos latino-americanos de raízes indígenas. Em 1933, o presidente peruano Luis Sánchez Cerro foi assassinado por um militante aprista; seguiram-se décadas de proibição e conflito entre a APRA e o governo. O partido só chegou à presidência em 1985, com Alan García." },
    { h: "Cárdenas e o petróleo mexicano", p: "Lázaro Cárdenas (presidente de 1934 a 1940) distribuiu cerca de 18 milhões de hectares a camponeses e, em 18 de março de 1938, nacionalizou o petróleo das companhias norte-americanas e britânicas, criando a Pemex. A Grã-Bretanha rompeu relações diplomáticas, e as empresas organizaram um boicote internacional ao petróleo mexicano. Sem compradores, o México vendeu petróleo à Alemanha nazista e à Itália fascista em 1938–1939. Com a guerra e o bloqueio britânico, essas vendas cessaram; em 1942, depois que submarinos alemães afundaram petroleiros mexicanos, o México declarou guerra ao Eixo." },
  ],
  facts: ["Revolução Mexicana: início em 1910.", "Constituição mexicana: 1917.", "O PRI governou o México até 2000.", "Revolução de 1930: Vargas no poder.", "Petróleo mexicano nacionalizado em 1938."],
  sources: ["burns"],
};

const OCEANIA_DOMINIOS: StudyTopic = {
  id: "ic-australia-nova-zelandia", region: "Oceania", title: "A Commonwealth da Austrália e o Domínio da Nova Zelândia", period: "1901–1947",
  bg: b1922, accent: "var(--cobalt)", fx: { smoke: 0, fog: true, dust: 15 },
  intro: "No início do século XX, Austrália e Nova Zelândia deixaram de ser colônias e se tornaram países autônomos dentro do Império Britânico, lutaram ao lado de Londres nas guerras mundiais e enfrentaram a Depressão com políticas sociais pioneiras.",
  sections: [
    { h: "A federação australiana (1901)", p: "Em 1º de janeiro de 1901, as seis colônias australianas se uniram na Commonwealth da Austrália. Cada estado manteve seu governo, mas as leis federais tinham precedência; o país continuava ligado à Coroa Britânica e foi ganhando independência aos poucos. O local da nova capital, Canberra, foi escolhido em 1908; a cidade foi fundada em 1913 e o Parlamento se instalou ali em 1927." },
    { h: "Os aborígenes e as reservas", p: "Segundo Burns, por volta de 1930 os descendentes de europeus somavam 3,4 milhões — na verdade, a população total da Austrália passava de 6,4 milhões. Os aborígenes, que antes de 1788 eram talvez 750 mil a 1 milhão (as estimativas variam muito), tinham caído para cerca de 67 mil, e o governo passou a confiná-los em reservas e missões. Nessa época também se ampliou a retirada forçada de crianças aborígenes e mestiças de suas famílias — as 'Gerações Roubadas', pelas quais o governo australiano pediu desculpas oficiais em 2008." },
    { h: "O Anzac e a Depressão", p: "Na Primeira Guerra Mundial, a Austrália foi firme aliada da Grã-Bretanha e, com a Nova Zelândia, formou o Anzac (Australian and New Zealand Army Corps). O desembarque em Galípoli, em 25 de abril de 1915, virou o Dia do Anzac, data nacional nos dois países. A Grande Depressão atingiu duramente a Austrália, dependente da exportação de lã e trigo: em 1932, quase um terço dos sindicalizados estava sem trabalho. A recuperação, porém, foi relativamente rápida." },
    { h: "O Domínio da Nova Zelândia", p: "A Nova Zelândia recusou-se a entrar na federação australiana em 1901 e, em 1907, tornou-se um Domínio do Império Britânico — um país autônomo, mas com a política externa ainda sob tutela de Londres. Na década de 1920, já era praticamente autônoma." },
    { h: "Trabalhismo e bem-estar social", p: "A Depressão levou à vitória do primeiro governo trabalhista neozelandês, de Michael Joseph Savage, em 1935. Ele criou habitação pública e, com a Lei de Seguridade Social de 1938, um dos primeiros sistemas amplos de bem-estar social do mundo. Os maoris deveriam ter os mesmos direitos que os neozelandeses de origem europeia em moradia e benefícios — embora, na prática, as desigualdades persistissem." },
    { h: "Os maoris na guerra e a soberania", p: "Na Segunda Guerra Mundial, os maoris foram dispensados do recrutamento obrigatório, mas cerca de 16 a 17 mil se alistaram voluntariamente em várias funções; o 28º Batalhão (Maori) tornou-se uma das unidades mais condecoradas do exército neozelandês. Em 1947, a Nova Zelândia adotou o Estatuto de Westminster (1931) e passou a ter plena soberania legislativa. Burns fala em 'independência total', mas os últimos laços constitucionais com o Parlamento britânico só foram cortados em 1986; o monarca britânico continua chefe de Estado." },
  ],
  facts: ["Commonwealth da Austrália: 1º/1/1901.", "Canberra: capital federal, Parlamento desde 1927.", "Dia do Anzac: 25 de abril.", "Nova Zelândia: Domínio em 1907.", "Primeiro governo trabalhista neozelandês: 1935."],
  sources: ["burns"],
};

/** Temas a inserir depois de "A Crise de 1929 e o New Deal". */
export const ENTREGUERRAS_AFTER: Record<string, StudyTopic[]> = {
  "ic-crise-1929": [AMERICA_LATINA, OCEANIA_DOMINIOS],
};
