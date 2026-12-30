# Biblioteca inicial de movimentos 2D

## Filosofia
Priorizar animação limitada com intenção, clareza e personalidade. Não movimentar tudo o tempo todo. Usar poses-chave, antecipação, ação, reação, pausa e acomodação.

## Movimentos essenciais por personagem
| ID | Movimento | Uso |
|---|---|---|
| IDLE-01 | respiração/oscilar leve | espera e diálogo |
| IDLE-02 | mudança de peso | dar vida sem exagero |
| EYE-01 | olhar esquerda/direita | atenção e reação |
| EYE-02 | olhar para cima/baixo | pensamento/observação |
| BLINK-01 | piscada natural | pontuação expressiva |
| HEAD-01 | inclinar cabeça | dúvida/curiosidade |
| HEAD-02 | virar cabeça | reagir a algo |
| FACE-01 | sorriso gradual | satisfação |
| FACE-02 | sobrancelha sobe | surpresa |
| ARM-01 | apontar | explicar/indicar |
| ARM-02 | acenar | cumprimento |
| ARM-03 | cruzar braços | defesa/irritação |
| ARM-04 | mão aberta | explicar/apresentar |
| BODY-01 | inclinar tronco | ênfase/escuta |
| WALK-01 | caminhada curta | deslocamento |
| RUN-01 | corrida simples | urgência/ação |
| REACT-01 | susto e recuo | surpresa |
| REACT-02 | impacto e recuperação | ação física |
| SIT-01 | sentar/levantar | interação com cenário |

## Estrutura de cada movimento
Registrar:
- nome/ID;
- pose inicial e final;
- duração;
- antecipação;
- ação principal;
- overshoot/follow-through;
- pausa/hold;
- easing;
- eixo e pivô;
- variações de personalidade;
- restrições para não quebrar o modelo.

## Regras de timing
- Idle discreto e irregular, sem loop mecânico evidente.
- Piscar em momentos de pausa ou transição de pensamento, não em intervalos fixos.
- Ação rápida pode ter antecipação curta e pose final sustentada.
- Gestos devem começar antes da palavra enfatizada e terminar depois dela.
- Cabeça e mãos podem atrasar ligeiramente o movimento do tronco (follow-through).
- Evitar ciclos longos de caminhada se o personagem não sai do lugar; usar passos em loop apenas quando necessário.
- Para cenas de fala, combinar pequenas mudanças de olhar, sobrancelha, cabeça e mãos em vez de mover a boca isoladamente.

## Primeira biblioteca a construir
1. Idle neutro (4–6 segundos com variação sutil).
2. Piscar + olhar lateral.
3. Virar cabeça e reagir.
4. Gesto de apontar.
5. Gesto de explicação com mão aberta.
6. Acenar.
7. Falar com 5–6 bocas.
8. Caminhada curta de 2–3 passos.
9. Corrida curta.
10. Surpresa/recuo.

## Critério de qualidade
Cada animação precisa comunicar uma intenção mesmo sem áudio. Deve funcionar em loop quando for idle, sem salto visível entre último e primeiro frame. Os movimentos devem ser reutilizáveis, mas receber timing e amplitude próprios para cada personagem.
