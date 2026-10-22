export type ChapterGuide = { intro: string; question: string; conclusion: string; takeaways: string[] };

export const CHAPTER_GUIDES: Record<number, ChapterGuide> = {
  1: {
    intro: "Às margens de grandes rios, os primeiros povos trocaram a vida nômade por cidades, templos e reis. Aqui nascem a escrita, as leis e os impérios.",
    question: "Como a agricultura e os rios deram origem ao Estado e à escrita?",
    conclusion: "Você percorreu o nascimento da civilização: da Suméria ao Egito, da Babilônia à China e às Américas.",
    takeaways: [
      "A agricultura irrigada gerou excedentes, cidades e governos centralizados.",
      "A escrita (cuneiforme, hieróglifos) surgiu para administrar, registrar leis e preservar mitos.",
      "Reis e faraós legitimavam o poder pela religião e pelos templos.",
      "Comércio e guerra conectaram impérios — e a crise da Idade do Bronze mostrou sua fragilidade.",
    ],
  },
  2: {
    intro: "Gregos, persas e romanos constroem mundos que ligam o Mediterrâneo à Ásia. Filosofia, democracia e direito ganham forma.",
    question: "O que o mundo antigo nos deixou como base do pensamento e da política?",
    conclusion: "Você viu como as civilizações clássicas organizaram cidades, impérios e ideias.",
    takeaways: [
      "A pólis grega criou a democracia e a filosofia racional.",
      "Grandes impérios unificaram povos diversos por estradas, leis e moedas.",
      "Religiões e filosofias da Antiguidade moldam o mundo até hoje.",
    ],
  },
  3: {
    intro: "Após a queda de Roma, a Europa se reorganiza em reinos e feudos, enquanto o Islã, Bizâncio e a Ásia florescem.",
    question: "Como fé, terra e poder se entrelaçaram na Idade Média?",
    conclusion: "Você atravessou mil anos de reinos, igrejas, califados e rotas de comércio.",
    takeaways: [
      "O feudalismo baseou a sociedade em laços de terra e fidelidade.",
      "Igreja e Islã foram centros de saber e poder político.",
      "Cruzadas, peste e comércio prepararam o fim do mundo medieval.",
    ],
  },
  4: {
    intro: "Navegações, Renascimento e Reforma colocam o mundo em movimento: continentes se encontram — e se chocam.",
    question: "O que mudou quando o mundo passou a estar conectado pelos mares?",
    conclusion: "Você acompanhou a expansão europeia, a renovação das artes e a ruptura religiosa.",
    takeaways: [
      "As Grandes Navegações ligaram Europa, África, Ásia e Américas.",
      "A colonização trouxe riqueza para uns e destruição e escravidão para outros.",
      "Renascimento e Reforma redefiniram arte, ciência e fé.",
    ],
  },
  5: {
    intro: "Revoluções políticas e industriais transformam governos, trabalho e cidades; a Europa estende seu domínio sobre o globo.",
    question: "Como liberdade e dominação avançaram lado a lado?",
    conclusion: "Você estudou as revoluções que criaram o mundo moderno e o imperialismo que o dividiu.",
    takeaways: [
      "As revoluções Americana e Francesa difundiram ideias de direitos e soberania popular.",
      "A Revolução Industrial mudou o trabalho, as cidades e a economia.",
      "O imperialismo partilhou África e Ásia, gerando conflitos duradouros.",
    ],
  },
  6: {
    intro: "Guerras mundiais, Guerra Fria e descolonização desenham uma nova ordem — e o mundo globalizado de hoje.",
    question: "Como o século XX moldou o mundo em que vivemos?",
    conclusion: "Você chegou ao presente: das guerras totais à globalização.",
    takeaways: [
      "Duas guerras mundiais redefiniram fronteiras e o equilíbrio de poder.",
      "A Guerra Fria dividiu o planeta entre blocos rivais.",
      "Descolonização e globalização criaram o mundo interligado atual.",
    ],
  },
};
