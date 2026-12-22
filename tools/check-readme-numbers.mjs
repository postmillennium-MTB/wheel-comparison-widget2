// Recomputes the figures quoted in README.md with the page's own engine, hub
// list and defaults, and fails when the text no longer matches.
//
//   node tools/check-readme-numbers.mjs
//
// The physics is Matthew Ford's Mode Matrix method (bike-wheel-calc, MIT). This
// script checks the prose against the engine; it says nothing about the engine
// itself (see tools/check-core-sync.mjs).
//
// If a check reports "not found", the wording changed: update its pattern here.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "index.html"), "utf8");
const readme = readFileSync(join(root, "README.md"), "utf8");

// ── What the page computes ───────────────────────────────────────────────
function grab(pattern, what) {
  const m = html.match(pattern);
  if (!m) throw new Error(`index.html: could not find ${what}`);
  return m[1];
}
const literal = (name, open, close) =>
  vm.runInNewContext(`(${grab(new RegExp(`const ${name}\\s*=\\s*(\\${open}[\\s\\S]*?\\${close});`), name)})`);
const HUBS = { 148: literal("HUBS_148", "[", "]"), 157: literal("HUBS_157", "[", "]") };
const ERD = literal("WHEEL_ERDS", "{", "}");
const RIM = literal("RIM_DEFAULTS", "{", "}");

const mod = { exports: {} };
vm.runInNewContext(grab(/<script id="engine">([\s\S]*?)<\/script>/, "the engine block"), { module: mod, Math });
const { calc } = mod.exports;

const run = (h, { size = "29", tension = 120, ns = 32, dnds = 2.0 } = {}) =>
  calc(ERD[size], h, 2.0, dnds, tension, RIM.eil, RIM.eir, RIM.gj, RIM.ea * 1e6, ns, Number(RIM.nn));
const hub = (name) => {
  const h = [...HUBS[148], ...HUBS[157]].find((x) => x.name === name);
  if (!h) throw new Error(`no hub called "${name}" in index.html`);
  return h;
};
// Angle between a drive-side spoke and the wheel plane, 3-cross lacing.
const bracing = (h) => {
  const R = ERD["29"] / 2 + 3.5, r = h.pds / 2, cross = (3 * 2 * Math.PI) / 16;
  const length = Math.sqrt(R * R + r * r - 2 * R * r * Math.cos(cross) + h.ds * h.ds);
  return (Math.asin(h.ds / length) * 180) / Math.PI;
};

const h148 = hub("CK Centerlock 148x12"), h157 = hub("CK Centerlock 157x12");
const A = run(h148), B = run(h157);                        // the default pair
const std = (h) => run(h, { tension: 100 });               // "standard build conditions"
const all = [...HUBS[148], ...HUBS[157]];
const lead = (hi, lo) => (hi / lo - 1) * 100;
const range = (list, key) => [Math.min(...list.map((h) => std(h)[key])), Math.max(...list.map((h) => std(h)[key]))];

// ── Comparing with the text ──────────────────────────────────────────────
let failures = 0, checked = 0;
const fail = (msg) => { failures++; console.error("FAIL " + msg); };
const decimals = (s) => (s.split(".")[1] || "").length;

// Each value is compared at the precision the README writes it.
function expect(label, pattern, values) {
  const m = readme.match(pattern);
  if (!m) return fail(`${label}: not found in README.md`);
  values.forEach((v, i) => {
    checked++;
    const written = m[i + 1], actual = v.toFixed(decimals(written));
    if (written !== actual) fail(`${label}: README says ${written}, the engine gives ${actual}`);
  });
}

expect("simplified-view sentence", /`is (\d+) percent stronger` \/ `than 148x12`/, [lead(B.F_lat, A.F_lat)]);
expect("condition strip bracing angles", /drive-side bracing ([\d.]+)° \(148x12\) vs ([\d.]+)° \(157x12\)/, [bracing(h148), bracing(h157)]);
expect("'weaker' example", /([\d.]+) kgf against ([\d.]+) kgf is (\d+)% stronger measured from the weaker hub and (\d+)% weaker/,
  [B.F_lat, A.F_lat, lead(B.F_lat, A.F_lat), (1 - A.F_lat / B.F_lat) * 100]);
expect("'one wheel' bracing angles", /\(([\d.]+)° vs ([\d.]+)° for the two Chris King hubs/, [bracing(h148), bracing(h157)]);
expect("'one wheel' strength gap", /strength gap printed underneath it \((\d+)% for this pair\)/, [lead(B.F_lat, A.F_lat)]);
expect("tension balance range", /this dataset land between (\d+)–(\d+)% under standard conditions/, range(all, "ratio"));
expect("K_lat ranges", /K_lat ranges from \*\*([\d.]+) to ([\d.]+) N\/mm for 148\*\* builds and \*\*([\d.]+) to ([\d.]+) N\/mm for 157\*\*/,
  [...range(HUBS[148], "K_lat"), ...range(HUBS[157], "K_lat")]);
expect("best 157 over best 148", /reach about (\d+)% higher lateral stiffness than the best 148 hubs/,
  [lead(range(HUBS[157], "K_lat")[1], range(HUBS[148], "K_lat")[1])]);

// The hub catalogue table: every hub in the page has a row, and it matches.
for (const [standard, list] of Object.entries(HUBS))
  for (const h of list) {
    const r = std(h), name = h.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    expect(`catalogue row ${h.name}`,
      new RegExp(`\\| ${name} \\| ${standard} \\| ([\\d.]+)% \\| ([\\d.]+) \\| (\\d+) \\| ([\\d.]+) \\| PASS \\|`),
      [r.ratio, r.K_lat, r.K_rad, r.T_c]);
  }

// Tension balance by wheel size.
for (const name of ["CK Centerlock 157x12", "Project 321 G3 157x12", "DMR Zone Centerlock 148x12"])
  expect(`wheel-size row ${name}`, new RegExp(`\\| ${name} \\| ([\\d.]+)% \\| ([\\d.]+)% \\| ([\\d.]+)% \\| ([\\d.]+)% \\|`),
    ["26", "27.5", "29", "32"].map((size) => run(hub(name), { size, tension: 100 }).ratio));

// The "Copy result" example.
expect("copy-result strength line", /Lateral STRENGTH .*?is (\d+)% stronger than .*?\(([\d.]+) vs ([\d.]+) kgf\)/,
  [lead(B.F_lat, A.F_lat), B.F_lat, A.F_lat]);
expect("copy-result stiffness line", /Lateral STIFFNESS .*?is (\d+)% stiffer than .*?\((\d+) vs (\d+) N\/mm\)/,
  [lead(B.K_lat, A.K_lat), B.K_lat, A.K_lat]);

// Thinner non-drive-side spokes on the CK 148 at standard conditions.
const thin = [2.0, 1.5, 1.2].map((dnds) => run(h148, { tension: 100, dnds }));
expect("thinner NDS spokes", /F_lat from ([\d.]+) to ([\d.]+) kgf, and to ([\d.]+) kgf at 1\.2 mm, while K_lat falls from ([\d.]+) to ([\d.]+) to ([\d.]+) N\/mm/,
  [...thin.map((r) => r.F_lat), ...thin.map((r) => r.K_lat)]);

if (failures) {
  console.error(`\n${failures} README figure(s) no longer match (of ${checked} compared). Update README.md to the engine's value.`);
  process.exit(1);
}
console.log(`PASS: ${checked} figures in README.md match the engine.`);
