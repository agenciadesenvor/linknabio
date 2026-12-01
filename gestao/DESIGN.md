---
name: Desenvor Sistem (site de produto)
colors:
  fundo: "#eef1f6"
  superficie: "#ffffff"
  rebaixo: "#e4e9f1"
  tinta: "#011e40"
  tinta-2: "#3f5573"
  tinta-3: "#4c5e79"
  linha: "rgba(1,30,64,.10)"
  linha-forte: "rgba(1,30,64,.22)"
  acao: "#011e40"
  acao-texto: "#ffffff"
  marca: "#fd4e17"
  marca-texto: "#c2410c"
  ok: "#0f7a5a"
  alerta: "#9a5d00"
  erro: "#c4243f"
  info: "#2a62c4"
  dark-fundo: "#00101f"
  dark-superficie: "#011e40"
  dark-tinta: "#f5f6fa"
  dark-acao: "#fd4e17"
---

# Design System: Desenvor Sistem (site)

Partes 1–5 descrevem o que o código tem hoje (`css/tokens.css`, `css/site.css`,
`index.html`). A Parte 6 traz as regras daqui pra frente: onde o código divergir,
a regra manda. A Parte 7 é a verificação obrigatória.

## 1. Atmosfera

**Mundo: "o relatório de segunda".** A peça mais característica do produto é a
imagem branca do relatório semanal, com caixas de filete laranja no topo. O site
é esse papel: fundo gelo frio com pauta de planilha (uma linha a cada 32px),
folhas brancas com filete laranja de 4px, tinta marinho. A faixa da noite
(semana e rodapé) é onde "os robôs trabalham enquanto a agência dorme".

- **Material:** papel gelo + folhas brancas com filete. Borda de 1px, seca.
- **Luz:** borda nas folhas; sombra só no que flutua (celular, folha do relatório
  do hero, grupo de WhatsApp, friso, cabeçalho rolado).
- **Ação:** marinho (o botão principal do sistema real no tema claro). No escuro
  e na faixa da noite, laranja com texto marinho (como o sistema no escuro).
- **Marca:** laranja `#fd4e17` só no filete, no ponto final dos títulos e no traço
  da sobrelinha. Texto pequeno laranja usa `--marca-texto` (`#c2410c`, 5,2:1).
- **Voz:** só Manrope (a fonte do sistema), para site e produto parecerem um só.

Para quem: dono/sócio de agência de tráfego, no celular entre reuniões,
desconfiado de "mais um sistema".

**Travas:** sem brilho/glow desfocado, sem vidro (`backdrop-filter`), sem
gradiente decorativo, sem painel inteiro laranja, sem contorno colorido em card
para sinalizar estado (regra do sistema real). Nenhum número, cliente ou
depoimento inventado: só os do material oficial (27 telas, 5 integrações, 24 h).

**Temas:** claro é o padrão (como no sistema); escuro segue
`prefers-color-scheme` com tokens próprios; `data-tema="claro"` força o claro.

## 2. Cores e papéis

| Token | Claro | Escuro | Papel |
|---|---|---|---|
| `--fundo` | `#eef1f6` | `#00101f` | a mesa (com pauta) |
| `--superficie` | `#ffffff` | `#011e40` | a folha |
| `--rebaixo` | `#e4e9f1` | `#01162e` | campo, tela de maquete, trilho |
| `--tinta` / `-2` / `-3` | `#011e40` / `#3f5573` / `#4c5e79` | `#f5f6fa` / `#b9c7d9` / `#93a6bf` | texto |
| `--linha` / `-forte` | marinho 10% / 22% | branco 9% / 20% | bordas |
| `--acao` (+ forte, texto) | `#011e40` / `#00101f` / branco | `#fd4e17` / `#ff7a21` / `#00101f` | botão cheio, aba ativa |
| `--marca` / `--marca-texto` | `#fd4e17` / `#c2410c` | `#ff7a21` / `#ff9a5c` | filete, ponto, sobrelinha |
| `--ok` / `--alerta` / `--erro` | `#0f7a5a` / `#9a5d00` / `#c4243f` | `#5ee9a0` / `#ffd166` / `#ff6470` | só estado (SaldoBadge do sistema) |

`.noite` redefine os mesmos papéis no escuro, em qualquer tema (no tema escuro,
um degrau abaixo: `#000a14`). Maquetes do WhatsApp usam `--zap-*` (cores reais do
app) e o corpo do celular `--aparelho` (escuro nos dois temas).

## 3. Tipografia

- **Manrope** variável 400–800, servida localmente (`fonts/manrope-latin.woff2`).
- Títulos 800, tracking −0,03em (h1 −0,04em), entrelinha 1,08, `text-wrap: balance`.
- Escala 1,25 a partir de 16px: 13 · 16 · 20 · 25 · 31 · 39 · 49 · 61 · 76.
- h1 do hero: 31px (360px) → 61px (1440px). h2 de seção: 31 → 49px.
- Rótulo/sobrelinha 13px, 700, maiúsculas, tracking +0,06 a +0,08em.
- Números `tabular-nums` (`.num`).

## 4. Componentes

- **Botão:** pílula 48px (CTA) ou 44px, 800. `btn-acao` (cheio) e `btn-linha`
  (superfície + borda forte). Hover sobe 1px; active `scale(.98)`. Um cheio por área.
- **Campo:** 48px, raio 12px, fundo `--rebaixo`, borda `--linha-forte`, foco
  `--foco` + anel 3px. Rótulo visível em cima (44px de alvo).
- **Folha:** superfície, borda 1px `--linha`, raio 16px, filete `--marca` 4px no topo.
  Nunca folha dentro de folha (a "tela" dentro do bloco é rebaixo, não folha).
- **Selo:** pílula 26px, 13px, fundo `-suave` + texto cheio do estado.
- **Painel de conexões:** linhas `details` com borda superior, 60px, `+` que gira.

## 5. Layout

- Contêiner 74rem, margem 16 → 40px. Base 8px. Grade 12 (7/5, 5/7, 8/4).
- Raios: 12 (controle), 16 (folha), pílula (botão/chip), 40 (aparelho).
- Movimento: 120/200ms de interação, 520ms de entrada, curva `(.2,.8,.2,1)`;
  tudo some com `prefers-reduced-motion`.

## 6. Regras daqui pra frente

### 6.1 Moldura igual em toda seção
Sobrelinha (traço laranja + 13px maiúsculo) + título com ponto final em
`.ponto` + uma linha de apoio. Seção nova segue a moldura.

### 6.2 Miolo diferente em cada seção

| Seção | Estrutura dominante | Por quê |
|---|---|---|
| Hero | pilha deslocada (folha do relatório atrás, celular na frente), 7/5 | mostra as duas entregas do título: o relatório e o aviso no WhatsApp |
| Prova | friso que morde o hero em −112px | prova curta logo depois da promessa; costura hero → página |
| Dor | conversa (grupo do cliente cobrando), 5/7 | a dor é uma conversa que o dono já viveu |
| Semana | agenda vertical na faixa da noite | é literalmente um horário: o que roda e quando |
| Setores | bento de folhas, tráfego 8/12 | tráfego é a dor nº 1; o maior bloco |
| Conexões | painel de controle (estado de cada conexão) | responde "é oficial? é seguro?" como o sistema mostraria |
| Lista | formulário numa folha, 5/7 | a ação final; perguntas ao lado desarmam a última dúvida |
| Rodapé | estado do sistema na faixa da noite | rima com a semana; "robôs funcionando" |

### 6.3 Números
Número grande `tabular-nums` + rótulo pequeno em maiúsculas. Variação ▲/▼ na
cor do estado. Nada de faixa de 4 números iguais.

### 6.4 Cards
Borda 1px nas folhas; sombra só no que flutua. Um bloco cheio na cor de ação por
tela (o CTA).

### 6.5 Imagem e ícones
Sem foto de banco. As "imagens" são telas ilustrativas em HTML, fiéis ao sistema
real, com nomes fictícios ("Telas ilustrativas" no rodapé). Ícone só a seta do
botão. **Emoji só como conteúdo das mensagens do WhatsApp** (é o texto real que os
robôs mandam); nunca como ícone de interface.

### 6.6 Pouco texto
Seção ≤ 110 palavras de texto próprio; hero com uma frase, uma linha, um botão.

### 6.7 Acessibilidade e responsivo
AA nos dois temas; leitura ≥ 15px; 360px sem rolagem lateral; toque ≥ 44px;
foco visível; `prefers-reduced-motion`.

## 7. Rotina de verificação visual

1. `node <skill cara-propria>/scripts/varredura.mjs gestao` → 0 erro.
2. Servir a pasta raiz do projeto e abrir `/gestao/` em 360, 390 e 1440px, claro e escuro.
3. Rodar `scripts/medir-no-navegador.js` da skill: rolagem 0, contraste 0, alvo 0.
4. Olhar os prints com a lista anti-IA da skill. Prints de conferência não vão para o repositório.
