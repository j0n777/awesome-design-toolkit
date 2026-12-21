<a id="top"></a>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">
    <img alt="Awesome Design Toolkit: um mapa de decisão para ferramentas de design, interface e motion" src="assets/banner-light.svg" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://awesome.re"><img alt="Awesome" src="https://awesome.re/badge-flat.svg"></a>
  <img alt="entradas: 52" src="https://img.shields.io/badge/entradas-52-0969da?style=flat">
  <img alt="categorias: 12" src="https://img.shields.io/badge/categorias-12-0969da?style=flat">
  <a href="LICENSE"><img alt="CC0 1.0" src="https://img.shields.io/badge/licen%C3%A7a-CC0--1.0-6e7781?style=flat"></a>
  <a href="CONTRIBUTING.md"><img alt="PRs bem-vindos" src="https://img.shields.io/badge/PRs-bem--vindos-2da44e?style=flat"></a>
  <img alt="idioma: Português" src="https://img.shields.io/badge/idioma-Portugu%C3%AAs-1f2328?style=flat">
  <a href="README.md"><img alt="idioma: English" src="https://img.shields.io/badge/idioma-English-9198a1?style=flat"></a>
</p>

## Por que esta lista

1. Feita para decidir, não para navegar: a tabela de decisão abaixo aponta uma opção para cada necessidade.
2. Não é um ranking nem um catálogo completo: não traz números de popularidade, e cada entrada diz quando não usar.
3. Cada licença é lida do arquivo LICENSE ou dos metadados do próprio repositório, nunca de um selo nem da memória.

[Voltar ao topo](#top)

## Tabela de decisão

| Preciso de | Use | Não use quando |
| --- | --- | --- |
| Transição, gesto, layout animado ou saída de elemento em React | [Motion](https://github.com/motiondivision/motion) | O efeito sai em CSS puro. |
| Linha do tempo, stagger, SVG, texto ou scroll, fora de React | [Anime.js](https://github.com/juliangarnier/anime) | O projeto já tem Motion. |
| Um valor que segue outro suavemente (cursor, contador, câmera) | [Ola](https://github.com/franciscop/ola) | Precisa de easing nomeado ou sequência. |
| Tween com controle de reprodução (pausar, voltar, buscar) sem DOM | [Shifty](https://github.com/jeremyckahn/shifty) | Só anima elementos de página. |
| Manter código legado CreateJS | [TweenJS](https://github.com/CreateJS/TweenJS) | Qualquer projeto novo: o último commit lido era de 2021. |
| Vídeo MP4 a partir de React (reels, anúncios, legendas, dados) | [Remotion](https://github.com/remotion-dev/skills) | Você ainda não leu a licença: tem termos próprios e vende licenças. |
| Explainer com narração sincronizada, em TypeScript | [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | Precisa de componentes React ou de render em nuvem. |
| Animação matemática ou didática (fórmulas, gráficos, geometria) | [Manim](https://github.com/ManimCommunity/manim) | O ambiente só roda Node. |
| Vetor 2D desenhado por código, SVG, canvas ou WebGL com a mesma API | [Two.js](https://github.com/jonobr1/two.js) | Precisa de arrastar, eventos e camadas: use Konva. |
| Canvas 2D interativo: arrastar, selecionar, camadas, editor | [Konva](https://github.com/konvajs/konva) | A cena é só decorativa. |
| Animação pronta vinda do After Effects (JSON) | [Lottie Web](https://github.com/airbnb/lottie-web) | Dá para fazer em CSS ou SVG: o player pesa. |
| Exportar GIF no navegador ou em Node | [gifenc](https://github.com/mattdesl/gifenc) | O destino aceita vídeo: MP4 é menor e melhor. |
| Cena 3D na web, fundo interativo, logotipo extrudado | [Three.js](https://github.com/mrdoob/three.js) | É um efeito 2D que CSS ou canvas resolvem. |
| 3D com motor completo: física, GUI, inspetor, XR | [Babylon.js](https://github.com/BabylonJS/Babylon.js) | Página de conteúdo: é pesado para um fundo. |
| 3D declarativo em elementos HTML | [LUME](https://github.com/lume/lume) | Produção: estava em versão alfa quando foi lido. |
| Partículas: emissores, comportamentos, zonas | [Proton (2D) or your own system in Three.js](https://github.com/drawcall/Proton) | São poucas dezenas de pontos: faça à mão. |
| Jogo ou cena interativa exportada para web ou desktop | [Godot](https://github.com/godotengine/godot) | Site ou vídeo: é um motor, não uma biblioteca. |
| Personagem com esqueleto, ou 3D para render ou exportação glTF | [Blender (Python bpy, headless)](https://github.com/blender/blender) | Forma simples que se constrói em código. |
| Vídeo renderizado a partir de HTML, CSS e JavaScript puros, conduzido por agente ou linha de comando | [HyperFrames](https://github.com/heygen-com/hyperframes) | Quer componentes React como fonte: esse é o modelo do Remotion. |
| Abertura, promo ou explainer em uma página HTML autossuficiente que toca como vídeo | [Bang Motion](https://github.com/bangtutorial/bang-motion) | Precisa de um pipeline de render que não dependa de navegador e de CDN. |
| Rascunhar fluxo, wireframe ou diagrama à mão | [Excalidraw](https://github.com/excalidraw/excalidraw) | O diagrama vai para a página final: desenhe em SVG. |
| Editor visual de página dentro do produto (arrastar blocos) | [GrapesJS](https://github.com/GrapesJS/grapesjs) | A página é sua e muda pouco: escreva o HTML. |
| Uma fonte única de cores, tipos e espaços para web, app e vídeo | [Style Dictionary](https://github.com/style-dictionary/style-dictionary) | Um projeto só, com as variáveis no CSS. |
| Classes utilitárias sob demanda fora do Tailwind | [UnoCSS](https://github.com/unocss/unocss) | O projeto já usa Tailwind. |
| Componentes prontos e com visual, para painel interno | [Mantine](https://github.com/mantinedev/mantine) | Site público com identidade própria. |
| Componentes acessíveis com sistema de estilo próprio | [Chakra UI](https://github.com/chakra-ui/chakra-ui) | O projeto usa Tailwind: são dois sistemas de estilo. |
| Comportamento acessível completo (teclado, leitor de tela, toque) em componente desenhado por você | [React Aria (react-aria-components)](https://github.com/adobe/react-spectrum) | Os componentes baseados em Radix que você já tem cobrem o caso. |
| Peças sem estilo para montar o próprio sistema | [Base UI](https://github.com/mui/base-ui) | Mesmo motivo: não misture com Radix no mesmo projeto. |
| Temas trocáveis por classe sobre Tailwind, sem JavaScript | [daisyUI](https://github.com/saadeghi/daisyui) | O projeto já tem componentes próprios. |
| Formulário com validação por campo e pouco re-render | [React Hook Form](https://github.com/react-hook-form/react-hook-form) | Formulário de dois campos: estado e validação nativa bastam. |
| Tabela com ordenar, filtrar, agrupar e paginar | [TanStack Table](https://github.com/TanStack/table) | Tabela pequena e fixa: use `<table>`. |
| Lista ou grade com milhares de linhas | [TanStack Virtual](https://github.com/TanStack/virtual) | Menos de umas centenas de itens: não virtualize. |
| Envio de arquivo grande, retomável, com várias origens | [Uppy](https://github.com/transloadit/uppy) | Um arquivo pequeno: use `<input type="file">`. |
| Gaveta que se arrasta de baixo, no celular | [Vaul](https://github.com/emilkowalski/vaul) | Projeto novo que ainda não a usa: o repositório está sem manutenção. |
| Carrossel por toque com muitos recursos | [Swiper](https://github.com/nolimits4web/swiper) | O projeto já tem carrossel, ou scroll-snap em CSS resolve. |
| Animação por física de mola em React | [React Spring](https://github.com/pmndrs/react-spring) | O projeto já tem Motion, que também faz mola. |
| Um conjunto único de ícones, em seis pesos | [Phosphor](https://github.com/phosphor-icons/core) | O projeto já usa outro conjunto: não misture dois. |
| Editor de texto rico (negrito, listas, menções, colaboração) | [Tiptap](https://github.com/ueberdosis/tiptap) | Campo de texto simples ou Markdown puro. |
| Grafo de nós arrastáveis: fluxos, automações, mapas mentais | [React Flow (@xyflow/react)](https://github.com/xyflow/xyflow) | Diagrama parado: use SVG. |
| Testar a tela pelo que o usuário vê e clica | [Testing Library](https://github.com/testing-library/react-testing-library) | Fluxo de ponta a ponta no navegador: use Playwright. |
| Medir velocidade, acessibilidade e boas práticas de uma página | [Lighthouse](https://github.com/GoogleChrome/lighthouse) | É a sua única prova: ele mede uma carga em laboratório. |
| Componentes copiados para o seu projeto, dos quais você passa a ser dono | [shadcn/ui](https://github.com/shadcn-ui/ui) | Quer um pacote versionado que se atualiza pelo gerenciador de pacotes. |
| Painel administrativo ou ferramenta interna com autenticação, controle de acesso e provedores de dados | [Refine](https://github.com/refinedev/refine) | Site institucional, ou uma tela com alguns gráficos. |
| Componentes de gráfico e dashboard de copiar e colar sobre Tailwind | [Tremor](https://github.com/tremorlabs/tremor) | O projeto não tem Tailwind, ou você precisa de uma biblioteca com atualização ativa. |
| Logo, tipografia e paleta desenhados e medidos juntos, com kit de guia de marca | [brand-identity](https://github.com/fatihaydost/brand-identity-skill) | A marca já existe. |
| Uma folha de especificação técnica de um componente de interface | [dimensional-drawing](https://github.com/enesozturk/dimensional-drawing) | A especificação precisa de cor ou conteúdo: o desenho é cinza e mostra só a arquitetura. |
| Interface de produto falsa, parada ou com cursor animado, para card de recurso ou hero | [Stageshow](https://github.com/benjitaylor/skills) | A página precisa mostrar capturas reais. |
| Um filtro que barra interface, texto e código genéricos de um agente | [antislop](https://github.com/miqdadbadjuber/anti-slop) | Quer uma direção visual: ele não prescreve nenhuma. |
| Uma direção de design para um site de empresa feito por um agente | [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Telas de app ou painéis. |
| Um agente que escolhe curvas e durações de animação, ou audita movimento | [Emil Kowalski skills](https://github.com/emilkowalski/skills) | Precisa de código de execução: são instruções, não uma biblioteca. |

[Voltar ao topo](#top)

## Como usar esta lista

1. Pergunte primeiro: precisa mesmo construir isso? Ação de teclado, tela de uso repetido e dado funcional quase nunca pedem animação, e o CSS resolve hover, entrada e troca de estado sem biblioteca.
2. Veja o que o projeto já tem. Use a biblioteca que está no `package.json` e não some uma segunda para o mesmo papel.
3. Veja se um elemento nativo basta: `<dialog>`, `<details>`, `popover`, `<input type="range">`, validação nativa de formulário.
4. Com estilo ou sem estilo: se o projeto tem identidade própria, prefira peças sem estilo ou o que já está instalado. Visual pronto serve a painel interno e protótipo.
5. Só então escolha pela tabela de decisão e leia a linha da entrada escolhida na tabela da categoria, inclusive a observação.

[Voltar ao topo](#top)

## Categorias

- [Movimento na web](#movimento-na-web) (7)
- [Vídeo feito por código](#vídeo-feito-por-código) (7)
- [Canvas 2D e vetor](#canvas-2d-e-vetor) (3)
- [3D e motores](#3d-e-motores) (5)
- [Componentes de interface](#componentes-de-interface) (6)
- [Formulários, tabelas e dados](#formulários-tabelas-e-dados) (4)
- [Peças de interação](#peças-de-interação) (3)
- [Editores e telas de desenho](#editores-e-telas-de-desenho) (4)
- [Tokens e estilo](#tokens-e-estilo) (2)
- [Teste e auditoria](#teste-e-auditoria) (2)
- [Skills de agente para design e motion](#skills-de-agente-para-design-e-motion) (7)
- [Dashboards e painéis administrativos](#dashboards-e-painéis-administrativos) (2)
- [Notas de licença](#notas-de-licença)

## Movimento na web

Bibliotecas de animação para interfaces no navegador.

| Nome | Use para | Não use quando | Licença |
| --- | --- | --- | --- |
| [Motion](https://github.com/motiondivision/motion) | Transições, gestos, layout animado e animação de saída em React (importado de motion/react). | Quando o efeito sai em CSS puro. Atenção: O pacote se chama motion; framer-motion é o nome antigo. | MIT |
| [Anime.js](https://github.com/juliangarnier/anime) | Linha do tempo, stagger, SVG, texto e scroll, também fora de React. | Quando o projeto já usa Motion: não some uma segunda biblioteca de animação. Atenção: A versão principal atual trocou a chamada anime({...}) por funções nomeadas (animate, createTimeline, stagger). Exemplos da versão principal anterior não rodam. | MIT |
| [Ola](https://github.com/franciscop/ola) | Um valor que segue outro suavemente: cursor, contador, câmera. | Quando precisa de easing nomeado ou de sequência. Atenção: O valor é lido a cada quadro; a biblioteca não escreve no DOM sozinha. | MIT |
| [Shifty](https://github.com/jeremyckahn/shifty) | Tweens com controle de reprodução (pausar, voltar, buscar) em objetos de dados, sem DOM. | Quando só anima elementos de página. Atenção: Anima objetos de dados; aplicar os valores no DOM fica por sua conta. | MIT |
| [TweenJS](https://github.com/CreateJS/TweenJS) | Manter código CreateJS existente. | Em qualquer projeto novo. Atenção: O último commit lido era de março de 2021. | MIT |
| [Lottie Web](https://github.com/airbnb/lottie-web) | Tocar animações exportadas do After Effects em JSON. | Quando CSS ou SVG fazem o mesmo: o player pesa. Atenção: Use o build lottie_light (só SVG) quando não precisar de canvas nem de expressões. | MIT |
| [React Spring](https://github.com/pmndrs/react-spring) | Animação por física de mola em React. | Quando o projeto já tem Motion, que também faz mola. Atenção: No momento da leitura, a linha mais nova ainda era beta. Confira a versão estável antes de adotar. | MIT |

[Voltar ao topo](#top)

## Vídeo feito por código

Ferramentas e skills de agente que geram vídeo, GIF ou filme a partir de código.

| Nome | Use para | Não use quando | Licença |
| --- | --- | --- | --- |
| [Remotion (agent skills)](https://github.com/remotion-dev/skills) | Vídeo MP4 a partir de React: reels, anúncios, legendas, clipes dirigidos por dados. Este repositório reúne as skills que ensinam um agente a trabalhar num projeto Remotion. | Antes de ler os termos de licença do próprio Remotion: este repositório não tem arquivo de licença, e a skill de licença aponta para as páginas de licença e preços do Remotion. Atenção: Anime com useCurrentFrame(), nunca com animação CSS: o render precisa dar o mesmo quadro para o mesmo instante. | no licence file found |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | Vídeos explicativos em TypeScript, com narração sincronizada. | Quando precisa de componentes React ou de render em nuvem. Atenção: As cenas são geradores (yield\*). O render sai pelo editor ou pelo plugin de ffmpeg. | MIT |
| [Manim](https://github.com/ManimCommunity/manim) | Animação matemática e didática: fórmulas, gráficos, geometria (Python). | Quando o ambiente só roda Node. Atenção: Não é o manimgl do 3Blue1Brown: as APIs são diferentes. Fórmulas pedem LaTeX instalado. | MIT |
| [gifenc](https://github.com/mattdesl/gifenc) | Exportar GIF no navegador ou em Node. | Quando o destino aceita vídeo: MP4 é menor e melhor. Atenção: Só codifica: você entrega os pixels RGBA e escolhe a paleta de 256 cores, por quadro ou global. | MIT |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | Transformar HTML, CSS, JavaScript e animações com seek em vídeo MP4 determinístico, pela linha de comando ou por um agente de código com skills. | Quando quer componentes React como fonte do vídeo: esse é o modelo do Remotion. Atenção: O framework é Apache 2.0. O app Studio e o conector MCP hospedado são produtos à parte, e o app tem plano pago. | Apache 2.0 |
| [Bang Motion](https://github.com/bangtutorial/bang-motion) | Uma skill de agente que monta aberturas, vídeos promocionais, demos de produto, tipografia cinética e explainers num único index.html que toca como vídeo, com exportação opcional para MP4 quadro a quadro. | Quando precisa de uma biblioteca de componentes ou de um pipeline de render que não dependa de navegador e de CDN. Atenção: O README diz que o GSAP e as fontes carregam de uma CDN para assistir ao resultado. | MIT |
| [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) | Uma biblioteca de estilos de filme que um agente de código segue para fazer um filme curto inteiramente em código, a partir de uma pasta de estilo com filme de demonstração e instruções. | Quando quer copiar os guias em Markdown para um produto ou serviço comercial: os docs são não comerciais por padrão. Atenção: Pede Node, ffmpeg e Python (veja no README as versões mínimas). O README diz que foi feito para o Claude e que outros modelos podem não reproduzir bem os estilos. | MIT (code), CC BY-NC 4.0 (docs), CC BY 4.0 (films) |

[Voltar ao topo](#top)

## Canvas 2D e vetor

Desenho, interação e partículas em duas dimensões.

| Nome | Use para | Não use quando | Licença |
| --- | --- | --- | --- |
| [Two.js](https://github.com/jonobr1/two.js) | Vetor 2D desenhado por código, com a mesma API em SVG, canvas ou WebGL. | Quando precisa de arrastar, eventos e camadas: use Konva. Atenção: Não traz eventos de ponteiro por forma. | MIT |
| [Konva](https://github.com/konvajs/konva) | Canvas 2D interativo: arrastar, selecionar, camadas, editor. | Quando a cena é só decorativa. Atenção: Cada Layer é um canvas: poucas camadas, e batchDraw em vez de redesenhar tudo. | MIT |
| [Proton](https://github.com/drawcall/Proton) | Partículas 2D com emissores, comportamentos e zonas. | Quando precisa de poucas dezenas de pontos: faça à mão. Atenção: É 2D. Para partículas em 3D, use pontos instanciados no Three.js. | MIT |

[Voltar ao topo](#top)

## 3D e motores

3D na web e motores usados para produzir ativos.

| Nome | Use para | Não use quando | Licença |
| --- | --- | --- | --- |
| [Three.js](https://github.com/mrdoob/three.js) | Cena 3D na web, fundo interativo, logotipo extrudado. | Para um efeito 2D que CSS ou canvas resolvem. Atenção: A API muda a cada revisão: fixe a versão exata e leia o guia de migração ao subir. Carregue por import() dinâmico só no navegador e mantenha uma alternativa estática para JavaScript desligado, movimento reduzido e máquina lenta. | MIT |
| [Babylon.js](https://github.com/BabylonJS/Babylon.js) | Motor 3D completo: física, GUI, inspetor, XR. | Em página de conteúdo: é pesado para um fundo. Atenção: Importe por caminho (@babylonjs/core/...) para o empacotador cortar o que não usa. | Apache 2.0 |
| [LUME](https://github.com/lume/lume) | 3D declarativo em elementos HTML. | Em produção: estava em versão alfa quando foi lido. Atenção: Alfa, e sem commit desde outubro de 2025 no momento da leitura. | MIT |
| [Godot](https://github.com/godotengine/godot) | Jogo e cena interativa exportados para web ou desktop. | Para site ou vídeo: é um motor, não uma biblioteca. Atenção: Export para web pede WebAssembly e, com threads, cabeçalhos de isolamento de origem. | MIT |
| [Blender](https://github.com/blender/blender) | Personagem com esqueleto e 3D para render ou exportação glTF, automatizado com Python (bpy) em modo sem interface. | Para forma simples que se constrói em código. Nunca como dependência de página web: use para produzir um ativo. Atenção: Automatize com blender -b -P script.py e exporte glTF para a web. | GPL |

[Voltar ao topo](#top)

## Componentes de interface

Conjuntos de componentes e as camadas de comportamento por baixo deles.

| Nome | Use para | Não use quando | Licença |
| --- | --- | --- | --- |
| [shadcn/ui](https://github.com/shadcn-ui/ui) | Componentes que você copia para o seu projeto e passa a ser dono, para montar a sua própria biblioteca. | Quando quer uma dependência versionada que se atualiza pelo gerenciador de pacotes: depois de adicionar, o código fica no seu repositório. Atenção: Uma skill do repositório migra componentes entre Radix UI e Base UI, então não misture as duas bases no mesmo projeto. | MIT |
| [Mantine](https://github.com/mantinedev/mantine) | Componentes prontos e com visual, para painel interno e protótipo, onde a cara padrão não é problema. | Em site público com identidade própria. Atenção: Traz CSS próprio e tema por provedor; não combina com Tailwind sem cuidado. | MIT |
| [Chakra UI](https://github.com/chakra-ui/chakra-ui) | Componentes acessíveis com sistema de estilo próprio. | Em projeto com Tailwind: seriam dois sistemas de estilo. Atenção: A versão principal atual mudou a API em relação à anterior: exemplo antigo não roda. | MIT |
| [React Aria](https://github.com/adobe/react-spectrum) | Comportamento acessível completo (teclado, leitor de tela, toque) em componente que você mesmo desenha, via react-aria-components. | Quando os componentes do projeto, baseados em Radix, já cobrem o componente. Atenção: O repositório tem três coisas: React Aria (comportamento), React Stately (estado) e React Spectrum (o visual da Adobe). Para interface própria, só as duas primeiras. | Apache 2.0 |
| [Base UI](https://github.com/mui/base-ui) | Peças sem estilo para montar o próprio sistema. | Em projeto que já usa Radix: não misturar os dois. Atenção: O pacote é @base-ui/react. Não é o Material UI. | MIT |
| [daisyUI](https://github.com/saadeghi/daisyui) | Temas trocáveis por classe sobre Tailwind, sem JavaScript. | Quando o projeto já tem componentes próprios. Atenção: A versão principal atual é para Tailwind 4 e entra por @plugin no CSS. | MIT |

[Voltar ao topo](#top)

## Formulários, tabelas e dados

Formulários, tabelas, listas longas e upload.

| Nome | Use para | Não use quando | Licença |
| --- | --- | --- | --- |
| [React Hook Form](https://github.com/react-hook-form/react-hook-form) | Formulário com validação por campo e pouco re-render. | Em formulário de dois campos: estado e validação nativa bastam. Atenção: Campo controlado de biblioteca de interface precisa de Controller. | MIT |
| [TanStack Table](https://github.com/TanStack/table) | Tabela com ordenar, filtrar, agrupar e paginar. | Em tabela pequena e fixa: um `<table>` basta. Atenção: É só a lógica: a marcação da tabela é sua. A versão principal atual mudou a API da anterior. | MIT |
| [TanStack Virtual](https://github.com/TanStack/virtual) | Lista ou grade com milhares de linhas. | Com menos de umas centenas de itens: não virtualize. Atenção: O contêiner precisa de altura fixa e rolagem própria; item de altura variável pede medição. | MIT |
| [Uppy](https://github.com/transloadit/uppy) | Envio de arquivo grande, retomável, com várias origens. | Para um arquivo pequeno: use `<input type="file">`. Atenção: O envio retomável depende do servidor (tus ou S3 em partes); sem isso é envio comum. | MIT |

[Voltar ao topo](#top)

## Peças de interação

Peças de uso específico: gavetas, carrosséis, ícones.

| Nome | Use para | Não use quando | Licença |
| --- | --- | --- | --- |
| [Vaul](https://github.com/emilkowalski/vaul) | Gaveta que se arrasta de baixo, no celular. | Em projeto novo que ainda não a usa: o README diz que o repositório está sem manutenção. Atenção: Funciona, mas não conte com correção. | MIT |
| [Swiper](https://github.com/nolimits4web/swiper) | Carrossel por toque com muitos recursos. | Quando o projeto já tem carrossel, ou quando scroll-snap em CSS resolve. Atenção: Importe só os módulos usados e o CSS de cada um. | MIT |
| [Phosphor](https://github.com/phosphor-icons/core) | Um conjunto único de ícones, em seis pesos. | Quando o projeto já usa outro conjunto: não misture dois. Atenção: Este repositório são os SVG. Em React o pacote é @phosphor-icons/react, importado por ícone. | MIT |

[Voltar ao topo](#top)

## Editores e telas de desenho

Editores de texto, grafos de nós, construtores de página e quadros de rascunho.

| Nome | Use para | Não use quando | Licença |
| --- | --- | --- | --- |
| [Excalidraw](https://github.com/excalidraw/excalidraw) | Rascunhar fluxo, wireframe ou diagrama à mão. | Quando o diagrama vai para a página final: desenhe em SVG. Atenção: O pacote para embutir é @excalidraw/excalidraw. O desenho é JSON: guarde o arquivo e não só a imagem. | MIT |
| [GrapesJS](https://github.com/GrapesJS/grapesjs) | Editor visual de página dentro do produto, onde o usuário arrasta blocos. | Quando a página é sua e muda pouco: escreva o HTML. Atenção: Gera HTML e CSS do usuário: trate como conteúdo não confiável antes de publicar. | BSD 3-Clause |
| [Tiptap](https://github.com/ueberdosis/tiptap) | Editor de texto rico: negrito, listas, menções, colaboração. | Em campo de texto simples ou Markdown puro. Atenção: O núcleo é aberto; colaboração hospedada e alguns recursos são serviço pago da empresa. | MIT |
| [React Flow](https://github.com/xyflow/xyflow) | Grafo de nós arrastáveis: fluxos, automações, mapas mentais (@xyflow/react). | Para diagrama parado: SVG. Atenção: O pacote antigo reactflow foi renomeado. O contêiner precisa de largura e altura definidas. | MIT |

[Voltar ao topo](#top)

## Tokens e estilo

Tokens de design e CSS utilitário.

| Nome | Use para | Não use quando | Licença |
| --- | --- | --- | --- |
| [Style Dictionary](https://github.com/style-dictionary/style-dictionary) | Uma fonte única de cores, tipos e espaços para web, app e vídeo. | Em um projeto só, com as variáveis no CSS. Atenção: Os tokens são a fonte: nunca edite o arquivo gerado. | Apache 2.0 |
| [UnoCSS](https://github.com/unocss/unocss) | Classes utilitárias sob demanda fora do Tailwind. | Quando o projeto já usa Tailwind. Atenção: Não roda junto com Tailwind no mesmo projeto sem conflito de classes. | MIT |

[Voltar ao topo](#top)

## Teste e auditoria

Conferir se a interface funciona e tem bom desempenho.

| Nome | Use para | Não use quando | Licença |
| --- | --- | --- | --- |
| [Testing Library](https://github.com/testing-library/react-testing-library) | Testar a tela pelo que o usuário vê e clica. | Para fluxo de ponta a ponta no navegador: use Playwright. Atenção: Busque por papel e texto (getByRole), não por classe nem data-testid. | MIT |
| [Lighthouse](https://github.com/GoogleChrome/lighthouse) | Medir velocidade, acessibilidade e boas práticas de uma página. | Como única prova: ele mede uma carga em laboratório. Atenção: Rode em aba anônima e mais de uma vez: a nota varia entre execuções. | Apache 2.0 |

[Voltar ao topo](#top)

## Skills de agente para design e motion

Instruções escritas que um agente de código segue. Não são bibliotecas de execução.

| Nome | Use para | Não use quando | Licença |
| --- | --- | --- | --- |
| [Emil Kowalski skills](https://github.com/emilkowalski/skills) | Skills de agente que escolhem curva, duração e propriedades de uma animação, revisam ou auditam movimento e corrigem erros comuns de interface (layout shift, dados de pior caso, sensação de app no celular). | Como dependência de código: são instruções escritas para um agente, não uma biblioteca de execução. Atenção: Codificam as opiniões do próprio autor sobre acabamento de interface. Trate como um ponto de vista. | MIT |
| [brand-identity](https://github.com/fatihaydost/brand-identity-skill) | Uma skill de agente que desenha logo, tipografia e paleta de cores como um sistema só, mede o resultado (contraste, simulação de daltonismo, cobertura de glifos, licenças de fontes, logo em tamanho pequeno) e exporta um kit de guia de marca. | Quando a marca já existe, ou quando o seu agente não roda Python nem um navegador local. Atenção: Baixa fontes do Google Fonts e pacotes do PyPI, então precisa de rede aberta. O arquivo TRADEMARKS diz que a biblioteca de cores guarda aproximações medidas em sites públicos, não especificações de marca. | MIT |
| [dimensional-drawing](https://github.com/enesozturk/dimensional-drawing) | Skills que transformam um componente de interface numa folha técnica monocromática (paddings, espaços, raios, camadas) e essa folha num filme curto. | Quando precisa de cor, texto ou conteúdo na especificação: o desenho é só em cinza e descreve arquitetura, não conteúdo. Atenção: A skill de movimento é otimizada para o Claude Motion. O renderizador sem interface pede Node e ffmpeg, e o README diz que outras bibliotecas de animação não foram testadas. | MIT |
| [Stageshow](https://github.com/benjitaylor/skills) | A skill stageshow: interface de produto falsa feita em React, como imagens, cards de recurso, bento grids e demos com cursor animado, com ferramentas que filmam o resultado para o agente conferir. | Quando a página precisa mostrar capturas reais, ou quando não pode exibir imitação de produtos reais. Atenção: O arquivo de licença fica dentro da pasta stageshow, não na raiz do repositório. | MIT |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Uma skill de agente para montar sites de empresa: sorteia paleta, par de fontes e layout de hero conforme o tipo de página e roda um verificador antes de entregar. | Para telas de app ou painéis: o README a descreve como skill para sites de empresa. Atenção: Os scripts pedem Node e um Chrome, Edge ou Chromium instalado; ffmpeg é opcional. | MIT |
| [antislop](https://github.com/miqdadbadjuber/anti-slop) | Um livro de regras que o agente lê a cada sessão para barrar interface genérica, texto genérico e código com cara de IA: regras em três níveis, mais skills de interface, texto, acessibilidade, layout mobile e comentários de código. | Como guia de estilo: não prescreve cores, fontes nem layouts. Para interface que vai ao ar, o README diz que um DESIGN.md com a direção é obrigatório. | MIT |
| [Ace Data Cloud Skills (Seedream Image)](https://github.com/AceDataCloud/Skills) | Recupere camadas posicionadas e texto com estilo de um cartaz achatado para continuar a edição. | Quando a arte precisa ficar offline ou você precisa preservar exatamente o arquivo editável original. Atenção: A skill Seedream Image tem código aberto. O processamento de imagens exige uma conta e usa a API hospedada da Ace Data Cloud, cobrada por uso. | Apache 2.0 |

[Voltar ao topo](#top)

## Dashboards e painéis administrativos

Frameworks e conjuntos de componentes para telas cheias de dados.

| Nome | Use para | Não use quando | Licença |
| --- | --- | --- | --- |
| [Refine](https://github.com/refinedev/refine) | Um framework React sem interface própria para apps de CRUD: painéis administrativos, dashboards e ferramentas internas, com autenticação, controle de acesso, rotas e provedores de dados. | Para site institucional, ou para uma tela com alguns gráficos: o framework é mais do que você precisa. Atenção: Funciona com qualquer interface (Tailwind, Ant Design, Material UI, Mantine, Chakra UI). O último commit na hora da leitura era mais antigo que o da maioria das outras entradas, então confira a atividade antes de adotar. | MIT |
| [Tremor](https://github.com/tremorlabs/tremor) | Componentes React de copiar e colar para gráficos e dashboards, feitos sobre Tailwind CSS e Radix UI. | Em projeto sem Tailwind, ou quando precisa de uma biblioteca com atualização ativa. Atenção: Este repositório é o conjunto de copiar e colar (pacote tremor-raw). O último commit na hora da leitura era de outubro de 2025, o mais antigo entre os repositórios lidos nesta rodada. | Apache 2.0 |

[Voltar ao topo](#top)

## Notas de licença

As licenças abaixo foram lidas do arquivo LICENSE ou dos metadados de pacote de cada repositório. Estas entradas têm ressalva. Todo o resto da lista é MIT, Apache 2.0 ou BSD 3-Clause.

- remotion-dev/skills: o repositório não tem arquivo de licença. O Remotion tem licença própria e vende licenças; a skill de licença aponta para os termos, o FAQ e os preços. Leia antes de uso comercial.
- heygen-com/hyperframes: o código é Apache 2.0, mas o arquivo CREDITS diz que algumas peças do catálogo trazem o GSAP sob a GSAP Standard License (que não é licença open source da OSI) e que o studio usa mediabunny sob MPL-2.0. Confira as peças que copiar.
- bangtutorial/bang-motion: a skill é MIT, mas as peças geradas carregam o GSAP de uma CDN. O GSAP tem licença própria (os créditos do HyperFrames a chamam de GSAP Standard License, que não é licença open source da OSI). Leia antes de uso comercial.
- lemomo-ai/lemo-opuscar: o código é MIT, todo arquivo Markdown e os prompts de imagem são CC BY-NC 4.0, os filmes e imagens de demonstração são CC BY 4.0, e material de terceiros (fontes, músicas, samples, imagens) mantém os próprios termos. Colocar os docs num produto ou serviço com fim comercial exige licença comercial; os filmes que você fizer com a biblioteca são seus. Leia o LICENSE do repositório.
- blender/blender: GPL. Importa para código que embute o Blender, não para o arquivo que ele gera.
- ueberdosis/tiptap: o repositório é MIT, mas a colaboração hospedada e alguns recursos são serviço pago da empresa que o mantém.
- benjitaylor/skills (stageshow): o código é MIT, mas o NOTICE diz que os ícones de app em assets/app-icons.ts são arte de terceiros fora da licença MIT e que nomes e marcas de produto continuam com os donos. Os SVG de marcas em kit/brands/ mantêm as licenças listadas no SOURCES.md.

[Voltar ao topo](#top)

## Contribuindo

Leia o [CONTRIBUTING.md](CONTRIBUTING.md) antes (em inglês). Uma entrada precisa de três respostas (para que serve, quando não usar, qual é a licença) e de uma licença lida do repositório. Não há listagem paga.

## Licença e datas

Na medida do possível por lei, a própria lista é liberada sob [CC0 1.0](LICENSE). Os projetos linkados mantêm as próprias licenças.

Os fatos vêm de cada repositório (README, LICENSE, arquivos de pacote), lidos entre 28/11/2026 e 04/12/2026.

[Voltar ao topo](#top)
