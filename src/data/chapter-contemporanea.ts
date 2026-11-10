import cap5 from "@/assets/bg-cap5.jpg";
import cap6 from "@/assets/bg-cap6.jpg";
import b1922 from "@/assets/bg-1922.jpg";
import b1939 from "@/assets/bg-1939.jpg";
import b1941 from "@/assets/bg-1941.jpg";
import b1943 from "@/assets/bg-1943.jpg";
import b1945 from "@/assets/bg-1945.jpg";
import americas from "@/assets/c1-americas.jpg";
import type { StudySources, StudyTopic } from "@/data/chapter-types";
import { withImperialismoDidatico } from "@/data/didatico-imperialismo-republica";
import { mergeBurnsRev, REV_CONTEMP_AFTER, REV_CONTEMP_EXTRA } from "@/data/burns-revolucoes";
import { HOBS_MUNDO_1780, HOBS_REV_INDUSTRIAL, HOBS_REV_FRANCESA, HOBS_REV_FRANCESA_CURSO, HOBS_GUERRA, HOBS_PAZ, HOBS_REVOLUCOES, HOBS_NACIONALISMO, HOBS_TERRA, HOBS_MUNDO_INDUSTRIAL, HOBS_CARREIRA, HOBS_POBRES, HOBS_RELIGIAO, HOBS_IDEOLOGIA, HOBS_ARTES, HOBS_CIENCIA, HOBS_CONCLUSAO } from "@/data/hobsbawm-revolucoes";

/** Idade Contemporânea: estudo completo (Capítulo 5 da leitura). */
export const CONTEMP_SOURCES: StudySources = {
  hobsbawmRev: { book: "A Era das Revoluções (1789–1848)", author: "Eric Hobsbawm" },
  hobsbawmCap: { book: "A Era do Capital (1848–1875)", author: "Eric Hobsbawm" },
  hobsbawmImp: { book: "A Era dos Impérios (1875–1914)", author: "Eric Hobsbawm" },
  hobsbawmExt: { book: "Era dos Extremos: O Breve Século XX", author: "Eric Hobsbawm" },
  vovelle: { book: "A Revolução Francesa", author: "Michel Vovelle" },
  bethell: { book: "História da América Latina", author: "Leslie Bethell (org.)" },
  james: { book: "Os Jacobinos Negros", author: "C. L. R. James" },
  schwarcz: { book: "Brasil: Uma Biografia", author: "Lilia Schwarcz e Heloisa Starling" },
  karnal: { book: "História dos Estados Unidos", author: "Leandro Karnal et al." },
  marx: { book: "Manifesto do Partido Comunista", author: "Karl Marx e Friedrich Engels" },
  wesseling: { book: "Dividir para Dominar: A Partilha da África", author: "H. L. Wesseling" },
  reis: { book: "As Revoluções Russas e o Socialismo Soviético", author: "Daniel Aarão Reis Filho" },
  arendt: { book: "Origens do Totalitarismo", author: "Hannah Arendt" },
  levi: { book: "É Isto um Homem?", author: "Primo Levi" },
  gaddis: { book: "História da Guerra Fria", author: "John Lewis Gaddis" },
  said: { book: "A Questão da Palestina", author: "Edward Said" },
  santos: { book: "Por uma Outra Globalização", author: "Milton Santos" },
  burns: { book: "História da Civilização Ocidental", author: "Edward McNall Burns" },
  schwab: { book: "A Quarta Revolução Industrial", author: "Klaus Schwab" },
  achebe: { book: "A Educação de uma Criança sob o Protetorado Britânico", author: "Chinua Achebe" },
  oliva: { book: "Os Africanos entre Representações (artigo)", author: "Anderson Ribeiro Oliva" },
  sakurai: { book: "Os Japoneses", author: "Célia Sakurai" },
  hernandez: { book: "Movimentos de Resistência na África (artigo)", author: "Leila Leite Hernandez" },
};

const fx = { smoke: 10, fog: false, dust: 25 };
const red = "var(--vivid-red)", mus = "var(--mustard)", cob = "var(--cobalt)";
type S = { h: string; p: string };
const t = (id: string, region: string, title: string, period: string, bg: string, accent: string, intro: string, sections: S[], facts: string[], sources: string[]): StudyTopic =>
  ({ id, region, title, period, bg, accent, fx, intro, sections, facts, sources });

const BASE_TOPICS: StudyTopic[] = [
  // 1. ERA DAS REVOLUÇÕES
  HOBS_MUNDO_1780,
  HOBS_REV_INDUSTRIAL,
  HOBS_REV_FRANCESA,
  HOBS_REV_FRANCESA_CURSO,
  HOBS_GUERRA,
  HOBS_PAZ,
  HOBS_REVOLUCOES,
  HOBS_NACIONALISMO,
  HOBS_TERRA,
  HOBS_MUNDO_INDUSTRIAL,
  HOBS_CARREIRA,
  HOBS_POBRES,
  HOBS_RELIGIAO,
  HOBS_IDEOLOGIA,
  HOBS_ARTES,
  HOBS_CIENCIA,
  HOBS_CONCLUSAO,
  t("ic-revolucao-francesa", "França", "A Revolução Francesa", "1789–1799", cap5, red,
    "A Idade Contemporânea começa em 1789, quando a França derrubou o Antigo Regime e espalhou pelo mundo os ideais de 'Liberdade, Igualdade e Fraternidade'.",
    [
      { h: "Antecedentes", p: "A França estava falida pelos gastos da corte de Versalhes, pelas guerras e pelo apoio à independência dos EUA; colheitas ruins encareceram o pão. A sociedade estamental dividia-se em Primeiro Estado (clero), Segundo Estado (nobreza) — ambos isentos de impostos — e Terceiro Estado (burguesia, sans-culottes urbanos e camponeses, cerca de 97% da população), que pagava tudo. As ideias iluministas questionavam esses privilégios." },
      { h: "Assembleia Nacional Constituinte (1789–1791)", p: "Convocados os Estados Gerais, o Terceiro Estado exigiu o voto por cabeça e se proclamou Assembleia Nacional. Em 14 de julho de 1789, o povo de Paris tomou a Bastilha, símbolo do absolutismo. Foram abolidos os direitos feudais, aprovada a Declaração dos Direitos do Homem e do Cidadão (igualdade perante a lei, liberdade, propriedade), confiscados os bens da Igreja pela Constituição Civil do Clero e criada a Constituição de 1791: monarquia constitucional com voto censitário." },
      { h: "Convenção Nacional (1792–1795)", p: "Com a guerra contra Áustria e Prússia e a tentativa de fuga do rei, a monarquia caiu e a República foi proclamada (1792). Luís XVI foi guilhotinado em 1793. Disputavam o poder os girondinos (alta burguesia, moderados) e os jacobinos (pequena burguesia, radicais, apoiados pelos sans-culottes). No Período do Terror (1793–1794), Robespierre e o Comitê de Salvação Pública executaram milhares de 'inimigos da revolução', mas também tabelaram preços e aboliram a escravidão nas colônias." },
      { h: "Diretório (1795–1799)", p: "A Reação Termidoriana (julho de 1794) derrubou e executou Robespierre. A alta burguesia voltou ao poder com um governo de cinco diretores e voto censitário, ameaçado por realistas e por jacobinos, com crise econômica e guerras externas." },
      { h: "O Golpe do 18 de Brumário (1799)", p: "Para garantir a ordem e as conquistas burguesas, parte da elite apoiou o golpe do general Napoleão Bonaparte, herói das campanhas na Itália e no Egito, que encerrou a Revolução e assumiu o poder como Primeiro Cônsul." },
    ],
    ["14 de julho é a data nacional francesa.", "O Terceiro Estado era ~97% da população.", "Luís XVI foi guilhotinado em 1793.", "Esquerda e direita nascem dos lugares na Assembleia."], ["vovelle", "hobsbawmRev"]),

  t("ic-napoleao-viena", "Europa", "A Era Napoleônica e o Congresso de Viena", "1799–1815", cap5, mus,
    "Napoleão consolidou as conquistas da burguesia e levou a Revolução para toda a Europa pela força das armas — até ser derrotado e as monarquias tentarem voltar ao passado.",
    [
      { h: "Consulado e Código Civil", p: "No Consulado (1799–1804), Napoleão pacificou o país, criou o Banco da França, fez a Concordata com a Igreja e, em 1804, o Código Civil Napoleônico: igualdade perante a lei, direito de propriedade, liberdade de contratos e de trabalho, casamento civil — a consolidação dos direitos burgueses, que inspirou códigos no mundo todo. Em 1804 coroou-se imperador." },
      { h: "Expansão e Bloqueio Continental", p: "O Grande Exército venceu Áustria, Prússia e Rússia (Austerlitz, 1805) e dominou quase toda a Europa, impondo parentes como reis. Sem conseguir vencer a marinha inglesa (derrota em Trafalgar), decretou o Bloqueio Continental (1806): os países europeus ficavam proibidos de comerciar com a Inglaterra. Portugal não aderiu e foi invadido — o que fez a família real portuguesa fugir para o Brasil (1808)." },
      { h: "Campanha da Rússia e queda", p: "A Rússia rompeu o bloqueio, e Napoleão a invadiu com cerca de 600 mil homens (1812). Os russos recuaram queimando tudo, e o inverno destruiu o exército. Derrotado em Leipzig (1813), abdicou e foi exilado em Elba; voltou no Governo dos Cem Dias e foi vencido definitivamente em Waterloo (1815), morrendo exilado em Santa Helena." },
      { h: "O Congresso de Viena (1814–1815)", p: "As potências vencedoras (Áustria, Rússia, Prússia e Inglaterra), sob a liderança do austríaco Metternich, redesenharam o mapa europeu. Princípio da Legitimidade: devolver os tronos às dinastias anteriores à Revolução. Princípio do Equilíbrio Europeu: nenhuma potência deveria dominar as demais. Criou-se a Santa Aliança (Rússia, Áustria e Prússia) para intervir militarmente contra revoluções liberais." },
    ],
    ["Código Napoleônico: 1804.", "Austerlitz foi sua maior vitória.", "Waterloo (1815) encerrou sua carreira.", "Metternich liderou o Congresso de Viena."], ["hobsbawmRev"]),

  t("ic-revolucoes-liberais", "Europa", "As Revoluções Liberais e as Unificações", "1820–1871", cap5, cob,
    "Apesar de Viena, as ideias de liberalismo e nacionalismo continuaram explodindo em ondas revolucionárias e acabaram criando novos países.",
    [
      { h: "As revoluções de 1820", p: "Movimentos liberais exigiram constituições na Espanha e na Itália. Em Portugal, a Revolução do Porto (1820) impôs uma constituição e exigiu a volta de D. João VI, o que acelerou a independência do Brasil. A Grécia lutou contra o Império Otomano e tornou-se independente (1830)." },
      { h: "As revoluções de 1830", p: "Na França, Carlos X, Bourbon absolutista, foi derrubado nas 'Três Gloriosas', e assumiu Luís Filipe, o 'Rei Burguês', ligado aos banqueiros. A Bélgica se separou da Holanda." },
      { h: "A Primavera dos Povos (1848)", p: "Crise econômica, fome e desemprego provocaram levantes urbanos em quase toda a Europa (França, Áustria, Prússia, Itália, Hungria). Pela primeira vez, operários tiveram papel central. Na França caiu Luís Filipe e nasceu a Segunda República com sufrágio universal masculino. Os movimentos misturavam liberalismo, nacionalismo e socialismo; a maioria foi reprimida, mas abalou a ordem de Viena." },
      { h: "A unificação italiana (Risorgimento)", p: "A Itália estava dividida em vários Estados, alguns dominados pela Áustria. Mazzini defendia uma república unida (movimento Jovem Itália); o conde de Cavour, ministro do Reino do Piemonte-Sardenha, conduziu a unificação pela diplomacia e guerra contra a Áustria; Giuseppe Garibaldi e seus 'camisas vermelhas' conquistaram o Sul. Em 1861 nasceu o Reino da Itália, sob Vítor Emanuel II. Roma foi tomada em 1870, gerando a Questão Romana com o papa, só resolvida pelo Tratado de Latrão (1929), que criou o Vaticano." },
      { h: "A unificação alemã", p: "A Prússia liderou a unificação dos Estados germânicos, primeiro pela união aduaneira (Zollverein). O chanceler Otto von Bismarck praticava a Realpolitik — política pragmática de 'ferro e sangue' — e venceu Dinamarca, Áustria e França. Na Guerra Franco-Prussiana (1870–1871), a França perdeu a Alsácia-Lorena, e o II Reich foi proclamado no Palácio de Versalhes (1871), com Guilherme I como kaiser." },
    ],
    ["Revolução do Porto: 1820.", "Luís Filipe era o 'Rei Burguês'.", "Garibaldi lutou também no Brasil (Farroupilha).", "O II Reich foi proclamado em Versalhes."], ["hobsbawmRev", "hobsbawmCap"]),

  // 2. AMÉRICAS NO SÉCULO XIX
  t("ic-independencias-latinas", "América Latina", "As Independências na América Latina", "1791–1826", americas, mus,
    "Em poucas décadas, quase toda a América Latina deixou de ser colônia — mas as estruturas sociais coloniais permaneceram.",
    [
      { h: "Causas", p: "O Iluminismo, o exemplo da Independência dos EUA e da Revolução Francesa, a insatisfação da elite criolla, excluída dos altos cargos e presa ao pacto colonial, e o interesse inglês em mercados livres. O estopim foi a invasão napoleônica da Espanha (1808): com o rei Fernando VII preso, as colônias criaram juntas de governo que evoluíram para a independência." },
      { h: "América Espanhola", p: "Simón Bolívar, 'o Libertador', comandou as guerras no norte (Venezuela, Colômbia, Equador, Peru, Bolívia) e sonhava com uma grande confederação americana (pan-americanismo, Congresso do Panamá, 1826). José de San Martín libertou o sul (Argentina, Chile e Peru, ao lado de Bolívar). No México, a luta começou com os padres Hidalgo e Morelos, à frente de indígenas e mestiços, e terminou com a elite em 1821." },
      { h: "Haiti (1791–1804)", p: "Na colônia francesa de Saint-Domingue, a mais rica das Américas, os escravizados se rebelaram em 1791. Liderados por Toussaint Louverture e depois por Jean-Jacques Dessalines, derrotaram tropas francesas, espanholas e inglesas. Em 1804 o Haiti se tornou o primeiro país independente da América Latina e a primeira república fundada por ex-escravizados, abolindo a escravidão. As elites do continente passaram a temer o 'haitianismo'." },
      { h: "Brasil", p: "Fugindo de Napoleão, a família real portuguesa chegou em 1808: abriu os portos às nações amigas, criou o Banco do Brasil, a Imprensa Régia e elevou o Brasil a Reino Unido (1815). Com a volta de D. João VI e a pressão das Cortes portuguesas para recolonizar o Brasil, D. Pedro proclamou a independência em 7 de setembro de 1822. O país manteve a monarquia, o latifúndio e a escravidão, numa independência conduzida pelas elites." },
      { h: "Consequências", p: "A América Espanhola se fragmentou em muitos países, apesar do sonho de Bolívar. As novas nações trocaram a dependência da Espanha pela dependência econômica da Inglaterra, exportando produtos primários e importando manufaturas. A instabilidade política deu lugar aos caudilhos, líderes militares que governavam com apoio de exércitos pessoais e das oligarquias." },
    ],
    ["O Haiti foi o 1º país latino-americano independente.", "Bolívia tem nome em homenagem a Bolívar.", "O Brasil foi sede do Império português.", "Caudilhos dominaram a política pós-independência."], ["bethell", "james", "schwarcz"]),

  t("ic-eua-xix", "Estados Unidos", "Os Estados Unidos no Século XIX", "1803–1898", americas, red,
    "Em um século, os EUA atravessaram o continente, enfrentaram uma guerra civil sangrenta e começaram a se projetar como potência.",
    [
      { h: "A Doutrina Monroe (1823)", p: "O presidente James Monroe declarou que a Europa não deveria intervir nem recolonizar a América: 'A América para os americanos'. Era um alerta à Santa Aliança, mas também o começo da visão do continente como área de influência dos EUA." },
      { h: "A Marcha para o Oeste", p: "Os EUA compraram a Luisiana da França (1803) e a Flórida da Espanha e anexaram o Texas. Na Guerra Mexicano-Americana (1846–1848), tomaram quase metade do território mexicano (Califórnia, Novo México, Arizona etc.). A doutrina do Destino Manifesto dizia que Deus havia destinado os norte-americanos a ocupar todo o continente. A corrida do ouro na Califórnia (1848) atraiu milhares de pessoas, e a Lei de Terras (Homestead Act, 1862) distribuiu lotes — enquanto os povos indígenas eram massacrados e confinados em reservas." },
      { h: "A Guerra de Secessão (1861–1865)", p: "O Norte, industrializado, com trabalho livre e protecionista, opunha-se ao Sul, agrário, exportador de algodão, livre-cambista e escravista. A questão central era a expansão da escravidão para os novos territórios. Com a eleição de Abraham Lincoln, contrário à escravidão, os estados do Sul se separaram, formando os Estados Confederados. A guerra matou mais de 600 mil pessoas. O Norte venceu; Lincoln foi assassinado em 1865." },
      { h: "A 13ª Emenda e a Reconstrução", p: "A 13ª Emenda (1865) aboliu a escravidão em todo o país. Mas, após a Reconstrução, os estados do Sul criaram as leis de segregação racial (Jim Crow) e surgiu a Ku Klux Klan — a luta pelos direitos civis duraria mais um século." },
    ],
    ["'A América para os americanos': 1823.", "O México perdeu metade do território em 1848.", "A Secessão matou mais de 600 mil pessoas.", "13ª Emenda: fim da escravidão (1865)."], ["karnal", "hobsbawmCap"]),

  // 3. IDEOLOGIAS, INDÚSTRIA E IMPERIALISMO
  t("ic-segunda-revolucao-industrial", "Europa, EUA e Japão", "A Segunda Revolução Industrial", "c. 1870–1914", b1922, cob,
    "A partir de 1870, a industrialização se espalhou e mudou de escala, com novas energias, novos materiais e empresas gigantescas.",
    [
      { h: "Energia e materiais", p: "O petróleo (motor a combustão, automóvel) e a eletricidade (lâmpada de Edison, motores, telégrafo, telefone) somaram-se ao carvão. O aço, produzido em massa pelo processo Bessemer, permitiu ferrovias, navios, pontes e arranha-céus. Avançaram a química (fertilizantes, corantes, explosivos) e a medicina. Industrializaram-se também EUA, Alemanha, França, Itália, Rússia e Japão." },
      { h: "Taylorismo e fordismo", p: "Frederick Taylor criou a 'administração científica': cronometrar e dividir tarefas para aumentar a produtividade. Henry Ford aplicou a linha de montagem com esteira (1913) ao Modelo T: produção em massa, padronizada e barata, com salários maiores para criar consumidores." },
      { h: "Monopólios: trustes, cartéis e holdings", p: "Na fase do capitalismo monopolista e financeiro, grandes empresas eliminaram concorrentes. Trustes: fusão de empresas que controlam todas as etapas da produção. Cartéis: acordos entre empresas para dividir mercados e fixar preços. Holdings: empresas que controlam outras por ações. Surgiram as primeiras multinacionais e a fusão entre bancos e indústrias." },
    ],
    ["Ford: linha de montagem em 1913.", "Edison patenteou a lâmpada em 1879.", "Truste = fusão; cartel = acordo.", "O Japão se industrializou na Era Meiji."], ["hobsbawmImp"]),

  t("ic-ideologias", "Europa", "Movimento Operário e Ideologias Políticas", "Século XIX", b1922, red,
    "Diante das duras condições de trabalho nas fábricas, surgiram teorias que propunham caminhos muito diferentes para a sociedade.",
    [
      { h: "Liberalismo econômico", p: "Herdeiro de Adam Smith, David Ricardo e outros: defesa do livre mercado, da propriedade privada, da livre concorrência e da mínima intervenção do Estado. Era a ideologia da burguesia industrial." },
      { h: "Socialismo utópico", p: "Pensadores como Saint-Simon, Charles Fourier e Robert Owen criticavam a exploração capitalista e propunham comunidades cooperativas e harmoniosas, construídas pela boa vontade e pelo exemplo, sem luta de classes. Marx os chamou de 'utópicos'." },
      { h: "Socialismo científico (marxismo)", p: "No Manifesto Comunista (1848), Karl Marx e Friedrich Engels afirmaram que 'a história de todas as sociedades é a história da luta de classes'. O materialismo histórico explica a sociedade a partir das condições materiais de produção. A mais-valia é o valor produzido pelo trabalhador além do que recebe como salário, apropriado pelo capitalista. O proletariado deveria fazer a revolução, instaurar a ditadura do proletariado e caminhar para o comunismo, sociedade sem classes e sem Estado. 'Proletários de todos os países, uni-vos!'" },
      { h: "Anarquismo", p: "Mikhail Bakunin, Piotr Kropotkin e Pierre-Joseph Proudhon ('a propriedade é um roubo') defendiam a abolição imediata do Estado, da propriedade privada e de toda forma de autoridade, substituídos por comunidades livres e cooperativas. Romperam com os marxistas na Primeira Internacional. No Brasil, o anarcossindicalismo liderou a greve geral de 1917." },
      { h: "Doutrina Social da Igreja", p: "Na encíclica Rerum Novarum (1891), o papa Leão XIII condenou tanto a exploração capitalista quanto o socialismo, defendendo a propriedade privada, salários justos, o direito de associação dos trabalhadores e a colaboração entre classes." },
    ],
    ["Manifesto Comunista: 1848.", "Mais-valia: trabalho não pago.", "Anarquistas querem abolir o Estado já.", "Rerum Novarum: 1891."], ["marx", "hobsbawmCap"]),

  t("ic-imperialismo", "África e Ásia", "O Neocolonialismo e o Imperialismo", "c. 1870–1914", cap6, mus,
    "No fim do século XIX, as potências industriais repartiram entre si quase toda a África e grande parte da Ásia.",
    [
      { h: "Causas", p: "A Segunda Revolução Industrial precisava de matérias-primas (borracha, petróleo, cobre, algodão), novos mercados consumidores, áreas para investir o excesso de capital e destino para o excedente populacional europeu. Havia também a disputa de prestígio e de posições estratégicas entre as potências." },
      { h: "Justificativas ideológicas", p: "O etnocentrismo considerava a cultura europeia superior. O darwinismo social aplicava de forma distorcida a teoria de Darwin às sociedades, dizendo que haveria 'raças' mais aptas a dominar. O poema de Kipling falava no 'fardo do homem branco': a suposta missão de 'civilizar' povos considerados atrasados. Eram discursos racistas para legitimar a dominação." },
      { h: "A Conferência de Berlim (1884–1885)", p: "Convocada por Bismarck, reuniu potências europeias (e nenhum africano) para definir regras de ocupação da África. As fronteiras foram traçadas de forma arbitrária, separando povos aparentados e unindo rivais — origem de muitos conflitos atuais. Em 1914, só Etiópia e Libéria eram independentes. No Congo, propriedade pessoal do rei belga Leopoldo II, milhões morreram na exploração da borracha." },
      { h: "Resistências e conflitos", p: "Guerra dos Bôeres (1899–1902): descendentes de holandeses no sul da África lutaram contra os ingleses pelo controle das minas de ouro e diamante. Revolta dos Sipaios (1857): soldados indianos se rebelaram contra a Companhia das Índias, e a Índia passou ao governo direto britânico. Na China, as Guerras do Ópio (1839–1842 e 1856–1860) forçaram o país a aceitar o comércio de ópio inglês e ceder Hong Kong; a Revolta dos Boxers (1899–1901), contra a presença estrangeira, foi esmagada por uma coalizão de potências." },
    ],
    ["Berlim (1884–85) partilhou a África.", "Em 1914 só Etiópia e Libéria eram livres.", "Hong Kong foi cedida após a Guerra do Ópio.", "A Etiópia venceu a Itália em Adwa (1896)."], ["wesseling", "hobsbawmImp"]),

  // 4. SÉCULO XX
  t("ic-primeira-guerra", "Europa e mundo", "A Primeira Guerra Mundial", "1914–1918", b1922, red,
    "A 'Grande Guerra' foi o primeiro conflito industrial em escala mundial: cerca de 17 milhões de mortos e o fim de quatro impérios.",
    [
      { h: "Causas", p: "Rivalidades imperialistas e comerciais (sobretudo entre Inglaterra e Alemanha); nacionalismos exacerbados, como o revanchismo francês (desejo de recuperar a Alsácia-Lorena) e o pan-eslavismo (união dos povos eslavos sob a Rússia) contra o pangermanismo; a Paz Armada, corrida armamentista entre as potências; e a política de alianças: Tríplice Entente (Inglaterra, França, Rússia) contra Tríplice Aliança (Alemanha, Áustria-Hungria, Itália)." },
      { h: "O estopim", p: "Em 28 de junho de 1914, o arquiduque Francisco Ferdinando, herdeiro do trono austro-húngaro, foi assassinado em Sarajevo por um nacionalista sérvio. A Áustria declarou guerra à Sérvia, e o sistema de alianças arrastou as potências ao conflito em poucas semanas." },
      { h: "Fases", p: "Guerra de movimento (1914): a Alemanha invadiu a Bélgica rumo a Paris, mas foi detida na Batalha do Marne. Guerra de trincheiras (1915–1917): frentes paralisadas, com metralhadoras, gás venenoso, tanques e aviões, e batalhas como Verdun e Somme. Em 1917, a Rússia saiu da guerra após a revolução, e os EUA entraram, depois de ataques submarinos alemães, garantindo a vitória da Entente. A Itália mudou de lado em 1915; o Brasil entrou em 1917." },
      { h: "Consequências", p: "Caíram os impérios Alemão, Austro-Húngaro, Otomano e Russo, surgindo novos países (Polônia, Tchecoslováquia, Iugoslávia). O Tratado de Versalhes (1919) humilhou a Alemanha: culpada pela guerra, perdeu territórios e colônias, teve o exército limitado e foi obrigada a pagar enormes indenizações — semente da Segunda Guerra. Criou-se a Liga das Nações, enfraquecida pela ausência dos EUA. A Europa perdeu a hegemonia, e os EUA se tornaram grandes credores." },
    ],
    ["Sarajevo, 28 de junho de 1914.", "Trincheiras definiram a guerra.", "Versalhes humilhou a Alemanha.", "Quatro impérios desapareceram."], ["hobsbawmExt", "hobsbawmImp"]),

  t("ic-revolucao-russa", "Rússia", "A Revolução Russa", "1905–1953", b1922, red,
    "Em 1917, o império mais atrasado da Europa se tornou o primeiro Estado socialista do mundo.",
    [
      { h: "Antecedentes", p: "A Rússia czarista era absolutista e agrária, com milhões de camponeses pobres, servidão abolida só em 1861, poucas indústrias concentradas e operários explorados. A derrota na Guerra Russo-Japonesa (1905) e o Domingo Sangrento — massacre de manifestantes pacíficos diante do palácio do czar — provocaram a Revolução de 1905, que criou os sovietes (conselhos de operários) e a Duma (parlamento). A Primeira Guerra trouxe derrotas, fome e milhões de mortos." },
      { h: "Revolução de Fevereiro (1917)", p: "Greves e motins em Petrogrado levaram à abdicação do czar Nicolau II. Assumiu um Governo Provisório liberal, depois liderado por Kerensky, apoiado pelos mencheviques (socialistas moderados), que manteve a Rússia na guerra." },
      { h: "Revolução de Outubro (1917)", p: "Os bolcheviques, liderados por Lênin e Trotsky, com o lema 'Paz, Pão e Terra' e 'Todo poder aos sovietes', tomaram o Palácio de Inverno. Retiraram a Rússia da guerra (Tratado de Brest-Litovsk), distribuíram terras e estatizaram bancos e indústrias. Seguiu-se uma guerra civil (1918–1921) entre o Exército Vermelho, de Trotsky, e os Brancos, apoiados por potências estrangeiras. A Nova Política Econômica (NEP) permitiu algum mercado, e em 1922 foi criada a URSS." },
      { h: "A Era Stalinista", p: "Após a morte de Lênin (1924), Josef Stalin venceu Trotsky (exilado e assassinado em 1940) e implantou uma ditadura totalitária. Os Planos Quinquenais promoveram industrialização rápida (indústria pesada) e a coletivização forçada da agricultura, que causou fomes devastadoras, como o Holodomor na Ucrânia. Os Grandes Expurgos executaram ou enviaram aos gulags (campos de trabalho forçado) milhões de pessoas, com culto à personalidade de Stalin." },
    ],
    ["Domingo Sangrento: 1905.", "'Paz, Pão e Terra' era o lema bolchevique.", "A URSS foi criada em 1922.", "Gulags eram campos de trabalho forçado."], ["reis", "hobsbawmExt"]),

  t("ic-crise-1929", "Estados Unidos e mundo", "A Crise de 1929 e o New Deal", "1929–1939", b1939, mus,
    "A quebra da Bolsa de Nova York mergulhou o mundo na pior crise econômica do capitalismo.",
    [
      { h: "Os loucos anos 20", p: "Depois da guerra, os EUA viveram euforia econômica (American Way of Life): consumo, crédito fácil, automóveis e eletrodomésticos. Mas a produção crescia mais que a capacidade de compra da população e da Europa em recuperação, e muita gente comprava ações a crédito, numa especulação financeira descontrolada." },
      { h: "A quebra da Bolsa", p: "A superprodução gerou estoques encalhados, queda de preços e de lucros. Em 24 de outubro de 1929 (Quinta-Feira Negra), as ações da Bolsa de Nova York despencaram. Bancos e empresas faliram, e o desemprego chegou a cerca de 25% dos trabalhadores americanos." },
      { h: "Difusão global", p: "Os EUA cortaram empréstimos e importações, espalhando a crise pelo mundo. No Brasil, o preço do café desabou, contribuindo para a Revolução de 1930. A miséria e o desemprego favoreceram partidos extremistas na Europa." },
      { h: "O New Deal", p: "O presidente Franklin D. Roosevelt (1933) aplicou o New Deal ('novo acordo'), inspirado nas ideias de John Maynard Keynes: o Estado deveria intervir na economia, com grandes obras públicas para gerar empregos, controle da produção agrícola e industrial, regulação dos bancos, salário mínimo e previdência social. Era o oposto do liberalismo clássico e deu origem ao Estado de bem-estar social." },
    ],
    ["Quinta-Feira Negra: 24/10/1929.", "Desemprego de ~25% nos EUA.", "Keynes defendia a intervenção estatal.", "O café brasileiro foi duramente atingido."], ["hobsbawmExt"]),

  t("ic-totalitarismos", "Europa", "Os Regimes Totalitários: Fascismo e Nazismo", "1922–1945", b1939, red,
    "Com crise, desemprego e medo do comunismo, partidos de extrema direita chegaram ao poder prometendo ordem e grandeza nacional.",
    [
      { h: "Características comuns", p: "Totalitarismo: Estado que controla todos os aspectos da vida. Partido único, culto ao líder, nacionalismo extremo, militarismo, anticomunismo e antiliberalismo, propaganda maciça, censura, polícia política e repressão violenta aos opositores." },
      { h: "Fascismo italiano", p: "A Itália, frustrada com os ganhos da Primeira Guerra ('vitória mutilada') e em crise, viu Benito Mussolini e seus camisas-negras marcharem sobre Roma (1922). O Duce instalou uma ditadura. A Carta do Trabalho (1927) criou o Estado corporativista: sindicatos e patrões unidos em corporações controladas pelo Estado, sem greves, em nome da harmonia nacional." },
      { h: "Nazismo alemão", p: "Na República de Weimar, humilhada por Versalhes e arrasada pela hiperinflação e pela crise de 1929, Adolf Hitler e o Partido Nacional-Socialista cresceram com o livro Mein Kampf, a propaganda de Goebbels e as milícias SA e SS. Nomeado chanceler em 1933, criou o III Reich. Defendia a superioridade da 'raça ariana', o antissemitismo (Leis de Nuremberg, 1935; Noite dos Cristais, 1938) e o Lebensraum, 'espaço vital' a ser conquistado no Leste." },
      { h: "Franquismo e salazarismo", p: "Na Espanha, a Guerra Civil (1936–1939) opôs republicanos (esquerda, apoiados pela URSS e brigadas internacionais) e nacionalistas do general Francisco Franco, apoiados por Hitler e Mussolini — o bombardeio de Guernica virou símbolo. Franco governou até 1975. Em Portugal, António de Oliveira Salazar criou o Estado Novo (1933–1974), autoritário, católico e corporativista." },
    ],
    ["Marcha sobre Roma: 1922.", "Hitler virou chanceler em 1933.", "Guernica foi pintada por Picasso.", "Salazar governou Portugal por 36 anos."], ["arendt", "hobsbawmExt"]),

  t("ic-segunda-guerra", "Mundo", "A Segunda Guerra Mundial", "1939–1945", b1941, red,
    "O conflito mais mortal da história, com cerca de 70 milhões de mortos, mudou o mapa e o equilíbrio do mundo.",
    [
      { h: "Causas", p: "O expansionismo nazista (anexação da Áustria e dos Sudetos), italiano (Etiópia) e japonês (Manchúria, China); o fracasso da Liga das Nações; e a política de apaziguamento de Inglaterra e França, que cederam a Hitler no Acordo de Munique (1938). O Pacto Germano-Soviético de não agressão abriu caminho para a invasão da Polônia em 1º de setembro de 1939." },
      { h: "Os blocos", p: "Eixo: Alemanha, Itália e Japão. Aliados: Inglaterra, França, depois URSS (invadida em 1941) e EUA (atacados em Pearl Harbor, dezembro de 1941), além de China e outros. O Brasil enviou a Força Expedicionária Brasileira à Itália." },
      { h: "Fases", p: "A Blitzkrieg ('guerra-relâmpago'), com tanques e aviões, conquistou Polônia, Dinamarca, Noruega, Holanda, Bélgica e França (1940). A Inglaterra resistiu na Batalha da Inglaterra. A derrota alemã em Stalingrado (1942–1943) foi o ponto de virada, e o Exército Vermelho avançou rumo a Berlim. No Pacífico, os EUA venceram em Midway (1942). O Dia D (6 de junho de 1944), desembarque aliado na Normandia, iniciou a libertação da Europa Ocidental." },
      { h: "O Holocausto", p: "O regime nazista executou o genocídio sistemático de cerca de 6 milhões de judeus — a 'Solução Final' —, além de ciganos (roma e sinti), pessoas com deficiência, homossexuais, eslavos, Testemunhas de Jeová e opositores políticos. Em guetos, fuzilamentos em massa e campos de extermínio como Auschwitz-Birkenau, as vítimas eram assassinadas em câmaras de gás. Os responsáveis foram julgados no Tribunal de Nuremberg." },
      { h: "Desfecho", p: "Hitler se suicidou e a Alemanha capitulou em 8 de maio de 1945. O Japão resistiu até os EUA lançarem bombas atômicas em Hiroshima (6 de agosto) e Nagasaki (9 de agosto); rendeu-se em 2 de setembro. Em outubro de 1945 foi criada a ONU, com o Conselho de Segurança. EUA e URSS saíram como superpotências." },
    ],
    ["Começou em 1º de setembro de 1939.", "Stalingrado foi o ponto de virada.", "Dia D: 6 de junho de 1944.", "Cerca de 6 milhões de judeus foram assassinados."], ["hobsbawmExt", "levi"]),

  // 5. GUERRA FRIA
  t("ic-guerra-fria", "EUA × URSS", "A Guerra Fria: o Mundo Bipolar", "1947–1991", b1945, cob,
    "Depois de 1945, o mundo se dividiu em dois blocos que se enfrentaram sem um confronto militar direto entre as superpotências.",
    [
      { h: "O conceito", p: "Conflito ideológico, político, econômico, tecnológico e militar indireto entre os EUA (capitalismo, democracia liberal) e a URSS (socialismo, economia planificada, partido único). Era 'fria' porque as duas nunca lutaram diretamente: disputavam áreas de influência por meio de guerras em outros países, propaganda e espionagem. Churchill falou em uma 'Cortina de Ferro' dividindo a Europa." },
      { h: "O bloco americano", p: "A Doutrina Truman (1947) prometia apoio aos países ameaçados pelo comunismo (contenção). O Plano Marshall emprestou bilhões de dólares para reconstruir a Europa Ocidental e afastá-la do socialismo. A OTAN (1949) foi a aliança militar ocidental." },
      { h: "O bloco soviético", p: "A Doutrina Jdanov respondeu, denunciando o 'imperialismo americano' e fortalecendo o controle sobre os partidos comunistas. O COMECON (1949) integrou as economias socialistas, e o Pacto de Varsóvia (1955) foi a aliança militar do Leste. A Alemanha foi dividida em duas e, em 1961, ergueu-se o Muro de Berlim." },
      { h: "Corridas armamentista e espacial", p: "A URSS testou sua bomba atômica em 1949; depois vieram bombas de hidrogênio e mísseis intercontinentais. O equilíbrio do terror (Destruição Mútua Assegurada) evitava a guerra direta. No espaço, os soviéticos lançaram o Sputnik (1957) e levaram Yuri Gagarin à órbita (1961); os americanos responderam com a Apollo 11, que pousou na Lua em 1969 (Neil Armstrong)." },
    ],
    ["'Cortina de Ferro' é expressão de Churchill.", "OTAN: 1949; Pacto de Varsóvia: 1955.", "Sputnik: 1957; Apollo 11: 1969.", "Muro de Berlim: 1961–1989."], ["gaddis", "hobsbawmExt"]),

  t("ic-conflitos-guerra-fria", "Ásia e América Latina", "Os Conflitos Periféricos da Guerra Fria", "1950–1989", b1945, red,
    "A Guerra Fria foi 'quente' em muitos lugares do mundo, onde as superpotências apoiaram lados opostos.",
    [
      { h: "Guerra da Coreia (1950–1953)", p: "A Coreia, dividida após 1945, viu o Norte comunista (apoiado por China e URSS) invadir o Sul (apoiado pelos EUA e pela ONU). Após três anos e milhões de mortos, um armistício manteve a divisão no Paralelo 38°, que existe até hoje — as duas Coreias nunca assinaram um tratado de paz." },
      { h: "Revolução Cubana e Crise dos Mísseis", p: "Em 1959, guerrilheiros liderados por Fidel Castro e Ernesto 'Che' Guevara derrubaram o ditador Fulgencio Batista. Após nacionalizações, os EUA impuseram embargo e apoiaram a fracassada invasão da Baía dos Porcos (1961); Cuba se aliou à URSS. Em 1962, a descoberta de mísseis soviéticos na ilha levou à Crise dos Mísseis: durante 13 dias o mundo esteve à beira da guerra nuclear, até um acordo entre Kennedy e Kruschev." },
      { h: "Guerra do Vietnã (1955–1975)", p: "Após expulsarem os franceses (1954), os vietnamitas ficaram divididos entre o Norte comunista de Ho Chi Minh e o Sul apoiado pelos EUA. Os americanos enviaram mais de 500 mil soldados, usaram napalm e o desfolhante agente laranja, mas não venceram a guerrilha vietcongue. Protestos contra a guerra cresceram nos EUA, que se retiraram em 1973. Em 1975 Saigon caiu e o Vietnã foi unificado sob o socialismo." },
      { h: "Ditaduras na América Latina", p: "Temendo 'novas Cubas', os EUA apoiaram golpes militares contra governos reformistas ou de esquerda: Brasil (1964–1985), Chile (golpe de Pinochet contra Salvador Allende, 1973), Argentina (1976–1983), Uruguai, Paraguai e Bolívia. Com a Operação Condor, as ditaduras do Cone Sul cooperaram para perseguir, torturar e assassinar opositores além das fronteiras." },
    ],
    ["As Coreias ainda estão divididas no Paralelo 38.", "Crise dos Mísseis: 13 dias em 1962.", "Saigon caiu em 1975.", "Operação Condor uniu ditaduras do Cone Sul."], ["gaddis", "hobsbawmExt"]),

  t("ic-descolonizacao", "África e Ásia", "A Descolonização da África e da Ásia", "1945–1975", b1943, mus,
    "Em três décadas, dezenas de novos países conquistaram a independência, mudando a cara do mapa-múndi.",
    [
      { h: "Fatores", p: "As potências europeias saíram enfraquecidas da Segunda Guerra. Movimentos de libertação nacional cresceram, com líderes formados na Europa e soldados coloniais que haviam lutado na guerra. A ONU defendia a autodeterminação dos povos, e EUA e URSS apoiaram as independências para ampliar sua influência." },
      { h: "Conferência de Bandung (1955)", p: "Na Indonésia, 29 países afro-asiáticos condenaram o colonialismo e o racismo e defenderam a neutralidade na Guerra Fria. Daí nasceu o Movimento dos Países Não Alinhados (1961) e a ideia de Terceiro Mundo, nem capitalista ocidental nem socialista soviético." },
      { h: "Índia", p: "Mahatma Gandhi liderou a resistência não violenta (satyagraha) e a desobediência civil contra os britânicos, como na Marcha do Sal (1930). A independência veio em 1947, mas com a partição: Índia (maioria hindu) e Paquistão (maioria muçulmana), com violência e milhões de refugiados. Gandhi foi assassinado em 1948." },
      { h: "Argélia e África lusófona", p: "Na Argélia, a Frente de Libertação Nacional travou uma guerra sangrenta contra a França (1954–1962), com tortura e massacres, até a independência. Nas colônias portuguesas, a ditadura salazarista recusou-se a sair: Angola (MPLA, FNLA, UNITA), Moçambique (FRELIMO) e Guiné-Bissau e Cabo Verde (PAIGC, de Amílcar Cabral) lutaram em guerras de libertação até a Revolução dos Cravos (1974) em Portugal, que levou às independências de 1974–1975." },
      { h: "O conflito árabe-israelense", p: "Após o Holocausto, a ONU aprovou em 1947 a partilha da Palestina em um Estado judeu e um árabe. Israel foi criado em 1948; países árabes atacaram e foram derrotados, e cerca de 700 mil palestinos foram expulsos ou fugiram (a Nakba). Seguiram-se a Guerra dos Seis Dias (1967), em que Israel ocupou Cisjordânia, Gaza, Jerusalém Oriental, Sinai e Golã, e a Guerra do Yom Kippur (1973). A Organização para a Libertação da Palestina (OLP), de Yasser Arafat, liderou a luta palestina; a questão segue sem solução." },
    ],
    ["Bandung (1955) criou a ideia de Terceiro Mundo.", "Índia e Paquistão se separaram em 1947.", "Angola e Moçambique: independência em 1975.", "Israel foi criado em 1948."], ["hobsbawmExt", "said"]),

  // 6. FIM DO SOCIALISMO E NOVA ORDEM
  t("ic-fim-urss", "URSS e Leste Europeu", "O Colapso da União Soviética", "1985–1991", b1945, red,
    "Sem disparar uma guerra, o bloco socialista ruiu em poucos anos, encerrando a Guerra Fria.",
    [
      { h: "Estagnação", p: "Nos anos 1970–80, a economia soviética parou de crescer: gastos militares enormes (inclusive com a guerra no Afeganistão), burocracia ineficiente, baixa produtividade, atraso tecnológico, falta de bens de consumo e falta de liberdade política." },
      { h: "As reformas de Gorbachev", p: "Mikhail Gorbachev, a partir de 1985, lançou a perestroika (reestruturação), que abriu gradualmente a economia ao mercado, e a glasnost (transparência), que trouxe liberdade de expressão e imprensa e revelou crimes do passado. As reformas, porém, geraram crise e fortaleceram movimentos nacionalistas nas repúblicas soviéticas." },
      { h: "A queda do Muro e o fim do bloco", p: "Em 1989, sem intervenção soviética, os regimes socialistas do Leste Europeu caíram um após outro (Polônia com o sindicato Solidariedade, Hungria, Tchecoslováquia na Revolução de Veludo, Romênia). Em 9 de novembro de 1989, o Muro de Berlim foi derrubado, e a Alemanha se reunificou em 1990. Após um golpe fracassado de conservadores em 1991, as repúblicas declararam independência, e a URSS foi dissolvida em dezembro de 1991, dando lugar a 15 países." },
    ],
    ["Perestroika = reestruturação; glasnost = transparência.", "Muro de Berlim caiu em 9/11/1989.", "Reunificação alemã: 1990.", "A URSS acabou em dezembro de 1991."], ["reis", "gaddis"]),

  t("ic-nova-ordem", "Mundo", "A Nova Ordem Mundial e a Globalização", "1990–2000", cap6, cob,
    "Com o fim da Guerra Fria, o mundo se reorganizou em torno do mercado global, das redes de informação e de novos polos de poder.",
    [
      { h: "Unipolaridade militar, multipolaridade econômica", p: "Os EUA se tornaram a única superpotência militar, com hegemonia política e cultural. Na economia, porém, o poder se dividiu entre vários polos: EUA, União Europeia (criada em 1992 pelo Tratado de Maastricht, com o euro desde 1999/2002) e o Leste Asiático — Japão e os Tigres Asiáticos (Coreia do Sul, Taiwan, Hong Kong, Singapura), com a China em ascensão." },
      { h: "Neoliberalismo e Consenso de Washington", p: "Inspirado em economistas como Hayek e Friedman e aplicado por Thatcher (Inglaterra) e Reagan (EUA), o neoliberalismo defendia Estado mínimo, privatizações de empresas estatais, abertura comercial, desregulamentação financeira, corte de gastos públicos e flexibilização das leis trabalhistas. Em 1989, o Consenso de Washington recomendou essas medidas aos países latino-americanos, adotadas no Brasil nos anos 1990." },
      { h: "Blocos econômicos", p: "Os países se agruparam para ampliar o comércio: União Europeia, Mercosul (1991: Brasil, Argentina, Uruguai e Paraguai), NAFTA (1994: EUA, Canadá e México), APEC e outros. A Organização Mundial do Comércio (1995) regula as trocas internacionais." },
      { h: "Terceira Revolução Industrial", p: "A revolução técnico-científica-informacional, iniciada após 1945 e acelerada a partir dos anos 1970, trouxe informática, microeletrônica, robótica, satélites, telecomunicações, biotecnologia e engenharia genética e, nos anos 1990, a popularização da internet. A informação passou a circular instantaneamente, encurtando distâncias e integrando mercados — mas também aprofundando desigualdades." },
    ],
    ["Maastricht (1992) criou a União Europeia.", "Mercosul: 1991.", "Consenso de Washington: 1989.", "A web foi criada por Tim Berners-Lee (1989–91)."], ["santos", "hobsbawmExt"]),

  // 7. SÉCULO XXI
  t("ic-geopolitica-xxi", "Mundo", "O Século XXI: Geopolítica, Conflitos e Terrorismo", "2001–hoje", cap6, red,
    "O novo século começou com ataques terroristas, guerras e uma reorganização do poder global em que a hegemonia dos EUA passou a ser desafiada.",
    [
      { h: "11 de Setembro de 2001", p: "Terroristas da rede Al-Qaeda, liderada por Osama bin Laden, sequestraram quatro aviões: dois atingiram as Torres Gêmeas do World Trade Center, em Nova York, um o Pentágono e outro caiu na Pensilvânia. Quase 3 mil pessoas morreram. Foi o maior atentado em território americano." },
      { h: "A 'Guerra ao Terror'", p: "O presidente George W. Bush lançou a 'Guerra ao Terror': os EUA invadiram o Afeganistão (2001) para derrubar o regime Talibã, que abrigava a Al-Qaeda, e o Iraque (2003), alegando armas de destruição em massa que nunca foram encontradas, derrubando Saddam Hussein. As guerras foram longas e instáveis; o Talibã voltou ao poder em 2021." },
      { h: "A Primavera Árabe", p: "A partir de dezembro de 2010, na Tunísia, uma onda de protestos populares, organizados também pelas redes sociais, derrubou ditadores na Tunísia, no Egito, na Líbia e no Iêmen. Os resultados foram desiguais: em vários países houve repressão, golpes ou guerra. Na Síria, a revolta contra Bashar al-Assad virou uma devastadora guerra civil, com participação de potências estrangeiras e do grupo Estado Islâmico, e milhões de refugiados." },
      { h: "A ascensão da China e os BRICS", p: "Após as reformas de Deng Xiaoping (1978), a China combinou partido único e economia de mercado e se tornou a 'fábrica do mundo' e a segunda maior economia do planeta, com grande influência tecnológica e projetos como a Nova Rota da Seda. Os BRICS (Brasil, Rússia, Índia, China e África do Sul, ampliados em 2024) buscam mais peso das economias emergentes nas decisões globais." },
      { h: "Tensões contemporâneas", p: "A Rússia anexou a Crimeia (2014) e invadiu a Ucrânia (2022), no maior conflito na Europa desde 1945, contrapondo-se à expansão da OTAN. O Oriente Médio segue em tensão, com a guerra entre Israel e o Hamas em Gaza desde outubro de 2023 e rivalidades envolvendo o Irã. Disputas comerciais e tecnológicas entre EUA e China marcam o cenário global." },
    ],
    ["11/9/2001: quase 3 mil mortos.", "Iraque foi invadido em 2003.", "A Primavera Árabe começou na Tunísia.", "A Rússia invadiu a Ucrânia em 2022."], ["santos"]),

  t("ic-desafios-xxi", "Mundo", "O Século XXI: Questões Sociais, Culturais e Ambientais", "2001–hoje", cap6, mus,
    "Os grandes desafios do presente ultrapassam fronteiras: crises financeiras, clima, tecnologia e direitos humanos.",
    [
      { h: "A crise de 2008", p: "Bancos americanos concederam empréstimos imobiliários de alto risco (subprime) e os transformaram em títulos vendidos no mundo todo. Quando os devedores não conseguiram pagar, a bolha estourou: o banco Lehman Brothers quebrou (setembro de 2008) e a crise se espalhou, com recessão, desemprego, perda de casas e cortes sociais, sobretudo na Europa. Governos salvaram bancos com dinheiro público, e a desigualdade e a desconfiança na política aumentaram." },
      { h: "Emergência climática", p: "A queima de combustíveis fósseis e o desmatamento aumentam os gases de efeito estufa, provocando o aquecimento global, com eventos extremos, derretimento de geleiras e elevação do mar. O Protocolo de Kyoto (1997) estabeleceu metas de redução de emissões para países ricos; o Acordo de Paris (2015) busca limitar o aquecimento a bem menos de 2 °C, de preferência 1,5 °C. A transição energética aposta em fontes renováveis (solar, eólica) e sustentabilidade." },
      { h: "Quarta Revolução Industrial", p: "Inteligência artificial, automação avançada, robótica, Big Data, internet das coisas e plataformas digitais estão transformando a produção e o trabalho. Surgem novas profissões, mas também a substituição de empregos, a uberização — trabalho por aplicativo, sem vínculos e direitos — e a precarização, além de debates sobre privacidade, desinformação e regulação das big techs." },
      { h: "Direitos humanos e movimentos sociais", p: "Movimentos antirracistas (como o Black Lives Matter), feministas (como o #MeToo e a luta contra o feminicídio), LGBTQIA+ (casamento igualitário, combate à homofobia e à transfobia) e de povos indígenas ganharam força com as redes sociais. Ao mesmo tempo, guerras, perseguições, pobreza e mudanças climáticas provocam uma crise global de refugiados e migrações, com mais de 100 milhões de pessoas deslocadas à força no mundo." },
    ],
    ["Lehman Brothers quebrou em 2008.", "Acordo de Paris: 2015.", "Uberização = trabalho por aplicativo sem direitos.", "Mais de 100 milhões de deslocados forçados."], ["schwab", "santos"]),
];

export const CONTEMP_TOPICS: StudyTopic[] = withImperialismoDidatico(mergeBurnsRev(BASE_TOPICS, REV_CONTEMP_AFTER, REV_CONTEMP_EXTRA));
