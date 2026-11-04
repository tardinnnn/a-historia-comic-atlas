import cap6 from "@/assets/bg-cap6.jpg";
import oriente from "@/assets/c1-oriente.jpg";
import china from "@/assets/c1-china.jpg";
import guerra from "@/assets/c1-guerra.jpg";
import b1939 from "@/assets/bg-1939.jpg";
import b1945 from "@/assets/bg-1945.jpg";
import type { StudyTopic } from "@/data/chapter-types";
import { EUROPA_AFTER_PRIMEIRA, EUROPA_AFTER_TOTALITARISMOS } from "@/data/burns-europa-guerras";

/**
 * Burns — "Uma Nova Ordem Mundial (1900–1945)": Oriente Médio, África e Extremo Oriente.
 * Temas novos da Idade Contemporânea, inseridos depois de temas-âncora.
 */
type S = { h: string; p: string };
const red = "var(--vivid-red)", mus = "var(--mustard)", cob = "var(--cobalt)";
const fx = { smoke: 10, fog: false, dust: 25 };
const t = (id: string, region: string, title: string, period: string, bg: string, accent: string, intro: string, sections: S[], facts: string[]): StudyTopic =>
  ({ id, region, title, period, bg, accent, fx, intro, sections, facts, sources: ["burns"] });

const RESISTENCIA = t("ic-resistencia-africana", "África", "A Resistência ao Domínio Colonial na África", "1899–1920", cap6, red,
  "Enquanto os europeus repartiam o continente, os africanos subjugados se revoltaram. Faltava coesão às resistências, e a tecnologia militar europeia esmagou a maioria delas — às vezes com violência genocida.",
  [
    { h: "Os dervixes da Somália", p: "Segundo Burns, algumas das rebeliões mais acirradas ocorreram no Nordeste da África — nos atuais Egito, Sudão e Somália —, sobretudo quando a luta era em defesa do islã. Quando as terras somalis foram repartidas entre Grã-Bretanha, Itália, Etiópia e França, os muçulmanos do Chifre da África formaram um exército, os 'dervixes', e um Estado governado pelo líder religioso Mohammed Abdullah Hassan. Eles mantiveram os britânicos a distância por cerca de vinte anos (1899–1920), até serem derrotados em 1920 por uma das primeiras campanhas de bombardeio aéreo colonial." },
    { h: "O genocídio dos hereros e namas", p: "Na África do Sudoeste Alemã (atual Namíbia), os hereros, privados de suas terras e rebanhos, se levantaram em 1904; os namas aderiram meses depois. O general Lothar von Trotha ordenou o extermínio: rebeldes eram fuzilados, famílias foram empurradas para o deserto do Omaheke e os sobreviventes, enviados a campos de trabalho forçado. Mais de 75% dos hereros morreram — de cerca de 80 mil antes de 1904 restavam uns 15 mil em 1911. Em 2021, a Alemanha reconheceu oficialmente o massacre como genocídio." },
    { h: "A Rebelião Maji Maji", p: "Na África Oriental Alemã (atual Tanzânia), a obrigação de plantar algodão para exportação provocou a Rebelião Maji Maji (1905–1907). O nome vem da palavra suaíli maji, 'água': um médium, Kinjikitile Ngwale, convencera os rebeldes de que uma água mágica os protegeria das balas. O governo alemão esmagou a revolta destruindo sistematicamente aldeias, plantações e celeiros. A fome resultante matou, segundo Burns, cerca de 200 mil pessoas (as estimativas vão de 75 mil a 300 mil)." },
  ],
  ["Os dervixes resistiram até 1920.", "Herero: mais de 75% da população morreu.", "Maji significa 'água' em suaíli.", "A Alemanha reconheceu o genocídio herero em 2021."]);

const SA_ETIOPIA = t("ic-uniao-sul-africana-etiopia", "Sul e Chifre da África", "A União Sul-Africana e o Império Etíope", "1896–1942", cap6, mus,
  "No início do século XX, a África do Sul transformou a discriminação racial em lei, enquanto a Etiópia se manteve como símbolo de independência africana.",
  [
    { h: "A União Sul-Africana (1910)", p: "Em 1910, as antigas repúblicas bôeres do Transvaal e do Estado Livre de Orange se uniram às colônias do Cabo e de Natal para formar a União Sul-Africana, governo autônomo ligado à Coroa Britânica. Novas leis organizaram a discriminação contra os negros em quase toda a vida social e econômica. A Lei de Terras Nativas (1913) reservou à maioria negra apenas cerca de 7% do território, as 'reservas nativas' — ampliadas para cerca de 13% em 1936 (Burns arredonda para 10%)." },
    { h: "Sem voto e sem direitos", p: "No Transvaal e em Orange, o voto era vedado a toda a população não branca — negros, mestiços e asiáticos. No Cabo havia um voto restrito por renda e instrução, que incluía poucos negros e foi abolido em 1936; em Natal, a esmagadora maioria dos negros não tinha nenhum direito civil." },
    { h: "Nasce o Congresso Nacional Africano", p: "Em resposta, negros de classe média fundaram em 1912 o Congresso Nacional dos Nativos Sul-Africanos, para defender os direitos políticos da população negra. Rebatizado Congresso Nacional Africano (CNA) em 1923, tornou-se um movimento de massas a partir da década de 1940 e, décadas depois, a força que derrubaria o apartheid." },
    { h: "Adwa e Haile Selassie", p: "Ao derrotar os italianos em Adwa (1896), a Etiópia — ao lado da Libéria — escapou da partilha colonial. Em 1916, o ras (príncipe) Tafari Makonnen tornou-se regente e, em 1930, imperador com o nome de Haile Selassie, 'Poder da Santíssima Trindade'. Modernizou o país, mas teve de se exilar na Inglaterra entre 1936 e 1941, durante a ocupação italiana. Libertado o país por forças britânicas e etíopes, voltou e, em 1942, aboliu a escravidão — segundo Burns, havia cerca de 2 milhões de escravizados numa população de 26 milhões nos anos 1930." },
    { h: "O movimento rastafári", p: "Iniciado na Jamaica nos anos 1930, o movimento rastafári — cujo nome vem de 'Ras Tafari' — passou a venerar Haile Selassie como um messias que libertaria os povos africanos. Seus seguidores ainda vivem em várias partes do mundo, sobretudo na Jamaica, e o movimento ficou conhecido internacionalmente pelo reggae de Bob Marley." },
  ],
  ["União Sul-Africana: 1910.", "CNA fundado em 1912.", "Adwa (1896): vitória etíope sobre a Itália.", "Haile Selassie foi coroado em 1930."]);

const OTOMANO = t("ic-fim-otomano", "Bálcãs, Anatólia e Oriente Médio", "A Dissolução do Império Otomano e a Turquia de Atatürk", "1908–1938", guerra, red,
  "O 'homem doente da Europa' perdeu os Bálcãs, foi derrotado na Primeira Guerra e se desfez. De seus restos nasceram a Turquia republicana e os mandatos europeus no Oriente Médio.",
  [
    { h: "O 'homem doente da Europa'", p: "No século XIX, o Império Otomano perdera muitos territórios europeus — Grécia, Sérvia, Montenegro e Romênia — e províncias árabes: a Argélia (1830) e a Tunísia (1881) para a França, e o Egito, ocupado pelos britânicos em 1882. Em 1908, a Áustria-Hungria anexou a Bósnia e Herzegovina, e a Bulgária declarou independência." },
    { h: "Líbia e Guerras Balcânicas", p: "Na Guerra Ítalo-Turca (1911–1912), os otomanos perderam a atual Líbia. Aproveitando a fraqueza, a Liga Balcânica — Montenegro, Bulgária, Grécia e Sérvia — atacou o império. As Guerras Balcânicas (1912–1913) terminaram com a perda quase total dos territórios otomanos na Europa; na segunda delas, os antigos aliados lutaram entre si pelos despojos." },
    { h: "Derrota, genocídio e mandatos", p: "Aliado da Alemanha na Primeira Guerra Mundial, o império promoveu em 1915 o genocídio dos armênios, que matou cerca de 1 milhão de pessoas. Derrotado, assinou o Tratado de Sèvres (1920), que o obrigava a ceder os territórios não turcos. A Liga das Nações entregou a Síria e o Líbano à França e a Palestina, a Transjordânia e o Iraque à Grã-Bretanha, como 'mandatos' — que Burns chama de protetorados. Sèvres nunca entrou em vigor: foi substituído pelo Tratado de Lausanne (1923), após a guerra de independência turca." },
    { h: "Atatürk e a república", p: "O sultanato foi abolido em 1922 e o último sultão, Mehmed VI, partiu para o exílio. Em 29 de outubro de 1923, foi proclamada a República da Turquia, presidida pelo general Mustafa Kemal, que em 1934 adotou o sobrenome Atatürk, 'Pai dos Turcos'. Suas reformas buscavam um Estado moderno e laico: abolição do califado (1924), novos códigos civil e penal, alfabeto latino (1928) e voto feminino (1930 nas eleições locais, 1934 nas nacionais)." },
  ],
  ["Bulgária independente: 1908.", "Guerras Balcânicas: 1912–1913.", "República da Turquia: 1923.", "Alfabeto latino na Turquia: 1928."]);

const PALESTINA = t("ic-palestina-sionismo", "Oriente Médio · Palestina", "A Palestina sob Mandato e o Movimento Sionista", "1897–1948", b1939, cob,
  "Prometida a dois povos, a Palestina sob domínio britânico se tornou cenário de choques entre árabes e judeus que levariam à criação de Israel.",
  [
    { h: "O mandato e a Declaração Balfour", p: "Antigo território otomano, a Palestina — as terras a oeste do rio Jordão, com Jerusalém e Nazaré (Burns diz 'a leste', mas a área a leste formou a Transjordânia) — foi entregue à Grã-Bretanha como mandato após a Primeira Guerra Mundial. O texto do mandato incorporou a Declaração Balfour (1917), em que o governo britânico apoiava a criação de um 'lar nacional' para o povo judeu na Palestina." },
    { h: "O sionismo", p: "O movimento sionista, cujo nome vem do monte Sião, em Jerusalém, ganhara força desde o Primeiro Congresso Sionista, reunido em Basileia em 1897 por Theodor Herzl. Com a rejeição do mandato pelos árabes palestinos, os choques entre árabes e judeus se multiplicaram. Os judeus criaram a Haganah (1920), organização militar para defender seus assentamentos. Depois, grupos armados de direita, como o Irgun e o Lehi, passaram a lutar também contra os britânicos." },
    { h: "Imigração e revolta árabe", p: "Os assentamentos judaicos cresceram devagar até os anos 1930, quando a perseguição nazista acelerou a imigração. Alarmada, a população árabe promoveu a Grande Revolta Árabe (1936–1939), com greves e ataques a colonos judeus e às forças britânicas. Em 1937, a Comissão Peel concluiu que os dois lados não podiam ser reconciliados e propôs dividir a Palestina num Estado judeu e num árabe; a proposta foi rejeitada." },
    { h: "Rumo a 1948", p: "A Segunda Guerra Mundial trouxe nova onda de imigração judaica e atos de terrorismo na Palestina. Em 1947, a ONU aprovou a partilha do território em dois Estados; em 14 de maio de 1948, David Ben-Gurion proclamou o Estado de Israel, marco da vitória do sionismo — e, para os palestinos, início da Nakba, a 'catástrofe'." },
  ],
  ["Primeiro Congresso Sionista: 1897.", "Declaração Balfour: 1917.", "Grande Revolta Árabe: 1936–1939.", "Israel foi proclamado em 14 de maio de 1948."]);

const BOXERS = t("ic-boxers-1911", "Extremo Oriente · China", "A Rebelião dos Boxers e a Revolução Chinesa de 1911", "1899–1912", china, red,
  "A dinastia Qing nunca se recuperou da Rebelião Taiping. Pressionada por potências estrangeiras e por revoltas populares, caiu em 1911, encerrando mais de 2 mil anos de império.",
  [
    { h: "Os 'Punhos Justos e Harmoniosos'", p: "A crescente intervenção das potências estrangeiras, ávidas por comércio, e a expansão dos missionários cristãos despertaram profundo ressentimento. Uma sociedade secreta, os Punhos Justos e Harmoniosos (Yihequan), liderou o movimento que os ocidentais chamaram de Rebelião dos Boxers (1899–1901). Começou no Norte da China, onde a importação de mercadorias estrangeiras causara desemprego: os boxers atacavam missionários estrangeiros e cristãos chineses e destruíam ferrovias e linhas de telégrafo." },
    { h: "O cerco às legações e o Protocolo Boxer", p: "Os estrangeiros se refugiaram no Bairro das Legações, em Pequim, e o embaixador alemão foi morto. Em agosto de 1900, uma força de oito potências com cerca de 20 mil homens tomou a cidade. Em setembro de 1901, a imperatriz-viúva Cixi teve de aceitar o Protocolo Boxer, que impôs uma enorme indenização e deu aos estrangeiros ainda mais controle sobre as finanças do país. A Rússia ocupou a Manchúria (o que levou à Guerra Russo-Japonesa de 1904–1905), e os britânicos invadiram o Tibete (1903–1904). Segundo Burns, a China escapou da partilha em parte porque os boxers mostraram que ela provocaria enorme resistência popular." },
    { h: "Sun Yat-sen e o levante de Wuchang", p: "Os revolucionários liderados por Sun Yat-sen formaram uma aliança antimanchu, a Tongmenghui, em 1905. Depois do levante de Wuchang, em outubro de 1911, as províncias proclamaram a República da China, com Sun como presidente provisório (janeiro de 1912); no mesmo ano, seus seguidores fundaram o Kuomintang, o Partido Nacionalista." },
    { h: "O último imperador", p: "Em fevereiro de 1912, Puyi, o último imperador Qing, de apenas 6 anos, foi forçado a abdicar, encerrando mais de 2 mil anos de governo imperial na China, iniciado com a dinastia Qin em 221 a.C." },
  ],
  ["Boxers: 1899–1901.", "Cixi governou de fato por quase 50 anos.", "Levante de Wuchang: 10 de outubro de 1911.", "Puyi abdicou em 1912, aos 6 anos."]);

const JAPAO = t("ic-japao-expansao", "Extremo Oriente · Japão", "A Ascensão e a Expansão do Japão", "1894–1945", oriente, cob,
  "Industrializado e militarizado, o Japão derrotou a China e a Rússia e tentou dominar o Extremo Oriente — projeto que terminou com as bombas atômicas de 1945.",
  [
    { h: "Uma nova potência", p: "Por volta de 1900, o Japão era uma potência industrial com exército moderno e uma marinha que, em 1920, seria a terceira maior do mundo. Venceu a China na Primeira Guerra Sino-Japonesa (1894–1895), tomando Taiwan, e a Rússia na Guerra Russo-Japonesa (1904–1905); em 1910, anexou a Coreia." },
    { h: "Expansionismo e Manchúria", p: "Pobre em recursos naturais, o país adotou uma política expansionista e militarista para garantir matérias-primas e mercados. Na Primeira Guerra Mundial, ao lado dos Aliados, ocupou as possessões alemãs no Pacífico Norte e na península de Shandong. Passou a dominar o carvão e o minério de ferro da Manchúria. Em setembro de 1931, tropas japonesas tomaram Mukden (atual Shenyang) e a província inteira; em 1932, criaram o Estado-fantoche de Manchukuo, com Puyi como governante (imperador a partir de 1934)." },
    { h: "A Guerra Sino-Japonesa e Nanquim", p: "Em 1937, o Japão invadiu o restante da China, iniciando a Segunda Guerra Sino-Japonesa (1937–1945). Tomou Xangai e Nanquim no fim de 1937 e Cantão e Hankou (Wuhan) em 1938. No Massacre de Nanquim (dezembro de 1937 a janeiro de 1938), tropas japonesas mataram dezenas de milhares de civis e prisioneiros e estupraram milhares de mulheres — Burns cita cerca de 100 mil mortos; as estimativas vão de 40 mil a 300 mil. Em 1939, a guerra chegara a um impasse, e os japoneses não conseguiam derrotar os comunistas em Shaanxi." },
    { h: "Pearl Harbor e a derrota", p: "Em 1940–1941, o Japão ocupou a Indochina Francesa e, em 7 de dezembro de 1941, atacou a base norte-americana de Pearl Harbor, entrando na Segunda Guerra Mundial. Depois das bombas atômicas sobre Hiroshima (6 de agosto de 1945) e Nagasaki (9 de agosto), o Japão anunciou a rendição incondicional em 15 de agosto, assinada em 2 de setembro. Suas tropas deixaram a China, e o império foi desfeito pelos Aliados: Taiwan voltou à China, e a Coreia, libertada, foi dividida entre soviéticos e norte-americanos." },
  ],
  ["Taiwan japonesa: 1895–1945.", "Coreia anexada em 1910.", "Manchukuo: 1932.", "Pearl Harbor: 7 de dezembro de 1941."]);

const GUERRA_CIVIL_CHINA = t("ic-guerra-civil-china", "Extremo Oriente · China", "A Guerra Civil Chinesa e a Longa Marcha", "1911–1949", china, red,
  "Por quase quatro décadas, nacionalistas e comunistas disputaram a China. Da Longa Marcha à vitória de 1949, Mao Zedong transformou um partido acuado no poder de um país inteiro.",
  [
    { h: "Senhores da guerra e a Expedição do Norte", p: "Depois de 1911, o Kuomintang se mostrou um poder central fraco, e líderes regionais — os 'senhores da guerra' — retomaram o controle de seus territórios. Entre 1926 e 1928, sob Chiang Kai-shek, o partido reunificou o país na Expedição do Norte e transferiu a capital de Pequim para Nanquim." },
    { h: "Comunistas no campo", p: "O Partido Comunista Chinês, fundado em 1921 em Xangai, foi expurgado pelo Kuomintang em 1927, num massacre de militantes em Xangai. Passou então a atuar no campo, aliado a camponeses rebeldes, e controlou áreas do Sul. Em 1931, Mao Zedong e Zhu De criaram a República Soviética Chinesa na província de Jiangxi, que chegou a reunir cerca de 9 milhões de habitantes." },
    { h: "A Longa Marcha (1934–1935)", p: "Cercados pelo Kuomintang, os comunistas deixaram Jiangxi em 1934. Cerca de 80 mil homens percorreram, sempre combatendo, uns 10 mil quilômetros até a província de Shaanxi, na célebre Longa Marcha. Burns fala em 20 mil sobreviventes; muitos historiadores estimam menos de 10 mil da coluna principal. Mao, que firmou sua liderança durante a marcha, instalou o quartel-general em Yan'an (Burns escreve 'Ya'an', que é outra cidade)." },
    { h: "Frente Unida e vitória comunista", p: "Em 1937, comunistas e nacionalistas formaram uma frente unida contra a invasão japonesa. Os comunistas foram eficientes na guerrilha e ampliaram sua influência: no fim da guerra, segundo Burns, 96 milhões de chineses viviam sob seu controle. A guerra civil recomeçou em 1946 e terminou com vitória esmagadora dos comunistas. Em 1º de outubro de 1949, Mao proclamou a República Popular da China; Chiang Kai-shek e o Kuomintang se refugiaram em Taiwan." },
  ],
  ["PCC fundado em 1921.", "Longa Marcha: 1934–1935.", "Mao proclamou a República Popular em 1949.", "O Kuomintang governou Taiwan depois de 1949."]);

const INDIA = t("ic-independencia-india", "Sul da Ásia · Índia", "Gandhi e a Independência da Índia", "1885–1948", b1945, mus,
  "O Congresso Nacional Indiano transformou-se, com Gandhi, num movimento de massas não violento que obrigou os britânicos a deixar a Índia — ao preço de uma partição sangrenta.",
  [
    { h: "O Congresso Nacional Indiano", p: "Fundado em 1885, o Congresso Nacional Indiano (CNI) buscava inicialmente ampliar a participação indiana no governo. Em 1916, pelo Pacto de Lucknow, uniu-se à Liga Muçulmana para promover a aliança entre hindus e muçulmanos. A partir de 1920, sob Mohandas Gandhi, chamado Mahatma ('Grande Alma'), passou a reivindicar a autonomia por métodos não violentos." },
    { h: "O massacre de Amritsar (1919)", p: "Na Primeira Guerra, tropas indianas lutaram pelos britânicos, mas a agitação nacionalista cresceu, e o Raj britânico respondeu com as leis Rowlatt, de exceção. Gandhi convocou greves. Em 13 de abril de 1919, em Amritsar, no Punjab, tropas do general Reginald Dyer atiraram sobre uma multidão desarmada reunida no jardim de Jallianwala Bagh: os números oficiais falam em 379 mortos (Burns diz 372) e cerca de 1.200 feridos; fontes indianas estimam mais de mil mortos. Seguiram-se distúrbios em todo o Punjab." },
    { h: "Desobediência civil", p: "O CNI ganhou apoio maciço. Milhões aderiram às campanhas de desobediência civil de Gandhi, boicotando produtos e instituições britânicas. Em 1930, depois da Marcha do Sal, o governo prendeu Gandhi e mais de 60 mil pessoas. Em 1937, o Congresso venceu a maioria das eleições provinciais e continuou exigindo a independência total (purna swaraj), recusando a autonomia limitada oferecida por Londres; em 1942, lançou o movimento 'Deixem a Índia'." },
    { h: "Partição e assassinato", p: "Em 1947, em meio a violentos conflitos entre hindus e muçulmanos, o CNI e a Liga Muçulmana aceitaram dividir o território em dois domínios independentes: Índia, de maioria hindu, e Paquistão, de maioria muçulmana. A partição deslocou milhões de pessoas e matou centenas de milhares. Gandhi, contrário à divisão, ficou longe das comemorações. Em 30 de janeiro de 1948, foi assassinado em Délhi pelo nacionalista hindu Nathuram Godse." },
  ],
  ["CNI fundado em 1885.", "Amritsar: 13 de abril de 1919.", "Marcha do Sal: 1930.", "Independência e partição: agosto de 1947."]);

/** Temas a inserir depois do Imperialismo (somados aos já existentes). */
export const NOVA_ORDEM_AFTER_IMPERIALISMO: StudyTopic[] = [RESISTENCIA, SA_ETIOPIA, BOXERS];

/** Demais temas, por tema-âncora. */
export const NOVA_ORDEM_AFTER: Record<string, StudyTopic[]> = {
  "ic-primeira-guerra": [...EUROPA_AFTER_PRIMEIRA, OTOMANO, PALESTINA],
  "ic-totalitarismos": [...EUROPA_AFTER_TOTALITARISMOS, JAPAO],
  "ic-segunda-guerra": [GUERRA_CIVIL_CHINA, INDIA],
};
