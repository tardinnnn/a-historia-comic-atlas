import cap2 from "@/assets/bg-cap2.jpg";
import type { StudyTopic, StudySources } from "./chapter-types";

export const SOURCES: StudySources = {
  funari: { book: "Grécia e Roma", author: "Pedro Paulo Funari" },
  vernant: { book: "As Origens do Pensamento Grego", author: "Jean-Pierre Vernant" },
  guarinello: { book: "História Antiga", author: "Norberto Luiz Guarinello" },
  world: { book: "The History of the Ancient World", author: "Susan Wise Bauer" },
  africa: { book: "História Geral da África, II: África Antiga", author: "Gamal Mokhtar (organizador)" },
  america: { book: "Ancient America: Art from Sacred Landscapes", author: "Richard F. Townsend (organizador)" },
};

export const TOPICS: StudyTopic[] = [
  {
    id: "2-o-impe-rio-aqueme-nida",
    title: "O Império Aquemênida",
    period: "550–330 a.C.",
    region: "Oriente Médio",
    bg: cap2,
    accent: "var(--mustard)",
    fx: { smoke: 2, fog: false, dust: 30 },
    intro: "Dos planaltos iranianos surgiu um império que conectou o Egito, a Mesopotâmia e partes da Ásia Central. Seus governantes combinaram conquistas militares, administração provincial e negociação com as elites locais.",
    sections: [
      {
        h: "Ciro e a construção do império",
        p: "Por volta de 550 a.C., Ciro derrotou o poder medo e iniciou a expansão aquemênida. A conquista da Lídia abriu caminho para o litoral da Anatólia; em 539 a.C., a tomada da Babilônia incorporou uma das regiões mais ricas do Oriente Próximo. Ciro apresentou-se como restaurador da ordem e apoiou cultos locais. A autorização para o retorno de deportados judeus deve ser entendida nessa política imperial, não como reconhecimento moderno de direitos universais.",
      },
      {
        h: "Dario e as engrenagens do poder",
        p: "Dario I consolidou a administração por satrapias, províncias governadas por representantes do rei. Tributos, inspeções e deslocamentos de tropas ajudavam a manter territórios muito diferentes sob uma autoridade comum. A Estrada Real e os mensageiros aceleravam a circulação de ordens. O dárico de ouro favoreceu pagamentos e transações, embora moedas e práticas locais continuassem existindo. Persépolis, com seus relevos de delegações tributárias, projetava a imagem de uma monarquia capaz de reunir numerosos povos.",
      },
      {
        h: "Diversidade sob autoridade real",
        p: "O império abrigava agricultores, pastores, comerciantes, soldados e trabalhadores dependentes de origens diversas. O aramaico teve amplo uso administrativo, ao lado de outras línguas e escritas. Reis persas respeitavam algumas instituições locais, mas exigiam tributos e reprimiam revoltas: acomodação cultural não significava ausência de violência. Mulheres da elite podiam administrar propriedades, enquanto registros de Persépolis revelam trabalhadores organizados em equipes e remunerados por rações. A vida imperial era marcada tanto por conexões quanto por desigualdades.",
      },
      {
        h: "Das Guerras Médicas à conquista macedônica",
        p: "As campanhas contra cidades gregas produziram confrontos como Maratona, Salamina e Plateia, sem encerrar a influência persa no Egeu. Mais tarde, Alexandre da Macedônia venceu Dario III em batalhas decisivas, incluindo Isso e Gaugamela. Entre 334 e 330 a.C., o comando aquemênida foi desfeito. Entretanto, estradas, práticas fiscais e formas de governo não desapareceram: os conquistadores aproveitaram estruturas anteriores. A queda da dinastia mudou os governantes, mas preservou parte importante da experiência imperial persa.",
      },
    ],
    facts: [
      "Ciro conquistou a Babilônia em 539 a.C.",
      "Satrapias organizavam o território imperial",
      "Persépolis tinha funções cerimoniais",
      "Alexandre encerrou o domínio aquemênida",
    ],
    sources: ["guarinello", "world"],
  },
  {
    id: "2-o-impe-rio-parta",
    title: "O Império Parta",
    period: "247 a.C.–224 d.C.",
    region: "Irã e Mesopotâmia",
    bg: cap2,
    accent: "var(--vivid-red)",
    fx: { smoke: 3, fog: false, dust: 34 },
    intro: "Entre Roma e a Ásia Central, os partas construíram uma potência de fronteiras móveis. A dinastia arsácida governou por séculos combinando cavalaria, alianças aristocráticas e controle de rotas comerciais.",
    sections: [
      {
        h: "A ascensão dos arsácidas",
        p: "A formação do poder parta começou no século III a.C., quando os arsácidas se estabeleceram na região da Pártia, antes submetida aos selêucidas. A data de 247 a.C. marca tradicionalmente o início da dinastia. A expansão decisiva ocorreu depois, sobretudo com Mitrídates I, que conquistou territórios iranianos e mesopotâmicos. Não nasceu um Estado uniforme: reis locais, cidades de tradição grega e famílias aristocráticas conservaram espaços de autonomia dentro de uma monarquia construída por conquistas e acordos.",
      },
      {
        h: "Cavalaria e a vitória de Carras",
        p: "Em 53 a.C., o general romano Crasso invadiu a Mesopotâmia e sofreu uma derrota devastadora em Carras. Sob o comando de Surena, os partas combinaram arqueiros montados e cavaleiros pesadamente protegidos. A mobilidade permitia atacar à distância, evitar combates desfavoráveis e desgastar as formações inimigas. O chamado tiro parta consistia em disparar para trás durante a retirada. O episódio mostrou que as legiões romanas não eram invencíveis e consolidou uma fronteira militar duradoura no Oriente.",
      },
      {
        h: "Comércio e poderes compartilhados",
        p: "Os territórios partas participavam de redes que conectavam o Mediterrâneo, a Índia e a China. Mercadores transportavam tecidos, metais, especiarias e outros produtos por trajetos hoje reunidos sob a expressão Rota da Seda. As cidades mesopotâmicas eram centros importantes de circulação e arrecadação. Entretanto, a monarquia dependia da negociação com nobres e governantes regionais. Essa distribuição de poder podia favorecer a adaptação local, mas também alimentava disputas sucessórias e dificultava a coordenação diante de grandes crises.",
      },
      {
        h: "A substituição pelos sassânidas",
        p: "Guerras com Roma e conflitos entre pretendentes ao trono desgastaram a autoridade arsácida, sem explicar isoladamente seu desaparecimento. No início do século III d.C., Ardashir, governante da região da Pérsia, ampliou suas conquistas e derrotou Artabano IV em 224. A vitória abriu a fase sassânida. Muitas famílias e práticas anteriores sobreviveram à mudança dinástica. O legado parta inclui formas de combate montado, tradições aristocráticas iranianas e uma experiência de articulação política entre regiões culturalmente distintas.",
      },
    ],
    facts: [
      "A dinastia governante era a arsácida",
      "Carras foi uma derrota romana em 53 a.C.",
      "O tiro parta explorava a mobilidade montada",
      "Rotas comerciais atravessavam seus territórios",
    ],
    sources: ["world", "guarinello"],
  },
  {
    id: "2-o-impe-rio-sassa-nida",
    title: "O Império Sassânida",
    period: "224–651 d.C.",
    region: "Irã e Oriente Médio",
    bg: cap2,
    accent: "var(--cobalt)",
    fx: { smoke: 6, fog: true, dust: 24 },
    intro: "A última grande dinastia persa da Antiguidade disputou com Roma a liderança do Oriente Médio. Seus reis fizeram da tradição iraniana e do zoroastrismo importantes instrumentos de legitimação política.",
    sections: [
      {
        h: "Uma nova casa real persa",
        p: "Ardashir I derrotou o último grande adversário arsácida em 224 e estabeleceu a dinastia sassânida. Seus sucessores apresentaram-se como reis dos reis, vinculando autoridade política, identidade iraniana e proteção religiosa. O centro de poder incluía Ctesifonte, na Mesopotâmia, enquanto a região da Pérsia conservava grande importância simbólica. A nova monarquia buscou fortalecer a administração, mas não eliminou a influência das grandes famílias nobres. O governo continuou dependendo de alianças, recursos agrícolas e controle de territórios estratégicos.",
      },
      {
        h: "A rivalidade com Roma e Bizâncio",
        p: "As fronteiras da Mesopotâmia e do Cáucaso foram palco de guerras repetidas entre sassânidas e romanos. Em 260, Sapor I capturou o imperador Valeriano, episódio celebrado em relevos reais. Séculos depois, Cosroes II ocupou extensas áreas bizantinas, incluindo o Egito, antes da reação de Heráclio. Essas campanhas envolviam cidades fortificadas, diplomacia e disputa por tributos. Apesar da rivalidade, os impérios também mantinham embaixadas, intercâmbios técnicos e períodos de negociação, indispensáveis à estabilidade das fronteiras.",
      },
      {
        h: "Religião, hierarquia e circulação cultural",
        p: "O zoroastrismo recebeu apoio oficial, e sacerdotes participaram da organização social e jurídica. Contudo, o império também abrigava cristãos, judeus e seguidores de outras tradições, tratados de maneiras diferentes conforme a época e os interesses políticos. A sociedade era profundamente hierarquizada, sustentada pelo trabalho agrícola e por obrigações fiscais. Artesãos produziram tecidos, objetos de prata e imagens reais de grande circulação. Mercadores e estudiosos conectavam o mundo iraniano ao Mediterrâneo, à Índia e à Ásia Central.",
      },
      {
        h: "Conquista e permanências",
        p: "A guerra prolongada contra Bizâncio, as disputas sucessórias e as dificuldades fiscais enfraqueceram o Estado no século VII. As forças árabes muçulmanas venceram batalhas decisivas e ocuparam os principais centros imperiais. A morte de Yazdegerd III, em 651, marca convencionalmente o fim da dinastia. A transformação não apagou a cultura persa: funcionários, técnicas administrativas e tradições artísticas foram incorporados aos novos governos. A língua persa e muitas referências iranianas continuaram a florescer no mundo islâmico.",
      },
    ],
    facts: [
      "Ardashir I fundou a dinastia",
      "Sapor I capturou Valeriano em 260",
      "O zoroastrismo recebeu proteção estatal",
      "A dinastia terminou no século VII",
    ],
    sources: ["world", "guarinello"],
  },
  {
    id: "2-os-hebreus-e-seu-deus-u-nico-e-verdadeiro-",
    title: "Os Hebreus e seu \"Deus Único e Verdadeiro\"",
    period: "c. 1200–586 a.C.",
    region: "Levante e Mesopotâmia",
    bg: cap2,
    accent: "var(--mustard)",
    fx: { smoke: 1, fog: true, dust: 22 },
    intro: "Nas terras do Levante, comunidades israelitas elaboraram tradições religiosas que estão na formação do judaísmo. Sua história exige distinguir os relatos de fé das evidências arqueológicas e documentais disponíveis.",
    sections: [
      {
        h: "Entre memória religiosa e investigação histórica",
        p: "As narrativas de Abraão, Moisés e do Êxodo ocupam lugar central na memória religiosa judaica. Para a pesquisa histórica, porém, esses textos não funcionam como registros contemporâneos dos acontecimentos narrados: foram transmitidos, reunidos e reelaborados ao longo de séculos. A arqueologia identifica comunidades nas terras altas de Canaã no final do segundo milênio a.C., com fortes vínculos com populações locais. A formação de Israel foi um processo complexo, não uma origem única demonstrada integralmente pela documentação.",
      },
      {
        h: "Monarquia, templo e divisão política",
        p: "A tradição bíblica associa a formação da monarquia a Saul, Davi e Salomão, atribuindo a este último a construção do primeiro Templo de Jerusalém. A dimensão e a organização desse reino inicial permanecem debatidas. No primeiro milênio a.C., Israel, ao norte, e Judá, ao sul, aparecem como entidades políticas distintas. Reis, sacerdotes, tributos e exércitos estruturavam o poder. Jerusalém tornou-se referência fundamental para Judá, enquanto o reino setentrional possuía outros centros políticos e religiosos importantes.",
      },
      {
        h: "Sociedade e transformação das crenças",
        p: "A maioria da população vivia da agricultura e da criação de animais, submetida a impostos, dívidas e desigualdades de propriedade. Textos proféticos criticaram abusos de governantes e elites, relacionando justiça social e fidelidade religiosa. O reconhecimento exclusivo de um único Deus não surgiu pronto: práticas e concepções diversas coexistiram, e a centralidade de Javé foi sendo afirmada historicamente. A expressão do título representa uma perspectiva de fé, não um julgamento historiográfico sobre a validade de outras religiões.",
      },
      {
        h: "Conquistas, exílio e preservação da identidade",
        p: "A Assíria conquistou o reino de Israel no século VIII a.C.; mais tarde, os babilônios tomaram Jerusalém e destruíram seu templo em 587 ou 586 a.C. Deportações atingiram parte da população de Judá, enquanto outras comunidades permaneceram na região. O exílio estimulou novas reflexões sobre lei, aliança e pertencimento. A formação da Torá continuou em períodos posteriores. Sob domínio persa, retornos e reconstruções ajudaram a reorganizar a vida religiosa sem encerrar a dispersão das comunidades judaicas.",
      },
    ],
    facts: [
      "Israel e Judá foram reinos distintos",
      "Jerusalém era o centro religioso de Judá",
      "O monoteísmo consolidou-se historicamente",
      "O exílio não atingiu toda a população",
    ],
    sources: ["world", "guarinello"],
  },
  {
    id: "2-o-nascimento-do-cristianismo",
    title: "O Nascimento do Cristianismo",
    period: "c. 30–380 d.C.",
    region: "Judeia e Mediterrâneo",
    bg: cap2,
    accent: "var(--vivid-red)",
    fx: { smoke: 2, fog: true, dust: 14 },
    intro: "O cristianismo nasceu no ambiente judaico da Judeia submetida a Roma. Em poucos séculos, comunidades inicialmente minoritárias passaram a receber proteção imperial e a disputar a definição da fé legítima.",
    sections: [
      {
        h: "Jesus no mundo judaico romano",
        p: "Jesus de Nazaré viveu em uma sociedade marcada pelo domínio romano, por diferenças sociais e por debates internos ao judaísmo. Sua pregação anunciou o Reino de Deus e reuniu seguidores na Galileia e na Judeia. A crucificação ocorreu sob a autoridade de Pôncio Pilatos, por volta do ano 30. Seus discípulos afirmaram sua ressurreição, crença central do cristianismo. Para o historiador, importa investigar como essas convicções foram transmitidas, sem transformar a análise em confirmação ou negação religiosa.",
      },
      {
        h: "Comunidades conectadas pelo Mediterrâneo",
        p: "Paulo de Tarso teve papel importante na difusão da mensagem entre não judeus, por meio de viagens e cartas. Portos, estradas e o uso amplo do grego facilitaram a comunicação entre comunidades. Reuniões domésticas, refeições compartilhadas e redes de auxílio sustentaram a vida religiosa. Os grupos cristãos, contudo, não eram uniformes: divergiam sobre práticas, autoridade e interpretação dos ensinamentos. Os textos posteriormente reunidos no Novo Testamento nasceram nesse ambiente de circulação, debate e construção de identidades.",
      },
      {
        h: "Perseguições e reconhecimento legal",
        p: "Os cristãos enfrentaram hostilidade e perseguições, mas elas não ocorreram de maneira contínua e igual em todo o império. Recusar sacrifícios públicos podia ser interpretado como ameaça à ordem cívica. No século III e no início do IV, algumas ações imperiais foram especialmente severas. Em 313, o acordo associado ao Édito de Milão, firmado por Constantino e Licínio, reconheceu a liberdade de culto e favoreceu a restituição de bens. O cristianismo ainda não se tornara religião oficial.",
      },
      {
        h: "Da proteção imperial à ortodoxia",
        p: "O apoio dos imperadores transformou a posição dos bispos e ampliou os recursos das igrejas. O Concílio de Niceia, em 325, participou das disputas sobre a natureza de Cristo e a unidade da fé. Em 380, o Édito de Tessalônica estabeleceu o cristianismo niceno como referência religiosa oficial do governo imperial. Isso não eliminou imediatamente outras crenças ou divergências cristãs. A aproximação entre Igreja e Estado abriu uma nova etapa, marcada por expansão institucional e conflitos religiosos.",
      },
    ],
    facts: [
      "O movimento surgiu no interior do judaísmo",
      "Paulo escreveu cartas a comunidades cristãs",
      "Em 313, reconheceu-se a liberdade de culto",
      "O cristianismo niceno recebeu apoio oficial em 380",
    ],
    sources: ["funari", "guarinello", "world"],
  },
  {
    id: "2-o-reino-de-cuche",
    title: "O Reino de Cuche",
    period: "c. 1070 a.C.–350 d.C.",
    region: "Núbia, atual Sudão",
    bg: cap2,
    accent: "var(--cobalt)",
    fx: { smoke: 4, fog: false, dust: 36 },
    intro: "Ao sul do Egito, os governantes de Cuche construíram uma longa tradição de poder africano. Napata e Meroé foram centros de uma sociedade que combinou relações com o vale do Nilo e caminhos próprios.",
    sections: [
      {
        h: "A formação do poder núbio",
        p: "A história de Cuche possui raízes anteriores ao período indicado, incluindo o reino de Kerma e séculos de relações conflituosas com o Egito. Após o enfraquecimento do domínio egípcio na Núbia, elites locais consolidaram uma monarquia associada a Napata. O controle de terras agrícolas, rebanhos, ouro e caminhos de circulação sustentou esse poder. O Nilo não funcionava apenas como fronteira: era uma via de contato, pela qual circulavam mercadorias, formas religiosas e modelos políticos reelaborados pelos núbios.",
      },
      {
        h: "Os soberanos da 25ª dinastia",
        p: "No século VIII a.C., governantes cuchitas avançaram sobre o Egito. Piye e seus sucessores formaram a 25ª dinastia, frequentemente lembrada pela expressão faraós negros. Esses reis patrocinaram templos e apresentaram-se como restauradores da ordem religiosa egípcia, especialmente do culto de Amon. Sua autoridade, entretanto, enfrentou resistências e a expansão assíria. No século VII a.C., perderam o controle do Egito, mas conservaram um reino independente ao sul. A retirada não significou o desaparecimento da civilização cuchita.",
      },
      {
        h: "Meroé, trabalho e poder feminino",
        p: "Meroé ganhou destaque como centro político, econômico e funerário, enquanto Napata manteve importância religiosa. A região reunia agricultura, criação de animais, artesanato e produção de ferro, cuja escala variou no tempo. As pirâmides reais expressavam prestígio dinástico, com características próprias. Algumas mulheres exerceram grande autoridade, incluindo soberanas conhecidas pelo título de candace. A escrita meroítica, utilizada em inscrições, pode ser lida foneticamente em grande parte, mas a compreensão da língua continua limitada, restringindo nosso conhecimento das instituições.",
      },
      {
        h: "Transformações e o fim do reino",
        p: "Nos primeiros séculos da era cristã, mudanças nas redes comerciais e nos equilíbrios regionais afetaram Meroé. No século IV, campanhas de Axum alcançaram a região e contribuíram para a desarticulação do poder meroítico, embora o processo não se resuma a uma única invasão. Novas comunidades e formações políticas ocuparam o vale do Nilo. O legado cuchita evidencia a capacidade de inovação dos Estados africanos e impede reduzir a Núbia a simples periferia ou imitação do Egito.",
      },
    ],
    facts: [
      "Napata e Meroé foram centros fundamentais",
      "Reis cuchitas governaram o Egito",
      "Candaces exerceram autoridade política",
      "A língua meroítica ainda é pouco compreendida",
    ],
    sources: ["africa", "world"],
  },
  {
    id: "2-a-era-cartaginesa",
    title: "A Era Cartaginesa",
    period: "814–146 a.C.",
    region: "Norte da África e Mediterrâneo",
    bg: cap2,
    accent: "var(--mustard)",
    fx: { smoke: 5, fog: true, dust: 20 },
    intro: "Fundada por fenícios na costa do atual território tunisiano, Cartago tornou-se uma grande potência mediterrânica. Sua história não se resume ao confronto com Roma: envolve agricultura, navegação e intensas relações africanas.",
    sections: [
      {
        h: "Uma cidade fenícia em terras africanas",
        p: "A tradição situa a fundação de Cartago em 814 a.C. e associa sua origem a Tiro e à rainha Dido. Essa narrativa mistura memória e elaboração lendária, devendo ser confrontada com a arqueologia. Sua posição favorecia contatos entre o norte da África, a Sicília e a Península Ibérica. Com o tempo, a cidade ampliou sua autonomia e influência, articulando assentamentos costeiros, alianças e territórios agrícolas. Populações locais participaram dessa construção por meio de trocas, conflitos e relações políticas.",
      },
      {
        h: "Riqueza comercial e domínio marítimo",
        p: "Cartago tornou-se uma das principais potências do Mediterrâneo ocidental, sem controlar de maneira absoluta todas as suas águas. Seus comerciantes negociavam metais, alimentos e manufaturas, enquanto a agricultura africana fornecia recursos decisivos. Portos e embarcações sustentavam a circulação e a defesa. Na Sicília, a cidade disputou influência com comunidades gregas durante séculos. O poder cartaginês combinava acordos comerciais, cobrança de tributos e força militar, revelando que comércio e expansão territorial não eram atividades separadas.",
      },
      {
        h: "Instituições, exércitos e Aníbal",
        p: "A vida política envolvia magistrados chamados sufetas, conselhos aristocráticos e participação de assembleias. Famílias ricas exerciam grande influência, mas as instituições não podem ser resumidas ao governo de um único rei. Os exércitos reuniam contingentes de diferentes origens, incluindo aliados e combatentes contratados. Na Segunda Guerra Púnica, Aníbal atravessou os Alpes com tropas e elefantes e venceu Roma em batalhas como Canas. Apesar desses sucessos, não conseguiu desfazer a rede de alianças que sustentava o adversário.",
      },
      {
        h: "As Guerras Púnicas e a destruição",
        p: "Entre 264 e 146 a.C., três Guerras Púnicas transformaram a relação de forças no Mediterrâneo. A primeira terminou com a perda cartaginesa da Sicília; a segunda, após a derrota de Aníbal em Zama, impôs severas restrições. Na terceira, Roma sitiou e destruiu Cartago em 146 a.C., escravizando sobreviventes. A história de que os romanos salgaram suas terras não possui base antiga confiável. Uma nova cidade romana surgiria depois, enquanto práticas e línguas púnicas continuaram na região.",
      },
    ],
    facts: [
      "814 a.C. é a data tradicional de fundação",
      "Aníbal atravessou os Alpes",
      "Roma destruiu Cartago em 146 a.C.",
      "A cultura púnica sobreviveu à conquista",
    ],
    sources: ["funari", "africa", "guarinello"],
  },
  {
    id: "2-o-budismo",
    title: "O Budismo",
    period: "c. 528 a.C.",
    region: "Norte da Índia",
    bg: cap2,
    accent: "var(--vivid-red)",
    fx: { smoke: 1, fog: true, dust: 12 },
    intro: "O budismo surgiu entre movimentos que questionavam o sofrimento e buscavam a libertação espiritual no norte da Índia. A data indicada é tradicional: a cronologia da vida do Buda permanece discutida pelos pesquisadores.",
    sections: [
      {
        h: "Siddhartha e a busca da iluminação",
        p: "Segundo a tradição, Siddhartha Gautama abandonou uma vida privilegiada para compreender a velhice, a doença e a morte. Depois de experiências ascéticas, teria alcançado a iluminação e passado a ser chamado Buda, o desperto. Os relatos foram preservados por comunidades religiosas e registrados posteriormente, não sendo biografias contemporâneas. Seu ensinamento nasceu em um ambiente de urbanização, formação de reinos e debates espirituais. Renunciantes de diferentes correntes propunham caminhos alternativos à autoridade ritual dos brâmanes.",
      },
      {
        h: "Sofrimento e Caminho Óctuplo",
        p: "As Quatro Nobres Verdades apresentam o sofrimento, sua origem, a possibilidade de sua cessação e o caminho para alcançá-la. O desejo e o apego ocupam papel central nessa explicação. O Caminho Óctuplo reúne dimensões de compreensão, conduta e disciplina mental, não apenas práticas de meditação. A busca do nirvana envolve superar as condições que mantêm o ciclo de renascimentos. Trata-se de um projeto de transformação ética e espiritual, e não de uma promessa simples de ausência cotidiana de dificuldades.",
      },
      {
        h: "Comunidade e diferenças sociais",
        p: "A comunidade monástica, ou sangha, reuniu pessoas dispostas a seguir regras de disciplina e renúncia. Leigos sustentavam monges e monjas com doações, recebendo ensinamentos e participando da vida religiosa. A possibilidade de progresso espiritual não dependia do nascimento em uma categoria social específica, o que questionava a superioridade religiosa hereditária. Isso não significou abolir imediatamente as hierarquias da sociedade indiana. Relações de gênero, patronato e autoridade continuaram presentes e assumiram formas variadas nas diferentes comunidades budistas.",
      },
      {
        h: "Asoka e a expansão pela Ásia",
        p: "No século III a.C., o imperador Asoka ofereceu importante apoio ao budismo, favorecendo monumentos, comunidades e iniciativas de difusão. A expansão, porém, resultou de processos prolongados, nos quais participaram mercadores, peregrinos, tradutores e governantes. O Sri Lanka tornou-se um centro relevante, e outras rotas levaram ensinamentos à Ásia Central, à China e a regiões vizinhas. Ao circular, o budismo desenvolveu escolas, textos e práticas diversas. Sua história é de continuidade e adaptação, não de transmissão de uma tradição imutável.",
      },
    ],
    facts: [
      "Buda significa desperto",
      "A sangha é a comunidade religiosa",
      "O Caminho Óctuplo articula ética e disciplina",
      "Asoka apoiou sua difusão",
    ],
    sources: ["world", "guarinello"],
  },
  {
    id: "2-os-impe-rios-maurya-e-gupta-e-a-era-dourada-da-i-ndia",
    title: "Os Impérios Maurya e Gupta e a Era Dourada da Índia",
    period: "321 a.C.–550 d.C.",
    region: "Sul da Ásia",
    bg: cap2,
    accent: "var(--cobalt)",
    fx: { smoke: 3, fog: false, dust: 26 },
    intro: "Mauryas e guptas governaram partes extensas do sul da Ásia em épocas diferentes. Entre eles houve séculos de diversidade política, e a expressão era dourada não deve esconder desigualdades ou diferenças regionais.",
    sections: [
      {
        h: "Chandragupta e a unificação maurya",
        p: "Por volta de 321 a.C., Chandragupta Maurya estabeleceu uma dinastia no vale do Ganges, tendo Pataliputra como centro de poder. Seus sucessores ampliaram um império que reuniu grande parte do subcontinente, mas não toda a Índia atual. A administração dependia de impostos agrícolas, funcionários, forças militares e comunicação entre províncias. As relações com reinos helenísticos incluíram conflitos e diplomacia. A integração territorial favoreceu circulação e arrecadação, sem eliminar poderes locais nem as diferenças entre regiões e comunidades.",
      },
      {
        h: "Asoka e a linguagem moral do governo",
        p: "Asoka expandiu o domínio maurya e, após a violenta conquista de Kalinga, afirmou em suas inscrições o sofrimento causado pela guerra. Aproximou-se do budismo e divulgou o dhamma, uma orientação moral que valorizava autocontrole, respeito e cuidado com os súditos. Seus éditos foram gravados em rochas e pilares, em diferentes línguas e escritas. O patrocínio religioso não significou abandono do governo imperial. Administração, justiça e autoridade continuaram presentes, agora acompanhadas de uma elaborada apresentação ética da realeza.",
      },
      {
        h: "Os guptas e a produção cultural",
        p: "A partir do século IV d.C., a dinastia Gupta consolidou um novo poder sobretudo no norte da Índia. Cortes e elites apoiaram literatura em sânscrito, produção artística e estudos científicos. O poeta Kalidasa é associado a esse ambiente, enquanto Aryabhata formulou trabalhos de matemática e astronomia. Tradições hindus ganharam expressão monumental, convivendo com budistas e jainistas. Esse florescimento dependia de trabalhadores rurais, artesãos e redes de patronato: a cultura erudita era parte de uma sociedade hierarquizada, não benefício igualmente distribuído.",
      },
      {
        h: "Matemática e transformações políticas",
        p: "A história do sistema decimal posicional e do zero foi uma construção de longa duração, com contribuições indianas fundamentais. Não é correto atribuir sua forma completa a um único reinado; formulações explícitas sobre operações com zero aparecem também depois do período gupta. No século VI, pressões militares e fragmentação regional enfraqueceram a dinastia. Seus limites políticos desapareceram, mas práticas artísticas, textos e conhecimentos continuaram circulando. O legado desses impérios ultrapassou suas fronteiras por traduções, comércio e intercâmbios religiosos.",
      },
    ],
    facts: [
      "Pataliputra foi capital maurya",
      "Asoka deixou inscrições públicas",
      "Os guptas governaram sobretudo o norte",
      "O zero possui uma história de longa duração",
    ],
    sources: ["world", "guarinello"],
  },
  {
    id: "2-as-dinastias-chin-e-han-da-china-e-confu-cio",
    title: "As Dinastias Chin e Han da China e Confúcio",
    period: "551 a.C.–220 d.C.",
    region: "China",
    bg: cap2,
    accent: "var(--mustard)",
    fx: { smoke: 4, fog: true, dust: 22 },
    intro: "A formação do Estado imperial chinês envolveu guerras, padronização e debates sobre a melhor maneira de governar. Confúcio viveu antes da unificação, mas seus ensinamentos ganharam novas funções sob a dinastia Han.",
    sections: [
      {
        h: "Confúcio e a virtude no governo",
        p: "Confúcio, tradicionalmente situado entre 551 e 479 a.C., viveu em uma época de competição entre principados. Seus ensinamentos valorizavam formação moral, rituais, responsabilidade dos governantes e respeito nas relações familiares e políticas. A ordem desejável dependeria do exemplo virtuoso, não apenas do castigo. As ideias atribuídas ao mestre foram transmitidas e organizadas por seguidores. Embora tenham servido para legitimar hierarquias, também permitiam cobrar dos poderosos uma conduta adequada: autoridade e obrigação moral deveriam caminhar juntas.",
      },
      {
        h: "Qin Shi Huang e a unificação",
        p: "Em 221 a.C., o governante de Qin, também grafado Chin, completou a conquista dos reinos rivais e assumiu o título de primeiro imperador. Seu governo padronizou pesos, medidas e aspectos da escrita, ampliando o controle territorial. Obras defensivas anteriores foram conectadas em algumas regiões, mas não correspondem integralmente à Grande Muralha hoje conhecida. O mausoléu imperial, protegido pelo Exército de Terracota, expressa a concentração de recursos. Recrutamentos, punições e trabalhos compulsórios provocaram forte desgaste social.",
      },
      {
        h: "Os Han e a administração imperial",
        p: "Após a queda dos Qin, a dinastia Han consolidou instituições imperiais e incorporou ensinamentos confucianos à formação de funcionários. Recomendações e avaliações ajudavam no recrutamento, mas o sistema regular de exames competitivos pertence a períodos posteriores. A agricultura sustentava impostos e populações urbanas, enquanto oficinas produziam objetos de ferro, tecidos e outros bens. A fabricação do papel se desenvolveu nesse contexto, com aperfeiçoamentos tradicionalmente associados a Cai Lun. Famílias influentes e proprietários rurais mantiveram grande peso na organização política.",
      },
      {
        h: "Rotas de contato e fragmentação",
        p: "Missões diplomáticas e expansão militar Han ampliaram contatos com a Ásia Central. Por redes terrestres e marítimas circularam seda, cavalos, metais, crenças e conhecimentos; a expressão Rota da Seda reúne caminhos diversos, não uma estrada única. Internamente, concentração fundiária, disputas de corte e revoltas enfraqueceram o governo. Em 220 d.C., terminou a dinastia, abrindo um período de divisão. Ainda assim, modelos administrativos e referências culturais estabelecidos durante os Han permaneceram decisivos na história chinesa posterior.",
      },
    ],
    facts: [
      "Qin unificou os reinos em 221 a.C.",
      "O Exército de Terracota integra um mausoléu",
      "Os Han desenvolveram a produção de papel",
      "Os exames imperiais sistemáticos são posteriores",
    ],
    sources: ["world", "guarinello"],
  },
  {
    id: "2-os-etruscos-e-a-fundac-a-o-de-roma",
    title: "Os Etruscos e a Fundação de Roma",
    period: "c. 800–509 a.C.",
    region: "Península Itálica",
    bg: cap2,
    accent: "var(--vivid-red)",
    fx: { smoke: 2, fog: false, dust: 28 },
    intro: "Roma cresceu em uma Itália habitada por numerosos povos, entre eles latinos, sabinos, gregos e etruscos. Sua origem urbana foi um processo gradual, posteriormente explicado por narrativas de fundação e dinastias reais.",
    sections: [
      {
        h: "As cidades da Etrúria",
        p: "Os etruscos desenvolveram cidades na Itália central, especialmente na região entre os rios Arno e Tibre. Não formaram um Estado unificado: centros como Tarquínia, Veios e Cerveteri possuíam elites e interesses próprios. Agricultura, mineração, metalurgia e comércio marítimo sustentavam sua riqueza. Contatos com gregos e fenícios favoreceram intercâmbios artísticos e técnicos. Sua língua foi escrita com um alfabeto derivado do grego; muitas inscrições podem ser lidas, embora o conhecimento do vocabulário e de textos extensos permaneça limitado.",
      },
      {
        h: "Rômulo, Remo e a cidade real",
        p: "A tradição romana fixou a fundação da cidade em 753 a.C. e atribuiu a Rômulo seu primeiro governo, após o conflito com Remo. A loba e os gêmeos pertencem à construção mítica da identidade romana, não a uma descrição comprovada da origem urbana. Escavações mostram ocupações nas colinas e transformações progressivas dos espaços coletivos. A posição junto ao Tibre favorecia travessias e trocas. Aldeias, santuários e áreas de circulação foram sendo articulados até constituírem uma cidade.",
      },
      {
        h: "Realeza e influência etrusca",
        p: "Relatos posteriores incluem reis de origem etrusca na história de Roma, especialmente os Tarquínios. Embora os detalhes dessas biografias sejam difíceis de verificar, influências etruscas são reconhecidas em práticas religiosas, símbolos de autoridade e aspectos da urbanização. Obras de drenagem e organização dos espaços públicos acompanharam o crescimento da cidade. Na Etrúria, túmulos pintados e objetos funerários revelam banquetes, rituais e distinções sociais. Essas fontes devem ser interpretadas como representações de elites, não retratos completos de toda a população.",
      },
      {
        h: "O fim tradicional da monarquia",
        p: "Segundo a tradição, Tarquínio, o Soberbo, foi expulso em 509 a.C., episódio que inaugurou a República. As narrativas foram registradas muito depois e apresentam lições morais sobre tirania e liberdade aristocrática. A mudança institucional provavelmente envolveu disputas entre grupos poderosos e transformações graduais. Roma não rompeu de imediato com todas as práticas anteriores: sacerdócios, símbolos e relações sociais continuaram. Nos séculos seguintes, a expansão romana submeteu as cidades etruscas, incorporando pessoas e elementos culturais ao seu domínio.",
      },
    ],
    facts: [
      "Os etruscos organizavam-se em cidades",
      "753 a.C. é uma data tradicional",
      "Roma recebeu influências etruscas",
      "509 a.C. marca convencionalmente a República",
    ],
    sources: ["funari", "guarinello", "world"],
  },
  {
    id: "2-a-gre-cia-antiga-e-o-nascimento-da-democracia",
    title: "A Grécia Antiga e o Nascimento da Democracia",
    period: "c. 800–338 a.C.",
    region: "Grécia e mar Egeu",
    bg: cap2,
    accent: "var(--cobalt)",
    fx: { smoke: 1, fog: true, dust: 16 },
    intro: "O mundo grego era formado por comunidades independentes, conectadas por língua, práticas religiosas e circulação marítima. A democracia ateniense foi uma de suas experiências políticas, não uma instituição compartilhada por todas as cidades.",
    sections: [
      {
        h: "A formação das pólis",
        p: "A partir do século VIII a.C., diferentes comunidades gregas consolidaram pólis, unidades políticas que reuniam centros urbanos e territórios rurais. Seus habitantes construíam pertencimentos por meio de instituições, cultos e regras de cidadania. A expansão de assentamentos pelo Mediterrâneo ampliou contatos e conflitos com outros povos. Não havia um Estado nacional grego: Atenas, Esparta e Corinto seguiam caminhos distintos. Disputas por terra, endividamento e participação política estimularam reformas e confrontos entre grupos sociais dentro de cada comunidade.",
      },
      {
        h: "Clístenes e os limites da democracia",
        p: "Em 508 e 507 a.C., as reformas de Clístenes reorganizaram o corpo cívico ateniense e criaram novas bases para a participação política. No século V, assembleia, conselho e tribunais ampliaram o envolvimento dos cidadãos, com sorteio para muitos cargos. Contudo, mulheres, estrangeiros residentes e pessoas escravizadas não possuíam os mesmos direitos políticos. A democracia era direta, mas restrita a uma parcela dos habitantes. Compreender essa exclusão é essencial para evitar identificar automaticamente a experiência ateniense com os regimes democráticos atuais.",
      },
      {
        h: "Guerras, império e vida intelectual",
        p: "As vitórias gregas em Maratona e Salamina fizeram parte das Guerras Médicas contra os persas. Depois, Atenas liderou uma aliança que se transformou em instrumento de domínio e cobrança de tributos. Sob Péricles, o Partenon simbolizou poder, religião e riqueza cívica. Teatro, debates e filosofia floresceram nesse ambiente conflituoso. Sócrates questionou certezas públicas; Platão e Aristóteles elaboraram reflexões próprias sobre conhecimento e política. A investigação racional convivia com cultos religiosos e com profundas desigualdades sociais.",
      },
      {
        h: "Conflitos e hegemonia macedônica",
        p: "A Guerra do Peloponeso, entre 431 e 404 a.C., envolveu Atenas, Esparta e seus aliados, provocando destruição e mudanças de poder. A derrota ateniense não encerrou os conflitos entre as pólis. No século IV, a Macedônia ampliou sua influência sob Filipe II, que venceu uma coalizão grega em Queroneia, em 338 a.C. As cidades conservaram instituições, mas perderam autonomia diante da nova hegemonia. Ideias políticas, formas artísticas e tradições filosóficas continuaram sendo reinterpretadas em contextos muito diferentes.",
      },
    ],
    facts: [
      "As pólis eram comunidades políticas independentes",
      "Clístenes reformou Atenas em 508/507 a.C.",
      "A cidadania democrática excluía muitos habitantes",
      "Queroneia fortaleceu a hegemonia macedônica",
    ],
    sources: ["funari", "vernant", "guarinello"],
  },
  {
    id: "2-alexandre-o-grande-e-o-peri-odo-helenista",
    title: "Alexandre, o Grande e o Período Helenista",
    period: "336–31 a.C.",
    region: "Mediterrâneo oriental e Ásia",
    bg: cap2,
    accent: "var(--mustard)",
    fx: { smoke: 5, fog: false, dust: 32 },
    intro: "As campanhas de Alexandre derrubaram a monarquia aquemênida e ampliaram conexões entre o Mediterrâneo e a Ásia. Os reinos surgidos depois de sua morte deram novas formas a essas relações, sem apagar culturas locais.",
    sections: [
      {
        h: "Da Macedônia ao império persa",
        p: "Alexandre assumiu o trono macedônico em 336 a.C., após a morte de Filipe II. Com um exército experiente, atravessou para a Ásia e venceu os persas em batalhas como Isso e Gaugamela. Ocupou o Egito, fundou Alexandria e avançou até regiões próximas ao rio Indo. A expansão dependeu de logística, violência e negociação com elites locais. Em alguns territórios, manteve funcionários e estruturas anteriores, mostrando que conquistar extensões imensas exigia mais do que vitórias no campo de batalha.",
      },
      {
        h: "A disputa entre os sucessores",
        p: "A morte de Alexandre, em 323 a.C., deixou uma sucessão incerta. Seus comandantes disputaram territórios e legitimidade em guerras prolongadas, até a consolidação de monarquias como a ptolomaica, no Egito, e a selêucida, em grande parte da Ásia. A Macedônia ficou sob outra dinastia de origem militar. Esses reinos não foram fragmentos imóveis de um plano único: desenvolveram administrações, alianças e estratégias próprias. Exércitos, cidades e sistemas de tributação sustentavam cortes que competiam por recursos e prestígio.",
      },
      {
        h: "Cidades, bibliotecas e encontros culturais",
        p: "Alexandria tornou-se um centro de estudos, comércio e poder real. Seu Museu e sua Biblioteca reuniram estudiosos e textos, sob patrocínio dos reis. A língua grega comum, chamada koiné, facilitou comunicações em muitas regiões, mas outras línguas permaneceram fundamentais. Medicina, matemática, astronomia e filosofia tiveram intensa produção. Os encontros culturais eram desiguais: populações locais não apenas receberam influências, mas selecionaram e transformaram elementos externos. Por isso, falar em simples fusão entre Oriente e Ocidente esconde conflitos e diferenças.",
      },
      {
        h: "A expansão romana e as permanências",
        p: "Ao longo dos séculos II e I a.C., Roma submeteu progressivamente as monarquias helenísticas. A batalha de Áccio, em 31 a.C., marcou a derrota de Antônio e Cleópatra; no ano seguinte, o Egito foi incorporado ao poder romano. Esse encerramento convencional não representou o fim da cultura helenística. A língua grega, tradições urbanas e conhecimentos continuaram presentes no Império Romano. O legado do período está justamente na duração dessas redes, que ultrapassaram as dinastias responsáveis por sua expansão.",
      },
    ],
    facts: [
      "Alexandre tornou-se rei em 336 a.C.",
      "Sua morte ocorreu em 323 a.C.",
      "Alexandria abrigou uma importante biblioteca",
      "Áccio ocorreu em 31 a.C.",
    ],
    sources: ["funari", "guarinello", "world"],
  },
  {
    id: "2-a-repu-blica-romana",
    title: "A República Romana",
    period: "509–27 a.C.",
    region: "Itália e Mediterrâneo",
    bg: cap2,
    accent: "var(--vivid-red)",
    fx: { smoke: 6, fog: false, dust: 28 },
    intro: "A República romana combinava magistraturas, Senado e assembleias em uma ordem profundamente desigual. Sua expansão pelo Mediterrâneo fortaleceu Roma, mas também transformou os conflitos sociais e a competição entre seus dirigentes.",
    sections: [
      {
        h: "Instituições e conflitos de cidadania",
        p: "A data tradicional de 509 a.C. marca a substituição da monarquia por instituições republicanas. Cônsules exerciam comando político e militar, enquanto o Senado reunia grande influência e as assembleias participavam de decisões e eleições. O conflito entre patrícios e plebeus levou à criação de mecanismos de proteção, como o tribunato da plebe. A Lei das Doze Tábuas tornou públicas normas jurídicas no século V a.C., sem estabelecer igualdade social. Direitos e acesso aos cargos mudaram por disputas prolongadas.",
      },
      {
        h: "A conquista do Mediterrâneo",
        p: "Roma ampliou seu domínio na Itália por guerras, alianças e concessões desiguais de direitos. Depois, as Guerras Púnicas contra Cartago abriram caminho para a supremacia no Mediterrâneo ocidental. Intervenções no mundo grego e em outras regiões multiplicaram províncias e tributos. A expansão não seguiu um projeto único desde o início: decisões contingentes produziram novos compromissos militares. Seus resultados, porém, concentraram recursos em Roma e ofereceram a comandantes e aristocratas oportunidades excepcionais de riqueza e prestígio.",
      },
      {
        h: "Escravidão, terra e competição política",
        p: "Conquistas trouxeram pessoas escravizadas em grande número e ampliaram a exploração de terras por proprietários ricos. Pequenos agricultores enfrentavam condições variadas, incluindo endividamento e longas ausências militares. As propostas dos irmãos Graco para redistribuir terras públicas revelaram a intensidade das disputas e foram acompanhadas de violência política. Ao mesmo tempo, soldados passaram a depender cada vez mais de seus comandantes para recompensas. A combinação de desigualdade, ambições aristocráticas e forças armadas politizadas pressionava as instituições republicanas.",
      },
      {
        h: "Guerras civis e o caminho de Augusto",
        p: "As guerras entre líderes romanos não foram um único conflito, mas uma sequência de rupturas. Júlio César venceu adversários, acumulou poderes e foi assassinado em 44 a.C. por conspiradores que afirmavam defender a República. Sua morte desencadeou novas disputas, culminando no confronto entre Otaviano e Marco Antônio. Vitorioso, Otaviano recebeu o título de Augusto em 27 a.C. Conservou instituições tradicionais, mas concentrou autoridade militar e política. A República não desapareceu de seu vocabulário, embora o equilíbrio do poder tivesse mudado.",
      },
    ],
    facts: [
      "Cônsules e Senado eram instituições centrais",
      "A plebe conquistou instrumentos de proteção",
      "César foi assassinado em 44 a.C.",
      "Otaviano recebeu o título de Augusto",
    ],
    sources: ["funari", "guarinello", "world"],
  },
  {
    id: "2-o-impe-rio-romano",
    title: "O Império Romano",
    period: "27 a.C.–476 d.C.",
    region: "Mediterrâneo, Europa e Oriente Próximo",
    bg: cap2,
    accent: "var(--cobalt)",
    fx: { smoke: 4, fog: true, dust: 24 },
    intro: "O governo dos imperadores reuniu territórios muito diferentes em torno do Mediterrâneo. A data de 476 marca o fim convencional do poder imperial romano no Ocidente, não o desaparecimento de toda a civilização romana.",
    sections: [
      {
        h: "Augusto e a organização do Principado",
        p: "Augusto apresentou seu governo como restauração da ordem após as guerras civis, mas concentrou poderes decisivos e o comando de grande parte das tropas. O Senado e as magistraturas continuaram existindo, agora em uma estrutura dominada pelo príncipe. A expressão Pax Romana designa uma relativa estabilidade interna em parte dos primeiros séculos imperiais, não ausência de violência. Campanhas de conquista, repressão de revoltas e disputas sucessórias acompanharam esse período, sustentado por impostos, administração provincial e força militar.",
      },
      {
        h: "Cidades, estradas e integração",
        p: "Estradas, portos e rotas marítimas favoreciam o deslocamento de soldados, mercadores e funcionários. Aquedutos e edifícios públicos expressavam poder e prestígio urbano, embora seus benefícios fossem distribuídos de forma desigual. O direito romano desenvolveu instrumentos para organizar propriedade, contratos e relações pessoais. A concessão de cidadania a quase todos os habitantes livres do império, em 212, ampliou uma condição antes mais restrita. Integração não significava uniformidade: línguas, cultos e costumes locais persistiam sob diferentes formas de negociação.",
      },
      {
        h: "Trabalho e diversidade social",
        p: "A economia dependia principalmente da agricultura, praticada por camponeses livres, arrendatários e pessoas escravizadas em condições variadas. Artesãos, comerciantes e trabalhadores urbanos participavam de circuitos locais e de longa distância. Mulheres podiam administrar patrimônio em determinadas circunstâncias, mas não possuíam igualdade política. Diferenças entre livres, libertos e escravizados estruturavam oportunidades e violências. Nos territórios provinciais, identidades romanas conviviam com pertencimentos locais. A experiência de um proprietário rico era muito distinta da vivida por um trabalhador rural endividado.",
      },
      {
        h: "Transformações e o fim do Ocidente",
        p: "A partir do século III, guerras, disputas pelo trono e pressões fiscais estimularam reformas administrativas e militares. A divisão de responsabilidades entre governantes buscava tornar o império governável; depois de 395, a separação entre cortes oriental e ocidental tornou-se duradoura. No Ocidente, conflitos internos e a formação de poderes militares regionais enfraqueceram o governo. Em 476, Odoacro depôs Rômulo Augústulo. O Império Romano do Oriente continuou existindo, enquanto instituições, populações e práticas romanas sobreviveram nos reinos ocidentais.",
      },
    ],
    facts: [
      "Augusto inaugurou o Principado",
      "Pax Romana não significa ausência de guerras",
      "A cidadania foi ampliada em 212",
      "O Império Romano do Oriente continuou após 476",
    ],
    sources: ["funari", "guarinello", "world"],
  },
  {
    id: "2-os-celtas",
    title: "Os Celtas",
    period: "c. 800 a.C.–100 d.C.",
    region: "Europa central e ocidental",
    bg: cap2,
    accent: "var(--mustard)",
    fx: { smoke: 2, fog: true, dust: 18 },
    intro: "A palavra celtas reúne populações diversas, associadas por línguas, práticas e classificações antigas e modernas. Elas não formaram um império único, nem possuíam uma identidade política uniforme em toda a Europa.",
    sections: [
      {
        h: "Hallstatt, La Tène e os limites dos nomes",
        p: "As culturas arqueológicas de Hallstatt e La Tène são reconhecidas por conjuntos de objetos, técnicas e práticas funerárias da Idade do Ferro europeia. Sua associação com populações de línguas célticas é importante, mas não permite equiparar automaticamente um estilo material a um povo único. Mercadorias e modelos artísticos atravessavam fronteiras. Comunidades da Europa central e ocidental mantinham relações variadas com vizinhos mediterrânicos, formando redes de contato nas quais identidades eram construídas e transformadas ao longo do tempo.",
      },
      {
        h: "Metalurgia, comércio e centros fortificados",
        p: "Artesãos produziram armas, ferramentas, adornos e objetos cerimoniais de grande sofisticação. O trabalho do ferro e de ligas metálicas sustentava atividades militares e agrícolas, enquanto sal, vinho e outros produtos alimentavam trocas de longa distância. Em algumas regiões surgiram grandes centros fortificados, conhecidos pelos romanos como oppida. Esses assentamentos concentravam produção, comércio e funções políticas. Sua existência demonstra sociedades complexas, mas não autoriza imaginar uma urbanização idêntica à das cidades mediterrânicas ou uma organização comum a todas as comunidades.",
      },
      {
        h: "Druidas, elites e tradição oral",
        p: "Autores gregos e romanos descrevem druidas como especialistas religiosos e intelectuais entre determinadas populações, especialmente na Gália e nas ilhas britânicas. Essas descrições precisam de cautela, pois foram produzidas por observadores externos, muitas vezes envolvidos em conquistas. A transmissão oral teve grande importância, sem excluir usos da escrita. Chefias, aristocracias guerreiras e assembleias assumiam configurações diferentes. A presença de mulheres destacadas em fontes e sepulturas não significa igualdade geral entre os gêneros, mas revela experiências sociais que exigem investigação específica.",
      },
      {
        h: "Conquistas romanas e continuidades",
        p: "Júlio César conquistou a Gália no século I a.C., e a expansão romana na Britânia começou em 43 d.C. A submissão envolveu violência, escravização, alianças e resistências, não uma simples troca de administração. Nem todas as populações de línguas célticas foram conquistadas: a Irlanda permaneceu fora do domínio romano. Nas áreas incorporadas, práticas locais se combinaram com instituições imperiais. Línguas e tradições continuaram mudando depois do período indicado, deixando heranças que não podem ser entendidas como sobrevivências intactas.",
      },
    ],
    facts: [
      "Não existiu um Estado celta unificado",
      "La Tène é uma classificação arqueológica",
      "Druidas aparecem em relatos antigos",
      "A Irlanda não foi conquistada por Roma",
    ],
    sources: ["world", "guarinello", "funari"],
  },
  {
    id: "2-culturas-peruanas",
    title: "Culturas Peruanas",
    period: "c. 200 a.C.–700 d.C.",
    region: "Costa e Andes do atual Peru",
    bg: cap2,
    accent: "var(--vivid-red)",
    fx: { smoke: 1, fog: false, dust: 38 },
    intro: "Muito antes dos incas, diferentes sociedades transformaram desertos costeiros e vales andinos. Paracas, Nazca e Moche não foram etapas de uma única civilização, mas experiências distintas, com cronologias parcialmente sobrepostas.",
    sections: [
      {
        h: "Ambientes e trajetórias regionais",
        p: "A costa do atual Peru combina desertos, rios que descem dos Andes e um mar rico em recursos. Comunidades desenvolveram formas de agricultura e pesca adaptadas a esses ambientes, ligando áreas ecológicas diferentes. Paracas floresceu desde antes do intervalo destacado, deixando importantes conjuntos funerários e tecidos. Nazca desenvolveu-se sobretudo na costa sul, enquanto Moche ganhou expressão na costa norte. Esses nomes arqueológicos reúnem materiais e práticas regionais; não correspondem necessariamente a Estados unificados ou a identidades declaradas pelos próprios habitantes.",
      },
      {
        h: "Nazca e as marcas no deserto",
        p: "As linhas de Nazca foram produzidas pela remoção de pedras superficiais, revelando o solo mais claro e formando traçados geométricos, animais e outras figuras. Seu tamanho chama atenção, mas elas foram construídas por trabalho humano organizado, sem necessidade de explicações fantásticas. Pesquisas relacionam muitos geoglifos a percursos cerimoniais, paisagem e preocupações com água, embora suas funções não sejam inteiramente conhecidas. Cerâmicas e sistemas de manejo hídrico também mostram a complexidade dessa sociedade, que não se resume aos desenhos no deserto.",
      },
      {
        h: "Moche, cerâmica e autoridade",
        p: "As sociedades moches construíram plataformas monumentais de adobe e produziram cerâmicas que representam rostos, animais, rituais e atividades diversas. Essas imagens não são fotografias neutras do cotidiano: expressam escolhas e convenções. A tumba do Senhor de Sipán revelou riqueza funerária e fortes diferenças sociais. Outras descobertas destacam mulheres de elevada posição. Governantes e especialistas religiosos articulavam cerimônias, guerra e controle de recursos, enquanto agricultores e artesãos sustentavam a produção material necessária aos centros de poder.",
      },
      {
        h: "Água, crises e permanências",
        p: "Canais de irrigação permitiram cultivar terras áridas e exigiram manutenção e coordenação de trabalho. Secas, enchentes associadas à variabilidade climática e disputas políticas afetaram as comunidades, mas não explicam de maneira uniforme todas as mudanças. Ao longo do primeiro milênio, centros foram abandonados, outros cresceram e novas redes regionais se formaram. Técnicas têxteis, cerâmicas e agrícolas continuaram sendo reelaboradas. Falar em desaparecimento total ocultaria a permanência de populações e conhecimentos nas sociedades andinas posteriores.",
      },
    ],
    facts: [
      "Paracas destacou-se pela produção têxtil",
      "Nazca deixou extensos geoglifos",
      "Sipán revelou uma rica tumba moche",
      "Canais sustentavam a agricultura costeira",
    ],
    sources: ["america", "world"],
  },
  {
    id: "2-outras-culturas-nas-ame-ricas",
    title: "Outras Culturas nas Américas",
    period: "c. 1000 a.C.–1000 d.C.",
    region: "América do Norte e Caribe",
    bg: cap2,
    accent: "var(--cobalt)",
    fx: { smoke: 2, fog: true, dust: 20 },
    intro: "A América do Norte e o Caribe abrigaram sociedades com formas variadas de cultivo, habitação e organização coletiva. A ausência de um único império ou de documentação escrita não significa ausência de história ou complexidade.",
    sections: [
      {
        h: "Construtores de montes no leste",
        p: "No leste da América do Norte, comunidades construíram montes de terra destinados a sepultamentos e atividades cerimoniais. As designações Adena e Hopewell identificam tradições arqueológicas e redes regionais, não dois povos uniformes. Os trabalhos exigiam conhecimento da paisagem, coordenação coletiva e transmissão de técnicas. Práticas de cultivo conviviam com caça, pesca e coleta, em combinações variáveis. A monumentalidade dessas obras desafia a ideia de que somente Estados centralizados poderiam organizar grandes projetos ou produzir paisagens culturalmente elaboradas.",
      },
      {
        h: "Redes de troca e diversidade agrícola",
        p: "Objetos e matérias-primas encontrados em sítios associados à tradição Hopewell revelam conexões entre regiões distantes. Cobre, conchas e pedras especiais circulavam por redes que não exigiam necessariamente um governo comum. No leste, plantas locais eram cultivadas antes da ampla importância do milho. Milho, feijão e abóbora tornaram-se fundamentais em muitas áreas, mas sua adoção ocorreu em tempos diferentes. Não existiu um pacote agrícola recebido simultaneamente por todas as comunidades, e os alimentos disponíveis continuaram dependendo das condições regionais.",
      },
      {
        h: "Povos ancestrais pueblo e comunidades caribenhas",
        p: "No sudoeste norte-americano, os povos ancestrais pueblo desenvolveram agricultura em ambientes secos, armazenamento e formas coletivas de habitação. Suas trajetórias incluem mudanças entre assentamentos dispersos e centros maiores, sem se limitar às conhecidas moradias em penhascos, muitas delas posteriores. No Caribe, comunidades mantinham viagens entre ilhas e vínculos com o continente. Cultivos como a mandioca, recursos marinhos e produção cerâmica participavam dessas economias. A diversidade regional impede atribuir a todos os grupos os mesmos alimentos, instituições ou costumes.",
      },
      {
        h: "Mudanças históricas e povos vivos",
        p: "Alterações climáticas, deslocamentos populacionais e reorganizações de redes sociais modificaram essas paisagens ao longo do primeiro milênio. Abandonar um centro não significava necessariamente o desaparecimento de seus habitantes: comunidades podiam migrar, dividir-se ou incorporar novas práticas. A arqueologia investiga esses processos em diálogo crescente com povos indígenas atuais, cujas tradições e direitos precisam ser respeitados. O legado não está apenas em objetos e ruínas, mas também em conhecimentos agrícolas, vínculos territoriais e histórias continuadas até o presente.",
      },
    ],
    facts: [
      "Adena e Hopewell são designações arqueológicas",
      "Montes de terra tinham funções cerimoniais",
      "A adoção do milho variou entre regiões",
      "Povos indígenas mantêm histórias vivas",
    ],
    sources: ["america", "world"],
  },
];
