<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Decisões do projeto

- **Identidade visual**: estética de revista de quadrinhos editoriais retrô (tipo "Mundo Estranho"). Fundos escuros verde-oliva/cinza-chumbo, destaques amarelo-mostarda (`--mustard`), vermelho vivo (`--vivid-red`) e azul-cobalto (`--cobalt`), tinta preta (`--ink`) em bordas grossas e sombras duras. Títulos em caixa alta com `headline` (fonte Anton); corpo em Barlow; rótulos em Barlow Condensed/IBM Plex Mono. Utilitários em `src/styles.css`: `panel`, `panel-paper`, `btn-comic`, `halftone`, `ribbon`, `headline`, `holo`. Imagens de fundo são ilustrações HQ (inking, cel-shading, halftone). Por quê: escolha explícita da usuária; qualquer tela nova deve seguir esses tokens, nunca cores hardcoded.
- **Leitura contínua**: toda a história vive em `src/routes/index.tsx` como uma página única com âncoras `#cap-N`, `#<tema>`, `#cap-N-fim`. A linha do tempo do rodapé e o menu Capítulos rolam até âncoras; não recriar rotas por capítulo.
- **Estudos por capítulo**: dados em `src/data/chapter0.ts`, `chapter-antiga.ts`, `chapter-media.ts`, `chapter-moderna.ts`, `chapter-contemporanea.ts` e `chapter-brasil.ts` (tipo `StudyTopic` de `src/data/chapter-types.ts`, fontes próprias por capítulo). Conteúdo educacional em português do Brasil.
