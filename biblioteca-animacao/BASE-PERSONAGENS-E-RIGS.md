# Base de personagens 2D — model sheet, rig e produção

## Objetivo
Criar personagens originais, simples de animar e consistentes, que possam atuar em cenários 3D sem perder aparência de desenho 2D.

## 1. Model sheet obrigatório
Para cada personagem, produzir:
- vista frontal neutra;
- vista 3/4;
- perfil simplificado;
- corpo inteiro frontal e 3/4;
- paleta com cores nomeadas e valores HEX;
- proporções medidas (cabeça, tronco, braços, pernas);
- roupa e acessórios fixos;
- silhueta preta para teste de leitura;
- folha de expressões;
- folha de bocas para fala.

Não aprovar o personagem somente por um retrato. A consistência de corpo inteiro e 3/4 é essencial.

## 2. Construção gráfica
- Cabeça grande e simples, com contorno externo escuro e uniforme.
- Rosto com poucos elementos; sobrancelhas, olhos e boca separados em camadas quando possível.
- Corpo simplificado e roupas em massas de cor.
- Mãos simplificadas, mas com poses claras.
- Contorno com espessura consistente; evitar linha fina que desaparece em vídeo vertical.
- Sombra interna discreta para dar volume sem transformar o desenho em 3D.
- Evitar detalhes pequenos que não sobrevivem à escala de celular.

## 3. Organização das camadas
Estrutura recomendada para personagem recortado:
- head_back / hair_back;
- torso;
- arm_upper_L / arm_lower_L / hand_L;
- arm_upper_R / arm_lower_R / hand_R;
- legs ou lower_body;
- neck (se necessário);
- head / face_base;
- eyes_L / eyes_R;
- brows_L / brows_R;
- mouth;
- hair_front / accessories;
- shadow/contact (gerado no cenário, não pintado na arte principal).

As camadas devem ter pivôs nas articulações e nomes estáveis. Não separar elementos que não precisam se mover independentemente.

## 4. Rig inicial (mínimo viável)
- root: deslocamento geral e escala;
- torso: inclinação/rotação leve;
- head: rotação e inclinação;
- upper_arm_L/R e forearm_L/R;
- hand_L/R;
- hips/legs: apenas quando houver caminhada, corrida ou mudança de pose.
- face controls: olhos abertos/fechados, direção do olhar, sobrancelhas e boca por visemas/poses.

Começar com rig cut-out simples, não com deformação complexa. Usar rotações e translações com pivôs bem posicionados. Evitar esticar ou deformar o contorno de forma que pareça borracha, salvo quando intencional.

## 5. Pacote de expressões
Expressões base:
- neutro/relaxado;
- sorriso discreto;
- alegria;
- surpresa;
- dúvida;
- irritação;
- tristeza;
- medo/tensão;
- cansaço/apatia;
- determinação.

Expressão deve combinar olhos, sobrancelhas, boca e inclinação da cabeça; não depender apenas da boca.

## 6. Pacote de boca para narração
No mínimo:
- closed/rest;
- small_open;
- wide_open;
- round_O;
- teeth/smile;
- FV (lábio-dente);
- MBP (fechamento bilabial).
Não é obrigatório lip-sync fonema a fonema. Para animação limitada, alternar 4–6 formas em sincronização aproximada com sílabas e pausas já é suficiente.

## 7. Regras de continuidade
- Cabeça, olhos e acessórios mantêm proporções e posição entre vistas.
- Não espelhar assimetricamente acessórios que tenham lado específico.
- Manter pivôs e escala consistentes.
- Registrar roupa, paleta e acessórios fixos.
- Separar variações temporárias de design oficial.
- Testar silhueta e leitura em 9:16 a tamanho de celular.

## 8. Entregáveis por personagem
```
characters/<character-id>/
  model-sheet/
    front.png
    three-quarter.png
    profile.png
    expressions.png
    mouth-shapes.png
  layers/
    *.svg ou *.png
  rig/
    rig-spec.md
    pivots.json
  poses/
    idle
    walk
    run
    sit
    point
    wave
  character.json
  CHARACTER-LOG.md
```

## 9. Critério de aprovação
O personagem só entra na biblioteca reutilizável quando:
- é reconhecível em silhueta;
- mantém proporções em frontal e 3/4;
- expressões são legíveis em tela pequena;
- articulações não quebram o desenho;
- consegue executar idle, olhar, gesto e caminhada curta;
- mantém integração convincente com sombra e oclusão do cenário 3D.
