---
name: Desenvor Sistem (site de produto)
colors:
  fundo: "#ffeee3"
  superficie: "#ffffff"
  rebaixo: "#fff1e8"
  tinta: "#011e40"
  tinta-2: "#3d4a63"
  tinta-3: "#5b6275"
  tinta-quente: "#ef4a14"
  linha: "rgba(70,45,20,.10)"
  linha-forte: "rgba(70,45,20,.22)"
  acao: "#011e40"
  acao-texto: "#ffffff"
  marca: "#fd4e17"
  marca-texto: "#c2410c"
  ok: "#0f7a5a"
  alerta: "#9a5d00"
  erro: "#c4243f"
  dark-fundo: "#00101f"
  dark-superficie: "#011e40"
  dark-tinta: "#f5f6fa"
  dark-acao: "#fd4e17"
---

# Design System: Desenvor Sistem (site)

Partes 1–5 descrevem o que o código tem hoje (`css/tokens.css`, `css/site.css`,
`index.html`). A Parte 6 traz as regras daqui pra frente. A Parte 7 é a
verificação obrigatória.

## 0. Referência estudada (2026-12-01)

| Site | O que peguei | O que evitei |
|---|---|---|
| hostcel.com.br (desktop e celular) | papel quente; título enorme centralizado em dois tempos (1ª parte em laranja, 2ª cheia); fonte geométrica no título + mono nos rótulos; chips em mono com "↳" no topo; ícone da marca "flutuando" dentro do título; dois botões + pílula de prova; produto subindo sobre mosaico de quadradinhos; cards brancos que mostram um pedaço de tela; dúvidas em cards empilhados | degradê dentro do título (virou cor sólida apagada); "+ de 500 provedores" (não temos número igual: a pílula diz o que é verdade); texto, logos e layout idênticos |

**O que virou regra:** título de seção em dois tempos com o ponto final laranja;
rótulos em JetBrains Mono; folhas brancas com sombra quente, sem borda; o
mosaico aparece uma vez por página, atrás do produto; tudo centralizado, exceto
a dor (conversa ao lado do texto).

## 1. Atmosfera

**Mundo: "papel quente de fim de tarde".** Papel laranja-claro (`#ffeee3`, pedido do dono em 2026-12-01: "troque o fundo bege"), luz quente
nos cantos do topo, folhas brancas com sombra macia e quente, tinta marinho da
Desenvor. Assinatura: mosaico de quadradinhos laranja atrás do celular do hero.

- **Luz:** sombra macia quente nas folhas, sem borda. Sombra mais alta só no que flutua.
- **Ação:** marinho (botão principal do sistema no claro); laranja no escuro.
- **Marca:** laranja no ponto final dos títulos, no mosaico e nos detalhes. Texto
  pequeno laranja usa `--marca-texto`.
- **Voz:** Outfit 600 nos títulos (geométrica, enorme, −0,045em), Manrope no
  texto (a fonte do sistema), JetBrains Mono nos rótulos e horários.

**Travas:** sem degradê no texto, sem vidro, sem brilho neon, sem número,
cliente, avatar ou depoimento inventado (só 27 telas, 5 integrações, 24 h).
Sem contorno colorido em card para marcar estado (regra do sistema real).

**Temas:** o site é **sempre claro** (`data-tema="claro"` no `<html>`, pedido do dono
em 2026-12-01). Os tokens do escuro continuam em `tokens.css`: tirar o atributo
volta a seguir o tema do aparelho. Rodapé usa `.noite`.

## 2. Cores e papéis

| Token | Claro | Escuro | Papel |
|---|---|---|---|
| `--fundo` | `#ffeee3` | `#00101f` | o papel |
| `--superficie` | `#ffffff` | `#011e40` | a folha |
| `--rebaixo` | `#fff1e8` | `#01162e` | campo, tela de maquete |
| `--tinta` / `-2` / `-3` | `#011e40` / `#3d4a63` / `#5b6275` | `#f5f6fa` / `#b9c7d9` / `#93a6bf` | texto |
| `--tinta-quente` | `#ef4a14` | `#ff7a21` | 1ª parte dos títulos, em laranja (só texto grande) |
| `--acao` | `#011e40` (texto branco) | `#fd4e17` (texto marinho) | botão cheio, aba ativa |
| `--marca` / `--marca-texto` | `#fd4e17` / `#c2410c` | `#ff7a21` / `#ff9a5c` | ponto, mosaico, rótulo laranja |
| `--ok` / `--alerta` / `--erro` | `#0f7a5a` / `#9a5d00` / `#c4243f` | `#5ee9a0` / `#ffd166` / `#ff6470` | só estado |

Maquetes do WhatsApp usam `--zap-*` (cores reais do app); celular `--aparelho`.

## 3. Tipografia

- **Outfit** 400–700 (`--font-display`): h1 39 → 95px, h2 39 → 76px, peso 600,
  tracking −0,045 a −0,05em, entrelinha ~1.
- **Manrope** 400–800 (`--font`): corpo 16px, apoio 17–19px.
- **JetBrains Mono** 400–600 (`--font-mono`): rótulos 13px maiúsculos +0,06em,
  chips, horários da agenda, status do rodapé.
- Todas servidas de `fonts/`. Números `tabular-nums`.

## 4. Componentes

- **Botão:** pílula 52px (CTA) / 44px, Outfit 600. `btn-acao` e `btn-linha`.
- **Folha:** branca, raio 22px, `--sombra`; sem borda. Nunca folha dentro de folha.
- **Campo:** 52px, raio 12px, fundo `--rebaixo`, borda `--linha-forte`, foco anel 3px.
- **Selo:** pílula 26px, fundo `-suave` + texto do estado.
- **Dúvida:** card branco 16px de raio, seta que gira.
- **Tile da marca:** quadrado escuro com o logo, girado −8°, dentro do título.

## 5. Layout

- Contêiner 74rem; títulos de seção até 68rem; margem 16 → 40px; base 8px.
- Espaço entre seções 80 → 144px; o friso sobe −72px sobre o palco do hero.
- Movimento: 120/200ms interação, 520ms entrada, curva `(.2,.8,.2,1)`, tudo some
  com `prefers-reduced-motion`. O mosaico aparece uma vez e fica parado.

## 6. Regras daqui pra frente

### 6.1 Moldura de seção
Rótulo mono → título em dois tempos (`.quente` + tinta cheia + `.ponto`) → uma
linha de apoio. Centralizado (a dor é a única exceção, 6/6 com a conversa).

### 6.2 Miolo diferente em cada seção

| Seção | Estrutura dominante | Por quê |
|---|---|---|
| Hero | produto sobre o mosaico: celular no centro, relatório e saldo dos lados | mostra as duas entregas do título |
| Prova | friso que sobe sobre o palco | prova curta logo depois da promessa |
| Dor | conversa (grupo do cliente), 6/6 | a dor é uma conversa que o dono já viveu |
| Semana | agenda numa folha (horário em mono à esquerda) | é literalmente um horário |
| Recursos | bento de folhas, tráfego 8/12 | tráfego é a dor nº 1 |
| Segurança | painel de conexões 7/12 + passos numerados 5/12 | responde "é oficial?" como o sistema mostraria |
| Dúvidas | cards empilhados | desarma a última dúvida antes da ação |
| Lista | formulário numa folha centralizada | a ação final |
| Rodapé | estado do sistema (`.noite`) | "robôs funcionando" |

### 6.3 Imagem e ícones
Telas ilustrativas em HTML, fiéis ao sistema, nomes fictícios ("Telas
ilustrativas" no rodapé). **Emoji só como conteúdo das mensagens do WhatsApp**
(texto real dos robôs), nunca como ícone.

### 6.4 Acessibilidade
AA nos dois temas; leitura ≥ 15px; 360px sem rolagem lateral; toque ≥ 44px;
CTA na primeira dobra a 360×640.

## 7. Rotina de verificação visual

1. `node <skill cara-propria>/scripts/varredura.mjs gestao` → 0 erro.
2. Servir a raiz do projeto e abrir `/gestao/` em 360, 390 e 1440px, claro e escuro.
3. Rodar `scripts/medir-no-navegador.js`: rolagem 0, contraste 0, alvo 0.
4. Olhar os prints com a lista anti-IA. Prints não vão para o repositório.
