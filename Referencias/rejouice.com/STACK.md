# Stack de Tecnologias — Rejouice Motion Design System

Este documento detalha o conjunto de tecnologias, dependências de terceiros e a arquitetura adotada para reconstruir a interface de alta fidelidade sem o uso de frameworks opinativos ou utilitários utilitários de CSS (Tailwind).

---

## 1. Núcleo da Aplicação

1.  **Estrutura:** HTML5 Semântico nativo (código limpo, livre de tags redundantes de hidratação do Vue/Nuxt).
2.  **Estilização:** Vanilla CSS modular (organizado no padrão BEM — Block Element Modifier), segregado em 8 arquivos funcionais sob a pasta `assets/css/`.
3.  **Lógica Dinâmica:** Javascript ES6 nativo, estruturado em módulos independentes sob a pasta `assets/js/` para carregar eventos de forma coordenada.

---

## 2. Bibliotecas de Terceiros (Carregadas via CDNs consolidadas)

Para viabilizar as animações de alta performance e controle físico de rolagem, foram integradas as seguintes bibliotecas em suas versões estáveis mais recentes:

| Biblioteca | Versão | Origem | Função Principal |
| :--- | :--- | :--- | :--- |
| **GSAP (GreenSock)** | `3.12.5` | cdnjs | Motor central de interpolação matemática de timelines e tweens na carga e hovers. |
| **ScrollTrigger** | `3.12.5` | cdnjs | Plugin oficial do GSAP para vincular animações à rolagem do viewport e viewport intersections. |
| **Lenis Scroll** | `1.0.42` | jsDelivr | Motor de rolagem suave (Smooth Scrolling) unificado e acoplado ao ticker do GSAP. |
| **Lucide Icons** | `latest` | unpkg | Biblioteca de ícones vetoriais modernos e responsivos (renderizados dinamicamente). |

---

## 3. Estrutura Modular dos Arquivos

### Folhas de Estilos (`assets/css/`)
*   `variables.css`: Definição de tokens globais (cores, fontes, espaçamentos, z-index, breakpoints).
*   `reset.css`: Padronização de margens, box-sizing e resets de navegadores.
*   `typography.css`: Inclusão das fontes locais `SuisseIntl` (Light/Regular) e tamanhos base de textos.
*   `layout.css`: Declaração dos sistemas flexbox e grid responsivos originais.
*   `components.css`: Estilização de elementos recorrentes (Header, Menu Mobile, Custom Cursor, Showreel Overlay, Arrows e Botões).
*   `sections.css`: Regras visuais para Hero-Reel, Taglines, Featured Works, Marquee de parceiros, Widgets, Clocks e Footer.
*   `animations.css`: Estados iniciais de animação, draws e resets de acessibilidade.
*   `responsive.css`: Modificações de quebra de layout para múltiplos dispositivos (mobile, desktop) e regras de impressão.

### Controladores Javascript (`assets/js/`)
*   `motion-core.js`: Helper físico de amortecimento (`Damp`, `Clamp`, `mapRange`) e inicialização do Lenis.
*   `text-animations.js`: Motor recursivo nativo que quebra frases em palavras e caracteres, disparando ScrollTriggers de reveal stagger.
*   `scroll-animations.js`: Linhas do tempo para a revelação das letras do hero, paralaxe do logo, zoom do vídeo reel, e skew/stagger dos cards na seção widgets.
*   `hover-interactions.js`: Lógicas do cursor circular magnético, hovers de texto wave e do vídeo flutuante circular na grade de portfólio.
*   `components.js`: Movimentação contínua dos fusos do relógio analógico, controle do menu mobile e modal showreel tela cheia.
*   `main.js`: Orquestrador geral, marqees infinitos e controle de sessão do preloader.
