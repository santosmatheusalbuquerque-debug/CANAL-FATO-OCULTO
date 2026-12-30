# Biblioteca de Animação — Fato Oculto

Esta pasta é a fonte de referência viva para a linguagem visual e o processo de produção das animações do Fato Oculto.

**Direção visual aprovada em 2026-12-30:** personagens cartoon 2D em cenários 3D estilizados. O ambiente tem volume, perspectiva, câmera, luz e profundidade; os personagens preservam aparência de desenho 2D. Assinatura roxo-violeta, rostos simples e expressivos, contorno forte e corpos simplificados.

## Guia de leitura
- BIBLIA-VISUAL.md: identidade e regras visuais.
- REFERENCIAS-EXTERNAS/REFERENCIA-2D-EM-CENARIOS-3D.md: análise dos quatro frames enviados.
- BASE-PERSONAGENS-E-RIGS.md: model sheet, camadas, pivôs, rig e expressões.
- BIBLIOTECA-DE-MOVIMENTOS.md: movimentos reutilizáveis.
- PLANO-DE-EXECUCAO-2D-3D.md: plano prático do primeiro protótipo.
- PERSONAGENS-E-CONTINUIDADE.md: consistência e continuidade.
- DIRECAO-DE-CENA.md: enquadramento, composição, câmera e luz.
- PIPELINE-DE-PRODUCAO.md: etapas de produção e gates de aprovação.
- ARQUITETURA-DE-REPOSITORIO.md: organização futura do repositório.
- CRITERIOS-DE-REVISAO.md: critérios de avaliação.
- REFERENCIAS-EXTERNAS/: análise do Animate e demais referências técnicas.
- INSPIRACOES/: fichas para novas referências.
- PROMPTS/: modelos de prompts.
- DIARIO-DE-EVOLUCAO.md: histórico datado.

## Próxima execução
Criar um personagem original em 2D com model sheet frontal/3/4/perfil, expressões e arte em camadas; montar um cenário 3D pequeno no Blender; testar rig cut-out em planos articulados; produzir uma cena de 8–10 segundos com idle, olhar, virar cabeça, apontar e reação. Avaliar integração, sombras, oclusão, estabilidade do contorno e custo antes de expandir.

## Hipótese técnica
Cut-out 2D em planos articulados (2.5D), com SVG/PNG transparente e pivôs, em um cenário 3D. É a primeira técnica a testar, não uma decisão irreversível. Blender para cenário/câmera/luz; FFmpeg para exportação. Animate é referência de workflow e revisão, não identidade visual nem dependência obrigatória.

## Como incorporar referências
Registrar o que funciona, princípio a aproveitar, o que não copiar, aplicação ao Fato Oculto, teste e status. Só promover uma regra à Bíblia Visual depois de validá-la em cena.

## Limites
- Não copiar personagens, cenas, roteiros, logos, músicas ou assets protegidos.
- Não assumir que uma imagem de referência autoriza seu uso.
- Distinguir inspiração estética de reprodução.
- Priorizar legibilidade, intenção e narrativa, não efeitos por efeitos.


## Padrão mestre aprovado — personagem e cenários
A imagem de storyboard original aprovada em 2026-12-30 é a referência visual principal. O personagem oficial é a figura 2D de cabeça branca redonda, rosto minimalista com olhos semicerrados, sobrancelhas roxo-escuras, contorno violeta grosso, moletom azul vivo com cordões claros, calça azul-marinho e sapatos claros. Os cenários são 3D estilizados, coloridos, arredondados, com perspectiva, profundidade, luz suave e sombras.

Consulte obrigatoriamente antes de gerar novas cenas:
- PERSONAGEM-MESTRE-REDONDO.md
- PADRAO-CENARIOS-3D.md
- PADRAO-DE-STORYBOARD-E-IMAGENS.md
- REGISTRO-REFERENCIA-VISUAL-APROVADA.md

**Regra de continuidade:** manter exatamente o design do personagem e a linguagem dos cenários; variar apenas pose, expressão, ação e ambiente conforme a história. Storyboards devem ser criados do zero para o Fato Oculto, não montados com imagens prontas.
