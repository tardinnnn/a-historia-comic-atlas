import cap5 from "@/assets/bg-cap5.jpg";
import cap6 from "@/assets/bg-cap6.jpg";
import cap4 from "@/assets/bg-cap4.jpg";
import oriente from "@/assets/c1-oriente.jpg";
import china from "@/assets/c1-china.jpg";
import guerra from "@/assets/c1-guerra.jpg";
import type { StudyTopic } from "@/data/chapter-types";
import { AMERICAS_MODERNA_EXTRA, AMERICAS_CONTEMP_EXTRA, AMERICAS_CONTEMP_AFTER } from "@/data/burns-americas-oceania";
import { NOVA_ORDEM_AFTER, NOVA_ORDEM_AFTER_IMPERIALISMO } from "@/data/burns-nova-ordem";
import { EUROPA_GUERRAS_EXTRA } from "@/data/burns-europa-guerras";
import { ENTREGUERRAS_AFTER, ENTREGUERRAS_EXTRA } from "@/data/burns-entreguerras-americas";

/**
 * Burns — "Revoluções e Imperialismo Europeu (1700–1900)".
 * Temas novos e seções extras distribuídos entre a Idade Moderna (até 1789)
 * e a Idade Contemporânea (a partir de 1789).
 */
type S = { h: string; p: string };
const red = "var(--vivid-red)", mus = "var(--mustard)", cob = "var(--cobalt)";
const fxM = { smoke: 0, fog: true, dust: 15 };
const fxC = { smoke: 10, fog: false, dust: 25 };
const mk = (fx: StudyTopic["fx"]) => (id: string, region: string, title: string, period: string, bg: string, accent: string, intro: string, sections: S[], facts: string[], sources: string[]): StudyTopic =>
  ({ id, region, title, period, bg, accent, fx, intro, sections, facts, sources });
const tm = mk(fxM), tc = mk(fxC);

/** Insere temas novos depois de um tema-âncora e anexa seções extras a temas existentes. */
export function mergeBurnsRev(base: StudyTopic[], after: Record<string, StudyTopic[]>, extra: Record<string, S[]>, src = "burns"): StudyTopic[] {
  return base.flatMap((t) => {
    const ex = extra[t.id];
    const merged = ex ? { ...t, sections: [...t.sections, ...ex], sources: t.sources.includes(src) ? t.sources : [...t.sources, src] } : t;
    return [merged, ...(after[t.id] ?? [])];
  });
}

/* ============================ IDADE MODERNA ============================ */

const OYO_ASHANTI = tm("imo-oyo-ashanti", "África Ocidental", "Os Impérios Oyo e Ashanti", "Séculos XVIII–XIX", cap5, mus,
  "No século XVIII, o tráfico atlântico de escravizados continuou crescendo, e pequenos Estados da costa ocidental africana se tornaram grandes impérios ao fornecer cativos e ouro aos europeus.",
  [
    { h: "O reino iorubá de Oyo", p: "Situado no atual sudoeste da Nigéria e no sul do Benim, o reino iorubá de Oyo se expandiu para o sudoeste no século XVIII, garantindo uma rota até o litoral e uma posição dominante no tráfico atlântico. Povos de terras conquistadas — entre elas o Reino de Daomé, que pagava tributo a Oyo — eram vendidos aos europeus ou usados como mão de obra escrava nas fazendas do reino." },
    { h: "Uma política sofisticada", p: "Para governar seus territórios, Oyo desenvolveu uma estrutura política muito elaborada, em que o poder do rei (alafin) era equilibrado por um conselho de chefes, o Oyo Mesi, e por uma poderosa cavalaria. O império ruiu no início do século XIX, por revoltas internas, incursões estrangeiras — sobretudo a expansão do Califado de Sokoto — e a queda da demanda de escravizados após as proibições do tráfico." },
    { h: "O Império Ashanti", p: "Nos séculos XVIII e XIX, o Império Ashanti controlou o atual sul de Gana e partes do Togo e da Costa do Marfim. Sua riqueza vinha do comércio de ouro e de escravizados, trocados com mercadores britânicos e holandeses por armas de fogo. Incluía Estados antes sujeitos ao reino de Denkyira e tinha entre 3 e 5 milhões de habitantes, governados por uma forte administração central em Kumasi, cidade famosa também por seus ornamentos de ouro e prata." },
    { h: "Resistência aos britânicos", p: "No século XIX, os Ashanti travaram uma série de guerras contra a Grã-Bretanha, que queria reforçar sua posição na África Ocidental. Vitórias iniciais — como a de 1824, em que morreu o governador britânico Charles MacCarthy — foram seguidas de derrotas a partir de 1826 e da perda de territórios. Kumasi foi saqueada em 1874; em 1900, a rainha-mãe Yaa Asantewaa liderou o último grande levante, e em 1902 o império foi anexado ao Império Britânico." },
  ],
  ["Oyo era um reino do povo iorubá.", "Daomé pagou tributo a Oyo por décadas.", "Kumasi era a capital Ashanti.", "Os Ashanti foram anexados pelos britânicos em 1902."], ["burns"]);

const NADER = tm("imo-nader", "Pérsia (atual Irã)", "O Xá Nader, o 'Napoleão da Pérsia'", "1736–1747", oriente, red,
  "Depois do colapso safávida, um chefe militar turcomano reconstruiu o poder persa e criou, por pouco tempo, um império que ia do Cáucaso à Índia.",
  [
    { h: "Da anarquia ao trono", p: "Nader, de origem turca (da tribo turcomana afshar), cresceu no norte da Pérsia nos anos finais da dinastia safávida. O país vivia em anarquia: afegãos hotaki depuseram o fraco xá Sultan Husayn (1722), e otomanos e russos invadiram o território. Nader organizou um exército para ajudar o filho de Husayn, Tahmasp II, a recuperar o trono, expulsou os afegãos e reconquistou as terras perdidas para otomanos e russos. Em 1736, tomou o trono para si e se proclamou xá." },
    { h: "As grandes campanhas", p: "Muitas vezes chamado de 'Napoleão da Pérsia', Nader governou de 1736 a 1747 e, por breve período, dominou o atual Irã, o Iraque, o Afeganistão, o Paquistão e Omã, além de partes da Ásia Central e do Cáucaso. Conquistou o Afeganistão, capturou Cabul e invadiu o Império Mogol, ocupando Lahore e Peshawar." },
    { h: "O saque de Délhi (1739)", p: "Depois de vencer os mogóis em Karnal, Nader entrou na capital mogol. No saque de Délhi, uma revolta contra suas tropas foi respondida com um massacre de cerca de 30 mil pessoas. Ele levou tesouros lendários, entre eles o Trono do Pavão e o diamante Koh-i-noor, que, depois de passar por afegãos e siques, acabou entre as joias da Coroa Britânica. O ataque expôs a fragilidade dos imperadores mogóis." },
    { h: "Despotismo e queda", p: "Nos últimos anos, a saúde de Nader declinou e seu governo ficou cada vez mais despótico e cruel. Em 1747, foi assassinado por seus próprios guardas, e o império se desintegrou rapidamente. Um de seus generais, Ahmad Shah Durrani, dominou as províncias afegãs e parte do norte da Índia, fundando o Estado afegão moderno, que governou até morrer, em 1772." },
  ],
  ["Nader era chamado de 'Napoleão da Pérsia'.", "Ele saqueou Délhi em 1739.", "O Koh-i-noor hoje está na Coroa Britânica.", "Ahmad Shah Durrani é considerado fundador do Afeganistão."], ["burns"]);

const QING = tm("imo-qing", "Extremo Oriente · China", "O Apogeu da China Manchu (Dinastia Qing)", "1644–1796", china, mus,
  "A última dinastia imperial da China, fundada pelos manchus, viveu no século XVIII um longo período de paz e prosperidade, triplicou o território e viu a população explodir.",
  [
    { h: "Os manchus no poder", p: "A dinastia Qing, estabelecida pelos manchus, governou a China de 1644 até a revolução de 1911 (o último imperador abdicou em 1912). Enfrentou resistência nos primeiros anos, mas desde 1683, com a conquista de Taiwan, controlou todo o país. Seguiu-se um longo período de paz e prosperidade, às vezes chamado de Pax Sinica, 'paz chinesa'." },
    { h: "Continuidade confuciana", p: "Os Qing pouco diferiam das dinastias anteriores: mantiveram os exames imperiais e promoveram o ensino do confucionismo como base da sociedade. Como sinal de lealdade, os homens chineses foram obrigados a usar a trança manchu (queue) e a raspar a frente da cabeça. Missionários jesuítas puderam atuar, e, segundo Burns, cerca de 200 mil pessoas se converteram ao cristianismo no reinado de Kangxi (1661–1722), o mais longo da história chinesa." },
    { h: "O auge com Qianlong", p: "A China atingiu o auge sob Qianlong, neto de Kangxi (reinou de 1735 a 1796). Progressos agrícolas, artesanais e o comércio com a Europa — que comprava chá, seda e porcelana pagando em prata — enriqueceram o império. Qianlong patrocinou enormes coleções de clássicos literários, e floresceram a arquitetura, a pintura e as obras em porcelana, jade e marfim. O território triplicou com a incorporação de Taiwan, Manchúria, Mongólia, Tibete e Turquestão (Xinjiang)." },
    { h: "As sementes da crise", p: "A população passou de cerca de 100 milhões para mais de 300 milhões no fim do século XVIII. O crescimento causou falta de terras e rebeliões, enquanto a corrupção se espalhava na corte. No século XIX, os Qing não conseguiram conter as revoltas internas, como a Rebelião Taiping, nem a crescente intromissão das potências ocidentais." },
  ],
  ["Qing foi a última dinastia imperial chinesa.", "Kangxi reinou 61 anos.", "A trança era obrigatória como sinal de lealdade.", "Qianlong recusou acordos comerciais da missão britânica de Macartney (1793)."], ["burns"]);

const RUSSIA = tm("imo-russia-pedro", "Rússia", "A Ascensão da Rússia: Pedro, o Grande, e Catarina", "1682–1815", cap4, cob,
  "Em dois séculos, o pequeno principado de Moscou virou um império de 12 mil quilômetros, do mar Báltico ao oceano Pacífico — e, no século XVIII, uma grande potência europeia.",
  [
    { h: "Um gigante isolado", p: "Ao longo dos séculos XVI e XVII, a Rússia deixou de ser o pequeno principado de Moscou e se tornou um império que se estendia por 12 mil km. Apesar do tamanho, ainda era relativamente isolada e menos desenvolvida que a Europa Ocidental." },
    { h: "Pedro, o Grande, ocidentaliza", p: "Pedro I, o Grande — que reinou com o meio-irmão Ivan V de 1682 a 1696 e sozinho até 1725 — decidiu transformar a Rússia num império parcialmente ocidentalizado. Viajou incógnito pela Europa, modernizou a administração, promoveu escolas, subordinou a Igreja ao Estado e chegou a proibir a nobreza de usar cafetãs tradicionais e barbas longas, cobrando um imposto de quem quisesse mantê-las." },
    { h: "A 'janela para o Ocidente'", p: "Para ter um grande porto no Báltico, mandou drenar pântanos junto ao rio Neva e fundou em 1703 São Petersburgo, que virou capital e ficou conhecida como a 'janela de Pedro para o Ocidente'. A obra custou a vida de milhares de trabalhadores forçados." },
    { h: "Guerras contra Suécia e otomanos", p: "Depois de modernizar o exército e criar a primeira marinha russa, Pedro travou a Grande Guerra do Norte (1700–1721) contra a Suécia, a maior potência do norte europeu desde as vitórias de Gustavo Adolfo na Guerra dos Trinta Anos. Vitorioso em Poltava (1709), obteve pelo Tratado de Nystad (1721) a Estônia, a Livônia (parte da atual Letônia) e partes da Finlândia. Foi menos feliz contra os otomanos: derrotado no rio Prut (1711), devolveu Azov, porto do mar Negro conquistado em 1696." },
    { h: "Elizabeth e Catarina, a Grande", p: "Depois de 1725, o território e a influência russa continuaram a crescer. Com as imperatrizes Elizabeth I e Catarina, a Grande (1762–1796), a Rússia venceu os otomanos, conquistou a Crimeia (1783) e acesso ao mar Negro, e participou das partilhas da Polônia (1772–1795). Após a derrota final de Napoleão, em 1815, Rússia e Áustria se consolidaram como as maiores potências do continente europeu." },
  ],
  ["São Petersburgo foi fundada em 1703.", "Pedro cobrava imposto sobre barbas.", "Poltava (1709) derrotou a Suécia.", "Catarina anexou a Crimeia em 1783."], ["burns"]);

const GUERRAS_XVIII = tm("imo-guerras-prussia", "Europa e colônias", "As Guerras do Século XVIII e a Ascensão da Prússia", "1701–1763", guerra, red,
  "No século XVIII, as potências europeias brigaram por tronos, províncias e colônias — e dessas guerras saíram uma nova potência alemã, a Prússia, e um novo líder colonial, a Grã-Bretanha.",
  [
    { h: "A Guerra da Sucessão Espanhola (1701–1714)", p: "A Guerra da Sucessão Espanhola começou porque, quando o último Habsburgo espanhol, Carlos II, morreu sem filhos (1700), o trono passou a Filipe de Anjou, neto de Luís XIV. A perspectiva de unir Espanha e França assustou a Europa. Em 1701, britânicos, holandeses e grande parte dos príncipes alemães se aliaram para apoiar o candidato austríaco. Combateu-se principalmente na Europa, mas também na América do Norte, onde ingleses e franceses travaram a 'Guerra da Rainha Ana' (1702–1713)." },
    { h: "O Tratado de Utrecht (1713)", p: "O Tratado de Utrecht reconheceu Filipe de Anjou como Filipe V da Espanha, mas o excluiu da sucessão francesa. A Grã-Bretanha obteve Gibraltar, Minorca e territórios na América do Norte (Terra Nova, Acádia e a baía de Hudson), além do direito de vender escravizados nas colônias espanholas (o asiento)." },
    { h: "A Prússia entra em cena", p: "O Reino da Prússia, proclamado em 1701, tinha um grande exército permanente e passou a rivalizar com a Áustria na Alemanha. Em 1740, Frederico, o Grande, tomou a rica província austríaca da Silésia e a manteve durante a Guerra da Sucessão Austríaca (1740–1748), contra Maria Teresa." },
    { h: "A Guerra dos Sete Anos (1756–1763)", p: "Na Guerra dos Sete Anos, a Prússia enfrentou ao mesmo tempo Rússia, França, Áustria e Suécia, enquanto sua aliada, a Grã-Bretanha, lutava contra a França na América do Norte, na África e na Índia. Muitos historiadores a chamam de primeira 'guerra mundial', por ter sido travada em vários continentes. No mapa europeu pouco mudou: a Silésia ficou com a Prússia, que entrou no clube das grandes potências." },
    { h: "A Grã-Bretanha, maior potência colonial", p: "Pelo Tratado de Paris (1763), a Grã-Bretanha ficou com quase toda a Nova França — o Canadá e a América do Norte a leste do Mississippi —, a Flórida espanhola e o Senegal, além de superar os franceses na Índia. Unida à Escócia desde 1707, tornou-se a maior potência colonial da época. As dívidas da guerra, porém, levariam Londres a cobrar novos impostos das Treze Colônias." },
  ],
  ["Utrecht (1713) deu Gibraltar aos britânicos.", "A Prússia virou reino em 1701.", "A Silésia foi tomada da Áustria em 1740.", "Grã-Bretanha nasceu da união com a Escócia em 1707."], ["burns"]);

export const REV_MODERNA_AFTER: Record<string, StudyTopic[]> = {
  "imo-consequencias-coloniais": [OYO_ASHANTI],
  "imo-safavidas": [NADER],
  "imo-mogol-siquismo": [QING],
  "imo-absolutismo": [RUSSIA, GUERRAS_XVIII],
};

export const REV_MODERNA_EXTRA: Record<string, S[]> = {
  ...AMERICAS_MODERNA_EXTRA,
  "imo-iluminismo": [
    { h: "Raízes científicas", p: "Segundo Burns, a Era da Razão nasceu do desenvolvimento científico do século XVII, sobretudo com o filósofo e matemático francês René Descartes (1596–1650) e, depois, com o inglês Isaac Newton (1642–1727), cujas leis da gravitação e do movimento mostraram que a natureza segue regras que a razão pode descobrir." },
    { h: "Smith, Hume e Paine", p: "Na Grã-Bretanha, o escocês Adam Smith defendeu o liberalismo econômico, e David Hume, o empirismo — o conhecimento vem da experiência. O escritor e ativista Thomas Paine escreveu a favor da independência norte-americana (Senso Comum, 1776) e da Revolução Francesa (Os Direitos do Homem, 1791)." },
    { h: "Reis que recebiam filósofos", p: "Monarcas poderosos passaram a acolher filósofos em suas cortes, embora nem sempre aplicassem suas ideias. Frederico, o Grande, da Prússia, que hospedou Voltaire, via a si mesmo como líder das Luzes; na Rússia, Catarina, a Grande, se correspondia com Diderot e incentivava artes e ciências. Na América do Norte, as ideias iluministas inspiraram Benjamin Franklin e Thomas Jefferson." },
    { h: "Imprensa e revoluções", p: "Graças à ampla circulação de livros, jornais e panfletos, as teorias iluministas influenciaram a política, o direito, a economia, as ciências e as artes, formando a base intelectual das revoluções Americana e Francesa." },
  ],
  "imo-revolucao-industrial": [
    { h: "A revolução agrícola", p: "No século XVIII, técnicas agrícolas melhores (rotação de culturas, novas forrageiras, seleção de animais) e o cercamento extensivo de campos e pastagens aumentaram a produção na Grã-Bretanha. Mais comida permitiu o crescimento da população, e os camponeses expulsos formaram uma nova classe de trabalhadores sem terra, que migrou para as cidades e as fábricas." },
    { h: "Ferro, fiação e vapor", p: "Abraham Darby passou a fundir ferro com coque de carvão mineral em vez de carvão vegetal (1709). Na fiação, James Hargreaves criou a spinning jenny, máquina manual de muitos fusos (c. 1764, patenteada em 1770), e Richard Arkwright a water frame, a máquina de fiar hidráulica, abrindo em 1771 a fábrica de Cromford, uma das primeiras do mundo. Em 1782, o escocês James Watt adaptou sua máquina a vapor ao movimento rotativo, capaz de mover máquinas de fábrica." },
    { h: "Canais e ferrovias", p: "A indústria cresceu junto com os transportes: milhares de estradas e uma ampla rede de canais foram construídas no século XVIII. Em 1825, a ferrovia Stockton–Darlington usou a locomotiva Locomotion, de George Stephenson; em 1830, a linha Liverpool–Manchester foi a primeira com serviço regular de passageiros a vapor. Por volta de 1850, metade dos britânicos já vivia em cidades." },
    { h: "A industrialização se espalha", p: "No século XIX, a indústria se difundiu pela Europa. O carvão do vale do Ruhr, na Alemanha, e do Pas-de-Calais, na França, impulsionou as ferrovias a partir da década de 1850. Depois da unificação de 1871, a Alemanha se destacou no aço, na química e nos produtos elétricos. Em 1869, os Estados Unidos completaram a primeira ferrovia transcontinental e, por volta de 1900, já eram a maior potência industrial." },
  ],
};

/* ========================= IDADE CONTEMPORÂNEA ========================= */

const TRAFICO = tc("ic-trafico-abolicao", "Atlântico", "O Tráfico Atlântico e a Abolição da Escravidão", "1780–1888", cap5, red,
  "No século XVIII, o tráfico de africanos para as Américas atingiu seu auge; no XIX, campanhas abolicionistas e revoltas de escravizados puseram fim a essa que foi a maior migração forçada da história.",
  [
    { h: "O auge do tráfico", p: "Na década de 1780, cerca de 90 mil africanos escravizados atravessavam o Atlântico por ano. Até meados do século XIX, quase 10 milhões haviam chegado às Américas — e outros cerca de 2 milhões morreram na travessia, segundo Burns. Estimativas atuais falam em cerca de 12,5 milhões de embarcados e 10,7 milhões de desembarcados; o Brasil sozinho recebeu perto de 40% deles." },
    { h: "O comércio triangular", p: "Navios saíam da Europa com tecidos de algodão, ferramentas, bebidas e armas de fogo, trocados na África Ocidental por cativos — muitas vezes capturados com essas mesmas armas. Os escravizados eram levados às Américas, e os navios voltavam à Europa com açúcar e outros produtos coloniais. No Atlântico Sul, havia também uma rota bilateral direta entre Brasil e Angola, com tabaco e cachaça." },
    { h: "O movimento abolicionista", p: "A brutalidade da escravidão atingiu a consciência de muitos europeus. No fim do século XVIII, grupos religiosos britânicos, como os quakers, e parlamentares como William Wilberforce, ao lado de ex-escravizados como Olaudah Equiano, fizeram campanha pela abolição. A Revolução do Haiti (1791–1804), feita pelos próprios escravizados, mostrou que o sistema podia ruir." },
    { h: "Da proibição do tráfico à abolição", p: "Em 1807, a Grã-Bretanha proibiu o tráfico para seus mercadores, e em 1833 aboliu a escravidão no Império Britânico. Mas a demanda por açúcar, café e algodão manteve o tráfico ilegal, sobretudo para o Brasil e Cuba; governantes da África Ocidental cujas economias dependiam da captura de pessoas também resistiram." },
    { h: "O fim no Atlântico", p: "A abolição nos Estados Unidos, em 1865, durante a Guerra de Secessão, isolou Cuba e Brasil, que aboliram a escravidão em 1886 e 1888. O Brasil já havia proibido o tráfico em 1850 (Lei Eusébio de Queirós). Mercadores árabes e africanos continuaram, porém, a levar escravizados para o norte e o leste da África, prática que só terminou no século XX." },
  ],
  ["Grã-Bretanha proibiu o tráfico em 1807.", "Abolição no Império Britânico: 1833.", "Cuba aboliu em 1886.", "O Brasil foi o último das Américas, em 1888."], ["burns"]);

const EXPLORADORES = tc("ic-exploradores-africa", "Interior da África", "Os Europeus Exploram o Interior da África", "1770–1875", cap6, mus,
  "Até o fim do século XVIII, os europeus conheciam só o litoral africano. Exploradores e missionários começaram então a mapear rios e lagos do interior — informações que abririam caminho à conquista.",
  [
    { h: "Os pioneiros escoceses", p: "Na segunda metade do século XVIII, os europeus já tinham feitorias por toda a costa, mas o interior era quase desconhecido para eles. O escocês James Bruce chegou em 1770, na Etiópia, à nascente do Nilo Azul (já descrita em 1618 pelo jesuíta Pedro Páez). Outro escocês, Mungo Park, explorou a Gâmbia em 1795 e foi, segundo os registros europeus, o primeiro europeu a alcançar o rio Níger." },
    { h: "O prêmio de Timbuctu", p: "A Sociedade de Geografia de Paris ofereceu 10 mil francos ao primeiro não muçulmano que voltasse de Timbuctu com informações sobre a cidade. O francês René Caillié reclamou o prêmio em 1828, depois de viajar disfarçado. Por volta de 1835, os europeus já haviam mapeado a maior parte do noroeste africano." },
    { h: "Livingstone", p: "O explorador mais famoso do século XIX foi o missionário protestante escocês David Livingstone. Em 1855, chegou às quedas que os povos locais chamavam de Mosi-oa-Tunya ('fumaça que troveja') e as rebatizou de Cataratas Vitória, em homenagem à rainha. Em 1866, partiu à procura da nascente do Nilo; dado como desaparecido, foi encontrado pelo jornalista Henry Morton Stanley em 1871 e morreu em 1873. Sua morte despertou uma verdadeira obsessão europeia pelo interior africano." },
    { h: "As nascentes do Nilo", p: "Em 1858, os britânicos John Hanning Speke e Richard Burton foram os primeiros europeus a chegar ao lago Tanganica. Speke também alcançou um imenso lago que batizou de lago Vitória — mais tarde confirmado como principal fonte do Nilo Branco. Em 1875, Verney Cameron se tornou o primeiro europeu a cruzar a África de leste a oeste." },
    { h: "Conhecimento a serviço da conquista", p: "Os exploradores dependiam de guias, carregadores e intérpretes africanos, e os lugares 'descobertos' já tinham nomes e moradores. Seus relatos sobre minérios, rios navegáveis e produtos tropicais despertaram a cobiça das potências industriais e prepararam a partilha do continente." },
  ],
  ["Mungo Park chegou ao Níger em 1796.", "Caillié voltou de Timbuctu em 1828.", "'Dr. Livingstone, eu presumo?' — Stanley, 1871.", "O lago Vitória é a principal fonte do Nilo Branco."], ["burns"]);

const SUL_AFRICA = tc("ic-sul-africa", "Sul da África", "O Sul da África: Bôeres, Zulus e Britânicos", "1652–1910", cap6, red,
  "Colonos holandeses, reinos africanos e o Império Britânico disputaram o sul da África por mais de dois séculos — uma disputa decidida pelo ouro e pelos diamantes.",
  [
    { h: "Os bôeres e os povos do Cabo", p: "Em 1652, a Companhia Holandesa das Índias Orientais fundou um posto no Cabo. Os colonos — chamados bôeres ('camponeses') ou africâneres — subjugaram ou expulsaram os khoikhoi e os san (khoisan). Por volta de 1770, avançando para o interior, encontraram os xhosa, mais sedentários, e começou um século de guerras de fronteira, as Guerras Xhosa (1779–1879)." },
    { h: "Os britânicos e a Grande Jornada", p: "Em 1795, a Grã-Bretanha ocupou o Cabo da Boa Esperança para proteger a rota para a Índia, e em 1806 criou a Colônia do Cabo. Para escapar do controle britânico — e da abolição da escravidão (1834) —, cerca de 12 mil bôeres migraram para o norte entre 1835 e 1843, na Grande Jornada (Great Trek). Fundaram as repúblicas de Natal, Orange e Transvaal, reconhecidas de início pelos britânicos." },
    { h: "Shaka e o reino zulu", p: "Os zulus, povo de língua banto, se tornaram uma potência sob Shaka (reinou de 1816 a 1828), que reorganizou o exército em regimentos disciplinados. A expansão zulu desencadeou guerras e migrações em toda a região (1815–1840), conhecidas como Mfecane. Em 1879, os britânicos invadiram o reino zulu e sofreram uma derrota humilhante em Isandhlwana, mas tomaram a capital, Ulundi. A Zululândia virou colônia em 1887 e foi anexada a Natal em 1897." },
    { h: "Ouro, diamantes e Cecil Rhodes", p: "A descoberta de diamantes em Kimberley (1867) e de ouro no Transvaal (1886) mudou tudo. Londres era o centro financeiro do mundo e precisava de um fluxo constante de ouro. O magnata imperialista Cecil Rhodes, primeiro-ministro do Cabo, apoiou secretamente o fracassado Ataque Jameson (1895–1896) para derrubar o governo bôer do Transvaal." },
    { h: "A Guerra Anglo-Bôer (1899–1902)", p: "Na Guerra Anglo-Bôer, os bôeres venceram as primeiras batalhas, mas foram derrotados por reforços britânicos e pela política de 'terra arrasada' de Horatio Kitchener: fazendas foram queimadas e civis bôeres e africanos foram internados em campos de concentração, onde morreram dezenas de milhares, muitas delas crianças. A paz de 1902 reconheceu a soberania britânica, e em 1910 os territórios formaram a União Sul-Africana — com direitos políticos quase só para brancos, base do futuro apartheid." },
  ],
  ["Os bôeres falavam holandês, que deu origem ao africâner.", "Isandhlwana (1879) foi uma das piores derrotas britânicas na era colonial.", "Ouro no Transvaal: 1886.", "União Sul-Africana: 1910."], ["burns"]);

const INDIA = tc("ic-india-britanica", "Sul da Ásia · Índia", "Os Britânicos na Índia", "1757–1876", oriente, mus,
  "Uma empresa comercial privada, com exército próprio, conquistou o subcontinente indiano — até que a Coroa Britânica assumiu diretamente o controle.",
  [
    { h: "Mogóis enfraquecidos", p: "A invasão do xá Nader (1739) expôs a fraqueza dos imperadores mogóis, cujo poder passara aos governadores de províncias. Por volta de 1700, a Companhia Britânica das Índias Orientais já tinha importantes entrepostos em Madras, Bombaim (atual Mumbai) e Calcutá." },
    { h: "Clive e a Batalha de Plassey", p: "Em meados do século XVIII, britânicos e franceses lutaram pela supremacia na Índia. O general e administrador Robert Clive ('Clive da Índia') derrotou os franceses no sul, depois que estes tomaram Madras (1746). Em 1757, retomou Calcutá do nababo Siraj ud-Daulah e venceu a Batalha de Plassey (Palashi), colocando sob controle da Companhia Bengala, a província mais rica da Índia." },
    { h: "Um exército de empresa", p: "Nas décadas seguintes, a Companhia expandiu seu domínio, vencendo também os reinos de Mysore e os maratas. Por volta de 1806, quase toda a Índia estava sob seu controle direto ou influência. A Companhia mantinha um exército próprio de cerca de 300 mil homens, em grande parte soldados indianos (cipaios), o mais temível da Ásia." },
    { h: "Desindustrialização", p: "Com a Revolução Industrial britânica, a Índia, grande exportadora de tecidos finos de algodão, passou a exportar matérias-primas — índigo, algodão cru e ópio vendido à China — e a importar tecidos ingleses. A Companhia perdeu o monopólio do comércio com a Índia em 1813 e passou a agir cada vez mais como governo colonial." },
    { h: "Da Revolta dos Cipaios ao Raj", p: "A Revolta dos Cipaios de 1857, levante de soldados e camponeses contra a Companhia, foi esmagada com grande violência. Em 1858, o governo britânico assumiu o controle direto da Índia (o Raj), e em 1876 a rainha Vitória foi proclamada Imperatriz da Índia." },
  ],
  ["Plassey (1757) deu Bengala aos britânicos.", "A Companhia tinha exército próprio.", "Raj britânico: 1858–1947.", "Vitória virou Imperatriz da Índia em 1876."], ["burns"]);

const OPIO = tc("ic-opio-taiping", "Extremo Oriente · China", "As Guerras do Ópio e a Rebelião Taiping", "1839–1864", china, red,
  "No século XIX, a China Qing foi obrigada a abrir seus portos pelas armas britânicas e francesas, enquanto uma gigantesca guerra civil devastava o país.",
  [
    { h: "Ópio em troca de chá", p: "Os britânicos compravam muito chá, seda e porcelana da China, pagando em prata. Para reverter a balança, mercadores britânicos passaram a vender ilegalmente à China o ópio produzido na Índia. O vício se espalhou entre milhões de chineses, e a prata começou a sair do país." },
    { h: "A Primeira Guerra do Ópio (1839–1842)", p: "Em 1839, o comissário imperial Lin Zexu mandou destruir cerca de 20 mil caixas de ópio apreendidas em Cantão (atual Guangzhou). A Grã-Bretanha respondeu com uma frota de guerra, que atacou a costa e, em 1842, tomou Xangai e ameaçou Nanquim. O Tratado de Nanquim cedeu Hong Kong aos britânicos e abriu cinco portos ao comércio — o primeiro dos 'tratados desiguais'." },
    { h: "A Segunda Guerra do Ópio (1856–1860)", p: "Quando os Qing se recusaram a ampliar as concessões, franceses e britânicos atacaram juntos. O Tratado de Tianjin (1858) abriu novos portos, mas a guerra recomeçou: em 1860 as tropas ocuparam Pequim e incendiaram o Palácio de Verão, e a Convenção de Pequim confirmou e ampliou as concessões, legalizando o comércio de ópio." },
    { h: "A Rebelião Taiping (1850–1864)", p: "Corrupção, fome e superpopulação — cerca de 400 a 450 milhões de habitantes por volta de 1850 — alimentavam revoltas camponesas. Hong Xiuquan, que dizia ser irmão mais novo de Jesus Cristo, liderou um exército rebelde de até 1 milhão de pessoas. Em 1853, tomou Nanquim e fundou o 'Reino Celestial da Grande Paz' (Taiping Tianguo), que se espalhou por mais de 15 províncias." },
    { h: "Uma catástrofe", p: "Em 1864, exércitos regionais chineses, com apoio de oficiais britânicos e franceses, retomaram Nanquim e esmagaram a revolta. Estima-se que morreram entre 20 e 30 milhões de pessoas, o que faz da Taiping um dos conflitos mais mortíferos da história. Cidades inteiras foram arrasadas, e a dinastia Qing nunca recuperou sua autoridade." },
  ],
  ["Hong Kong foi cedida em 1842 e devolvida em 1997.", "Lin Zexu escreveu à rainha Vitória contra o ópio.", "O Palácio de Verão foi saqueado em 1860.", "Taiping significa 'grande paz'."], ["burns"]);

const MEIJI = tc("ic-meiji", "Extremo Oriente · Japão", "A Restauração Meiji no Japão", "1853–1905", china, cob,
  "Forçado a abrir seus portos, o Japão derrubou o xogunato, devolveu o poder ao imperador e, em poucas décadas, virou uma potência industrial e militar.",
  [
    { h: "O fim do isolamento", p: "Desde 1639, a política isolacionista do xogunato Tokugawa (sakoku) limitava o comércio exterior, proibia os japoneses de sair do país e os estrangeiros de entrar. Isso acabou em 1853, quando quatro navios da marinha norte-americana, comandados pelo comodoro Matthew Perry, chegaram à baía de Edo; em 1854, o Japão foi obrigado a abrir portos aos Estados Unidos." },
    { h: "A queda do xogunato", p: "Tratados com Grã-Bretanha, Rússia e outras potências revelaram a fraqueza do xógum. Daimiôs (senhores feudais) do sul, sobretudo de Satsuma e Choshu, se rebelaram. Em 1867, o último xógum Tokugawa renunciou, e em 1868 o poder foi restituído ao jovem imperador Mutsuhito, após a breve Guerra Boshin (1868–1869). A mudança ficou conhecida como Restauração Meiji ('governo iluminado'), nome do reinado." },
    { h: "'País rico, exército forte'", p: "Com esse lema, a capital passou de Quioto para Edo, rebatizada Tóquio. O governo aboliu os domínios dos daimiôs e os privilégios dos samurais, criou o serviço militar obrigatório e um sistema nacional de educação — por volta de 1900, quase todas as crianças frequentavam a escola — e, em 1889, promulgou uma Constituição inspirada na da Prússia. Enviou missões ao exterior para estudar finanças, agricultura, engenharia e técnica militar." },
    { h: "Industrialização acelerada", p: "O Estado construiu fábricas, portos e ferrovias e depois as passou a grandes grupos empresariais (zaibatsu), como Mitsubishi e Mitsui. Segundo Burns, as exportações saltaram de 30 milhões de ienes (1878–1882) para 932 milhões (1913–1917)." },
    { h: "Uma nova potência", p: "Modernizado, o Japão venceu a China na Guerra Sino-Japonesa (1894–1895), disputada pelo controle da Coreia: a China reconheceu a independência coreana e cedeu Taiwan. Depois, o Japão assombrou a Europa ao derrotar a Rússia em terra e no mar na Guerra Russo-Japonesa (1904–1905), mudando o equilíbrio de poder no Oriente e contribuindo para a Revolução Russa de 1905. Em 1910, anexou a Coreia." },
  ],
  ["Meiji significa 'governo iluminado'.", "Edo virou Tóquio em 1868.", "Mitsubishi nasceu na era Meiji.", "Tsushima (1905): a frota russa foi destruída."], ["burns"]);

const CRIMEIA = tc("ic-questao-oriental", "Bálcãs, mar Negro e Crimeia", "A Questão Oriental e a Guerra da Crimeia", "1768–1856", guerra, red,
  "O declínio do Império Otomano abriu uma disputa entre as potências europeias pelos Bálcãs, pelo mar Negro e pelos estreitos que levam ao Mediterrâneo.",
  [
    { h: "O 'doente da Europa'", p: "A Questão Oriental surgiu quando o Império Otomano começou a declinar, sobretudo após a derrota na Guerra Russo-Turca (1768–1774). Acreditando que a queda otomana era iminente, as grandes potências passaram a disputar a região. O tsar Nicolau I chamou o império de 'o homem doente da Europa'." },
    { h: "Rússia × Áustria e Grã-Bretanha", p: "A Rússia, que queria acesso ao Mediterrâneo e o controle do mar Negro, foi quem mais ganhou com o declínio otomano. Para conter a expansão russa, Áustria e Grã-Bretanha procuraram manter o império unido. A independência da Grécia (reconhecida em 1830 e confirmada em 1832) enfraqueceu ainda mais os otomanos, que só sobreviviam porque potências rivais os apoiavam." },
    { h: "A Guerra da Crimeia (1853–1856)", p: "A rivalidade explodiu na Guerra da Crimeia, em que a Rússia enfrentou Turquia, Grã-Bretanha, França e o Reino da Sardenha-Piemonte. O estopim foi a destruição da frota turca pelos russos em Sinope (1853). A maior parte dos combates ocorreu na península da Crimeia, com o longo cerco de Sebastopol." },
    { h: "Mortes e enfermagem moderna", p: "Cerca de 400 mil soldados morreram, a maioria de doenças como cólera e disenteria. As tropas aliadas estavam despreparadas e mal equipadas, mas os hospitais de campanha melhoraram com Florence Nightingale, que aplicou padrões de higiene e estatística e é considerada fundadora da enfermagem moderna, e com a jamaicana Mary Seacole, que cuidava de feridos perto da linha de frente. Foi também uma das primeiras guerras fotografadas e acompanhadas por correspondentes e pelo telégrafo." },
    { h: "O Tratado de Paris (1856)", p: "Os aliados venceram, e a Rússia aceitou um tratado de paz que neutralizava o mar Negro, proibindo-lhe ali frotas de guerra. A derrota convenceu o tsar Alexandre II de que a Rússia precisava se modernizar: em 1861, ele aboliu a servidão." },
  ],
  ["Nightingale ficou conhecida como 'a dama da lâmpada'.", "'A Carga da Brigada Ligeira' é um poema sobre Balaclava.", "Sebastopol resistiu quase um ano.", "A servidão russa acabou em 1861."], ["burns"]);

const MIGRACOES = tc("ic-migracoes", "Europa e Américas", "As Grandes Migrações e a Fome na Irlanda", "1830–1930", cap5, mus,
  "No século XIX, a população europeia mais que dobrou, e dezenas de milhões de europeus atravessaram oceanos em busca de terra e trabalho — ou fugindo da fome e da perseguição.",
  [
    { h: "A Europa transborda", p: "O crescimento dos impérios europeus veio acompanhado de uma enorme emigração. Na década de 1830, pela primeira vez mais de 100 mil europeus por ano partiram para outros continentes. Entre 1840 e 1930, estima-se que cerca de 50 milhões de pessoas deixaram a Europa." },
    { h: "Para onde iam", p: "A maioria foi para a América do Norte. Entre 1800 e 1917, cerca de 36 milhões de europeus foram para os Estados Unidos, muitos deles britânicos, alemães e irlandeses; 6 milhões foram para a América do Sul, sobretudo Argentina e Brasil — em sua maioria italianos, espanhóis, portugueses e alemães —; e 5 milhões, principalmente britânicos e franceses, para o Canadá." },
    { h: "Por vontade ou à força", p: "Muitos buscavam vida melhor, terra barata e emprego. Outros partiam contra a vontade: condenados britânicos eram deportados para a Austrália, e franceses para a Nova Caledônia e a Guiana Francesa. Judeus do Império Russo fugiam dos pogroms, sobretudo para os Estados Unidos, mas também para a Europa Ocidental, a Argentina e a Palestina." },
    { h: "A Grande Fome irlandesa (1845–1851)", p: "Na Grande Fome irlandesa, um fungo (Phytophthora infestans) destruiu as plantações de batata, alimento básico dos camponeses irlandeses. Cerca de 1 milhão de pessoas morreram e outro milhão emigrou, enquanto a Irlanda continuava exportando alimentos para a Inglaterra e a ajuda britânica foi lenta e insuficiente. Foi a pior crise de subsistência da Europa no século XIX." },
    { h: "Um país que encolheu", p: "Por volta de 1850, os irlandeses formavam um quarto da população de várias cidades norte-americanas, e milhares foram também para Canadá, Austrália, Inglaterra e Escócia. Enquanto a Europa crescia, a população da Irlanda caía: de cerca de 8 milhões em 1841 para 5,4 milhões em 1871 e 4,4 milhões em 1911." },
  ],
  ["50 milhões de europeus emigraram entre 1840 e 1930.", "Cerca de 1,5 milhão de italianos vieram para o Brasil.", "A batata veio dos Andes.", "Há mais descendentes de irlandeses fora da Irlanda que dentro."], ["burns"]);

export const REV_CONTEMP_AFTER: Record<string, StudyTopic[]> = {
  "ic-revolucoes-liberais": [CRIMEIA],
  "ic-eua-xix": [TRAFICO],
  "ic-ideologias": [MIGRACOES, EXPLORADORES],
  "ic-imperialismo": [SUL_AFRICA, INDIA, OPIO, MEIJI, ...AMERICAS_CONTEMP_AFTER, ...NOVA_ORDEM_AFTER_IMPERIALISMO],
  ...NOVA_ORDEM_AFTER,
  ...ENTREGUERRAS_AFTER,
};

export const REV_CONTEMP_EXTRA: Record<string, S[]> = {
  ...AMERICAS_CONTEMP_EXTRA,
  ...EUROPA_GUERRAS_EXTRA,
  ...ENTREGUERRAS_EXTRA,
  "ic-revolucao-francesa": [
    { h: "Um paradigma da Velha Europa", p: "Segundo Burns, a França pré-revolucionária era o modelo do Antigo Regime: Luís XV e Luís XVI, sucessores do Rei-Sol, não fizeram reformas convincentes e continuaram a viver em esplendor. A aristocracia e o clero tinham isenções fiscais, enquanto a burguesia e os pobres sustentavam o país. Guerras caras — como o apoio à independência dos EUA — levaram à falência do Estado, e as péssimas colheitas dos anos 1780 elevaram o preço do pão." },
    { h: "Dos Estados Gerais à Bastilha", p: "Em 1789, o rei convocou os Estados Gerais, que não se reuniam desde 1614. Como nobreza e clero podiam vencer o Terceiro Estado na votação por ordem, os deputados burgueses se proclamaram Assembleia Nacional. Em 14 de julho de 1789, uma multidão tomou a prisão da Bastilha, em Paris, e revoltas camponesas (o 'Grande Medo') se espalharam pelo país. A Assembleia aboliu os privilégios feudais e aprovou a Declaração dos Direitos do Homem e do Cidadão." },
    { h: "República e Terror", p: "Ameaças militares da Áustria e da Prússia radicalizaram a política: a monarquia caiu e, em 1792, foi proclamada a república. Luís XVI e Maria Antonieta foram guilhotinados em 1793. O Comitê de Salvação Pública, dominado pelos jacobinos de Maximilien Robespierre, impôs o Reino do Terror, em que cerca de 40 mil pessoas morreram — muitas delas camponeses e trabalhadores, não aristocratas. O Terror acabou quando o próprio Robespierre foi guilhotinado, em julho de 1794." },
    { h: "Do Diretório a Napoleão", p: "Em 1795, um novo governo, o Diretório, assumiu a França, até que o jovem general Napoleão Bonaparte tomasse o poder no golpe de 18 Brumário, em 1799." },
  ],
  "ic-napoleao-viena": [
    { h: "Guerras revolucionárias (1792–1802)", p: "Entre 1792 e 1815, sucessivas coalizões europeias lutaram contra a França. Áustria, Prússia, Espanha, Províncias Unidas e Grã-Bretanha formaram a primeira, para devolver o poder a Luís XVI. Em 1796–1797, Napoleão venceu os austríacos no norte da Itália e isolou a Grã-Bretanha. Em 1798, porém, sua frota foi destruída pelo almirante Horatio Nelson na Batalha do Nilo, no Egito. Em 1800, Napoleão derrotou os austríacos em Marengo, e as pazes com a Áustria (1801) e a Grã-Bretanha (Amiens, 1802) encerraram essa fase." },
    { h: "Trafalgar e Austerlitz (1805)", p: "A guerra recomeçou em 1803. Em 1805, Nelson destruiu as frotas francesa e espanhola em Trafalgar, onde foi mortalmente ferido; a Grã-Bretanha dominaria os mares por um século. No mesmo ano, Napoleão venceu Áustria e Rússia em Austerlitz, e grande parte da Europa Ocidental ficou sob controle francês." },
    { h: "Península Ibérica e Rússia", p: "Napoleão invadiu Portugal e Espanha (1807–1808), o que levou a família real portuguesa a se transferir para o Brasil. Espanhóis, portugueses e britânicos o enfrentaram na Guerra Peninsular, expulsando os franceses de Portugal em 1811 e da Espanha em 1813–1814. A invasão da Rússia, em 1812, foi um desastre: o exército perdeu cerca de meio milhão de homens, pela fome, pelas doenças, pelos combates e pelo inverno." },
    { h: "Elba e Waterloo", p: "Em 1814, Napoleão foi obrigado a abdicar e exilado na ilha de Elba. Voltou ao poder nos 'Cem Dias' de 1815, mas foi derrotado em Waterloo, na atual Bélgica, pelas forças anglo-aliadas de Wellington (britânicas, holandesas, belgas e alemãs) e pelos prussianos de Blücher. Morreu exilado em Santa Helena, em 1821." },
    { h: "As cinco Grandes Potências", p: "O Congresso de Viena (1814–1815), conduzido pelo príncipe austríaco Klemens von Metternich, continuou mesmo durante os Cem Dias. Criou um equilíbrio centrado em cinco Grandes Potências: Grã-Bretanha, França, Prússia, Áustria e Rússia. Os Bourbon voltaram à França; a Holanda e a Bélgica foram unidas sob um mesmo rei; a Polônia e a Itália foram repartidas. Alguns historiadores acham que o acordo evitou uma guerra geral na Europa por quase 100 anos." },
  ],
  "ic-ideologias": [
    { h: "Sindicatos e cartismo", p: "Enquanto industriais e comerciantes prosperavam, a vida do trabalhador comum seguia dura. A concentração de operários em fábricas e bairros urbanos criou solidariedade e deu origem a sindicatos. Na Grã-Bretanha, o cartismo, a partir de 1838, exigiu o sufrágio universal masculino — a Lei de Reforma de 1832 ampliara o voto, mas só para proprietários. O movimento se desfez em 1848, pela repressão e pela perda de impulso, mas quase todas as suas exigências viraram lei nas décadas seguintes." },
    { h: "1848 e o Manifesto", p: "Desemprego, fome, nacionalismo e a pressão da classe média liberal por constituições provocaram as revoluções de 1848, que começaram na França e se espalharam pela Hungria, Áustria, Irlanda, Suíça, Dinamarca e muitos Estados alemães e italianos. No fim de 1849, todas tinham sido derrotadas, mas democracia, liberalismo, nacionalismo e socialismo ganharam força. No mesmo ano, Karl Marx e Friedrich Engels publicaram o Manifesto Comunista, defendendo que as forças econômicas moldam a história e que uma sociedade sem classes só viria por uma revolução — o que assustou os liberais de classe média, que preferiram se aliar aos velhos regimes em troca de voz no governo." },
  ],
  "ic-revolucoes-liberais": [
    { h: "Nacionalismo com padrinho", p: "No século XIX, o nacionalismo — a ideia de que povos unidos por língua, cultura ou história devem governar seu próprio país — virou força política poderosa, embora o Congresso de Viena o tivesse ignorado. Ele costumava triunfar quando tinha o apoio de uma grande potência: a Bélgica se separou da Holanda em 1830 com ajuda de França e Grã-Bretanha; a Grécia se libertou dos otomanos (1830–1832); e no fim do século surgiram Estados sérvio, romeno e búlgaro, enquanto os armênios continuaram sem Estado próprio." },
    { h: "Cavour e Garibaldi", p: "O conde de Cavour, primeiro-ministro do Piemonte, expulsou os austríacos da Lombardia (1859) com a ajuda de Napoleão III. Em 1860, os 'camisas vermelhas' de Giuseppe Garibaldi conquistaram a Sicília e o sul. O Reino da Itália foi proclamado em 1861; Veneza foi incorporada em 1866 e Roma em 1870, completando a unificação." },
    { h: "Áustria-Hungria", p: "A Guerra Austro-Prussiana (1866) deu à Prússia o controle dos Estados alemães do norte e excluiu a Áustria da futura Alemanha; o Vêneto passou à Itália, aliada da Prússia. Enfraquecida, a Áustria fez o Compromisso de 1867, criando a monarquia dual da Áustria-Hungria. O acordo atendia sobretudo à nobreza húngara e frustrou sérvios, croatas, tchecos e poloneses — uma das causas da Primeira Guerra Mundial." },
    { h: "A Guerra Franco-Prussiana (1870–1871)", p: "Na Guerra Franco-Prussiana, a França foi derrotada e perdeu a Alsácia e a Lorena. Numa onda de euforia nacionalista, os Estados alemães se uniram e, em janeiro de 1871, no Salão dos Espelhos de Versalhes, proclamaram o Império Alemão sob o prussiano Guilherme I, com Otto von Bismarck como chanceler. A Alemanha rapidamente se tornou a potência dominante da Europa continental." },
  ],
  "ic-imperialismo": [
    { h: "A Disputa pela África", p: "As explorações do interior e as notícias sobre minérios, metais preciosos e produtos tropicais aguçaram o apetite de indústrias famintas por matérias-primas. Somadas às tensões entre as potências, levaram à 'Disputa pela África' (Scramble for Africa) no último quarto do século XIX. A França ficou com grande parte do norte, do oeste e da região equatorial; a Alemanha com Camarões, Togo, Sudoeste e Leste africanos; o rei belga Leopoldo II com o Congo, explorado brutalmente como propriedade pessoal; Portugal com Angola e Moçambique; e a Grã-Bretanha com uma faixa que ia do Egito à África do Sul, além de partes do oeste. Itália e Espanha ficaram com o restante." },
    { h: "Resistência africana", p: "Muitos povos — ashanti, etíopes, os dervixes mahdistas do Sudão, zulus, marroquinos, hererós — resistiram, às vezes com sucesso inicial, mas a metralhadora e a artilharia europeias acabaram prevalecendo. Em 1914, só a Etiópia, que derrotou os italianos em Adwa (1896), e a Libéria, fundada em 1822 por afro-americanos libertos e independente desde 1847, continuavam livres." },
  ],
};
