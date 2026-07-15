# Especificação de Motion Design — Rejouice

Este documento registra os parâmetros de física, tempo e curvas de interpolação utilizados para reproduzir fielmente os comportamentos visuais e dinâmicos do Rejouice.com.

---

## 1. Interpolações e Física de Dampening

Toda a suavização física do cursor customizado e dos elementos seguindo o mouse utiliza uma aproximação de amortecimento independente de taxa de quadros (Frame-rate Independent Dampening):

$$x_{t} = x_{t-1} + (x_{target} - x_{t-1}) \times (1 - e^{-\lambda \times dt})$$

*   **Coeficiente de amortecimento ($\lambda$):** `8.0` (garante um arraste orgânico, sem oscilações abruptas).
*   **dt:** Diferença de tempo calculada a cada quadro (em segundos).

---

## 2. Linha do Tempo do Preloader (Carregamento)

*   **Animação do Texto:**
    *   **Estrutura:** `.content-title .word`
    *   **Stagger:** `0.2s` de intervalo entre o surgimento das palavras.
    *   **Duração:** `1.6s` por palavra.
    *   **Curva de Transição:** `expo.out` (rápido no início, desacelerando suavemente).
*   **Animação de Saída do Bloco Loader:**
    *   **Trigger:** Dispara automaticamente na carga (timeline em `1.4s`).
    *   **Ação:** O painel `.preloader` desliza para baixo (`yPercent: 100`), enquanto o título sobe contrabalanceando na direção oposta para simular uma transição limpa.
    *   **Scroll:** O motor Lenis é desbloqueado e reativado em `1.9s` na timeline.

---

## 3. Parallax e ScrollTriggers da Seção Hero

*   **Revelação do Logo Principal:**
    *   **Target:** Caminhos SVG com classe `.letter` no hero logo.
    *   **Valores:** `yPercent` de `-110` para `0` no carregamento.
    *   **Duração:** `2.3s`
    *   **Stagger:** `0.3s` de atraso cumulativo com origem no fim do vetor (anima da direita para a esquerda).
*   **Parallax Scroll do Logo:**
    *   **Trigger:** Rola dentro de `.hero` (início: `top top`, fim: `bottom top`).
    *   **Offset:** Desloca no eixo Y vertical em velocidade reduzida de `50%` (`y: heroHeight * 0.5`) com scrub ativo (`scrub: true`).
*   **Parallax do Vídeo Showreel:**
    *   **Target:** Vídeo em `#home-reel video`.
    *   **Ação:** Move-se verticalmente dentro de sua máscara recortada de `yPercent: -30` para `30` (com scrub linear `scrub: true`).

---

## 4. Overlay de Zoom do Showreel (Tela Cheia)

*   **Entrada (Abertura):**
    *   **Clip-Path:** Escala de `inset(50%)` (centro concentrado) para `inset(0%)` (tela cheia).
    *   **Rotação:** Rotaciona o container de `-30deg` para `0deg` enquanto o vídeo interno neutraliza rotacionando de `30deg` para `0deg` (compensação de horizonte).
    *   **Duração:** `1.8s`
    *   **Easing:** `expo.inOut` (curva senoidal altamente estilizada).
*   **Saída (Fechamento):**
    *   Faz o reverso exato dos valores acima com duração de `1.2s`.

---

## 5. Mouse-Following Hover nos Cards (Featured Works)

*   **Seguimento Bubble (Parallax de Hover):**
    *   **Target:** `.hover-image` contendo o vídeo flutuante.
    *   **Recorte (Clip-Path):** Transiciona de `inset(40%)` para `inset(0%)` no hover através de transições CSS dedicadas.
    *   **Efeito Parallax Interno:** A mídia de vídeo interna do bubble desloca-se horizontalmente contra a direção do cursor (`translate3d(-videoOffsetRatio * 9%, 0, 0)`) com escala inicial de `1.1`.
    *   **Efeito de Deslocamento de Texto:** O span interno contendo o nome do projeto se move horizontalmente no sentido inverso do movimento (`translate3d(-textOffsetRatio * hoverImage.width * 0.4, 0, 0)`).

---

## 6. Relógio Analógico e Agulhas

*   **Ponteiro de Segundos:** Rotaciona continuamente a `6°` por segundo (`seconds * 6`).
*   **Ponteiro de Minutos:** Rotaciona `6°` por minuto mais frações dos segundos (`minutes * 6 + seconds * 0.1`) para movimento suave contínuo.
*   **Ponteiro de Horas (Local, Paris, San Diego):** Rotaciona `30°` por hora mais frações de minutos (`hours * 30 + minutes * 0.5`).
*   **Transição de Foco (Hover nos Escritórios):**
    *   Ao repousar o cursor sobre as localizações (`.office__wrapper`), os ponteiros de horas alternativos revelam-se ou ocultam-se via classe `.show` (`opacity: 1`, transição de altura de `3.09rem` para `4.6rem` em desktop).

---

## 7. Entrada dos Cards Widgets

*   **Trigger:** `.widgets__wrapper` atinge `top 90%` do viewport.
*   **Transformação Inicial:** skew/rotação 3D `{ rotateX: 45, rotateY: 12, yPercent: 40, opacity: 0 }`.
*   **Destino:** `{ rotateX: 0, rotateY: 0, yPercent: 0, opacity: 1 }` com stagger de `0.1s` por card (apenas nos primeiros 7 visíveis), duração `1.2s`, facilitação `expo.out`.
