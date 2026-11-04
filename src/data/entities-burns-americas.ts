import type { Entity, EntityMedia, EntityType, MythCard, NomenclatureCard } from "@/data/entities";

/** Fichas clicáveis e quadros do trecho de Burns sobre as Américas e a Oceania (1700–1900). */
export function BURNS_AMERICAS_ENTITIES(): Entity[] {
  const ph = (t: string, caption: string): EntityMedia => ({ url: `https://placehold.co/600x400?text=${encodeURIComponent(t)}`, caption: caption + " Imagem provisória." });
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media: EntityMedia[], type: EntityType): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    // Independência dos EUA
    p("jorge-iii", "Jorge III", ["Jorge III"], "Rei da Grã-Bretanha (1760–1820) durante a Independência dos Estados Unidos; recusou negociar os impostos com os colonos.", ["Teve um dos reinados mais longos da história britânica."], [ph("Jorge III", "Retrato de Jorge III, Allan Ramsay (c. 1762). Royal Collection.")], "person"),
    p("george-washington", "George Washington", ["George Washington"], "Comandante do Exército Continental (1775–1783) e primeiro presidente dos Estados Unidos (1789–1797).", ["Recusou um terceiro mandato, criando uma tradição só rompida por F. D. Roosevelt."], [ph("Washington", "Washington Atravessando o Delaware, Emanuel Leutze (1851). Metropolitan Museum (Nova York).")], "person"),
    p("yorktown", "Cerco de Yorktown", ["Yorktown"], "Cerco de 1781, na Virgínia, em que tropas norte-americanas e francesas e a frota francesa forçaram a rendição do general britânico Cornwallis.", ["Decidiu, na prática, a guerra de independência."], [ph("Yorktown", "Rendição de Lorde Cornwallis, John Trumbull (1820). Capitólio dos EUA.")], "event"),
    // América Latina
    p("jose-bonaparte", "José Bonaparte", ["José Bonaparte"], "Irmão mais velho de Napoleão, posto no trono da Espanha (1808–1813), o que desencadeou as juntas e as guerras de independência hispano-americanas.", [], [ph("José Bonaparte", "Retrato de José Bonaparte como rei da Espanha, François Gérard (c. 1808).")], "person"),
    p("simon-bolivar", "Simón Bolívar", ["Simón Bolívar"], "Militar e estadista venezuelano (1783–1830), 'o Libertador', que liderou a independência de Venezuela, Colômbia, Equador, Peru e Bolívia.", ["A Bolívia leva seu nome.", "Sonhava com uma confederação hispano-americana."], [ph("Bolívar", "Retrato de Simón Bolívar, José Gil de Castro (1825).")], "person"),
    p("gran-colombia", "Grande Colômbia", ["Grande Colômbia"], "República (1819–1831) que reuniu os atuais Venezuela, Colômbia, Equador e Panamá, presidida por Bolívar.", ["Dissolveu-se por rivalidades regionais."], [ph("Grande Colômbia", "Mapa da Grande Colômbia (c. 1824).")], "government"),
    p("san-martin", "José de San Martín", ["San Martín"], "General argentino (1778–1850) que libertou Argentina, Chile e Peru e foi 'Protetor' do Peru (1821–1822).", ["Atravessou os Andes com seu exército em 1817."], [ph("San Martín", "Retrato de José de San Martín (c. 1828).")], "person"),
    p("ohiggins", "Bernardo O'Higgins", ["Bernardo O’Higgins", "Bernardo O'Higgins"], "Líder da independência chilena (1778–1842), filho de um irlandês vice-rei do Peru; Diretor Supremo do Chile de 1817 a 1823.", [], [ph("O'Higgins", "Retrato de Bernardo O'Higgins, José Gil de Castro (1820).")], "person"),
    // Estados Unidos no séc. XIX
    p("compra-louisiana", "Compra da Louisiana", ["Compra da Louisiana"], "Aquisição (1803) de cerca de 2,1 milhões de km² da França de Napoleão por 15 milhões de dólares, quase dobrando o território dos EUA.", [], [ph("Louisiana", "Mapa da Compra da Louisiana (1803).")], "event"),
    p("destino-manifesto", "Destino Manifesto", ["destino manifesto"], "Expressão de John O'Sullivan (1845) que apresentava a expansão dos EUA como missão divina e justificava a remoção dos indígenas.", [], [ph("Progresso Americano", "Progresso Americano, John Gast (1872). Autry Museum (Los Angeles).")], "text"),
    p("little-bighorn", "Batalha de Little Bighorn", ["Little Bighorn"], "Vitória de lakotas, cheyennes e arapahos, liderados por Touro Sentado e Cavalo Louco, sobre o 7º de Cavalaria de Custer (1876).", [], [ph("Little Bighorn", "Monumento Nacional do Campo de Batalha de Little Bighorn (Montana).")], "event"),
    p("custer", "George Armstrong Custer", ["Custer"], "Oficial de cavalaria norte-americano (1839–1876), morto com todos os seus homens em Little Bighorn.", [], [ph("Custer", "Fotografia de George A. Custer (c. 1865). Biblioteca do Congresso.")], "person"),
    p("wounded-knee", "Massacre de Wounded Knee", ["Wounded Knee"], "Massacre de 250 a 300 lakotas, em grande parte mulheres e crianças, pelo Exército dos EUA em Dakota do Sul (1890).", ["É visto como o fim das Guerras Indígenas."], [ph("Wounded Knee", "Local do massacre de Wounded Knee (Dakota do Sul).")], "disaster"),
    p("abraham-lincoln", "Abraham Lincoln", ["Abraham Lincoln"], "16º presidente dos EUA (1861–1865), do Partido Republicano; conduziu a União na Guerra Civil e foi assassinado em abril de 1865.", ["Autor do Discurso de Gettysburg."], [ph("Lincoln", "Fotografia de Abraham Lincoln, Alexander Gardner (1863). Biblioteca do Congresso.")], "person"),
    p("proclamacao-emancipacao", "Proclamação de Emancipação", ["Proclamação de Emancipação"], "Decreto de Lincoln (em vigor em 1º de janeiro de 1863) que declarou livres os escravizados dos estados confederados.", ["A abolição em todo o país veio com a 13ª Emenda (1865)."], [ph("Emancipação", "Primeira leitura da Proclamação de Emancipação, F. B. Carpenter (1864). Capitólio dos EUA.")], "text"),
    p("gettysburg", "Batalha de Gettysburg", ["Gettysburg"], "Batalha de julho de 1863, na Pensilvânia, que deteve a invasão confederada do Norte; cenário do discurso de Lincoln.", [], [ph("Gettysburg", "Cyclorama de Gettysburg, Paul Philippoteaux (1883).")], "event"),
    p("grant", "Ulysses S. Grant", ["Ulysses S. Grant"], "Comandante supremo da União (1864–1865) e depois 18º presidente dos EUA (1869–1877).", [], [ph("Grant", "Fotografia de Ulysses S. Grant em Cold Harbor (1864). Biblioteca do Congresso.")], "person"),
    p("robert-lee", "Robert E. Lee", ["Robert E. Lee"], "General que comandou o principal exército confederado e se rendeu em Appomattox (1865).", [], [ph("Lee", "Fotografia de Robert E. Lee, Mathew Brady (1865).")], "person"),
    // Oceania
    p("james-cook", "James Cook", ["James Cook"], "Navegador e cartógrafo britânico (1728–1779) que fez três viagens ao Pacífico e foi morto no Havaí.", ["Mapeou a Nova Zelândia e a costa leste da Austrália."], [ph("Cook", "Retrato do capitão James Cook, Nathaniel Dance (1776). Museu Marítimo Nacional (Greenwich).")], "person"),
    p("arthur-phillip", "Arthur Phillip", ["Arthur Phillip"], "Oficial da Marinha britânica (1738–1814) que comandou a Primeira Frota e foi o primeiro governador da Nova Gales do Sul.", [], [ph("Phillip", "Retrato de Arthur Phillip, Francis Wheatley (1786). National Portrait Gallery (Londres).")], "person"),
    p("botany-bay", "Botany Bay", ["Botany Bay"], "Baía ao sul de Sydney onde Cook desembarcou em 1770 e a Primeira Frota chegou em 1788; virou sinônimo de degredo.", [], [ph("Botany Bay", "Vista de Botany Bay, gravura (1789).")], "event"),
    p("aborigenes", "Aborígenes australianos", ["aborígene"], "Povos nativos da Austrália, presentes há pelo menos 50 mil anos; dizimados por doenças, violência e perda de terras após 1788.", [], [ph("Arte aborígene", "Pintura rupestre de Ubirr, Parque Nacional Kakadu (Austrália).")], "tribe"),
    p("waitangi", "Tratado de Waitangi", ["Tratado de Waitangi"], "Acordo de 1840 entre a Coroa Britânica e chefes maoris, base da colonização da Nova Zelândia; as versões em inglês e em maori divergem sobre soberania.", ["6 de fevereiro é feriado nacional na Nova Zelândia."], [ph("Waitangi", "Cópia do Tratado de Waitangi (1840). Arquivos Nacionais da Nova Zelândia.")], "text"),
    p("liliuokalani", "Liliʻuokalani", ["Liliʻuokalani"], "Última monarca do Reino do Havaí (1891–1893), deposta por colonos norte-americanos e europeus.", ["Compôs a canção Aloha ʻOe."], [ph("Liliuokalani", "Fotografia da rainha Liliʻuokalani (c. 1891).")], "person"),
  ];
}

export const BURNS_AMERICAS_CARDS: Record<string, (MythCard | NomenclatureCard)[]> = {
  "ic-eua-xix": [
    { kind: "myth", myth: "A Guerra Civil começou para libertar os escravizados.", fact: "No início, o objetivo declarado de Lincoln era preservar a União. Mas a secessão foi provocada pela defesa da escravidão no Sul, e a Proclamação de Emancipação (1863) transformou a abolição em meta da guerra." },
    { kind: "nomenclature", wrong: "Batalha de Wounded Knee", right: "Massacre de Wounded Knee", why: "Os mortos eram em grande parte mulheres, crianças e homens desarmados de um grupo lakota que já se rendia; não houve combate entre forças equivalentes." },
  ],
  "ic-independencias-latinas": [
    { kind: "myth", myth: "Bolívar libertou a América do Sul sozinho.", fact: "A independência envolveu muitos líderes e povos — San Martín, O'Higgins, Sucre, Manuela Sáenz, llaneros, indígenas, escravizados que lutaram em troca de liberdade e o apoio do Haiti a Bolívar." },
  ],
  "ic-oceania-colonial": [
    { kind: "nomenclature", wrong: "Cook descobriu a Austrália", right: "Cook chegou à costa leste da Austrália", why: "Os aborígenes viviam ali havia pelo menos 50 mil anos, e navegadores holandeses já tinham mapeado as costas norte e oeste desde 1606." },
    { kind: "myth", myth: "A Austrália foi povoada só por criminosos perigosos.", fact: "Muitos condenados haviam cometido pequenos furtos, e colonos livres foram maioria a partir de meados do século XIX — sem contar os povos aborígenes, os primeiros habitantes." },
  ],
};
