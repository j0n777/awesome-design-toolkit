#!/usr/bin/env node
// Builds README.md (English), README.pt-BR.md and the two banner SVGs from data/repos.json and data/decisions.json.
// Plain Node, no dependencies. Fails on any missing field, on a broken in-page anchor or on U+2013 / U+2014.
// Usage: node scripts/build.mjs          write the generated files
//        node scripts/build.mjs --check  exit 1 if the committed files differ from what the build would write

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const reposPath = join(root, "data", "repos.json");
const decisionsPath = join(root, "data", "decisions.json");

const errors = [];
const fail = (msg) => errors.push(msg);

// Categories, in the order they appear in the README.
const CATEGORIES = [
  ["motion-web", { en: ["Motion on the web", "Animation libraries for interfaces in the browser."], pt: ["Movimento na web", "Bibliotecas de animação para interfaces no navegador."] }],
  ["video-by-code", { en: ["Video made by code", "Tools and agent skills that render video, GIF or film from code."], pt: ["Vídeo feito por código", "Ferramentas e skills de agente que geram vídeo, GIF ou filme a partir de código."] }],
  ["2d-canvas", { en: ["2D canvas and vector", "Drawing, interaction and particles in two dimensions."], pt: ["Canvas 2D e vetor", "Desenho, interação e partículas em duas dimensões."] }],
  ["3d", { en: ["3D and engines", "3D on the web, and engines used to produce assets."], pt: ["3D e motores", "3D na web e motores usados para produzir ativos."] }],
  ["interface-components", { en: ["Interface components", "Component sets and the behaviour layers under them."], pt: ["Componentes de interface", "Conjuntos de componentes e as camadas de comportamento por baixo deles."] }],
  ["forms-tables-data", { en: ["Forms, tables and data", "Forms, tables, long lists and uploads."], pt: ["Formulários, tabelas e dados", "Formulários, tabelas, listas longas e upload."] }],
  ["interaction-pieces", { en: ["Interaction pieces", "Single-purpose parts: drawers, carousels, icons."], pt: ["Peças de interação", "Peças de uso específico: gavetas, carrosséis, ícones."] }],
  ["editors-canvases", { en: ["Editors and canvases", "Text editors, node graphs, page builders and sketch boards."], pt: ["Editores e telas de desenho", "Editores de texto, grafos de nós, construtores de página e quadros de rascunho."] }],
  ["tokens-styling", { en: ["Tokens and styling", "Design tokens and utility CSS."], pt: ["Tokens e estilo", "Tokens de design e CSS utilitário."] }],
  ["quality", { en: ["Testing and audits", "Checking that the interface works and performs."], pt: ["Teste e auditoria", "Conferir se a interface funciona e tem bom desempenho."] }],
  ["agent-skills", { en: ["Agent skills for design and motion", "Written instructions that a coding agent follows. They are not runtime libraries."], pt: ["Skills de agente para design e motion", "Instruções escritas que um agente de código segue. Não são bibliotecas de execução."] }],
  ["dashboards", { en: ["Dashboards and admin panels", "Frameworks and component sets for data-heavy screens."], pt: ["Dashboards e painéis administrativos", "Frameworks e conjuntos de componentes para telas cheias de dados."] }],
];
const categoryKeys = CATEGORIES.map(([k]) => k);

// Licences that need no caveat in the "Licence notes" section.
const PERMISSIVE = new Set(["MIT", "Apache 2.0", "BSD 3-Clause", "ISC"]);

function load(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (e) {
    console.error(`Cannot read ${path}: ${e.message}`);
    process.exit(1);
  }
}

const repos = load(reposPath);
const decisions = load(decisionsPath);

const isText = (v) => typeof v === "string" && v.trim().length > 0;
const hasLang = (o) => o && typeof o === "object" && isText(o.en) && isText(o.pt);

if (!Array.isArray(repos)) fail("repos.json must be an array");
if (!Array.isArray(decisions)) fail("decisions.json must be an array");
if (errors.length) done();

const seen = new Set();
repos.forEach((r, i) => {
  const id = r && r.repo ? r.repo : `#${i}`;
  if (!isText(r.repo) || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(r.repo)) fail(`repos[${id}]: bad or missing repo`);
  if (seen.has(r.repo)) fail(`repos[${id}]: duplicate repo`);
  seen.add(r.repo);
  if (!isText(r.name)) fail(`repos[${id}]: missing name`);
  if (!categoryKeys.includes(r.category)) fail(`repos[${id}]: unknown category "${r.category}"`);
  if (!isText(r.licence)) fail(`repos[${id}]: missing licence`);
  if (!hasLang(r.use)) fail(`repos[${id}]: use needs en and pt`);
  if (!hasLang(r.avoid)) fail(`repos[${id}]: avoid needs en and pt`);
  if (r.note !== undefined && !hasLang(r.note)) fail(`repos[${id}]: note needs en and pt when present`);
  if (r.licence_note !== undefined && !hasLang(r.licence_note)) fail(`repos[${id}]: licence_note needs en and pt when present`);
  if (isText(r.licence) && !PERMISSIVE.has(r.licence) && !r.licence_note && r.licence !== "no licence file found") {
    fail(`repos[${id}]: non-permissive licence "${r.licence}" needs a licence_note`);
  }
  if (r.licence === "no licence file found" && !r.licence_note) fail(`repos[${id}]: "no licence file found" needs a licence_note`);
});

decisions.forEach((d, i) => {
  const id = d && d.pick ? d.pick : `#${i}`;
  if (!isText(d.pick)) fail(`decisions[${id}]: missing pick`);
  if (!hasLang(d.need)) fail(`decisions[${id}]: need needs en and pt`);
  if (!hasLang(d.why_not)) fail(`decisions[${id}]: why_not needs en and pt`);
  if (!isText(d.repo) || !seen.has(d.repo)) fail(`decisions[${id}]: repo "${d.repo}" is not in repos.json`);
});
if (errors.length) done();

// Markdown helpers
const link = (repo, name) => `[${name}](https://github.com/${repo})`;
function cell(text) {
  return text
    .replace(/\|/g, "\\|")
    .replace(/\*/g, "\\*")
    .replace(/<[^<>\s][^<>]*>/g, (m) => `\`${m}\``)
    .replace(/\s+/g, " ")
    .trim();
}

const T = {
  en: {
    file: "README.md",
    htmlLang: "en",
    title: "Awesome Design Toolkit",
    bannerAlt: "Awesome Design Toolkit: a decision map for design, interface and motion tooling",
    badge: { entries: "entries", categories: "categories", licence: "licence", prs: "PRs", welcome: "welcome" },
    switchLabel: "language",
    langs: [["English", "README.md"], ["Português", "README.pt-BR.md"]],
    whyTitle: "Why this list",
    why: [
      "Built for deciding, not for browsing: the decision table below points to one option per need.",
      "Not a ranking and not a full catalogue: it leaves out popularity figures, and every entry says when not to use it.",
      "Each licence is read from the repository's own LICENSE file or package metadata, never from a badge or from memory.",
    ],
    backToTop: "Back to top",
    howTitle: "How to use this list",
    how: [
      "Ask first: do you need to build this at all? Keyboard actions, high-frequency screens and functional data rarely need animation, and CSS handles hover, entry and state changes without a library.",
      "Check what the project already has. Use the library in the `package.json` and do not add a second one for the same role.",
      "Check whether a native element is enough: `<dialog>`, `<details>`, `popover`, `<input type=\"range\">`, built-in form validation.",
      "Styled or unstyled: if the project has its own identity, prefer unstyled parts or what is already installed. Ready-made looks suit internal panels and prototypes.",
      "Only then pick from the decision table, and read the row of the chosen entry in its category table, including the note.",
    ],
    decisionTitle: "Decision table",
    decisionHead: ["I need", "Use", "Not when"],
    contentsTitle: "Categories",
    tableHead: ["Name", "Use it for", "Not when", "Licence"],
    notePrefix: "Note:",
    licenceTitle: "Licence notes",
    licenceIntro: "Licences below are read from each repository's LICENSE file or package metadata. These entries have a caveat. Everything else listed is MIT, Apache 2.0 or BSD 3-Clause.",
    contribTitle: "Contributing",
    contrib: "Read [CONTRIBUTING.md](CONTRIBUTING.md) first. An entry needs three answers (what it is for, when not to use it, its licence) and a licence read from the repository. There are no paid listings.",
    licenceFooterTitle: "Licence and dates",
    licenceFooter: "To the extent possible under law, the list itself is released under [CC0 1.0](LICENSE). The projects it links to keep their own licences.",
    dates: "Facts come from each repository itself (README, LICENSE, package files), read between 2026-11-28 and 2026-12-04.",
  },
  pt: {
    file: "README.pt-BR.md",
    htmlLang: "pt-BR",
    title: "Awesome Design Toolkit",
    bannerAlt: "Awesome Design Toolkit: um mapa de decisão para ferramentas de design, interface e motion",
    badge: { entries: "entradas", categories: "categorias", licence: "licença", prs: "PRs", welcome: "bem-vindos" },
    switchLabel: "idioma",
    langs: [["English", "README.md"], ["Português", "README.pt-BR.md"]],
    whyTitle: "Por que esta lista",
    why: [
      "Feita para decidir, não para navegar: a tabela de decisão abaixo aponta uma opção para cada necessidade.",
      "Não é um ranking nem um catálogo completo: não traz números de popularidade, e cada entrada diz quando não usar.",
      "Cada licença é lida do arquivo LICENSE ou dos metadados do próprio repositório, nunca de um selo nem da memória.",
    ],
    backToTop: "Voltar ao topo",
    howTitle: "Como usar esta lista",
    how: [
      "Pergunte primeiro: precisa mesmo construir isso? Ação de teclado, tela de uso repetido e dado funcional quase nunca pedem animação, e o CSS resolve hover, entrada e troca de estado sem biblioteca.",
      "Veja o que o projeto já tem. Use a biblioteca que está no `package.json` e não some uma segunda para o mesmo papel.",
      "Veja se um elemento nativo basta: `<dialog>`, `<details>`, `popover`, `<input type=\"range\">`, validação nativa de formulário.",
      "Com estilo ou sem estilo: se o projeto tem identidade própria, prefira peças sem estilo ou o que já está instalado. Visual pronto serve a painel interno e protótipo.",
      "Só então escolha pela tabela de decisão e leia a linha da entrada escolhida na tabela da categoria, inclusive a observação.",
    ],
    decisionTitle: "Tabela de decisão",
    decisionHead: ["Preciso de", "Use", "Não use quando"],
    contentsTitle: "Categorias",
    tableHead: ["Nome", "Use para", "Não use quando", "Licença"],
    notePrefix: "Atenção:",
    licenceTitle: "Notas de licença",
    licenceIntro: "As licenças abaixo foram lidas do arquivo LICENSE ou dos metadados de pacote de cada repositório. Estas entradas têm ressalva. Todo o resto da lista é MIT, Apache 2.0 ou BSD 3-Clause.",
    contribTitle: "Contribuindo",
    contrib: "Leia o [CONTRIBUTING.md](CONTRIBUTING.md) antes (em inglês). Uma entrada precisa de três respostas (para que serve, quando não usar, qual é a licença) e de uma licença lida do repositório. Não há listagem paga.",
    licenceFooterTitle: "Licença e datas",
    licenceFooter: "Na medida do possível por lei, a própria lista é liberada sob [CC0 1.0](LICENSE). Os projetos linkados mantêm as próprias licenças.",
    dates: "Os fatos vêm de cada repositório (README, LICENSE, arquivos de pacote), lidos entre 28/11/2026 e 04/12/2026.",
  },
};

// GitHub heading anchor: lowercase, drop everything except letters, digits, marks, spaces, hyphens and
// underscores (accents are kept), then turn each space into a hyphen.
function anchor(label) {
  return label.toLowerCase().replace(/[^\p{L}\p{N}\p{M}_ -]/gu, "").replace(/ /g, "-");
}

const shield = (label, value, color) =>
  `https://img.shields.io/badge/${encodeURIComponent(label).replace(/-/g, "--")}-${encodeURIComponent(value).replace(/-/g, "--")}-${color}?style=flat`;

function banner(theme) {
  const c =
    theme === "dark"
      ? { bg: "#0d1117", ink: "#e6edf3", sub: "#9198a1", line: "#30363d", faint: "#21262d", accent: "#58a6ff" }
      : { bg: "#ffffff", ink: "#1f2328", sub: "#59636e", line: "#d1d9e0", faint: "#eaeef2", accent: "#0969da" };
  const font = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
  // Decision-map motif: a ruled grid on the right with one routed path between squares.
  const gridX = [];
  for (let x = 880; x <= 1280; x += 40) gridX.push(`<line x1="${x}" y1="0" x2="${x}" y2="320"/>`);
  const gridY = [];
  for (let y = 0; y <= 320; y += 40) gridY.push(`<line x1="880" y1="${y}" x2="1280" y2="${y}"/>`);
  const ticks = [];
  for (let x = 64; x <= 816; x += 16) {
    const major = (x - 64) % 80 === 0;
    ticks.push(`<line x1="${x}" y1="${major ? 268 : 276}" x2="${x}" y2="284"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="320" viewBox="0 0 1280 320" role="img" aria-labelledby="t d">
  <title id="t">Awesome Design Toolkit</title>
  <desc id="d">A decision map for design, interface and motion tooling.</desc>
  <rect width="1280" height="320" fill="${c.bg}"/>
  <g stroke="${c.faint}" stroke-width="1">
    ${gridX.join("\n    ")}
    ${gridY.join("\n    ")}
  </g>
  <rect x="0" y="0" width="880" height="320" fill="${c.bg}"/>
  <path d="M920 80 H1000 V160 H1080 V240 H1160" fill="none" stroke="${c.accent}" stroke-width="2"/>
  <g stroke="${c.line}" stroke-width="2" fill="${c.bg}">
    <rect x="904" y="64" width="32" height="32"/>
    <rect x="1144" y="224" width="32" height="32"/>
    <rect x="1064" y="144" width="32" height="32" stroke="${c.accent}"/>
    <rect x="984" y="224" width="32" height="32"/>
    <rect x="1144" y="64" width="32" height="32"/>
  </g>
  <rect x="1070" y="150" width="20" height="20" fill="${c.accent}"/>
  <text x="64" y="150" fill="${c.ink}" font-family="${font}" font-size="64" font-weight="700" letter-spacing="-1">Awesome Design Toolkit</text>
  <text x="64" y="204" fill="${c.sub}" font-family="${font}" font-size="26">A decision map for design, interface and motion tools.</text>
  <g stroke="${c.sub}" stroke-width="1">
    <line x1="64" y1="284" x2="816" y2="284"/>
    ${ticks.join("\n    ")}
  </g>
</svg>
`;
}

function render(lang) {
  const t = T[lang];
  const out = [];
  const headings = new Map();
  const h2 = (label) => {
    let a = anchor(label);
    const n = headings.get(a) || 0;
    headings.set(a, n + 1);
    if (n) a = `${a}-${n}`;
    out.push(`## ${label}`, "");
    return a;
  };

  const shown = CATEGORIES.map(([key, meta]) => ({ key, meta, rows: repos.filter((r) => r.category === key) })).filter((c) => c.rows.length);

  out.push(`<a id="top"></a>`, "");
  out.push(`<p align="center">`);
  out.push(`  <picture>`);
  out.push(`    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">`);
  out.push(`    <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">`);
  out.push(`    <img alt="${t.bannerAlt}" src="assets/banner-light.svg" width="100%">`);
  out.push(`  </picture>`);
  out.push(`</p>`, "");

  const [thisLang, otherLang] = lang === "en" ? [t.langs[0], t.langs[1]] : [t.langs[1], t.langs[0]];
  const img = (alt, src) => `<img alt="${alt}" src="${src}">`;
  const linked = (href, alt, src) => `<a href="${href}">${img(alt, src)}</a>`;
  const badges = [
    linked("https://awesome.re", "Awesome", "https://awesome.re/badge-flat.svg"),
    img(`${t.badge.entries}: ${repos.length}`, shield(t.badge.entries, String(repos.length), "0969da")),
    img(`${t.badge.categories}: ${shown.length}`, shield(t.badge.categories, String(shown.length), "0969da")),
    linked("LICENSE", "CC0 1.0", shield(t.badge.licence, "CC0-1.0", "6e7781")),
    linked("CONTRIBUTING.md", `${t.badge.prs} ${t.badge.welcome}`, shield(t.badge.prs, t.badge.welcome, "2da44e")),
    img(`${t.switchLabel}: ${thisLang[0]}`, shield(t.switchLabel, thisLang[0], "1f2328")),
    linked(otherLang[1], `${t.switchLabel}: ${otherLang[0]}`, shield(t.switchLabel, otherLang[0], "9198a1")),
  ];
  out.push(`<p align="center">`, ...badges.map((b) => `  ${b}`), `</p>`, "");

  const back = `[${t.backToTop}](#top)`;
  h2(t.whyTitle);
  t.why.forEach((l, i) => out.push(`${i + 1}. ${l}`));
  out.push("", back, "");

  h2(t.decisionTitle);
  out.push(`| ${t.decisionHead.join(" | ")} |`, `| --- | --- | --- |`);
  for (const d of decisions) {
    out.push(`| ${cell(d.need[lang])} | ${link(d.repo, cell(d.pick))} | ${cell(d.why_not[lang])} |`);
  }
  out.push("", back, "");

  h2(t.howTitle);
  t.how.forEach((l, i) => out.push(`${i + 1}. ${l}`));
  out.push("", back, "");

  h2(t.contentsTitle);
  const tocAt = out.length;
  out.push("");

  const toc = [];
  for (const { key, meta, rows } of shown) {
    const [label, desc] = meta[lang];
    const a = h2(label);
    toc.push(`- [${label}](#${a}) (${rows.length})`);
    out.push(desc, "");
    out.push(`| ${t.tableHead.join(" | ")} |`, `| --- | --- | --- | --- |`);
    for (const r of rows) {
      let avoid = cell(r.avoid[lang]);
      if (r.note) avoid += ` ${t.notePrefix} ${cell(r.note[lang])}`;
      out.push(`| ${link(r.repo, cell(r.name))} | ${cell(r.use[lang])} | ${avoid} | ${cell(r.licence)} |`);
    }
    out.push("", back, "");
  }
  toc.push(`- [${t.licenceTitle}](#${anchor(t.licenceTitle)})`);
  out.splice(tocAt, 1, ...toc, "");

  const caveats = repos.filter((r) => r.licence_note);
  h2(t.licenceTitle);
  out.push(t.licenceIntro, "");
  for (const r of caveats) out.push(`- ${r.licence_note[lang]}`);
  out.push("", back, "");

  h2(t.contribTitle);
  out.push(t.contrib, "");
  h2(t.licenceFooterTitle);
  out.push(t.licenceFooter, "", t.dates, "", back, "");

  const text = out.join("\n");

  // Every in-page link must point to a heading (computed GitHub anchor) or to the top anchor.
  const targets = new Set([...headings.keys(), ...[...headings.entries()].flatMap(([a, n]) => Array.from({ length: n - 1 }, (_, i) => `${a}-${i + 1}`)), "top"]);
  for (const m of text.matchAll(/\]\(#([^)]+)\)/g)) {
    if (!targets.has(m[1])) fail(`${t.file}: link to #${m[1]} has no matching heading`);
  }
  for (const [a, n] of headings) if (n > 1) fail(`${t.file}: duplicate heading anchor #${a}`);
  return text;
}

const outputs = {
  [T.en.file]: render("en"),
  [T.pt.file]: render("pt"),
  "assets/banner-dark.svg": banner("dark"),
  "assets/banner-light.svg": banner("light"),
};

// Dash guard: U+2013 and U+2014 must not appear in the data or in any generated file.
const DASH = new RegExp("[\\u2013\\u2014]");
for (const [name, text] of [
  ["data/repos.json", readFileSync(reposPath, "utf8")],
  ["data/decisions.json", readFileSync(decisionsPath, "utf8")],
  ...Object.entries(outputs),
  ...[".gitignore", ".editorconfig", ".github/PULL_REQUEST_TEMPLATE.md", ".github/workflows/check.yml", "CONTRIBUTING.md"]
    .filter((f) => existsSync(join(root, f)))
    .map((f) => [f, readFileSync(join(root, f), "utf8")]),
]) {
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    if (DASH.test(line)) fail(`${name}:${i + 1}: contains an en dash or em dash`);
  });
}

function done() {
  if (errors.length) {
    console.error(`Build failed with ${errors.length} problem(s):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
}
done();

if (process.argv.includes("--check")) {
  const stale = Object.entries(outputs)
    .filter(([name, text]) => !existsSync(join(root, name)) || readFileSync(join(root, name), "utf8") !== text)
    .map(([name]) => name);
  if (stale.length) {
    console.error(`Out of date: ${stale.join(", ")}. Run "node scripts/build.mjs" and commit the result.`);
    process.exit(1);
  }
  console.log(`Up to date: ${Object.keys(outputs).join(", ")}`);
  process.exit(0);
}

mkdirSync(join(root, "assets"), { recursive: true });
for (const [name, text] of Object.entries(outputs)) writeFileSync(join(root, name), text);

const counts = {};
for (const r of repos) counts[r.category] = (counts[r.category] || 0) + 1;
console.log(`Wrote ${Object.keys(outputs).join(", ")}`);
console.log(`${repos.length} entries, ${decisions.length} decision rows`);
for (const k of categoryKeys) console.log(`  ${k}: ${counts[k] || 0}`);
