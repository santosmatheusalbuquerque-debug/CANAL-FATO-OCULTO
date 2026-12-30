# Guia de adoção seletiva do Animate

Repositório: https://github.com/cth9191/animate

## Conceitos/módulos a estudar
- grammar/FORMATS.md: formatos narrativos; adaptar a listas, cronologias, missões e explicações.
- grammar/STORY.md: beats, elemento visual constante, payoff e arco.
- grammar/FRAME.md: checklist universal de quadro.
- new-style.md: medir referências e transformar princípios em kit visual.
- kit/core.js: seed, easing, desenho, câmera e helpers temporais.
- kit/morph.js: transições por morph.
- tools/build.mjs: composição e verificações estáticas.
- tools/tile.mjs, still.mjs, storyboard.mjs: inspeção visual.
- tools/review.mjs e textcheck.mjs: revisão visual e tipográfica.
- tools/compare.mjs e measure/refs.mjs: comparação/medição de referências.
- tools/beats.mjs e voice.mjs: sincronização de música, fala e timeline.
- tools/framehash.mjs: regressão determinística.
- templates/ e styles/*/demo/: estudar padrões estruturais.

## Comandos de referência (não executar sem portar caminhos)
```bash
node tools/build.mjs pieces/my-piece
node tools/tile.mjs pieces/my-piece tile.png 24 48 96
node tools/still.mjs pieces/my-piece 2.5,9,14 frames.png
node tools/storyboard.mjs pieces/my-piece
node tools/export.mjs pieces/my-piece --share --formats 9:16,1:1,16:9
node tools/review.mjs pieces/my-piece
node tools/measure/refs.mjs references/my-look/
node tools/compare.mjs references/my-look/a.png pieces/my-piece 2.5 compare.png
```

## Estratégia
Não copiar todo o repositório para dentro do Fato Oculto como se fosse solução pronta. Criar protótipo isolado, preservar avisos de licença/atribuição, medir dependências, recursos e compatibilidade Windows. Integrar somente módulos que passem nos testes e respeitem a linguagem cartoon 2D narrativa.