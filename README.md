<a id="top"></a>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">
    <img alt="Awesome Design Toolkit: a decision map for design, interface and motion tooling" src="assets/banner-light.svg" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://awesome.re"><img alt="Awesome" src="https://awesome.re/badge-flat.svg"></a>
  <img alt="entries: 52" src="https://img.shields.io/badge/entries-52-0969da?style=flat">
  <img alt="categories: 12" src="https://img.shields.io/badge/categories-12-0969da?style=flat">
  <a href="LICENSE"><img alt="CC0 1.0" src="https://img.shields.io/badge/licence-CC0--1.0-6e7781?style=flat"></a>
  <a href="CONTRIBUTING.md"><img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-2da44e?style=flat"></a>
  <img alt="language: English" src="https://img.shields.io/badge/language-English-1f2328?style=flat">
  <a href="README.pt-BR.md"><img alt="language: Português" src="https://img.shields.io/badge/language-Portugu%C3%AAs-9198a1?style=flat"></a>
</p>

## Why this list

1. Built for deciding, not for browsing: the decision table below points to one option per need.
2. Not a ranking and not a full catalogue: it leaves out popularity figures, and every entry says when not to use it.
3. Each licence is read from the repository's own LICENSE file or package metadata, never from a badge or from memory.

[Back to top](#top)

## Decision table

| I need | Use | Not when |
| --- | --- | --- |
| Transition, gesture, animated layout or exit animation in React | [Motion](https://github.com/motiondivision/motion) | The effect can be done in plain CSS. |
| Timeline, stagger, SVG, text or scroll animation, outside React | [Anime.js](https://github.com/juliangarnier/anime) | The project already has Motion. |
| A value that follows another smoothly (cursor, counter, camera) | [Ola](https://github.com/franciscop/ola) | You need named easing or a sequence. |
| A tween with playback control (pause, rewind, seek) and no DOM | [Shifty](https://github.com/jeremyckahn/shifty) | You only animate page elements. |
| Keep legacy CreateJS code running | [TweenJS](https://github.com/CreateJS/TweenJS) | Any new project: the latest commit read was from 2021. |
| MP4 video from React (reels, ads, captions, data-driven clips) | [Remotion](https://github.com/remotion-dev/skills) | You have not read its licence yet: it has its own terms and sells licences. |
| An explainer with synced narration, in TypeScript | [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | You need React components or cloud rendering. |
| Mathematical or teaching animation (formulas, graphs, geometry) | [Manim](https://github.com/ManimCommunity/manim) | The environment only runs Node. |
| 2D vector drawn in code, with the same API on SVG, canvas or WebGL | [Two.js](https://github.com/jonobr1/two.js) | You need dragging, events and layers: use Konva. |
| Interactive 2D canvas: dragging, selection, layers, an editor | [Konva](https://github.com/konvajs/konva) | The scene is only decorative. |
| A ready-made After Effects animation (JSON) | [Lottie Web](https://github.com/airbnb/lottie-web) | CSS or SVG can do it: the player adds weight. |
| Export a GIF in the browser or in Node | [gifenc](https://github.com/mattdesl/gifenc) | The destination accepts video: MP4 is smaller and better. |
| A 3D scene on the web, an interactive background, an extruded logo | [Three.js](https://github.com/mrdoob/three.js) | It is a 2D effect that CSS or canvas can do. |
| 3D with a full engine: physics, GUI, inspector, XR | [Babylon.js](https://github.com/BabylonJS/Babylon.js) | A content page: it is heavy for a background. |
| Declarative 3D in HTML elements | [LUME](https://github.com/lume/lume) | Production: it was an alpha release when read. |
| Particles: emitters, behaviours, zones | [Proton (2D) or your own system in Three.js](https://github.com/drawcall/Proton) | You need only a few dozen points: do them by hand. |
| A game or an interactive scene exported to web or desktop | [Godot](https://github.com/godotengine/godot) | A website or a video: it is an engine, not a library. |
| A skeletal character, or 3D for rendering or glTF export | [Blender (Python bpy, headless)](https://github.com/blender/blender) | A simple shape you can build in code. |
| Video rendered from plain HTML, CSS and JavaScript, driven by an agent or a CLI | [HyperFrames](https://github.com/heygen-com/hyperframes) | You want React components as the source: that is Remotion's model. |
| An opener, promo or explainer as one self-contained HTML page that plays like a video | [Bang Motion](https://github.com/bangtutorial/bang-motion) | You need a render pipeline that does not rely on a browser and a CDN. |
| Sketch a flow, wireframe or diagram by hand | [Excalidraw](https://github.com/excalidraw/excalidraw) | The diagram goes on the final page: draw it in SVG. |
| A visual page editor inside your product (drag blocks) | [GrapesJS](https://github.com/GrapesJS/grapesjs) | The page is yours and rarely changes: write the HTML. |
| One source of colours, type and spacing for web, app and video | [Style Dictionary](https://github.com/style-dictionary/style-dictionary) | A single project with variables in the CSS. |
| On-demand utility classes outside Tailwind | [UnoCSS](https://github.com/unocss/unocss) | The project already uses Tailwind. |
| Ready-made styled components for an internal panel | [Mantine](https://github.com/mantinedev/mantine) | A public site with its own identity. |
| Accessible components with their own style system | [Chakra UI](https://github.com/chakra-ui/chakra-ui) | The project uses Tailwind: that is two style systems. |
| Full accessible behaviour (keyboard, screen reader, touch) for components you design | [React Aria (react-aria-components)](https://github.com/adobe/react-spectrum) | The Radix-based components you already have cover it. |
| Unstyled parts to build your own system | [Base UI](https://github.com/mui/base-ui) | Same reason: do not mix it with Radix in one project. |
| Themes switched by class on Tailwind, with no JavaScript | [daisyUI](https://github.com/saadeghi/daisyui) | The project already has its own components. |
| A form with per-field validation and little re-rendering | [React Hook Form](https://github.com/react-hook-form/react-hook-form) | A two-field form: native state and validation are enough. |
| A table with sort, filter, group and pagination | [TanStack Table](https://github.com/TanStack/table) | A small, fixed table: use `<table>`. |
| A list or grid with thousands of rows | [TanStack Virtual](https://github.com/TanStack/virtual) | Fewer than a few hundred items: do not virtualise. |
| Large, resumable uploads from several sources | [Uppy](https://github.com/transloadit/uppy) | One small file: use `<input type="file">`. |
| A drawer you drag from the bottom, on phones | [Vaul](https://github.com/emilkowalski/vaul) | A new project that does not already use it: the repository is unmaintained. |
| A touch carousel with many features | [Swiper](https://github.com/nolimits4web/swiper) | The project already has a carousel, or CSS scroll-snap is enough. |
| Spring-physics animation in React | [React Spring](https://github.com/pmndrs/react-spring) | The project already has Motion, which also does springs. |
| One icon set, in six weights | [Phosphor](https://github.com/phosphor-icons/core) | The project already uses another set: do not mix two. |
| A rich text editor (bold, lists, mentions, collaboration) | [Tiptap](https://github.com/ueberdosis/tiptap) | A plain text field or plain Markdown. |
| A graph of draggable nodes: flows, automations, mind maps | [React Flow (@xyflow/react)](https://github.com/xyflow/xyflow) | A diagram that does not move: use SVG. |
| Test a screen by what the user sees and clicks | [Testing Library](https://github.com/testing-library/react-testing-library) | An end-to-end flow in a real browser: use Playwright. |
| Measure speed, accessibility and best practices of a page | [Lighthouse](https://github.com/GoogleChrome/lighthouse) | It is your only proof: it measures one lab load. |
| Components copied into your project that you then own | [shadcn/ui](https://github.com/shadcn-ui/ui) | You want a versioned package you update with a package manager. |
| An admin panel or internal tool with auth, access control and data providers | [Refine](https://github.com/refinedev/refine) | A marketing site, or one screen with a few charts. |
| Copy-and-paste chart and dashboard components on Tailwind | [Tremor](https://github.com/tremorlabs/tremor) | The project has no Tailwind, or you need an actively updated library. |
| A logo, type and palette designed and measured together, with a guidelines kit | [brand-identity](https://github.com/fatihaydost/brand-identity-skill) | The brand already exists. |
| A one-sheet spec drawing of a UI component | [dimensional-drawing](https://github.com/enesozturk/dimensional-drawing) | The spec needs colour or content: the drawing is gray and shows architecture only. |
| A faux product UI, still or with an animated cursor, for a feature card or hero | [Stageshow](https://github.com/benjitaylor/skills) | The page must show real screenshots. |
| A filter that stops generic UI, copy and code from an agent | [antislop](https://github.com/miqdadbadjuber/anti-slop) | You want a visual direction: it prescribes none. |
| A design direction for a company website built by an agent | [Taste Skill](https://github.com/Leonxlnx/taste-skill) | App screens or dashboards. |
| An agent that picks animation curves and durations, or audits motion | [Emil Kowalski skills](https://github.com/emilkowalski/skills) | You need runtime code: these are instructions, not a library. |

[Back to top](#top)

## How to use this list

1. Ask first: do you need to build this at all? Keyboard actions, high-frequency screens and functional data rarely need animation, and CSS handles hover, entry and state changes without a library.
2. Check what the project already has. Use the library in the `package.json` and do not add a second one for the same role.
3. Check whether a native element is enough: `<dialog>`, `<details>`, `popover`, `<input type="range">`, built-in form validation.
4. Styled or unstyled: if the project has its own identity, prefer unstyled parts or what is already installed. Ready-made looks suit internal panels and prototypes.
5. Only then pick from the decision table, and read the row of the chosen entry in its category table, including the note.

[Back to top](#top)

## Categories

- [Motion on the web](#motion-on-the-web) (7)
- [Video made by code](#video-made-by-code) (7)
- [2D canvas and vector](#2d-canvas-and-vector) (3)
- [3D and engines](#3d-and-engines) (5)
- [Interface components](#interface-components) (6)
- [Forms, tables and data](#forms-tables-and-data) (4)
- [Interaction pieces](#interaction-pieces) (3)
- [Editors and canvases](#editors-and-canvases) (4)
- [Tokens and styling](#tokens-and-styling) (2)
- [Testing and audits](#testing-and-audits) (2)
- [Agent skills for design and motion](#agent-skills-for-design-and-motion) (7)
- [Dashboards and admin panels](#dashboards-and-admin-panels) (2)
- [Licence notes](#licence-notes)

## Motion on the web

Animation libraries for interfaces in the browser.

| Name | Use it for | Not when | Licence |
| --- | --- | --- | --- |
| [Motion](https://github.com/motiondivision/motion) | Transitions, gestures, animated layout and exit animations in React (imported from motion/react). | When the effect can be done in plain CSS. Note: The package is called motion; framer-motion is the old name. | MIT |
| [Anime.js](https://github.com/juliangarnier/anime) | Timelines, stagger, SVG, text and scroll animation, also outside React. | When the project already uses Motion: do not add a second animation library. Note: The current major release replaced the anime({...}) call with named functions (animate, createTimeline, stagger). Examples from the previous major release do not run. | MIT |
| [Ola](https://github.com/franciscop/ola) | One value that follows another smoothly: a cursor, a counter, a camera. | When you need named easing or sequences. Note: You read the value on every frame; it does not write to the DOM by itself. | MIT |
| [Shifty](https://github.com/jeremyckahn/shifty) | Tweens with playback control (pause, rewind, seek) on plain data objects, without the DOM. | When you only animate page elements. Note: It animates data objects; applying the values to the DOM is up to you. | MIT |
| [TweenJS](https://github.com/CreateJS/TweenJS) | Maintaining existing CreateJS code. | In any new project. Note: The latest commit read was from March 2021. | MIT |
| [Lottie Web](https://github.com/airbnb/lottie-web) | Playing animations exported from After Effects as JSON. | When CSS or SVG can do the same: the player adds weight. Note: Use the lottie_light build (SVG only) when you need neither canvas nor expressions. | MIT |
| [React Spring](https://github.com/pmndrs/react-spring) | Spring-physics animation in React. | When the project already has Motion, which also does springs. Note: At the time of reading, the newest line was still a beta release. Confirm the stable release before adopting. | MIT |

[Back to top](#top)

## Video made by code

Tools and agent skills that render video, GIF or film from code.

| Name | Use it for | Not when | Licence |
| --- | --- | --- | --- |
| [Remotion (agent skills)](https://github.com/remotion-dev/skills) | MP4 video made from React: reels, ads, captions, data-driven clips. This repository holds the agent skills that teach an agent to work in a Remotion project. | Before you have read Remotion's own licence terms: this repository has no licence file, and its license skill points to Remotion's licence and pricing pages. Note: Animate with useCurrentFrame(), never with CSS animations: the render must give the same frame for the same instant. | no licence file found |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | Explainer videos in TypeScript, with narration kept in sync. | When you need React components or cloud rendering. Note: Scenes are generator functions (yield\*). The render comes out of the editor or the ffmpeg plugin. | MIT |
| [Manim](https://github.com/ManimCommunity/manim) | Mathematical and teaching animation: formulas, graphs, geometry (Python). | When the environment only runs Node. Note: Not the same project as 3Blue1Brown's manimgl: the APIs differ. Formulas need LaTeX installed. | MIT |
| [gifenc](https://github.com/mattdesl/gifenc) | Exporting GIF in the browser or in Node. | When the destination accepts video: MP4 is smaller and better. Note: It only encodes: you hand over the RGBA pixels and choose the 256-colour palette, per frame or global. | MIT |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | Turning HTML, CSS, JavaScript and seekable animations into deterministic MP4 video, from a CLI or from a coding agent with skills. | When you want React components as the video source: that is Remotion's model. Note: The framework is Apache 2.0. The hosted Studio app and the hosted MCP connector are separate products, and the app has a paid plan. | Apache 2.0 |
| [Bang Motion](https://github.com/bangtutorial/bang-motion) | An agent skill that builds openers, promo clips, product demos, kinetic typography and explainers as a single index.html that plays like a video, with optional frame-by-frame MP4 export. | When you need a component library or a render pipeline that does not depend on a browser and a CDN. Note: Its README says GSAP and fonts load from a CDN to watch the result. | MIT |
| [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) | A library of film styles that a coding agent follows to make a short film entirely in code, from a style folder with its demo film and instructions. | When you want to copy its Markdown guides into a commercial product or service: the docs are non-commercial by default. Note: Needs Node, ffmpeg and Python (see its README for the minimum versions). Its README says it is built for Claude and that other models may not reproduce the styles well. | MIT (code), CC BY-NC 4.0 (docs), CC BY 4.0 (films) |

[Back to top](#top)

## 2D canvas and vector

Drawing, interaction and particles in two dimensions.

| Name | Use it for | Not when | Licence |
| --- | --- | --- | --- |
| [Two.js](https://github.com/jonobr1/two.js) | 2D vector drawing in code, with the same API on SVG, canvas or WebGL. | When you need dragging, events and layers: use Konva. Note: It has no pointer events per shape. | MIT |
| [Konva](https://github.com/konvajs/konva) | Interactive 2D canvas: dragging, selection, layers, editors. | When the scene is only decorative. Note: Every Layer is its own canvas: keep layers few and use batchDraw instead of redrawing everything. | MIT |
| [Proton](https://github.com/drawcall/Proton) | 2D particles with emitters, behaviours and zones. | When you need only a few dozen points: do them by hand. Note: It is 2D. For 3D particles use instanced points in Three.js. | MIT |

[Back to top](#top)

## 3D and engines

3D on the web, and engines used to produce assets.

| Name | Use it for | Not when | Licence |
| --- | --- | --- | --- |
| [Three.js](https://github.com/mrdoob/three.js) | 3D scenes on the web, interactive backgrounds, extruded logos. | For a 2D effect that CSS or canvas can do. Note: The API changes between releases: pin an exact version and read the migration guide when upgrading. Load it with a dynamic import() in the browser only, and keep a static fallback for no JavaScript, reduced motion and slow devices. | MIT |
| [Babylon.js](https://github.com/BabylonJS/Babylon.js) | A full 3D engine: physics, GUI, inspector, XR. | On a content page: it is heavy for a background. Note: Import by path (@babylonjs/core/...) so the bundler can drop what you do not use. | Apache 2.0 |
| [LUME](https://github.com/lume/lume) | Declarative 3D with HTML elements. | In production: it was an alpha release when read. Note: Alpha, and no commit since October 2025 at the time of reading. | MIT |
| [Godot](https://github.com/godotengine/godot) | Games and interactive scenes exported to web or desktop. | For a website or a video: it is an engine, not a library. Note: Web export needs WebAssembly and, with threads, cross-origin isolation headers. | MIT |
| [Blender](https://github.com/blender/blender) | Skeletal characters and 3D for rendering or glTF export, scripted with Python (bpy) in headless mode. | For a simple shape you can build in code. Never as a dependency of a web page: use it to produce an asset. Note: Automate with blender -b -P script.py and export glTF for the web. | GPL |

[Back to top](#top)

## Interface components

Component sets and the behaviour layers under them.

| Name | Use it for | Not when | Licence |
| --- | --- | --- | --- |
| [shadcn/ui](https://github.com/shadcn-ui/ui) | Components you copy into your own project and then own, to build your own component library. | When you want a versioned dependency that you update with a package manager: the code lives in your repository after you add it. Note: A skill in the repository migrates components between Radix UI and Base UI, so do not mix the two bases in one project. | MIT |
| [Mantine](https://github.com/mantinedev/mantine) | Ready-made styled components for internal panels and prototypes, where the default look is not a problem. | On a public site with its own identity. Note: It ships its own CSS and a theme provider; it does not combine with Tailwind without care. | MIT |
| [Chakra UI](https://github.com/chakra-ui/chakra-ui) | Accessible components with their own style system. | In a Tailwind project: that makes two style systems. Note: The current major release changed the API from the previous one: older examples do not run. | MIT |
| [React Aria](https://github.com/adobe/react-spectrum) | Complete accessible behaviour (keyboard, screen reader, touch) for components you design yourself, through react-aria-components. | When the project's existing Radix-based components already cover the component. Note: The repository holds three things: React Aria (behaviour), React Stately (state) and React Spectrum (Adobe's visual layer). For your own interface you need only the first two. | Apache 2.0 |
| [Base UI](https://github.com/mui/base-ui) | Unstyled parts to assemble your own design system. | In a project that already uses Radix: do not mix the two. Note: The package is @base-ui/react. It is not Material UI. | MIT |
| [daisyUI](https://github.com/saadeghi/daisyui) | Themes switched by class on top of Tailwind, without JavaScript. | When the project already has its own components. Note: The current major release targets Tailwind 4 and is added with @plugin in the CSS. | MIT |

[Back to top](#top)

## Forms, tables and data

Forms, tables, long lists and uploads.

| Name | Use it for | Not when | Licence |
| --- | --- | --- | --- |
| [React Hook Form](https://github.com/react-hook-form/react-hook-form) | Forms with per-field validation and little re-rendering. | For a two-field form: native state and native validation are enough. Note: A controlled field from a UI library needs Controller. | MIT |
| [TanStack Table](https://github.com/TanStack/table) | Table logic: sort, filter, group and paginate. | For a small, fixed table: a plain `<table>` is enough. Note: It is logic only: the table markup is yours. The current major release changed the API from the previous one. | MIT |
| [TanStack Virtual](https://github.com/TanStack/virtual) | Lists or grids with thousands of rows. | With fewer than a few hundred items: do not virtualise. Note: The container needs a fixed height and its own scroll; items of variable height need measuring. | MIT |
| [Uppy](https://github.com/transloadit/uppy) | Large, resumable file uploads from several sources. | For one small file: use `<input type="file">`. Note: Resumable upload depends on the server (tus or S3 multipart); without it, it is an ordinary upload. | MIT |

[Back to top](#top)

## Interaction pieces

Single-purpose parts: drawers, carousels, icons.

| Name | Use it for | Not when | Licence |
| --- | --- | --- | --- |
| [Vaul](https://github.com/emilkowalski/vaul) | A drawer you drag up from the bottom, on phones. | In a new project that does not already use it: its README says the repository is no longer maintained. Note: It works, but do not count on fixes. | MIT |
| [Swiper](https://github.com/nolimits4web/swiper) | A touch carousel with many features. | When the project already has a carousel, or when CSS scroll-snap is enough. Note: Import only the modules you use, plus the CSS of each. | MIT |
| [Phosphor](https://github.com/phosphor-icons/core) | One consistent icon set in six weights. | When the project already uses another icon set: do not mix two. Note: This repository is the SVG files. In React the package is @phosphor-icons/react, imported one icon at a time. | MIT |

[Back to top](#top)

## Editors and canvases

Text editors, node graphs, page builders and sketch boards.

| Name | Use it for | Not when | Licence |
| --- | --- | --- | --- |
| [Excalidraw](https://github.com/excalidraw/excalidraw) | Sketching flows, wireframes and diagrams by hand. | When the diagram goes on the final page: draw it in SVG. Note: The embeddable package is @excalidraw/excalidraw. The drawing is JSON: keep the file, not only the image. | MIT |
| [GrapesJS](https://github.com/GrapesJS/grapesjs) | A visual page editor inside your product, where users drag blocks. | When the page is yours and rarely changes: write the HTML. Note: It produces HTML and CSS written by users: treat it as untrusted content before publishing. | BSD 3-Clause |
| [Tiptap](https://github.com/ueberdosis/tiptap) | A rich text editor: bold, lists, mentions, collaboration. | For a plain text field or plain Markdown. Note: The core is open; hosted collaboration and some features are the company's paid service. | MIT |
| [React Flow](https://github.com/xyflow/xyflow) | Graphs of draggable nodes: flows, automations, mind maps (@xyflow/react). | For a diagram that does not move: use SVG. Note: The old reactflow package was renamed. The container needs a defined width and height. | MIT |

[Back to top](#top)

## Tokens and styling

Design tokens and utility CSS.

| Name | Use it for | Not when | Licence |
| --- | --- | --- | --- |
| [Style Dictionary](https://github.com/style-dictionary/style-dictionary) | One source of truth for colours, type and spacing across web, app and video. | For a single project whose variables live in the CSS. Note: The tokens are the source: never edit the generated file. | Apache 2.0 |
| [UnoCSS](https://github.com/unocss/unocss) | On-demand utility classes outside Tailwind. | When the project already uses Tailwind. Note: Running it alongside Tailwind in the same project causes class conflicts. | MIT |

[Back to top](#top)

## Testing and audits

Checking that the interface works and performs.

| Name | Use it for | Not when | Licence |
| --- | --- | --- | --- |
| [Testing Library](https://github.com/testing-library/react-testing-library) | Testing a screen by what the user sees and clicks. | For end-to-end flows in a real browser: use Playwright. Note: Query by role and text (getByRole), not by class or data-testid. | MIT |
| [Lighthouse](https://github.com/GoogleChrome/lighthouse) | Measuring speed, accessibility and best practices of a page. | As your only proof: it measures one lab load. Note: Run it in an incognito window and more than once: the score varies between runs. | Apache 2.0 |

[Back to top](#top)

## Agent skills for design and motion

Written instructions that a coding agent follows. They are not runtime libraries.

| Name | Use it for | Not when | Licence |
| --- | --- | --- | --- |
| [Emil Kowalski skills](https://github.com/emilkowalski/skills) | Agent skills that choose the curve, duration and properties of an animation, review or audit motion, and fix common interface mistakes (layout shift, worst-case data, mobile feel). | As a code dependency: these are written instructions for an agent, not a runtime library. Note: They encode the author's own opinions about interface polish. Treat them as one point of view. | MIT |
| [brand-identity](https://github.com/fatihaydost/brand-identity-skill) | An agent skill that designs a logo, typography and colour palette as one system, measures them (contrast, colour-blindness simulation, glyph coverage, font licences, small-size logo renders) and exports a brand guidelines kit. | When the brand already exists, or when your agent cannot run Python and a local browser. Note: It downloads fonts from Google Fonts and packages from PyPI, so it needs an open network. Its TRADEMARKS file says the colour library holds approximations of colours measured on public sites, not brand specifications. | MIT |
| [dimensional-drawing](https://github.com/enesozturk/dimensional-drawing) | Skills that turn a UI component into a one-sheet monochrome technical drawing (paddings, gaps, radii, layers), and that sheet into a short motion film. | When you need colour, copy or content in the spec: the drawing is gray only and describes architecture, not content. Note: The motion skill is optimised for Claude Motion. The headless renderer needs Node and ffmpeg, and its README says other animation libraries were not tested. | MIT |
| [Stageshow](https://github.com/benjitaylor/skills) | The stageshow skill: faux product UI built in React as stills, feature cards, bento grids and animated cursor demos, with tools that film the result so the agent can check it. | When the page must show real screenshots, or when you cannot show imitation of real products. Note: The licence file is inside the stageshow folder, not at the repository root. | MIT |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | An agent skill for building company websites: it deals a palette, type pairing and hero layout for the kind of page, then runs a checker before handing the page over. | For app screens or dashboards: its README describes it as a skill for company websites. Note: Its scripts need Node and an installed Chrome, Edge or Chromium; ffmpeg is optional. | MIT |
| [antislop](https://github.com/miqdadbadjuber/anti-slop) | A rulebook an agent reads every session to stop generic UI, generic copy and AI-shaped code: rules in three tiers, plus skills for UI, copy, accessibility, mobile layout and code comments. | As a style guide: it prescribes no colours, fonts or layouts. For UI work meant to ship, its README says a DESIGN.md with the direction is mandatory. | MIT |
| [Ace Data Cloud Skills (Seedream Image)](https://github.com/AceDataCloud/Skills) | Recover positioned layers and styled text from a flat poster for follow-up design edits. | When artwork must stay offline or you need exact preservation of the original editable source. Note: The Seedream Image skill is open source. Image processing requires an account and uses the hosted, metered Ace Data Cloud API. | Apache 2.0 |

[Back to top](#top)

## Dashboards and admin panels

Frameworks and component sets for data-heavy screens.

| Name | Use it for | Not when | Licence |
| --- | --- | --- | --- |
| [Refine](https://github.com/refinedev/refine) | A headless React framework for CRUD-heavy apps: admin panels, dashboards and internal tools, with authentication, access control, routing and data providers. | For a marketing site, or for one screen with a few charts: the framework is more than you need. Note: It works with any UI (Tailwind, Ant Design, Material UI, Mantine, Chakra UI). Its latest commit at the time of reading was older than that of most other entries here, so check activity before adopting. | MIT |
| [Tremor](https://github.com/tremorlabs/tremor) | Copy-and-paste React components for charts and dashboards, built on Tailwind CSS and Radix UI. | In a project without Tailwind, or when you need an actively updated library. Note: This repository is the copy-and-paste set (package name tremor-raw). Its latest commit at the time of reading was from October 2025, the oldest of the repositories read in this round. | Apache 2.0 |

[Back to top](#top)

## Licence notes

Licences below are read from each repository's LICENSE file or package metadata. These entries have a caveat. Everything else listed is MIT, Apache 2.0 or BSD 3-Clause.

- remotion-dev/skills: no licence file in the repository. Remotion has its own licence and sells licences; its license skill links to the terms, FAQ and pricing. Read them before commercial use.
- heygen-com/hyperframes: the code is Apache 2.0, but its CREDITS file says some catalog pieces vendor GSAP under the GSAP Standard License (not an OSI open-source licence), and the studio uses mediabunny under MPL-2.0. Check the pieces you copy.
- bangtutorial/bang-motion: the skill is MIT, but the pieces it generates load GSAP from a CDN. GSAP has its own licence (HyperFrames' credits call it the GSAP Standard License, not an OSI open-source licence). Read it before commercial use.
- lemomo-ai/lemo-opuscar: code is MIT, every Markdown file and the image prompts are CC BY-NC 4.0, demo films and stills are CC BY 4.0, and third-party material (fonts, music, samples, footage) keeps its own terms. Putting the docs into a product or service run for commercial advantage needs a commercial licence; films you make with it are yours. Read LICENSE in the repository.
- blender/blender: GPL. It matters for code that embeds Blender, not for the file Blender generates.
- ueberdosis/tiptap: the repository is MIT, but hosted collaboration and some features are a paid service of the company that makes it.
- benjitaylor/skills (stageshow): the source is MIT, but its NOTICE says the app icons in assets/app-icons.ts are third-party artwork not covered by the MIT licence, and that product names and marks stay with their owners. Brand SVGs in kit/brands/ keep the licences listed in its SOURCES.md.

[Back to top](#top)

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) first. An entry needs three answers (what it is for, when not to use it, its licence) and a licence read from the repository. There are no paid listings.

## Licence and dates

To the extent possible under law, the list itself is released under [CC0 1.0](LICENSE). The projects it links to keep their own licences.

Facts come from each repository itself (README, LICENSE, package files), read between 2026-11-28 and 2026-12-04.

[Back to top](#top)
