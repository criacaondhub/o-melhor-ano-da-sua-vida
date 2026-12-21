# Design System — O Melhor Ano da Sua Vida

> Evento de Marcelo Toledo. Fonte da verdade: Manual de Identidade (`kv-o-melhor-ano.pdf`) e a pasta de assets do Drive.
> O símbolo tem 12 linhas, uma por mês, em 4 degraus de 3: cada trimestre é um passo e cada passo pesa mais que o anterior.

Todos os tokens abaixo já estão no `@theme` de `src/index.css`. Use as classes do Tailwind indicadas; não escreva hex soltos nos componentes.

---

## 1. Tokens de Cor

### 1.1 Paleta da marca

| Nome | Hex | Token | Classe (ex.) | Proporção no manual |
|---|---|---|---|---|
| Verde Abismo | `#03140F` | `--color-abismo` | `bg-abismo` | 20% |
| Verde Floresta | `#023A2A` | `--color-floresta` | `bg-floresta` | 50% · principal |
| Esmeralda | `#0B5A3F` | `--color-esmeralda` | `bg-esmeralda` | 15% |
| Menta Glow | `#88EBBE` | `--color-menta` | `text-menta` | 10% · destaque |
| Névoa | `#BCE7DD` | `--color-nevoa` | `bg-nevoa` | apoio · 5% |
| Luz Creme | `#F4E3B0` | `--color-creme` | `bg-creme` | apoio · 5% |
| Dourado Sol | `#D4A84A` | `--color-dourado` | `bg-dourado` | apoio · 5% |
| Marfim | `#F3F1EA` | `--color-marfim` | `text-marfim` | apoio · 5% |

As proporções valem para a página como um todo: predominância de verde escuro, Menta Glow só em destaques, e os tons de apoio (Névoa, Luz Creme, Dourado Sol) só pontualmente.

### 1.2 Tokens de uso (semânticos)

| Token | Cor | Classe | Uso |
|---|---|---|---|
| `--color-background` | Verde Floresta | `bg-background` | fundo padrão da página |
| `--color-text` | Marfim | `text-text` | texto sobre fundo escuro |
| `--color-accent` | Menta Glow | `text-accent` / `bg-accent` | destaques ("da Sua Vida", palavras-chave, rótulos) |
| `--color-surface` | Esmeralda | `bg-surface` | cards e blocos sobre o fundo |
| `--color-text-dark` | Verde Abismo | `text-text-dark` | texto sobre fundo claro |
| `--color-accent-dark` | Esmeralda | `text-accent-dark` | destaque sobre fundo claro |

**Sem token de borda.** O manual não usa bordas; separações são feitas por mudança de fundo/degradê ou pelo pattern de linhas.

Padrão de destaque do manual: a frase em Marfim e o trecho final em Menta Glow (ex.: "Seu próximo ano começa com **uma decisão.**"). Em fundo claro, texto em Verde Abismo e destaque em Esmeralda.

### 1.3 Degradês

Todos verticais (de cima para baixo). Disponíveis como utilitários em `src/index.css`.

| Nome | Classe | Stops | Uso (manual) |
|---|---|---|---|
| Degradê do KV | `bg-gradient-kv` | Abismo 0% → Floresta 45% → Esmeralda 82% → `#2C8E68` 100% | capa / hero (stops exatos do SVG do KV) |
| Degradê Glow | `bg-gradient-glow` | Abismo 0% → Esmeralda 100% | fundo principal das seções |
| Degradê Aurora | `bg-gradient-aurora` | Esmeralda 0% → Névoa 30% → Luz Creme 68% → Dourado Sol 100% | destaques e peças claras |
| Degradê Esmeralda | `bg-gradient-esmeralda` | Floresta 0% → Esmeralda 50% → Menta Glow 100% | botões, barras e o símbolo |

`#2C8E68` só existe como ponta do degradê do KV; não é cor da paleta e não deve ser usado sozinho. Os stops do Glow, Aurora e Esmeralda foram medidos no PDF (o manual não traz os valores).

### 1.4 Textura granulada

Os degradês do KV têm um ruído branco a 6% de opacidade por cima (SVG `feTurbulence`, `fractalNoise`, `baseFrequency 0.9`, `numOctaves 2`). Classe `grain`: aplica essa textura como camada `::after` no elemento (que precisa ter fundo). Use nas seções com degradê.

---

## 2. Tipografia

Definida no LEIA-ME da pasta de tipografia do Drive. Todas com licença SIL OFL (uso comercial liberado). Carregadas do Google Fonts no topo de `src/index.css`.

| Papel | Fonte | Token | Classe | Pesos |
|---|---|---|---|---|
| Logo e títulos | Instrument Sans | `--font-display` | `font-display` | **600 (SemiBold)** nos títulos; 400–700 disponíveis |
| Textos, subtítulos e botões | Inter | `--font-sans` | `font-sans` (padrão do `body`) | 400 texto · 500 subtítulos · 600 botões · 700 ênfase |
| Números grandes (opcional) | Unbounded | `--font-numeric` | `font-numeric` | 300 (Light) |

- O `body` já usa Inter (`--font-sans`). Todo `h1`–`h3` deve receber `font-display font-semibold`.
- Rótulos pequenos em caixa alta com espaçamento largo, como "COM MARCELO TOLEDO" e "12 MESES EM 4 DEGRAUS": Inter, `uppercase`, `tracking-[0.2em]`, tamanho pequeno, em Marfim ou Menta Glow.
- Os arquivos de logo estão com o texto em curvas: não dependem das fontes.

---

## 3. Espaçamentos e Grid

| Token | Mobile | Desktop (`md`, ≥ 768px) | Classe pronta | Equivalente Tailwind |
|---|---|---|---|---|
| Container máximo | 1280px | 1280px | `container-site` | `max-w-site mx-auto` |
| Padding lateral das seções | 24px | 40px | (incluso em `container-site`) | `px-6 md:px-10` |
| Padding vertical das seções | 40px | 80px | `section-y` | `py-10 md:py-20` |
| Gap entre elementos do grid | 20px | 32px | `grid-gap` | `gap-5 md:gap-8` |

Estrutura padrão de uma seção:

```tsx
<section className="section-y bg-gradient-glow grain">
  <div className="container-site">
    <div className="grid grid-gap md:grid-cols-2">…</div>
  </div>
</section>
```

---

## 4. Imagens e elementos gráficos

Todos os arquivos vieram da pasta do Drive e estão em `public/assets/`, com os nomes originais. São SVG: use com `<img src="/assets/...">` (ou como `background-image` no caso dos patterns). Fotos e imagens de composição de seção **ainda não foram definidas**: entram na construção, conforme as seções.

### 4.1 Logo — `public/assets/logo/`

| Arquivo | Uso |
|---|---|
| `logo-horizontal_negativa.svg` | **padrão**: header e rodapé sobre fundo escuro (Marfim + Menta Glow) |
| `logo-horizontal_positiva.svg` | sobre fundo claro (Marfim/Névoa) |
| `logo-horizontal_sobre-degrade-claro.svg` | sobre o Degradê Aurora |
| `logo-horizontal_mono-branca.svg` | uma cor, sobre foto ou fundo escuro carregado |
| `logo-horizontal_mono-floresta.svg` | uma cor, sobre fundo claro |
| `logo-vertical_*.svg` | mesmas 5 variações, versão empilhada (símbolo em cima), para hero centralizado ou mobile |

Proporções: horizontal 1007 × 241 (≈ 4,2:1); vertical 640 × 642 (≈ 1:1).

### 4.2 Símbolo — `public/assets/simbolo/`

| Arquivo | Uso |
|---|---|
| `simbolo_principal-degrade-negativo.svg` | versão principal (degradê de verdes) sobre fundo escuro |
| `simbolo_principal-degrade-positivo.svg` | versão principal sobre fundo claro |
| `simbolo_cor-unica-{menta,floresta,branca}.svg` | uma cor |
| `simbolo_reduzida-{menta,floresta,branca}.svg` | versão reduzida (barras em degraus, 232 × 224): favicon, ícones e tamanhos pequenos |

### 4.3 Pattern de linhas — `public/assets/pattern/`

As linhas verticais que sobem do rodapé das peças do KV.

| Arquivo | Uso |
|---|---|
| `linhas-tela-cheia_escuro_1920x1080.svg` | fundo completo (já com o Degradê do KV e o granulado) |
| `faixa-linhas_escuro_1920x600.svg` | faixa com fundo degradê escuro, para a base do hero ou entre seções |
| `faixa-linhas_claro_1920x600.svg` | faixa com fundo claro |
| `linhas-tela-cheia_1920x1080_{floresta,esmeralda,menta,branco}.svg` | só as linhas, fundo transparente, para sobrepor a qualquer fundo |
| `faixa-linhas_1920x600_{floresta,esmeralda,menta,branco}.svg` | faixa só com as linhas, fundo transparente |

No KV, o pattern fica ancorado na base da seção (`bg-bottom`, `bg-no-repeat`, largura total), em opacidade baixa, atrás do conteúdo.

### 4.4 2027 em linhas — `public/assets/2027/`

O número 2027 formado pelas linhas do símbolo.

| Arquivo | Proporção |
|---|---|
| `2027-em-linha_{degrade,menta}.svg` | 2400 × 776 (horizontal) |
| `2027-empilhado_{degrade,menta}.svg` | 1188 × 1120 ("20" sobre "27") |
| `2027-empilhado-com-linhas-de-fundo_{degrade,menta}.svg` | 1188 × 1120, com linhas de fundo (como no pôster) |

### 4.5 Key Visual — `public/assets/kv/`

`kv-16x9.svg` (1920 × 1080), `kv-4x5.svg` (1080 × 1350), `kv-9x16.svg` (1080 × 1920): KV completo (fundo, símbolo, logo e pattern). Serve de referência de composição do hero e de imagem de compartilhamento (OG) depois de exportado em PNG.

### 4.6 Imagens de composição das seções

Definidas na construção (Agente 2). Fotos em `public/assets/fotos/` (WebP), prints de matérias em `public/assets/noticias/`.

| Arquivo | Seção | Tratamento |
|---|---|---|
| `fotos/marcelo-hero.webp` | Hero (direita no desktop, entre logo e título no celular) | recorte com fundo transparente (1283×1600) + `photo-fade` (máscara para baixo e para o lado do texto). Sem moldura nem mesclagem |
| `fotos/marcelo-banheira.webp` | Trio do alcance (centro) e Bio | `grayscale`; na Bio, máscara para baixo |
| `fotos/marcelo-camisa.webp`, `fotos/marcelo-sacos-gelo.webp` | Trio do alcance (esquerda e direita) | cor original |
| `fotos/xadrez.webp` | Mecanismo | 1920×1080 já espelhada (transparente à direita), largura toda da seção no desktop, sobre fundo profundo (#020e0a), sem mesclagem |
| `noticias/{metas,prosperidade,saude}-1..4.webp` | Números | recortes com giro de ±1,5–2,5° e sombra `0 18px 40px -14px rgba(0,0,0,.7)` |

