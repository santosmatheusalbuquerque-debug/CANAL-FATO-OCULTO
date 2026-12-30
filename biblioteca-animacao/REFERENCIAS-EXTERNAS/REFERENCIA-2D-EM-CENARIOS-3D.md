# Referência visual — personagens 2D em cenários 3D

Data: 2026-12-30
Origem: quatro frames enviados pelo usuário, retirados de um vídeo de referência do YouTube (TOI). Os frames são referência de linguagem visual e técnica, não autorização para copiar personagens, modelos, cenários ou assets.

## Direção desejada — decisão explícita do usuário
O Fato Oculto deve usar **personagens 2D sobre cenários 3D**, com produção simples e reutilizável. O personagem parece desenho 2D/cartoon, enquanto o ambiente tem volume, perspectiva, iluminação, sombras e profundidade de um cenário 3D.

## O que observamos nos frames
### Personagens
- Cabeças grandes, quase circulares, com rosto muito simples e legível.
- Olhos, sobrancelhas e boca desenhados com poucos traços grossos.
- Contorno externo escuro, com assinatura roxa/azul-violeta.
- Corpo simplificado, membros finos e roupas com blocos de cor.
- Expressões econômicas e personalidade transmitida por inclinação da cabeça, sobrancelha, olhar e boca.
- Personagens mantêm aparência gráfica plana mesmo quando mudam de posição e escala na cena.
- Roupa e acessórios diferenciam personagens sem exigir anatomia complexa.

### Cenários
- Ambientes 3D estilizados, de geometria simples e arredondada.
- Perspectiva real: pista, escola, ônibus, rua, mesa e objetos têm volume e profundidade.
- Cores alegres, luz suave e materiais simples, sem realismo fotográfico excessivo.
- Árvores, prédios e mobiliário usam formas simplificadas, repetíveis e de leitura rápida.
- A profundidade do cenário sustenta planos abertos e close-ups sem precisar redesenhar tudo.

### Integração 2D/3D
- Personagens ficam visualmente planos, mas ocupam posições e escalas coerentes no espaço.
- A câmera 3D pode fazer pan, dolly e mudanças de enquadramento enquanto os personagens permanecem orientados para a câmera.
- Elementos de primeiro plano podem ocultar parte do personagem, como encostos de bancos, mesas ou objetos.
- Sombras de contato e oclusão visual ajudam a integrar personagem e ambiente.
- O personagem pode ser um plano 2D orientado para a câmera (billboard) ou um conjunto de planos articulados; isso deve ser testado.
- O fundo 3D precisa de composição e iluminação próprias, não apenas um cenário genérico atrás do desenho.

## Princípio central para Fato Oculto
**O mundo tem volume; os personagens preservam a linguagem de desenho 2D.** Não converter o personagem em boneco 3D. Não buscar realismo fotográfico. A graça está no contraste intencional entre personagens desenhados e ambientes 3D estilizados.

## Receita visual inicial
- Personagem: arte 2D vetorial/PNG em camadas, contorno grosso roxo-escuro, cores chapadas, sombras internas discretas.
- Cenário: 3D low-poly/cartoon com formas arredondadas, materiais foscos, luz global suave e sombras legíveis.
- Câmera: perspectiva 3D com lente moderada; evitar distorção excessiva.
- Composição: personagem em plano de frente ou 3/4, mantendo rosto legível; permitir oclusão por objetos do cenário.
- Integração: sombra projetada simples, sombra de contato, escala e posição consistentes.
- Movimento: rigs 2D recortados (cut-out) com articulações simples; câmera e cenário animados em 3D.

## O que não copiar
- Não reproduzir personagens, roupas, acessórios, nomes, escola, cenários específicos ou identidade do vídeo original.
- Não reproduzir watermark, interface do YouTube, texto ou elementos da captura.
- Não copiar os modelos de personagens; extrair apenas princípios gerais de linguagem visual e técnica.

## Plano de validação
1. Criar um personagem original com vista frontal e 3/4, três expressões e cinco bocas.
2. Montar um cenário 3D simples (piso, parede, mesa/objeto, luz e câmera).
3. Importar o personagem 2D como plano ou cut-out articulado.
4. Testar idle, olhar, virar cabeça, gesto de braço e caminhada curta.
5. Testar oclusão por um objeto e sombra de contato.
6. Renderizar um plano aberto e um close-up.
7. Comparar legibilidade, integração, custo de produção e estabilidade.
8. Só então escolher a técnica definitiva de rigging.

Status: **direção visual aprovada pelo usuário; técnica de rigging ainda em teste.**
