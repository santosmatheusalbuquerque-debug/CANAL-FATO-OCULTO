# Arquitetura proposta para o repositório Fato Oculto

## Princípio
Separar conteúdo, identidade visual, motor e ferramentas. O projeto de cada vídeo não deve conter cópias divergentes do motor.

## Camadas
- **docs/**: regras, pipeline, decisões e referências.
- **engine/**: timeline, câmera, render, morphs, transições e áudio.
- **styles/**: kits visuais que implementam uma interface comum.
- **characters/**: folhas de modelo, poses, expressões e rigs.
- **scenes/**: cenários e elementos reutilizáveis, com metadados.
- **pieces/**: projetos individuais de vídeo.
- **tools/**: build, export, revisão e comparação.
- **tests/**: determinismo, regressão visual e validação.

## Contratos sugeridos
### Style kit
Cada estilo deve declarar:
- nome e versão;
- paleta e semântica das cores;
- espessuras de contorno;
- textura e sombreamento;
- funções de desenho de formas, personagens e fundos;
- política de movimento (ex.: desenho em 1s ou 2s);
- checklist de quadro;
- amostra visual e peça demo.

### Piece
Cada vídeo deve declarar em `piece.json`:
- id, título, duração, fps e resolução;
- formatos de saída;
- style id e versão;
- seed;
- cenas e ordem;
- assets locais autorizados;
- áudio e voz;
- parâmetros de renderização.

### Scene
Cada cena deve declarar:
- intervalo temporal;
- beat narrativo;
- personagens e objetos;
- câmera;
- ações e keyframes;
- transição de entrada e saída;
- narração e cues sonoros;
- restrições de continuidade.

## Determinismo
- Toda variação aleatória deve depender de seed explícita.
- Nenhuma cena deve depender de relógio do sistema ou estado global não inicializado.
- Para uma mesma versão de motor, estilo, peça e seed, o frame deve ser reproduzível.
- Mudança do kit deve rodar teste de regressão visual nas peças de referência.

## Arquivos de cada vídeo
- `brief.md`: objetivo e roteiro.
- `piece.json`: metadados de execução.
- `storyboard/`: painéis aprovados.
- `src/`: cenas e timeline.
- `assets/`: apenas arquivos autorizados.
- `audio/`: voz/música e mapa de beats.
- `renders/`: saída gerada, fora do versionamento se grande.
- `review/`: relatório e contact sheets.
- `LOG.md`: decisões e iterações.
