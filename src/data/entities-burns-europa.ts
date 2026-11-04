import type { Entity, EntityMedia, EntityType, MythCard, NomenclatureCard } from "@/data/entities";

/** Fichas clicáveis e quadros do trecho de Burns sobre a Europa (1900–1945). */
export function BURNS_EUROPA_ENTITIES(): Entity[] {
  const ph = (t: string, caption: string): EntityMedia => ({ url: `https://placehold.co/600x400?text=${encodeURIComponent(t)}`, caption: caption + " Imagem provisória." });
  const p = (id: string, name: string, match: string[], summary: string, facts: string[], media: EntityMedia[], type: EntityType): Entity => ({ id, type, name, match, summary, facts, media });
  return [
    // Primeira Guerra
    p("triplice-entente", "Tríplice Entente", ["Tríplice Entente"], "Bloco de França, Rússia e Grã-Bretanha (1907) que se opôs à Tríplice Aliança na Primeira Guerra.", [], [ph("Entente", "Cartaz russo da Tríplice Entente (1914).")], "government"),
    p("dreadnought", "HMS Dreadnought", ["HMS Dreadnought"], "Encouraçado britânico lançado em 1906, tão revolucionário que deu nome a uma classe inteira de navios.", [], [ph("Dreadnought", "Fotografia do HMS Dreadnought (c. 1906). Museu Imperial da Guerra.")], "event"),
    p("franz-ferdinand", "Francisco Ferdinando", ["Francisco Ferdinando"], "Arquiduque herdeiro da Áustria-Hungria (1863–1914), assassinado em Sarajevo com a esposa, Sofia.", [], [ph("Sarajevo 1914", "O casal em Sarajevo minutos antes do atentado (28/6/1914).")], "person"),
    p("princip", "Gavrilo Princip", ["Gavrilo Princip"], "Estudante sérvio-bósnio (1894–1918) do grupo Jovem Bósnia que matou o arquiduque; morreu de tuberculose na prisão.", [], [ph("Princip", "Fotografia de Gavrilo Princip na prisão (1914).")], "person"),
    p("somme", "Batalha do Somme", ["Somme"], "Ofensiva anglo-francesa (julho–novembro de 1916) com mais de 1 milhão de baixas; estreia dos tanques.", [], [ph("Somme", "Soldados britânicos nas trincheiras do Somme (1916). Museu Imperial da Guerra.")], "event"),
    p("verdun", "Batalha de Verdun", ["Verdun"], "Batalha mais longa da guerra (fevereiro–dezembro de 1916), com cerca de 700 mil baixas francesas e alemãs.", ["'Não passarão!' virou lema da defesa francesa."], [ph("Verdun", "Ossuário de Douaumont, Verdun (França).")], "event"),
    p("galipoli", "Campanha de Galípoli", ["Galípoli"], "Tentativa aliada fracassada (1915–1916) de tomar os Dardanelos; marco da identidade de australianos e neozelandeses (ANZAC).", [], [ph("Galípoli", "Enseada ANZAC, Galípoli (Turquia).")], "event"),
    p("lawrence", "T. E. Lawrence", ["T. E. Lawrence"], "Oficial britânico (1888–1935), o 'Lawrence da Arábia', que atuou na Revolta Árabe contra os otomanos.", [], [ph("Lawrence", "Fotografia de T. E. Lawrence (1919).")], "person"),
    p("lusitania", "Lusitania", ["Lusitania"], "Transatlântico britânico afundado por um submarino alemão em maio de 1915, com 1.198 mortos, 128 deles norte-americanos.", [], [ph("Lusitania", "Cartaz de recrutamento sobre o Lusitania (1915).")], "disaster"),
    p("versalhes", "Tratado de Versalhes", ["Tratado de Versalhes"], "Tratado de paz de 1919 com a Alemanha, que lhe atribuiu a culpa pela guerra e impôs indenizações e perdas territoriais.", [], [ph("Versalhes", "A assinatura na Galeria dos Espelhos, William Orpen (1919). Museu Imperial da Guerra.")], "text"),
    p("liga-nacoes", "Liga das Nações", ["Liga das Nações"], "Organização internacional (1920–1946), sediada em Genebra, criada para manter a paz; os EUA nunca entraram.", [], [ph("Liga das Nações", "Palácio das Nações, Genebra.")], "government"),
    // Gripe e sufrágio
    p("gripe-espanhola", "Gripe espanhola", ["gripe espanhola"], "Pandemia de gripe H1N1 (1918–1920) que infectou cerca de um terço da humanidade.", [], [ph("Gripe 1918", "Hospital de emergência em Camp Funston, Kansas (1918).")], "disaster"),
    p("pankhurst", "Emmeline Pankhurst", ["Emmeline Pankhurst"], "Líder sufragete britânica (1858–1928), fundadora da WSPU; morreu semanas antes da igualdade de voto (1928).", [], [ph("Pankhurst", "Prisão de Emmeline Pankhurst em Londres (1914).")], "person"),
    p("davison", "Emily Davison", ["Emily Davison"], "Sufragete britânica (1872–1913) morta após entrar na pista do Derby de Epsom diante do cavalo do rei.", [], [ph("Davison", "O incidente no Derby de Epsom (4/6/1913).")], "person"),
    p("bertha-lutz", "Bertha Lutz", ["Bertha Lutz"], "Bióloga e líder feminista brasileira (1894–1976) que lutou pelo voto feminino e assinou a Carta da ONU.", [], [ph("Bertha Lutz", "Fotografia de Bertha Lutz (c. 1925).")], "person"),
    // Rússia
    p("nicolau-ii", "Nicolau II", ["Nicolau II"], "Último tsar da Rússia (1894–1917), fuzilado com a família pelos bolcheviques em 1918.", [], [ph("Nicolau II", "Fotografia de Nicolau II e família (1913).")], "person"),
    p("lenin", "Vladimir Lenin", ["Lenin"], "Líder bolchevique (1870–1924) da Revolução de Outubro e fundador do Estado soviético.", [], [ph("Lenin", "Lenin discursando em Moscou (1920).")], "person"),
    p("stalin", "Josef Stalin", ["Stalin"], "Ditador soviético (1878–1953) responsável pela industrialização forçada, pela coletivização e pelo Grande Expurgo.", [], [ph("Stalin", "Fotografia de Stalin (c. 1937).")], "person"),
    p("holodomor", "Holodomor", ["Grande Fome"], "Fome de 1932–1933 na Ucrânia, provocada pela coletivização e pelas requisições de grãos; reconhecida por vários países como genocídio.", [], [ph("Holodomor", "Memorial do Holodomor, Kiev (Ucrânia).")], "disaster"),
    p("gulag", "Gulag", ["Gulag"], "Sistema soviético de campos de trabalho forçado por onde passaram cerca de 18 milhões de pessoas (1930–1953).", [], [ph("Gulag", "Ruínas de um campo do Gulag em Kolyma (Rússia).")], "government"),
    // Totalitarismos
    p("mussolini", "Benito Mussolini", ["Benito Mussolini"], "Fundador do fascismo e ditador da Itália (1922–1943), executado por guerrilheiros em 1945.", [], [ph("Mussolini", "Mussolini na Marcha sobre Roma (1922).")], "person"),
    p("hitler", "Adolf Hitler", ["Adolf Hitler"], "Ditador nazista da Alemanha (1933–1945), responsável pela Segunda Guerra na Europa e pelo Holocausto.", [], [ph("Hitler", "Comício nazista em Nuremberg (1934).")], "person"),
    p("mein-kampf", "Mein Kampf", ["Mein Kampf"], "Livro de Hitler (1925–1926) que expõe seu antissemitismo e o projeto de 'espaço vital' no leste.", [], [ph("Mein Kampf", "Primeira edição de Mein Kampf (1925).")], "text"),
    p("kristallnacht", "Noite dos Cristais", ["Kristallnacht"], "Pogrom de 9–10 de novembro de 1938: centenas de sinagogas queimadas, 7 mil lojas destruídas e 30 mil judeus presos.", [], [ph("Kristallnacht", "Sinagoga incendiada em Siegen (1938).")], "event"),
    p("anschluss", "Anschluss", ["Anschluss"], "Anexação da Áustria pela Alemanha nazista em março de 1938.", [], [ph("Anschluss", "Tropas alemãs entram em Viena (1938).")], "event"),
    p("franco", "Francisco Franco", ["Francisco Franco"], "General (1892–1975) que liderou os nacionalistas na Guerra Civil e governou a Espanha como ditador até morrer.", [], [ph("Franco", "Fotografia de Francisco Franco (c. 1939).")], "person"),
    p("guernica-1937", "Bombardeio de Guernica", ["Guernica"], "Ataque da Legião Condor alemã à cidade basca em 26 de abril de 1937, imortalizado por Picasso.", [], [ph("Guernica", "Ruínas de Guernica (1937).")], "disaster"),
    p("brigadas", "Brigadas Internacionais", ["Brigadas Internacionais"], "Voluntários de dezenas de países que lutaram pela República Espanhola (1936–1938).", [], [ph("Brigadas", "Cartaz das Brigadas Internacionais (1937).")], "party"),
    // Segunda Guerra
    p("dunquerque", "Retirada de Dunquerque", ["Dunquerque"], "Evacuação de 338 mil soldados aliados da França para a Inglaterra (maio–junho de 1940), com ajuda de centenas de barcos civis.", [], [ph("Dunquerque", "Soldados aguardando na praia de Dunquerque (1940).")], "event"),
    p("churchill", "Winston Churchill", ["Winston Churchill"], "Primeiro-ministro britânico (1940–1945 e 1951–1955) que liderou a resistência à Alemanha nazista.", ["Ganhou o Nobel de Literatura em 1953."], [ph("Churchill", "Retrato de Churchill, Yousuf Karsh (1941).")], "person"),
    p("petain", "Philippe Pétain", ["Pétain"], "Marechal francês (1856–1951), herói de Verdun e chefe do regime colaboracionista de Vichy.", [], [ph("Pétain", "Pétain encontra Hitler em Montoire (1940).")], "person"),
    p("stalingrado", "Batalha de Stalingrado", ["Stalingrado"], "Batalha (agosto de 1942 a fevereiro de 1943) que destruiu o 6º Exército alemão e virou a guerra no leste.", [], [ph("Stalingrado", "Ruínas de Stalingrado (1943).")], "event"),
    p("el-alamein", "Batalha de El Alamein", ["El Alamein"], "Vitória britânica no Egito (outubro–novembro de 1942) que encerrou o avanço do Eixo no Norte da África.", [], [ph("El Alamein", "Cemitério de guerra de El Alamein (Egito).")], "event"),
    p("enigma", "Máquina Enigma", ["Enigma"], "Máquina de criptografia alemã cujas mensagens foram decifradas por poloneses e pela equipe de Bletchley Park.", [], [ph("Enigma", "Máquina Enigma de três rotores. Museu de Bletchley Park.")], "event"),
    p("turing", "Alan Turing", ["Alan Turing"], "Matemático britânico (1912–1954), pioneiro da computação, decisivo na quebra da Enigma; perseguido por ser homossexual.", [], [ph("Turing", "Fotografia de Alan Turing (c. 1951).")], "person"),
    p("midway", "Batalha de Midway", ["Midway"], "Vitória naval dos EUA (junho de 1942) que afundou quatro porta-aviões japoneses.", [], [ph("Midway", "Bombardeiros sobre a frota japonesa em Midway (1942).")], "event"),
    p("dia-d", "Dia D", ["Dia D"], "Desembarque aliado na Normandia em 6 de junho de 1944, a maior operação anfíbia da história.", [], [ph("Dia D", "Desembarque na praia de Omaha, Robert Capa (1944).")], "event"),
    p("potsdam", "Conferência de Potsdam", ["Conferência de Potsdam"], "Encontro de Stalin, Truman e Churchill/Attlee (julho–agosto de 1945) que decidiu a ocupação da Alemanha.", [], [ph("Potsdam", "Attlee, Truman e Stalin em Potsdam (1945).")], "event"),
    p("wannsee", "Conferência de Wannsee", ["Wannsee"], "Reunião de altos funcionários nazistas (20/1/1942) que coordenou a 'Solução Final'.", [], [ph("Wannsee", "Casa da Conferência de Wannsee, Berlim (hoje memorial).")], "event"),
    p("auschwitz", "Auschwitz-Birkenau", ["Auschwitz-Birkenau"], "Maior complexo de concentração e extermínio nazista, na Polônia ocupada, onde morreram cerca de 1,1 milhão de pessoas.", [], [ph("Auschwitz", "Portão de Auschwitz-Birkenau. Patrimônio Mundial da UNESCO.")], "disaster"),
  ];
}

export const BURNS_EUROPA_CARDS: Record<string, (MythCard | NomenclatureCard)[]> = {
  "ic-primeira-guerra": [
    { kind: "nomenclature", wrong: "Sarajevo, capital da Sérvia", right: "Sarajevo, capital da Bósnia", why: "Em 1914, a Bósnia pertencia à Áustria-Hungria; a capital da Sérvia era Belgrado." },
  ],
  "ic-gripe-espanhola": [
    { kind: "nomenclature", wrong: "Gripe 'espanhola'", right: "Pandemia de gripe de 1918", why: "A doença não começou na Espanha: o país, neutro e sem censura, apenas noticiou os casos com mais liberdade." },
  ],
  "ic-sufragio-feminino": [
    { kind: "nomenclature", wrong: "Sufragistas e sufragetes são a mesma coisa", right: "Sufragistas (moderadas) × sufragetes (militantes)", why: "Na Grã-Bretanha, 'sufragetes' foi o apelido dado pela imprensa às militantes da WSPU de Pankhurst, distintas das sufragistas de Fawcett." },
  ],
  "ic-segunda-guerra": [
    { kind: "nomenclature", wrong: "Ardenas e Batalha do Bulge", right: "Uma só batalha", why: "'Batalha do Bulge' (do bolsão) é o nome norte-americano da ofensiva alemã nas Ardenas (dezembro de 1944 a janeiro de 1945)." },
    { kind: "myth", myth: "Dunquerque foi uma vitória.", fact: "Foi uma retirada bem-sucedida após uma derrota: o exército britânico se salvou, mas abandonou quase todo o equipamento pesado. O próprio Churchill avisou que 'guerras não se vencem com retiradas'." },
  ],
  "ic-revolucao-russa": [
    { kind: "nomenclature", wrong: "Revolução de Outubro em outubro", right: "7 de novembro de 1917", why: "A Rússia ainda usava o calendário juliano, 13 dias atrasado; o mesmo vale para a 'Revolução de Fevereiro', ocorrida em março." },
  ],
};
