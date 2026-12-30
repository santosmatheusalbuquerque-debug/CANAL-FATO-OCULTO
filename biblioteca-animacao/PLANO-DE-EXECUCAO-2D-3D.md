# Plano de execução — pipeline 2D sobre cenários 3D

## Objetivo do primeiro protótipo
Produzir uma cena curta original que prove a integração entre personagem 2D articulado e cenário 3D estilizado. Não começar com uma história longa.

## Técnica inicial recomendada
**Cut-out 2D em planos dentro de um cenário 3D (2.5D).**
- Desenhar personagem em camadas vetoriais ou PNG transparente.
- Articular camadas com pivôs.
- Colocar o personagem em um plano orientado para a câmera ou usar planos articulados.
- Construir cenário, câmera, iluminação, objetos e sombras no Blender.
- Compor o personagem com o ambiente, testando oclusão por objetos e sombra de contato.
- Renderizar e finalizar com FFmpeg.

Essa é uma hipótese de baixo custo a validar. Se a câmera precisar circular muito ao redor do personagem, testar técnicas de billboard/duplicação de vistas ou personagens 3D estilizados. Não complicar o rig antes de medir o que a cena exige.

## Etapas práticas
### Fase A — personagem base
1. Definir personagem original, proporções e paleta.
2. Criar model sheet frontal e 3/4.
3. Criar arte em camadas com pivôs.
4. Criar rig mínimo.
5. Preparar expressões e bocas.
6. Testar deformações, rotação e leitura em close e plano aberto.

### Fase B — cenário 3D
1. Montar um ambiente pequeno com piso, parede, mesa e três objetos.
2. Criar materiais foscos e cores chapadas.
3. Configurar iluminação suave e sombras.
4. Definir câmera com perspectiva moderada.
5. Criar um objeto de primeiro plano para testar oclusão.
6. Salvar como cenário reutilizável.

### Fase C — integração
1. Inserir personagem no ambiente.
2. Ajustar escala e posição no chão.
3. Configurar sombra de contato.
4. Testar oclusão por objeto.
5. Testar câmera fixa, pan e dolly curto.
6. Verificar se o contorno permanece legível e se o personagem não parece colado artificialmente.

### Fase D — animação de prova
Criar 8–10 segundos com:
- idle sutil;
- olhar para um objeto;
- virar cabeça;
- apontar;
- reação facial;
- pequena pausa final.

### Fase E — avaliação
Avaliar:
- fidelidade ao desenho 2D;
- integração espacial;
- estabilidade do contorno;
- qualidade de sombra e luz;
- facilidade de animar;
- custo/tempo de criação;
- consumo de RAM/CPU e tempo de render;
- possibilidade de reutilizar personagem e cenário.

## Stack a testar
- Blender: cenário 3D, câmera, luz, planos, rig e render.
- SVG/PNG: arte 2D em camadas.
- FFmpeg: montagem e exportação.
- Script Python/Blender: automatizar importação, posicionamento e render quando o protótipo estiver validado.
- Animate: referência para storyboard, beats, inspeção e revisão, não dependência obrigatória.

## Não fazer ainda
- Não modelar dezenas de personagens.
- Não criar sistema de rig genérico completo antes de testar um personagem.
- Não construir editor próprio.
- Não copiar assets do vídeo de referência.
- Não renderizar cenas longas antes de aprovar um plano de prova.

## Definição de pronto
Um personagem original consegue executar idle, olhar, apontar e reagir em um cenário 3D, com câmera e oclusão funcionando, sem perder a leitura 2D.
