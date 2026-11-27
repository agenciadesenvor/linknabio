# Chicotada · 99.6/100

`http://localhost:8771/` · público `b2b` · aparelho `medio`

## Portões medidos: 69.6/70

| Portão | Nota | Medida |
|---|---|---|
| ✓ `cta-360` | 8/8 | a.btn.btn-principal "Entrar na lista de espera" (data-cta=principal) · topo 385px, base 433px, dobra 640px |
| ✓ `cta-desktop` | 2/2 | a.btn.btn-principal "Entrar na lista de espera" · base 491px, dobra 900px |
| ✓ `sem-rolagem-lateral` | 3/3 | nenhuma |
| ✓ `contraste` | 7/7 | 445/448 textos passam em 4.5:1 (texto grande: 3:1) · sobre imagem (conferir no print): 8 |
| ✓ `alvos` | 4/4 | 36/36 alvos no celular com ≥ 44px |
| ✓ `fonte` | 4/4 | 74/74 blocos de leitura com ≥ 16px · 0 textos abaixo de 13px |
| ✓ `lcp` | 5/5 | LCP 0.86 s no perfil lento (360px, CPU 4×, 4G ruim) · elemento: h1#hero-titulo |
| ✓ `cls` | 2/2 | CLS 0.000 |
| ✓ `peso` | 3/3 | 42 KB transferidos (orçamento 1200 KB) · JS 2 KB (orçamento 250 KB) |
| ✓ `seo` | 4/4 | ✓ lang="pt-BR" · ✓ title com 54 caracteres · ✓ description com 139 caracteres · ✓ 1 h1 · ✓ og:image ok, viewport ok |
| ✓ `movimento` | 2/2 | nada infinito com prefers-reduced-motion |
| ✓ `atmosfera` | 6/6 | 8/8 capítulos com camada visual (gradiente, luz, textura, foto) |
| ✓ `visual` | 5/5 | 0 fotos/vídeos + 3 efeitos (canvas, 3D, SVG) · tem visual na primeira tela · mínimo: 3 peças visuais, 1 na dobra |
| ✓ `tipografia` | 3/3 | h1 em "Manrope" (carregada) · 61px a 1440 (mín. 56) · letter-spacing -0.04em (≤ −0,01) · entrelinha 1.06 (≤ 1,12) |
| ✓ `profundidade` | 5/5 | 37 elementos com sombra em camadas (mín. 3) · CTA com relevo |
| ✓ `eixo` | 4/4 | 13/13 cards e botões centralizados (ou à direita com texto à esquerda) · 10 cards · conteúdo dos cards centralizado |
| ✗ `enxuto` | 2.6/3 | 5/7 capítulos dentro do orçamento (hero ≤ 35, seção ≤ 110 palavras) · jargão: nenhum |

### Onde corrigir

**contraste**
- span "Roda todo dia dentro da Desenvor, com o ": 4.05:1 (mín. 4.5)
- span "Roda todo dia dentro da Desenvor, com o ": 4.05:1 (mín. 4.5)

**enxuto**
- section.painel.hero "LISTA DE ESPERA ABERTA O relatório sai s": 90 palavras (limite 35)
- section.painel.claro "Uma ficha de cliente alimenta tudo. O ca": 151 palavras (limite 110)

## Rubrica: 30/30

| Item | Nota | Evidência |
|---|---|---|
| `nivel` | 6/6 | 1440-dobra.png: h1 Manrope 800 61px −0,04em em duas cores; hero 'produto emergindo' com pódio (celular + relatório + saldo) ligado por fios; painéis arredondados recuados 12px; cards do bento mostram telas (ranking, kanban, esteira, robô); pílula, grade de pontos, linhas finas. Sem fotos (software), então 'mesmo ensaio' vale pelas telas no mesmo sistema de cor do produto. |
| `hero-frase` | 4/4 | h1 'O relatório sai sozinho. O saldo avisa antes de acabar.' 10 palavras, 3 linhas a 360px (360-dobra.png); específica de agência de tráfego (saldo da conta de anúncio); concreta; fala do resultado do dono; sem jargão. |
| `roteiro` | 3/3 | 7 capítulos com função única (fisgar, dor, virada, explicar, objeção, prova, chamar) — ficha.md; CTA no hero, no fim da semana, no cabeçalho, barra fixa no celular depois do hero e no formulário. |
| `metafora` | 4/4 | Metáfora 'o sistema fala com você no WhatsApp' (ficha.md): .msg e .marco são balões com hora; trilho da semana; bento com hierarquia (Tráfego 2×2) e órbita; nenhum passo 1-2-3 em fila de ícones. |
| `composicao` | 3/3 | composicao.md com eixo, colunas e peso por capítulo; um peso 1 por dobra (h1); medidas do tokens.css (escala 16×1,25^n, espaço base 8). |
| `costuras` | 3/3 | composicao.md: celular atravessa a borda do hero, pergunta-ponte + traço que vira trilho, ritmo claro/escuro com luz; cabeçalho que some/volta justificado; rodapé como 'estado do sistema'. Nenhuma linha de 1px. |
| `copy` | 2/2 | Jargão: nenhum (portão enxuto). Botões: 'Entrar na lista de espera', 'Quero isso na minha agência'. Números só do PDF (27 telas, 5 integrações, 24 h); nenhum depoimento ou cliente inventado; telas marcadas como ilustrativas. |
| `publico` | 2/2 | b2b: corpo 16px, mínimo 13px (0 abaixo), contraste 4,5:1 (portão 7/7), alvos 44px (36/36), formulário com rótulo visível, teclado tel, autocomplete, erro escrito ao lado. |
| `imagem` | 3/3 | Peças: celular 3D CSS, SVG dos fios, SVG da órbita, telas do bento; todas provam o produto funcionando; aria-hidden nas decorativas; prompts.md explica por que não há foto; animação só transform/opacity, uma vez, desligada com reduced-motion. |

## Avisos (não pontuam, mas pesam na rubrica)
- CTA visível em só 6 de 13 telas de rolagem a 360px: repita o CTA a cada ~1,5 tela ou use barra fixa

## Prints

- 360px: `360-dobra.png`, `360-inteira.png`
- 390px: `390-dobra.png`, `390-inteira.png`
- 1440px: `1440-dobra.png`, `1440-inteira.png`

**99.6/100. Continua chicoteando:** corrija primeiro o portão de maior peso que falhou.
