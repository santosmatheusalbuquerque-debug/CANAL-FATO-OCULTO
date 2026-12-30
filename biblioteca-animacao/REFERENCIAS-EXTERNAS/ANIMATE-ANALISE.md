# Análise do Animate

Fonte: https://github.com/cth9191/animate
Branch: main | Data: 2026-12-29 | Licença declarada: MIT

## Síntese
Animate é uma skill de animação procedural: desenho em canvas, render determinístico frame a frame por navegador headless e exportação MP4 via FFmpeg. Seu maior valor para Fato Oculto é o pipeline de produção, a separação entre engine e estilos, as ferramentas de revisão e o processo de criação de estilo baseado em referências.

## Capacidades de maior valor
1. Pipeline com aprovações antes do render: intake, checagem da história, testes de look, storyboard, build, revisão, entrega e aprendizado.
2. Estilos como plugins: engine e gramática permanecem comuns; cada estilo fornece seu kit de desenho.
3. Estilos de exemplo: cut paper, crosshatch, risograph, sketchbook, math, pixel e isometric.
4. Criar estilo próprio por referência: medir paleta, linha, textura, movimento e ritmo; comparar quadros lado a lado; aprovar e salvar um kit reutilizável.
5. Storyboard por beats, com quadro-chave, som e transição de saída.
6. Morphs entre formas/objetos para conectar eras, listas, comparações e transformações.
7. Aleatoriedade determinística por seed, adequada a re-render e regressão visual.
8. Ferramentas de tiles, stills, storyboard, contact sheets, comparação e revisão automática de texto/áudio.
9. Música sincronizada a beats e payoff; silêncio antes da virada e pico sonoro no momento certo.
10. Narração sincronizada às palavras faladas, em vez de duração estimada.
11. Formatos 9:16, 1:1, 4:5 e 16:9 com composição específica por formato.
12. Paralelização de cenas depois que o storyboard está aprovado.

## Aplicação ao Fato Oculto
- Adotar os gates do pipeline e o storyboard como contrato antes de animar.
- Separar motor, estilo Fato Oculto, personagens, cenários, ferramentas e peças individuais.
- Criar render determinístico, ferramentas de inspeção de quadros e revisão por métricas.
- Construir ferramenta de medição/comparação de referências para evoluir o desenho sem copiar obras.
- Sincronizar imagem, narração, música e efeitos por timeline.
- Tratar vídeos verticais e horizontais como composições próprias.

## Adaptar, não copiar
Não adotar automaticamente estilos, kits, personagens, paletas ou texturas do Animate. A identidade permanece cartoon 2D narrativo, com assinatura roxa e paleta contextual. A engine futura deve permitir cenas ilustradas, personagens, mapas e objetos concretos, não somente formas abstratas procedurais.

## Arquitetura de repositório sugerida
```
fato-oculto/
  README.md
  docs/ (bíblia, pipeline, arquitetura, revisão, referências)
  engine/ (core, render, timeline, transitions, camera, audio)
  styles/fato-oculto-cartoon/ (STYLE.md, palette.json, kit, samples)
  characters/ (models, rigs, expressions)
  scenes/ (reusable, maps, environments)
  pieces/<video>/ (brief, piece.json, storyboard, src, assets, audio, renders, review, LOG)
  tools/ (build, render, review, compare, validate)
  tests/ (visual, determinism, regression)
```

## Prioridade
P0: processo, documentação, briefs e storyboard.
P1: protótipo de timeline, render determinístico e export FFmpeg.
P2: revisão de continuidade, texto, duração, cortes e regressão.
P3: estilos plugáveis, comparação de referências, mapas de voz/áudio e multi-formato.
P4: paralelização e biblioteca ampla de assets.

## Limitações e cautelas
O Animate é orientado a canvas procedural; não substitui automaticamente rigs vetoriais complexos ou edição tradicional. Requer Node 18+, Playwright/Chromium e FFmpeg; word timing de voz pode usar faster-whisper. Testar consumo de RAM/CPU e Windows antes de adotar módulos pesados. Verificar licença de dependências e direitos de assets individualmente.

## Recomendação
Usar Animate como referência arquitetural e de workflow. Primeiro importar o método de pré-produção e revisão; depois portar seletivamente módulos técnicos testados. Não fazer cópia integral sem auditoria de compatibilidade e licença.