# Composição: Desenvor Gestão

Tokens: `medidas/tokens.css` (b2b · medio) · Grade: 12 colunas / 4 no celular · Base 8px.
Metáfora: **o sistema fala com você no WhatsApp** (card = balão com hora; número = selo; passo a passo = linha do tempo da semana).

## 1. Hero: produto emergindo (pódio)
- Eixo: centro. Frase-pôster em cima, celular subindo do fundo do painel, relatório (esq.) e saldo (dir.) mais baixos, ligados por fios tracejados ao CTA.
- Pesos: 1 = h1 (61px = degrau 6, branco 15:1 sobre #00101f); 2 = CTA laranja (único bloco laranja da dobra, 48px de altura); 3 = celular.
- Celular: 360px → pílula, h1 em 3 linhas (28px, cálculo do medidas.md), apoio, CTA com base em 433px (< 640), celular abaixo.
- Rota: h1 → apoio → CTA → os fios descem do CTA até as peças (o produto "responde" ao clique).
- Movimento: as 3 mensagens chegam uma a uma (520ms, 900ms de intervalo), uma vez. Mostra causa e efeito.

## Costura 1 → 2: continuação de cor + pergunta
O celular sai pela borda de baixo do hero (margin-bottom −96px, cortado pelo painel) e o painel claro começa com "Segunda-feira, 9h".

## 2. Dor: conversa
- 7/5 no desktop: texto à esquerda (exceção permitida: texto + visual à direita), grupo de WhatsApp do cliente à direita, girado 1,5°.
- Peso 1: o título "Hoje, quem avisa que a campanha parou é o cliente."

## Costura 2 → 3: pergunta-ponte + fio condutor
"E se o sistema avisasse antes do cliente?" + traço laranja de 48px que desce e vira o trilho da linha do tempo.

## 3. A semana: linha do tempo vertical
- Centro. Trilho laranja contínuo, marcos de horário em pílula, cada marco é um balão (cauda embaixo à esquerda).
- CTA secundário no fim ("Quero isso na minha agência"): CTA a cada ~1,5 tela.

## Costura 3 → 4: troca de clima escuro → claro (ritmo claro/escuro), cabeçalho dividido.

## 4. Pilares: bento com hierarquia
- Tráfego é o maior (2×2): é a dor nº 1 do público. Carteira e Criativo 1×1, Equipe 3×1.
- Cada card mostra um pedaço de tela real (ranking, kanban do onboarding, esteira de vídeos, robô de comandos), título e uma linha centralizados.

## Costura 4 → 5: escuro com luz laranja vinda do núcleo da órbita.

## 5. Oficial e seguro: órbita
- 5/7: órbita (logo no núcleo, 5 integrações em volta) à esquerda, título + 3 garantias à direita.

## Costura 5 → 6: sobreposição de cor (painel laranja), uma vez por página.

## 6. Prova: declaração + número gigante
- Texto marinho sobre laranja (5,5:1). 27 / 5 / 24 h, separados por linhas verticais finas. Nenhum número inventado (todos do PDF).

## 7. Lista de espera: chamada final
- 6/6: formulário (3 campos, 1 opcional) à esquerda, perguntas à direita. Botão diz o que acontece.

## Cabeçalho
Flutuante em pílula, transparente sobre o hero, sólido depois de 24px, some ao descer e volta ao subir (devolve tela no celular). Mostra marca + "Entrar na lista" (CTA fora de qualquer menu). Sem menu: página única, cada link seria uma saída.

## Rodapé: o "estado do sistema"
Pílula verde "Robôs funcionando · próximo relatório seg, dd/mm · 08:00" (calculado), marca, 2 links, legal "Telas ilustrativas".
No celular, barra fixa "Entrar na lista de espera" aparece depois do hero e some quando o formulário está na tela.

## Efeitos
Nenhum canvas. Peças visuais: celular em 3D CSS (perspective no palco), SVG dos fios, SVG da órbita. Travas: só transform/opacity, animação única, desligada com reduced-motion.
