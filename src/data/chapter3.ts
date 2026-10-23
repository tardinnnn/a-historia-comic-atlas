import cap3 from "@/assets/bg-cap3.jpg";
import type { StudyTopic, StudySources } from "./chapter-types";

export const SOURCES: StudySources = {
  legoff: {
    book: "A Civilização do Ocidente Medieval",
    author: "Jacques Le Goff",
  },
  bloch: {
    book: "A Sociedade Feudal",
    author: "Marc Bloch",
  },
  wickham: {
    book: "O Legado de Roma: Uma História da Europa de 400 a 1000",
    author: "Chris Wickham",
  },
  hourani: {
    book: "Uma História dos Povos Árabes",
    author: "Albert Hourani",
  },
  gernet: {
    book: "O Mundo Chinês",
    author: "Jacques Gernet",
  },
  diamond: {
    book: "Colapso: Como as Sociedades Escolhem o Fracasso ou o Sucesso",
    author: "Jared Diamond",
  },
};

export const TOPICS: StudyTopic[] = [
  {
    id: "3-axum-o-impe-rio-de-gana-e-a-migrac-a-o-dos-bantos",
    title: "Axum, o Império de Gana e a Migração dos Bantos",
    period: "c. 100–1240 d.C.",
    region: "África oriental, ocidental, central e austral",
    bg: cap3,
    accent: "var(--mustard)",
    fx: { smoke: 2, fog: false, dust: 25 },
    intro: "A história africana deste período combina reinos comerciais e deslocamentos populacionais de longa duração. Axum, Gana e as sociedades de línguas bantas seguiram trajetórias distintas, conectadas à agricultura, à metalurgia e às trocas.",
    sections: [
      {
        h: "Axum entre o mar Vermelho e o interior",
        p: "Nos primeiros séculos da era cristã, Axum consolidou um reino nas terras altas da atual Etiópia e da Eritreia. Ligado ao porto de Adúlis, participava das rotas entre o Mediterrâneo, a Arábia e o oceano Índico, negociando produtos africanos e mercadorias importadas. Sua moeda e suas grandes estelas funerárias revelam uma monarquia poderosa. No século IV, o rei Ezana adotou o cristianismo, estabelecendo uma tradição religiosa que atravessaria profundas transformações políticas.",
      },
      {
        h: "Gana e a riqueza das caravanas",
        p: "Na África ocidental, o reino de Gana, também chamado Wagadu, cresceu entre o deserto do Saara e as zonas produtoras de ouro. Seu território não correspondia ao país atualmente chamado Gana. Governantes e comerciantes obtinham receitas controlando mercados e cobrando tributos sobre mercadorias, especialmente ouro e sal. Camelos facilitaram as caravanas transaarianas, enquanto cidades e comunidades agrícolas sustentavam a população. Comerciantes muçulmanos ampliaram contatos sem eliminar imediatamente as tradições religiosas locais.",
      },
      {
        h: "Migrações bantas, muitas histórias",
        p: "A expressão migrações bantas reúne movimentos de populações que falavam línguas aparentadas, iniciados muito antes do período medieval e prolongados por séculos. Não houve um povo único marchando em bloco. Agricultores, criadores e metalurgistas estabeleceram novas comunidades em diferentes ambientes da África central, oriental e austral. O conhecimento do ferro e de cultivos favoreceu algumas expansões, mas encontros, casamentos e intercâmbios com populações locais foram igualmente decisivos na formação de sociedades diversas.",
      },
      {
        h: "Transformações sem desaparecimento",
        p: "Axum perdeu importância comercial a partir do século VII, em meio à reorganização das rotas do mar Vermelho, mas o cristianismo permaneceu nas terras altas. Gana enfraqueceu gradualmente por disputas políticas e mudanças comerciais, sendo incorporado à expansão do Mali no século XIII. Não é adequado explicar esses processos por uma única invasão. Já a expansão de línguas bantas deixou um legado duradouro na distribuição linguística e nas experiências agrícolas de grande parte da África.",
      },
    ],
    facts: [
      "Axum adotou o cristianismo no século IV",
      "Estelas monumentais marcavam sepultamentos reais",
      "Gana articulava o comércio de ouro e sal",
      "Banto designa uma grande família linguística",
    ],
    sources: ["hourani", "wickham"],
  },
  {
    id: "3-o-nascimento-do-islamismo",
    title: "O Nascimento do Islamismo",
    period: "610–750",
    region: "Península Arábica, Mediterrâneo e Ásia ocidental",
    bg: cap3,
    accent: "var(--vivid-red)",
    fx: { smoke: 3, fog: false, dust: 32 },
    intro: "No século VII, a pregação de Maomé transformou a vida religiosa e política da Arábia. A nova comunidade muçulmana deu origem a governos que, em poucas gerações, passaram a controlar territórios de três continentes.",
    sections: [
      {
        h: "A pregação em Meca",
        p: "Segundo a tradição islâmica, Maomé começou a receber revelações em 610, em uma sociedade árabe marcada por relações tribais, comércio e diferentes práticas religiosas. Sua mensagem afirmava a existência de um único Deus e associava a fé à responsabilidade moral, à caridade e ao julgamento final. Em Meca, onde a Caaba já era um centro de peregrinação, a pregação encontrou seguidores e resistência. O Alcorão reuniu as revelações reconhecidas pela comunidade muçulmana.",
      },
      {
        h: "A Hégira e a construção da comunidade",
        p: "Em 622, Maomé e seus seguidores migraram para Yathrib, depois chamada Medina. Essa mudança, a Hégira, tornou-se o marco inicial do calendário islâmico. Ali, a comunidade religiosa também assumiu funções políticas, estabelecendo alianças e enfrentando adversários. Após conflitos e negociações, Maomé entrou em Meca em 630. Quando morreu, em 632, grande parte da Arábia estava vinculada à nova ordem, embora a sucessão e a manutenção dessas alianças provocassem disputas imediatas.",
      },
      {
        h: "Califas, conquistas e práticas religiosas",
        p: "Os primeiros califas dirigiram a comunidade após Maomé e comandaram conquistas sobre territórios bizantinos e sassânidas, enfraquecidos por guerras prolongadas. Sob os omíadas, o domínio se estendeu da península Ibérica ao vale do Indo, sem produzir conversão imediata de todas as populações. A vida religiosa organizou-se em torno dos Cinco Pilares: profissão de fé, oração, contribuição aos necessitados, jejum do Ramadã e peregrinação a Meca para quem tivesse condições de realizá-la.",
      },
      {
        h: "Um mundo unido pela fé, diverso na política",
        p: "A expansão criou sociedades de línguas, costumes e religiões diferentes. Cristãos e judeus frequentemente conservaram suas comunidades mediante condições jurídicas e tributos específicos, em relações que combinavam proteção e desigualdade. Disputas pela liderança contribuíram para a formação de tradições sunitas e xiitas, desenvolvidas ao longo do tempo. Em 750, os abássidas derrubaram os omíadas no Oriente. O islamismo, porém, continuou a se difundir também por comércio, migrações, ensino e redes religiosas.",
      },
    ],
    facts: [
      "Primeiras revelações situadas em 610",
      "Hégira: marco do calendário islâmico",
      "O Alcorão é o texto sagrado do islã",
      "Expansão política não significou conversão imediata",
    ],
    sources: ["hourani", "wickham"],
  },
  {
    id: "3-o-califado-aba-ssida",
    title: "O Califado Abássida",
    period: "750–1258",
    region: "Iraque e redes do mundo islâmico",
    bg: cap3,
    accent: "var(--cobalt)",
    fx: { smoke: 4, fog: true, dust: 18 },
    intro: "Com os abássidas, o centro político do califado deslocou-se para o Iraque. Bagdá tornou-se uma metrópole de governo, comércio e conhecimento, mesmo quando a autoridade efetiva dos califas começou a diminuir.",
    sections: [
      {
        h: "A revolução e a nova capital",
        p: "Em 750, uma revolução apoiada por grupos descontentes com os omíadas levou os abássidas ao poder. A nova dinastia reivindicava parentesco com um tio de Maomé e ampliou a participação de elites orientais na administração. Em 762, o califa Almansor fundou Bagdá, próxima de antigas áreas de poder persa e de importantes canais comerciais. Sua localização favorecia a circulação de alimentos, impostos, pessoas e mercadorias entre a Mesopotâmia e outras regiões.",
      },
      {
        h: "Traduções e investigação científica",
        p: "Entre os séculos VIII e X, patronos da corte e particulares financiaram traduções de obras gregas, persas e indianas para o árabe. A Casa da Sabedoria tornou-se símbolo desse ambiente, embora suas funções exatas sejam discutidas pelos historiadores. Muçulmanos, cristãos e outros estudiosos participaram dessas redes. Al-Khwarizmi contribuiu para a álgebra, enquanto médicos e astrônomos confrontavam textos recebidos com observações e novos problemas. Não se tratou apenas de guardar conhecimentos antigos, mas de transformá-los.",
      },
      {
        h: "Uma metrópole de contrastes",
        p: "Bagdá reunia funcionários, juristas, artesãos, mercadores, trabalhadores e pessoas escravizadas. Mercados conectavam produtos do Índico e do Mediterrâneo, enquanto o papel favorecia a circulação de livros e documentos. A riqueza da corte coexistia com desigualdades e conflitos sociais. A revolta dos Zanj, no século IX, mostrou a violência das relações de trabalho no sul do Iraque. Mulheres participaram da vida intelectual e palaciana, embora suas possibilidades variassem conforme posição social e contexto.",
      },
      {
        h: "Fragmentação política e continuidade cultural",
        p: "A partir do século IX, governadores e dinastias regionais conquistaram autonomia, e os califas perderam parte de seu poder militar e fiscal. Chefes buídas e depois seljúcidas dominaram Bagdá, preservando a autoridade simbólica abássida em diferentes condições. Em 1258, os mongóis de Hulagu saquearam a cidade e encerraram o califado local. A destruição foi devastadora, mas não significou o fim da ciência islâmica: outros centros continuaram produzindo e transmitindo conhecimentos.",
      },
    ],
    facts: [
      "Dinastia estabelecida em 750",
      "Bagdá foi fundada em 762",
      "Traduções reuniram estudiosos de diferentes religiões",
      "Os mongóis saquearam Bagdá em 1258",
    ],
    sources: ["hourani", "wickham"],
  },
  {
    id: "3-o-califado-fati-mida",
    title: "O Califado Fatímida",
    period: "909–1171",
    region: "Norte da África, Egito e Mediterrâneo oriental",
    bg: cap3,
    accent: "var(--mustard)",
    fx: { smoke: 2, fog: false, dust: 28 },
    intro: "Os fatímidas construíram um califado xiita que disputava a liderança do mundo islâmico com os abássidas. Sua conquista do Egito deu origem ao Cairo e a um dos mais duradouros centros de ensino religioso.",
    sections: [
      {
        h: "Uma dinastia contra os abássidas",
        p: "O movimento fatímida surgiu de redes missionárias ismaelitas, uma corrente do islamismo xiita. Em 909, com forte apoio de grupos berberes, estabeleceu um califado na região da atual Tunísia. Seus governantes afirmavam descender de Fátima, filha de Maomé, e reivindicavam autoridade religiosa e política superior à dos abássidas. A expansão pelo norte da África envolveu campanhas militares, alianças e resistências locais, mostrando que a unidade religiosa proclamada não eliminava diferenças regionais.",
      },
      {
        h: "A conquista do Egito e o Cairo",
        p: "Em 969, o general Jawhar conquistou o Egito para o califa Al-Muizz e fundou o núcleo palaciano do Cairo, próximo à cidade de Fustat. A transferência da corte fortaleceu o controle das rotas entre o Mediterrâneo e o mar Vermelho. O vale do Nilo fornecia recursos agrícolas e fiscais decisivos. A mesquita de Al-Azhar, inaugurada no século X, tornou-se um centro de ensino, inicialmente dedicado à formação religiosa vinculada ao projeto fatímida.",
      },
      {
        h: "Comércio, diversidade e disputas",
        p: "A sociedade egípcia reunia muçulmanos de diferentes correntes, cristãos coptas, judeus e comerciantes estrangeiros. Documentos preservados na Geniza do Cairo revelam redes familiares e mercantis que alcançavam o oceano Índico. A administração podia empregar membros de diferentes comunidades, mas as condições de convivência variavam entre governos. Na corte e no exército, rivalidades entre grupos militares e funcionários provocavam instabilidade. Mulheres da família governante, como Sitt al-Mulk, também exerceram influência política significativa.",
      },
      {
        h: "Crises e o fim do califado",
        p: "No século XI, crises de abastecimento, dificuldades fiscais e conflitos militares enfraqueceram a autoridade dos califas. Vizinhos e cruzados passaram a disputar influência sobre o Egito, enquanto vizires concentravam poderes. Saladino assumiu o vizirado em 1169 e, em 1171, encerrou o califado fatímida, restabelecendo o reconhecimento religioso dos abássidas. O Cairo permaneceu uma capital fundamental, e Al-Azhar se transformou posteriormente em uma referência do ensino sunita, sobrevivendo à dinastia que a fundara.",
      },
    ],
    facts: [
      "Califado xiita de orientação ismaelita",
      "O Cairo foi fundado em 969",
      "Al-Azhar nasceu no período fatímida",
      "Saladino encerrou o califado em 1171",
    ],
    sources: ["hourani", "legoff"],
  },
  {
    id: "3-a-era-dourada-da-china",
    title: "A Era Dourada da China",
    period: "618–1279",
    region: "China e circuitos comerciais da Ásia oriental",
    bg: cap3,
    accent: "var(--vivid-red)",
    fx: { smoke: 3, fog: true, dust: 20 },
    intro: "As dinastias Tang e Song governaram uma China de cidades populosas, intensa produção cultural e inovações técnicas. Esse longo intervalo também conheceu guerras, fragmentação política e profundas mudanças sociais.",
    sections: [
      {
        h: "Os Tang e a reconstrução imperial",
        p: "Fundada em 618, a dinastia Tang herdou obras e instituições dos Sui e consolidou um vasto império. Chang'an, sua capital, recebia comerciantes, religiosos e emissários de diferentes regiões da Ásia. A administração combinava aristocracias influentes e recrutamento de funcionários por exames, cuja importância cresceu ao longo do tempo. Rotas terrestres e marítimas aproximavam a China de outros mundos. O budismo floresceu, embora também enfrentasse perseguições e disputas com tradições e interesses locais.",
      },
      {
        h: "Poesia, cidades e transformação econômica",
        p: "A poesia de autores como Li Bai e Du Fu tornou-se uma das marcas da cultura Tang. Depois da queda dessa dinastia em 907 e de uma fase de divisão, os Song reunificaram grande parte do território a partir de 960. A expansão agrícola, especialmente nas regiões meridionais, sustentou mercados e cidades maiores. Comércio, oficinas e transportes fluviais conectaram produtores e consumidores, enquanto uma elite letrada vinculava prestígio social, educação e serviço ao Estado.",
      },
      {
        h: "Tecnologias que mudaram a circulação",
        p: "A impressão por blocos de madeira ampliou a reprodução de textos, e os tipos móveis apareceram no período Song. A pólvora passou de experiências anteriores a aplicações militares variadas; a bússola foi incorporada à navegação. Instrumentos de crédito e papel-moeda responderam às necessidades de uma economia comercial complexa. Essas invenções não surgiram todas de uma vez nem tiveram efeitos imediatos iguais: foram aperfeiçoadas por artesãos, administradores e comerciantes em situações concretas de uso.",
      },
      {
        h: "Fronteiras, conquistas e permanências",
        p: "O brilho cultural conviveu com pressões militares. A rebelião de An Lushan, no século VIII, abalou os Tang; já os Song negociaram e guerrearam com potências vizinhas. Em 1127, perderam o norte para os jurchens e transferiram a corte para o sul. A conquista mongol terminou em 1279, encerrando a dinastia. Apesar das rupturas, práticas administrativas, tradições letradas e conhecimentos técnicos continuaram a circular, influenciando a Ásia oriental e regiões mais distantes.",
      },
    ],
    facts: [
      "Tang: 618–907",
      "Song: 960–1279",
      "Impressão e papel-moeda ampliaram a circulação",
      "A conquista mongol encerrou os Song",
    ],
    sources: ["gernet", "hourani"],
  },
  {
    id: "3-as-reformas-taika-no-japa-o",
    title: "As Reformas Taika no Japão",
    period: "645",
    region: "Arquipélago japonês, especialmente a região de Yamato",
    bg: cap3,
    accent: "var(--cobalt)",
    fx: { smoke: 1, fog: true, dust: 14 },
    intro: "As reformas associadas à era Taika procuraram fortalecer a autoridade imperial japonesa. Inspiradas em modelos chineses, elas integraram um processo prolongado de reorganização do governo, e não uma transformação concluída em um único ano.",
    sections: [
      {
        h: "A disputa pelo poder na corte",
        p: "No século VII, a corte de Yamato articulava famílias poderosas, comunidades locais e vínculos com a península Coreana e a China. Em 645, um golpe derrubou a liderança do clã Soga e abriu espaço para o príncipe Naka no Ōe e Nakatomi no Kamatari. A nova coalizão pretendia ampliar o controle central. As medidas atribuídas à era Taika foram registradas em fontes posteriores, exigindo cuidado para distinguir projetos anunciados e mudanças efetivamente realizadas.",
      },
      {
        h: "Terras, impostos e administração",
        p: "Os reformadores defenderam maior autoridade imperial sobre terras e população, com registros de famílias, redistribuição de campos e obrigações fiscais. Produtos agrícolas, tecidos e serviços deveriam sustentar a corte e sua administração. Modelos chineses ajudaram a orientar a divisão territorial e a organização burocrática, mas foram adaptados às condições japonesas. A consolidação dessas instituições avançou nas décadas seguintes e nos códigos posteriores, entre eles o código Taihō, promulgado no início do século VIII.",
      },
      {
        h: "Capitais e uma elite letrada",
        p: "O fortalecimento da corte estimulou o uso da escrita chinesa, a formação de funcionários e o patrocínio ao budismo. Nara tornou-se capital em 710, e Heian, atual Kyoto, em 794: ambas pertencem a etapas posteriores à abertura da era Taika. Palácios, templos e cerimônias expressavam hierarquias políticas e religiosas. Entretanto, as famílias aristocráticas conservaram grande influência, e o funcionamento do governo dependia de alianças, parentesco e disputas pelo acesso ao soberano.",
      },
      {
        h: "Os limites da centralização",
        p: "Ao longo do tempo, dificuldades para registrar pessoas e redistribuir terras limitaram o projeto fiscal. Propriedades com privilégios e isenções cresceram, ligadas a templos e aristocratas, enquanto autoridades provinciais e elites locais ampliavam sua autonomia. Isso não apagou o legado das reformas: títulos, códigos e a ideia de uma ordem imperial continuaram importantes. A história posterior do Japão combinou a permanência simbólica da corte com formas de poder cada vez mais descentralizadas.",
      },
    ],
    facts: [
      "O golpe de 645 abriu a era Taika",
      "Modelos chineses foram adaptados ao Japão",
      "Nara tornou-se capital em 710",
      "Heian tornou-se capital em 794",
    ],
    sources: ["gernet", "wickham"],
  },
  {
    id: "3-o-impe-rio-gazna-vida",
    title: "O Império Gaznávida",
    period: "977–1186",
    region: "Afeganistão, Irã oriental e norte do subcontinente indiano",
    bg: cap3,
    accent: "var(--mustard)",
    fx: { smoke: 6, fog: false, dust: 34 },
    intro: "A partir de Gázni, uma dinastia de origem turca construiu um poder militar entre o mundo iraniano e o norte da Índia. Sua corte combinou campanhas de conquista, afirmação islâmica e forte patrocínio à cultura persa.",
    sections: [
      {
        h: "De comandantes militares a soberanos",
        p: "O poder gaznávida nasceu no ambiente político dos samânidas, que governavam partes da Ásia Central e do Irã oriental. Comandantes turcos de origem militar conquistaram autonomia em Gázni, no atual Afeganistão. Sabuktigin, que assumiu em 977, consolidou a base dinástica, e seu filho Mahmud ampliou o território. Essa trajetória revela a importância dos contingentes militares turcos na região, sem significar o abandono das tradições administrativas e culturais persas incorporadas pela nova corte.",
      },
      {
        h: "Mahmud e as campanhas na Índia",
        p: "Entre o fim do século X e as primeiras décadas do XI, Mahmud de Gázni conduziu repetidas campanhas no norte do subcontinente indiano. Elas combinavam objetivos políticos, obtenção de riquezas e legitimação religiosa. Templos e cidades sofreram saques, mas as relações regionais também incluíram acordos e permanências administrativas. O domínio mais duradouro concentrou-se no Punjab. Não se deve confundir essas expedições com uma conquista imediata de toda a Índia ou com conversões uniformes.",
      },
      {
        h: "Uma corte de língua persa",
        p: "Os gaznávidas fizeram da cultura persa um instrumento de prestígio. Ferdowsi esteve ligado ao ambiente de Mahmud e dedicou-lhe o Shahnameh, embora os relatos sobre suas relações contenham tradições posteriores difíceis de verificar. Al-Biruni, também associado à corte, estudou conhecimentos e práticas indianas com notável atenção às diferenças culturais. Poetas, secretários e estudiosos dependiam de patronos, enquanto os recursos que sustentavam esse florescimento provinham de impostos, conquistas e uma sociedade profundamente hierarquizada.",
      },
      {
        h: "Derrotas e continuidade indo-persa",
        p: "Em 1040, os gaznávidas foram derrotados pelos seljúcidas em Dandanakan e perderam posições importantes no Irã e na Ásia Central. A dinastia concentrou-se progressivamente em territórios orientais, especialmente no Punjab. Os gúridas tomaram Gázni e, em 1186, encerraram o poder gaznávida em Lahore. Apesar da queda, práticas administrativas, formas literárias e redes de estudiosos ajudaram a consolidar conexões indo-persas que seriam desenvolvidas por governos posteriores no norte do subcontinente.",
      },
    ],
    facts: [
      "Sabuktigin consolidou a dinastia em 977",
      "Mahmud promoveu campanhas no norte da Índia",
      "A corte valorizou a literatura persa",
      "Lahore caiu diante dos gúridas em 1186",
    ],
    sources: ["hourani", "gernet"],
  },
  {
    id: "3-o-impe-rio-bizantino",
    title: "O Império Bizantino",
    period: "330–1453",
    region: "Mediterrâneo oriental, Bálcãs e Anatólia",
    bg: cap3,
    accent: "var(--vivid-red)",
    fx: { smoke: 7, fog: true, dust: 22 },
    intro: "Chamados de bizantinos pelos historiadores, seus habitantes se reconheciam como romanos. Durante mais de mil anos, Constantinopla foi o centro de um império que combinava instituições romanas, cultura grega e cristianismo.",
    sections: [
      {
        h: "Uma nova capital para Roma",
        p: "Em 330, Constantino inaugurou Constantinopla no local da antiga Bizâncio, junto ao estreito do Bósforo. A cidade controlava passagens entre o mar Negro e o Mediterrâneo e entre a Europa e a Ásia. Após a divisão administrativa do Império Romano e a deposição do último imperador ocidental em 476, o governo oriental continuou existindo. Impostos, cidades e uma administração estruturada forneceram recursos para sustentar exércitos, diplomacia e uma corte de grande prestígio.",
      },
      {
        h: "Justiniano e o projeto imperial",
        p: "No século VI, Justiniano tentou recuperar territórios do antigo Ocidente romano, conquistando áreas do norte da África, da Itália e da península Ibérica. Seu governo promoveu a compilação do direito romano, posteriormente conhecida como Corpus Juris Civilis. Em Constantinopla, a reconstrução de Santa Sofia expressou a associação entre poder imperial e cristianismo. Guerras, impostos e epidemias, entretanto, impuseram custos elevados e limitaram a capacidade de conservar todas as conquistas realizadas.",
      },
      {
        h: "Fé, comércio e vida política",
        p: "O império reunia camponeses, comerciantes, funcionários, monges e militares, com diferenças regionais e linguísticas importantes. Constantinopla atraía mercadorias e visitantes, enquanto a produção agrícola sustentava a arrecadação. Debates sobre imagens sagradas e doutrinas cristãs envolviam imperadores, patriarcas e comunidades religiosas. Mulheres da dinastia, como Irene e Teodora, exerceram poder em momentos decisivos. Por meio de missões, livros e diplomacia, tradições bizantinas influenciaram sociedades eslavas e outros vizinhos sem criar uma cultura uniforme.",
      },
      {
        h: "Da resistência à conquista otomana",
        p: "Conquistas árabes, pressões nos Bálcãs e avanços turcos reduziram o território imperial em diferentes épocas. Em 1204, a Quarta Cruzada saqueou Constantinopla e estabeleceu um governo latino. Os bizantinos recuperaram a cidade em 1261, mas governaram um Estado enfraquecido. Em 1453, o sultão otomano Maomé II tomou a capital. O fim político não eliminou o legado: direito, arte, tradições ortodoxas e manuscritos gregos continuaram a influenciar diferentes sociedades europeias e mediterrâneas.",
      },
    ],
    facts: [
      "Constantinopla foi inaugurada em 330",
      "Justiniano promoveu a compilação do direito romano",
      "A Quarta Cruzada saqueou a capital em 1204",
      "Os otomanos conquistaram a cidade em 1453",
    ],
    sources: ["wickham", "legoff", "hourani"],
  },
  {
    id: "3-migrac-o-es-ba-rbaras",
    title: "Migrações Bárbaras",
    period: "c. 376–568",
    region: "Europa e fronteiras do Império Romano",
    bg: cap3,
    accent: "var(--cobalt)",
    fx: { smoke: 8, fog: true, dust: 30 },
    intro: "Entre os séculos IV e VI, deslocamentos populacionais e guerras transformaram o Ocidente romano. O termo bárbaros vem de classificações antigas e não descreve povos sem cultura ou sociedades incapazes de organização política.",
    sections: [
      {
        h: "Fronteiras permeáveis, povos em movimento",
        p: "Muito antes das grandes crises, o Império Romano mantinha relações comerciais, diplomáticas e militares com populações além de suas fronteiras. Em 376, grupos godos atravessaram o Danúbio, pressionados pelo avanço dos hunos e em busca de proteção. Maus-tratos e dificuldades de abastecimento contribuíram para uma revolta que levou à derrota romana em Adrianópolis, em 378. Esses acontecimentos mostram que migração, negociação e guerra eram processos relacionados, não etapas de uma invasão única e coordenada.",
      },
      {
        h: "Guerras e formação de novos poderes",
        p: "Nos séculos V e VI, godos, vândalos, francos e outros grupos estabeleceram governos em territórios romanos. Exércitos frequentemente reuniam pessoas de origens variadas, e suas identidades mudavam conforme alianças e lideranças. Os hunos de Átila pressionaram tanto o Oriente quanto o Ocidente, sem formar um reino germânico. A deposição de Rômulo Augústulo, em 476, tornou-se um marco convencional, mas não encerrou de imediato instituições, costumes e relações econômicas herdadas de Roma.",
      },
      {
        h: "Convivência, conflito e continuidade",
        p: "Os novos governantes precisavam arrecadar recursos, negociar com proprietários e lidar com populações majoritariamente formadas dentro do mundo romano. Bispos, aristocratas e funcionários ajudaram a construir essas acomodações. Diferenças religiosas entre cristãos nicenos e grupos ligados ao cristianismo ariano podiam gerar tensões. Casamentos, serviço militar e práticas jurídicas aproximavam comunidades, embora guerras e expropriações produzissem sofrimento. A imagem de povos inteiramente separados esconde a mistura e a negociação que marcaram muitas regiões.",
      },
      {
        h: "O Ocidente depois de Roma",
        p: "A entrada dos lombardos na Itália, em 568, representa outro momento decisivo dessa longa transformação. Ao longo do período, a arrecadação estatal, a vida urbana e as redes comerciais mudaram de maneiras diferentes conforme a região. Alguns espaços sofreram forte contração; outros conservaram estruturas importantes. Dos novos reinos surgiram configurações políticas medievais, mas não na forma de nações modernas prontas. O legado romano permaneceu nas línguas, na religião, no direito e nas pretensões dos governantes.",
      },
    ],
    facts: [
      "Godos atravessaram o Danúbio em 376",
      "Átila liderou uma confederação de hunos",
      "476 é um marco convencional",
      "Lombardos entraram na Itália em 568",
    ],
    sources: ["wickham", "bloch", "legoff"],
  },
  {
    id: "3-o-crescimento-do-cristianismo",
    title: "O Crescimento do Cristianismo",
    period: "c. 500–1000",
    region: "Europa ocidental, setentrional e central",
    bg: cap3,
    accent: "var(--mustard)",
    fx: { smoke: 2, fog: true, dust: 12 },
    intro: "Entre os séculos VI e X, o cristianismo ampliou sua presença em diferentes regiões europeias. Reis, missionários, mosteiros e comunidades locais participaram de um processo desigual, feito de negociação, adaptação e também violência.",
    sections: [
      {
        h: "A Igreja nos reinos pós-romanos",
        p: "Depois da fragmentação do poder romano no Ocidente, bispos permaneceram figuras importantes na administração das cidades e na mediação de conflitos. Reis buscaram apoio religioso para legitimar sua autoridade, enquanto a Igreja dependia de proteção e doações. A conversão de um governante podia favorecer novas alianças, mas não transformava automaticamente as crenças de toda a população. Práticas cristãs conviveram por muito tempo com costumes locais, reelaborados de maneiras distintas conforme cada comunidade.",
      },
      {
        h: "Mosteiros e cultura escrita",
        p: "O monaquismo assumiu formas variadas antes de a Regra de São Bento ganhar ampla influência. Comunidades de monges organizavam oração, trabalho e disciplina coletiva, sustentadas por propriedades e doações. Em alguns mosteiros, copistas produziram manuscritos religiosos e também preservaram obras antigas. Essas instituições não foram os únicos lugares de saber, nem copiar significava conservar tudo. Bibliotecas, escolas episcopais e contatos com outros mundos ajudaram a manter e transformar a cultura escrita da Europa medieval.",
      },
      {
        h: "Missões e conversões",
        p: "Missionários vindos de Roma, da Irlanda e de outras regiões atuaram entre populações anglo-saxãs e germânicas. A missão de Agostinho de Cantuária, iniciada em 597, tornou-se um marco na cristianização da Inglaterra. Nos territórios conquistados pelos francos, conversão e domínio político podiam caminhar juntos, inclusive por coerção. Entre os escandinavos, a expansão cristã ganhou força no fim do primeiro milênio e prosseguiu depois dele, apoiada por reis, comércio e redes familiares.",
      },
      {
        h: "Papado e uma cristandade diversa",
        p: "A autoridade dos bispos de Roma cresceu por meio de alianças, prestígio religioso e reivindicações de primazia, mas enfrentou limites e disputas. A aproximação com os francos foi especialmente importante para a formação de um poder territorial papal. Ao mesmo tempo, igrejas locais mantinham tradições próprias e relações estreitas com seus governantes. Por volta do ano 1000, o cristianismo oferecia referências compartilhadas a grande parte da Europa, sem eliminar diferenças culturais, conflitos ou práticas religiosas concorrentes.",
      },
    ],
    facts: [
      "Bispos exerceram funções políticas e religiosas",
      "Mosteiros produziram e conservaram manuscritos",
      "Agostinho chegou à Inglaterra em 597",
      "A cristianização escandinava avançou além do ano 1000",
    ],
    sources: ["wickham", "legoff", "bloch"],
  },
  {
    id: "3-o-impe-rio-franco-e-carlos-magno",
    title: "O Império Franco e Carlos Magno",
    period: "481–843",
    region: "Europa ocidental e central",
    bg: cap3,
    accent: "var(--vivid-red)",
    fx: { smoke: 5, fog: false, dust: 24 },
    intro: "O poder franco reuniu extensas áreas do antigo Ocidente romano sob duas grandes dinastias. Com Carlos Magno, conquistas militares e alianças religiosas sustentaram uma renovação do título imperial na Europa ocidental.",
    sections: [
      {
        h: "Clóvis e a expansão merovíngia",
        p: "A partir do fim do século V, Clóvis ampliou o domínio dos francos na Gália e consolidou a dinastia merovíngia. Sua conversão ao cristianismo niceno, cuja data exata é discutida, favoreceu a aproximação com bispos e elites locais. O reino incorporou instituições romanas e tradições políticas diversas. Divisões entre herdeiros não impediram novas reunificações, mas produziram disputas frequentes. A autoridade real dependia de recursos, fidelidades aristocráticas e capacidade de recompensar aliados militares.",
      },
      {
        h: "Carlos Magno e o título imperial",
        p: "No século VIII, os carolíngios substituíram os merovíngios, com apoio aristocrático e papal. Carlos Magno, rei desde 768, conquistou o reino lombardo e submeteu os saxões após guerras prolongadas, acompanhadas de cristianização forçada. No Natal de 800, o papa Leão III coroou-o imperador em Roma. A cerimônia expressava uma aliança poderosa, mas também levantava questões sobre a relação entre papa e soberano e sobre a existência de outro imperador em Constantinopla.",
      },
      {
        h: "Governar e ensinar",
        p: "O governo carolíngio utilizava condes, assembleias, enviados régios e documentos normativos para tentar coordenar territórios extensos. Igrejas e mosteiros forneciam pessoal letrado e recebiam proteção e propriedades. O chamado renascimento carolíngio promoveu escolas, revisão de textos e práticas de escrita mais regulares, incluindo a minúscula carolíngia. Alcuíno destacou-se nesse ambiente. Essa renovação beneficiou sobretudo círculos clericais e cortesãos; a sociedade continuava majoritariamente rural, sustentada pelo trabalho camponês e por fortes desigualdades.",
      },
      {
        h: "Verdun e os limites da unidade",
        p: "Após a morte de Carlos Magno, em 814, seu filho Luís, o Piedoso, enfrentou conflitos familiares e aristocráticos. O Tratado de Verdun, em 843, dividiu o império entre três netos de Carlos. A partilha não criou imediatamente França e Alemanha, mas ajudou a reorganizar espaços políticos que teriam histórias distintas. Instituições e memórias carolíngias sobreviveram à fragmentação, enquanto poderes locais ganharam peso e novas pressões militares desafiaram os sucessores da dinastia.",
      },
    ],
    facts: [
      "Clóvis consolidou o reino merovíngio",
      "Carlos Magno foi coroado imperador em 800",
      "A minúscula carolíngia favoreceu a cópia de textos",
      "O Tratado de Verdun dividiu o império em 843",
    ],
    sources: ["wickham", "legoff", "bloch"],
  },
  {
    id: "3-os-vikings",
    title: "Os Vikings",
    period: "793–1066",
    region: "Escandinávia, Atlântico Norte e rios da Europa oriental",
    bg: cap3,
    accent: "var(--cobalt)",
    fx: { smoke: 4, fog: true, dust: 16 },
    intro: "Conhecidos por ataques marítimos, os vikings também foram comerciantes, agricultores e colonizadores. Suas viagens conectaram a Escandinávia ao Atlântico Norte, às ilhas Britânicas e às rotas fluviais que alcançavam o mundo bizantino e islâmico.",
    sections: [
      {
        h: "Sociedades escandinavas e expansão marítima",
        p: "No fim do século VIII, comunidades escandinavas já mantinham redes de comércio e tradições de navegação capazes de sustentar viagens longas. Disputas entre chefes, busca de riqueza e oportunidades de colonização favoreceram expedições variadas. O ataque ao mosteiro de Lindisfarne, em 793, tornou-se um marco convencional da Era Viking. Nem todo escandinavo era viking: a expressão se relaciona a atividades expedicionárias, enquanto a maioria da população permanecia ligada à produção rural e à vida local.",
      },
      {
        h: "Navios, comércio e conquista",
        p: "Embarcações de casco flexível e pouco calado permitiam navegar no mar, entrar em rios e desembarcar em diferentes lugares. Os expedicionários atacavam mosteiros e cidades, cobravam pagamentos, negociavam mercadorias e participavam do comércio de pessoas escravizadas. Alguns grupos conquistaram territórios nas ilhas Britânicas e estabeleceram assentamentos na atual Normandia. Pelo leste europeu, redes escandinavas alcançaram Constantinopla e mercados islâmicos, combinando violência e troca em vez de representar atividades sempre separadas.",
      },
      {
        h: "Colônias no Atlântico Norte",
        p: "Famílias escandinavas colonizaram a Islândia e, no fim do século X, estabeleceram comunidades na Groenlândia. Criavam animais, cultivavam onde o ambiente permitia e dependiam de conexões marítimas. Por volta do ano 1000, navegadores alcançaram a América do Norte, chamada Vinlândia em narrativas posteriores. O sítio de L'Anse aux Meadows, no atual Canadá, comprova presença nórdica. Esses contatos não equivaleram a uma colonização duradoura de todo o continente e envolveram encontros com populações indígenas.",
      },
      {
        h: "Reinos cristãos e novas identidades",
        p: "Entre os séculos X e XI, a consolidação de monarquias e a cristianização modificaram as sociedades escandinavas e suas relações externas. O ano de 1066, marcado pela derrota de um exército norueguês na Inglaterra, costuma encerrar convencionalmente a Era Viking. A navegação e o comércio continuaram depois disso. As colônias groenlandesas persistiram por séculos antes de desaparecer, em um processo ligado a dificuldades ambientais, econômicas e políticas, e não a uma explicação única.",
      },
    ],
    facts: [
      "Lindisfarne foi atacada em 793",
      "Navios de pouco calado também percorriam rios",
      "L'Anse aux Meadows comprova presença nórdica na América",
      "1066 é um encerramento convencional da Era Viking",
    ],
    sources: ["wickham", "bloch", "diamond"],
  },
  {
    id: "3-os-eslavos-e-os-magiares",
    title: "Os Eslavos e os Magiares",
    period: "c. 600–1000",
    region: "Europa central e oriental, Bálcãs e bacia dos Cárpatos",
    bg: cap3,
    accent: "var(--mustard)",
    fx: { smoke: 3, fog: true, dust: 23 },
    intro: "Eslavos e magiares participaram da formação de novas sociedades e poderes na Europa central e oriental. Não eram um único conjunto: falavam línguas diferentes e estabeleceram relações variadas com Bizâncio, os francos e as populações locais.",
    sections: [
      {
        h: "Comunidades eslavas em expansão",
        p: "Entre os séculos VI e VII, populações de línguas eslavas ampliaram sua presença em áreas da Europa central, oriental e balcânica. A expansão envolveu deslocamentos, crescimento de comunidades agrícolas e incorporação de outros grupos. Não existia uma nação eslava unificada. Chefes locais e alianças militares deram origem a diferentes formações políticas, em contato e conflito com ávaros, francos e bizantinos. Rios e rotas comerciais ajudavam a conectar territórios que permaneciam culturalmente diversos.",
      },
      {
        h: "A Rus e as rotas de comércio",
        p: "Nas regiões entre o Báltico e o mar Negro, comunidades eslavas, populações fino-úgricas e grupos escandinavos participaram da formação da Rus. A data de 862 está ligada a tradições cronísticas sobre Rurik, não a uma fundação documentalmente precisa de Kiev. A cidade tornou-se um centro político importante no fim do século IX. Sob Vladimir, em 988, a adoção do cristianismo de tradição bizantina fortaleceu vínculos diplomáticos e transformou a cultura religiosa da corte.",
      },
      {
        h: "Missões cristãs e escrita",
        p: "No século IX, Cirilo e Metódio atuaram em missões entre populações eslavas e promoveram o uso de uma língua litúrgica compreensível a seus destinatários. O alfabeto glagolítico está associado a esse trabalho. O cirílico foi desenvolvido posteriormente no ambiente de seus discípulos, especialmente em centros búlgaros. Traduções religiosas contribuíram para novas tradições letradas, mas a escolha entre vínculos com Roma e Constantinopla também dependia de disputas políticas, alianças e iniciativas de governantes.",
      },
      {
        h: "Os magiares e o reino húngaro",
        p: "Os magiares, falantes de uma língua urálica, estabeleceram-se na bacia dos Cárpatos no fim do século IX. Suas incursões alcançaram várias regiões europeias antes da derrota de Lechfeld, em 955, que ajudou a limitar essas campanhas. A consolidação territorial e a conversão da elite ao cristianismo latino acompanharam a formação do reino húngaro. Estêvão I foi coroado por volta do ano 1000, integrando seu poder às redes políticas e religiosas da cristandade ocidental.",
      },
    ],
    facts: [
      "Eslavos e magiares pertencem a tradições linguísticas distintas",
      "862 está ligada à tradição sobre Rurik",
      "O cirílico surgiu no ambiente dos discípulos de Cirilo e Metódio",
      "Estêvão I foi coroado por volta do ano 1000",
    ],
    sources: ["wickham", "bloch", "legoff"],
  },
  {
    id: "3-o-grande-cisma",
    title: "O Grande Cisma",
    period: "1054",
    region: "Roma, Constantinopla e suas áreas de influência",
    bg: cap3,
    accent: "var(--vivid-red)",
    fx: { smoke: 2, fog: true, dust: 10 },
    intro: "O ano de 1054 simboliza a separação entre as tradições cristãs hoje chamadas católica e ortodoxa. O afastamento, porém, resultou de um processo longo, e não de uma ruptura instantânea aceita por todos os fiéis.",
    sections: [
      {
        h: "Dois centros, trajetórias diferentes",
        p: "Ao longo da Idade Média, cristãos de língua latina e grega desenvolveram práticas litúrgicas, instituições e experiências políticas diferentes. Roma ampliou suas relações com os reinos ocidentais, enquanto Constantinopla permaneceu ligada ao poder imperial bizantino. A distância linguística dificultava o diálogo, mas não impedia intercâmbios. Divergências sobre autoridade e doutrina apareciam em um mundo que ainda reconhecia referências cristãs compartilhadas. Por isso, não se deve projetar a divisão posterior como destino inevitável.",
      },
      {
        h: "Autoridade papal e disputas doutrinárias",
        p: "Uma questão central era o alcance da primazia do bispo de Roma. Papas reivindicavam autoridade que os patriarcas orientais não aceitavam nos mesmos termos. Também havia controvérsias sobre a inclusão do Filioque no credo latino e sobre costumes litúrgicos, como o uso de pão ázimo na eucaristia ocidental. Essas diferenças não tinham todas o mesmo peso. Disputas jurisdicionais e rivalidades políticas faziam questões religiosas se tornarem sinais de pertencimento e instrumentos de confronto.",
      },
      {
        h: "As excomunhões de 1054",
        p: "Em 1054, uma missão papal chegou a Constantinopla em meio a relações tensas. O cardeal Humberto depositou uma sentença de excomunhão contra o patriarca Miguel Cerulário e seus apoiadores; um sínodo local respondeu condenando os legados. As medidas dirigiam-se a pessoas e grupos específicos, não formalmente a todos os cristãos de cada tradição. A morte do papa Leão IX durante a missão ainda complicava a autoridade dos enviados. O episódio ganhou importância simbólica posteriormente.",
      },
      {
        h: "Uma separação aprofundada no tempo",
        p: "Contatos e tentativas de reconciliação continuaram depois de 1054. O saque de Constantinopla por cruzados latinos, em 1204, agravou profundamente a desconfiança e ajudou a consolidar a separação. As Igrejas desenvolveram trajetórias institucionais próprias, embora preservassem crenças e sacramentos em comum. Em 1965, representantes de Roma e Constantinopla retiraram da memória eclesial as condenações de 1054. O gesto favoreceu o diálogo, mas não restabeleceu a plena comunhão entre católicos e ortodoxos.",
      },
    ],
    facts: [
      "1054 é o marco simbólico da separação",
      "A autoridade papal era uma questão central",
      "O saque de 1204 aprofundou o afastamento",
      "As condenações foram retiradas em 1965",
    ],
    sources: ["legoff", "wickham"],
  },
  {
    id: "3-a-cidade-mexicana-de-teotihuaca-n-e-os-impe-rios-de-huari-e-tiahuanaco",
    title: "A Cidade Mexicana de Teotihuacán e os Impérios de Huari e Tiahuanaco",
    period: "c. 100–1000",
    region: "México central e Andes centrais e meridionais",
    bg: cap3,
    accent: "var(--cobalt)",
    fx: { smoke: 4, fog: false, dust: 35 },
    intro: "Nas Américas, grandes cidades e centros cerimoniais organizaram redes de produção, poder e religião. Teotihuacán, Huari e Tiahuanaco não formaram uma civilização única: floresceram em espaços distintos e tiveram formas diferentes de influência regional.",
    sections: [
      {
        h: "Teotihuacán e a escala da cidade",
        p: "Teotihuacán cresceu no vale do México nos primeiros séculos da era cristã e tornou-se uma das maiores cidades de seu tempo. A Avenida dos Mortos e as pirâmides hoje chamadas do Sol e da Lua organizavam uma paisagem monumental. Esses nomes são posteriores e não revelam diretamente as concepções dos construtores. Bairros residenciais, oficinas e conjuntos de apartamentos mostram planejamento urbano e população diversificada, embora a identidade dos governantes e sua organização política permaneçam debatidas.",
      },
      {
        h: "Produção, religião e influência mesoamericana",
        p: "A agricultura sustentava a vida urbana, enquanto artesãos trabalhavam cerâmica, pedra e obsidiana, material valioso para instrumentos e objetos rituais. A presença de produtos e estilos teotihuacanos em outras regiões demonstra conexões extensas, inclusive com cidades maias. Algumas relações envolveram intervenção política e violência, mas não devem ser interpretadas automaticamente como controle direto de um império uniforme. Rituais, sacrifícios e construções públicas expressavam hierarquias e ajudavam a apresentar o poder como parte de uma ordem sagrada.",
      },
      {
        h: "Huari e Tiahuanaco nos Andes",
        p: "Entre aproximadamente os séculos VI e X, Huari, também chamada Wari, e Tiahuanaco, ou Tiwanaku, tornaram-se centros importantes nos Andes. Huari articulou assentamentos e instalações administrativas em diferentes regiões do atual Peru. Tiahuanaco, próxima ao lago Titicaca, combinou monumentalidade religiosa, redes de intercâmbio e técnicas agrícolas adaptadas ao altiplano, incluindo campos elevados. Sua influência não foi idêntica à de Huari, e os limites entre integração política, colonização e circulação de símbolos continuam em discussão.",
      },
      {
        h: "Crises urbanas e heranças regionais",
        p: "Teotihuacán sofreu incêndios e transformações políticas por volta dos séculos VI e VII, perdendo gradualmente sua posição dominante. Huari e Tiahuanaco se fragmentaram entre os séculos X e XI, em processos relacionados a tensões políticas, mudanças econômicas e condições ambientais variáveis. Explicações baseadas apenas em secas são insuficientes. Populações e conhecimentos permaneceram, reorganizados em novos centros. Posteriormente, outras sociedades atribuíram significados próprios às ruínas e incorporaram elementos dessas tradições em suas memórias políticas.",
      },
    ],
    facts: [
      "Teotihuacán possuía grandes conjuntos residenciais",
      "A obsidiana alimentava redes de troca",
      "Huari e Tiahuanaco eram centros distintos",
      "O declínio urbano não eliminou as populações locais",
    ],
    sources: ["diamond", "gernet"],
  },
  {
    id: "3-os-maias",
    title: "Os Maias",
    period: "c. 250–900",
    region: "Sul do México e norte da América Central",
    bg: cap3,
    accent: "var(--mustard)",
    fx: { smoke: 3, fog: true, dust: 27 },
    intro: "Durante o período clássico, cidades maias ergueram templos, palácios e monumentos inscritos em uma paisagem de grande diversidade ambiental. Seus governantes disputavam prestígio e território, sem constituir um império politicamente unificado.",
    sections: [
      {
        h: "A formação das cidades clássicas",
        p: "As cidades maias do período clássico desenvolveram-se sobre experiências agrícolas e urbanas muito anteriores ao ano 250. Comunidades de diferentes regiões adaptavam o cultivo de milho, feijão e abóbora aos recursos disponíveis, utilizando técnicas variadas de manejo da água e do solo. Tikal, Palenque e Copán tornaram-se centros destacados, mas não eram cópias umas das outras. Praças, templos e residências articulavam atividades políticas e religiosas, enquanto uma população numerosa vivia também fora dos núcleos monumentais.",
      },
      {
        h: "Reis, alianças e guerras",
        p: "Dinastias governantes apresentavam seus soberanos como mediadores entre a comunidade, os ancestrais e as divindades. Inscrições registravam entronizações, alianças, capturas e conflitos, permitindo reconstruir parte de suas histórias. Tikal e Calakmul lideraram redes rivais que envolveram numerosas cidades. A guerra podia buscar prisioneiros, tributos e influência, além de território. Casamentos dinásticos e cerimônias também sustentavam relações políticas. Por trás da propaganda real, o poder dependia de nobres, especialistas religiosos e recursos mobilizados da população.",
      },
      {
        h: "Trabalho e desigualdade",
        p: "Agricultores produziam os alimentos e participavam das obrigações que sustentavam construções e cerimônias. Artesãos especializados trabalhavam pedra, cerâmica, tecidos e objetos de prestígio, enquanto mercadores conectavam regiões produtoras de sal, obsidiana, jade e cacau. A sociedade apresentava diferenças marcantes de riqueza e posição. Mulheres aparecem em inscrições como integrantes de alianças dinásticas e, em alguns casos, como governantes. A vida cotidiana, porém, envolvia experiências muito mais variadas do que aquelas preservadas pelos monumentos da elite.",
      },
      {
        h: "O colapso de certos reinos",
        p: "Entre os séculos VIII e X, muitas cidades das terras baixas meridionais perderam população e deixaram de erguer monumentos reais. Guerras, crises de legitimidade, pressão sobre recursos e secas contribuíram de maneiras diferentes conforme a região. Não houve desaparecimento do povo maia: centros do norte e de outras áreas continuaram ativos, e comunidades reorganizaram sua vida política. As populações maias atuais descendem dessas histórias e mantêm línguas e tradições próprias em diferentes países.",
      },
    ],
    facts: [
      "Os maias não formaram um império unificado",
      "Tikal, Palenque e Copán foram centros importantes",
      "Inscrições registram conflitos e dinastias",
      "O colapso clássico não extinguiu os povos maias",
    ],
    sources: ["diamond", "legoff"],
  },
  {
    id: "3-a-cultura-maia",
    title: "A Cultura Maia",
    period: "c. 250–1500",
    region: "Mesoamérica, especialmente Yucatán e terras maias",
    bg: cap3,
    accent: "var(--vivid-red)",
    fx: { smoke: 1, fog: true, dust: 19 },
    intro: "A cultura maia reuniu conhecimentos matemáticos, escrita, observação do céu e uma produção artística sofisticada. Essas práticas estavam ligadas à religião, à organização política e às necessidades de sociedades que mudaram ao longo dos séculos.",
    sections: [
      {
        h: "Escrever a história e o sagrado",
        p: "A escrita maia combinava sinais que representavam palavras e sílabas, permitindo registrar a língua de maneira complexa. Escribas produziam textos em monumentos, cerâmicas e livros feitos de materiais vegetais preparados. Inscrições tratavam de dinastias, guerras, rituais e datas, refletindo sobretudo interesses das elites que as patrocinavam. Sua decifração moderna mostrou que as cidades tinham histórias políticas específicas. Poucos códices antigos sobreviveram, em razão da deterioração dos materiais e de destruições posteriores, inclusive coloniais.",
      },
      {
        h: "Números, calendários e observação",
        p: "Os maias empregavam uma numeração de base vinte e um sinal para o zero em registros matemáticos e calendáricos. Combinavam ciclos de 260 e 365 dias e utilizavam a Contagem Longa para situar acontecimentos em sequências extensas. A observação de movimentos do Sol, da Lua e de Vênus ajudava a organizar rituais e interpretar o tempo. Esses conhecimentos não devem ser confundidos com previsões modernas de fim do mundo, interpretação sem fundamento histórico para seus calendários.",
      },
      {
        h: "Arte, arquitetura e vida religiosa",
        p: "Templos elevados, palácios, estelas e pinturas apresentavam personagens humanos, ancestrais e divindades em composições ricas em símbolos. O jogo de bola podia ter dimensões políticas e religiosas, além da competição. Rituais incluíam oferendas, sangrias e, em certos contextos, sacrifícios humanos. Nada disso resume toda a experiência maia: festas, trabalho, alimentação e relações familiares também davam sentido à vida. Conhecimentos especializados dependiam de aprendizagem, patronato e da capacidade de mobilizar recursos e trabalhadores.",
      },
      {
        h: "Renovação pós-clássica e sobrevivência",
        p: "Depois das crises do período clássico, centros como Chichén Itzá e, posteriormente, Mayapán assumiram destaque no norte de Yucatán. Redes de comércio e novas alianças acompanharam mudanças na arte e na organização política. Contatos com outras sociedades mesoamericanas não apagaram a diversidade maia. A conquista espanhola foi prolongada e encontrou resistência. Apesar da violência colonial e de perdas documentais, comunidades preservaram e reinventaram línguas, conhecimentos e práticas, mantendo uma presença histórica que chega ao presente.",
      },
    ],
    facts: [
      "A escrita combinava palavras e sílabas",
      "A matemática utilizava base vinte e zero",
      "A Contagem Longa registrava sequências extensas",
      "Chichén Itzá destacou-se entre os centros do norte",
    ],
    sources: ["diamond", "legoff"],
  },
  {
    id: "3-os-toltecas",
    title: "Os Toltecas",
    period: "c. 900–1168",
    region: "México central, especialmente Tula",
    bg: cap3,
    accent: "var(--cobalt)",
    fx: { smoke: 5, fog: false, dust: 33 },
    intro: "Tula tornou-se um centro importante do México central depois do declínio de Teotihuacán. A história tolteca combina evidências arqueológicas e narrativas posteriores, nas quais os astecas transformaram esse passado em referência de prestígio e legitimidade.",
    sections: [
      {
        h: "Tula no México pós-clássico",
        p: "Entre os séculos IX e XII, Tula, no atual estado mexicano de Hidalgo, desenvolveu um núcleo urbano com praças, edifícios cerimoniais e áreas residenciais. Sua ascensão ocorreu em um cenário de reorganização regional posterior ao declínio de Teotihuacán. A cidade participou de redes comerciais e culturais, mas a extensão de seu controle político permanece debatida. A data de 1168, tradicionalmente associada ao fim tolteca, não deve ser entendida como um limite comprovado para todas as transformações locais.",
      },
      {
        h: "Guerreiros e poder monumental",
        p: "As grandes esculturas conhecidas como atlantes apresentam figuras de guerreiros e integravam a arquitetura cerimonial de Tula. Relevos e outros objetos destacam armas, animais e temas ligados ao poder militar e religioso. Essas imagens sugerem a importância da guerra na representação das elites, mas não bastam para reconstruir um império uniforme. A cidade dependia também de agricultores, artesãos e comerciantes, cujas atividades sustentavam a vida urbana e a produção dos monumentos associados aos governantes.",
      },
      {
        h: "Quetzalcóatl entre culto e memória",
        p: "Quetzalcóatl, a Serpente Emplumada, fazia parte de tradições religiosas mesoamericanas anteriores aos toltecas. Narrativas posteriores relacionaram Tula a um governante ou sacerdote chamado Ce Ácatl Topiltzin Quetzalcóatl, misturando memória política e elementos sagrados. Não é possível ler esses relatos como biografias diretas sem crítica. Semelhanças entre Tula e Chichén Itzá mostram conexões culturais, mas não comprovam, por si sós, a versão de uma conquista tolteca simples e plenamente conhecida sobre a cidade maia.",
      },
      {
        h: "O declínio e o prestígio do passado",
        p: "Tula perdeu importância durante o século XII, em meio a mudanças políticas, conflitos e possíveis dificuldades ambientais. A sequência exata desses fatores continua em debate, e a região permaneceu habitada após a crise do centro monumental. Séculos depois, os astecas apresentaram os toltecas como mestres das artes e modelos de civilização. Reivindicar vínculos com esse passado ajudava a legitimar linhagens e governos, mostrando como ruínas e narrativas antigas podiam ser reinterpretadas por novas potências.",
      },
    ],
    facts: [
      "Tula foi o principal centro tolteca",
      "Os atlantes representam guerreiros",
      "Quetzalcóatl possui tradições anteriores a Tula",
      "Os astecas idealizaram o passado tolteca",
    ],
    sources: ["diamond", "legoff"],
  },
];
