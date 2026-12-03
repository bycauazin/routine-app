// Generates public/og-image.png (1200x630), the link preview image (og:image / twitter:image).
// Renders an HTML page with the installed Chrome (or Edge) in headless mode: no new dependency.
// Fonts come from node_modules (@fontsource), the logo from public/logo-sticker.svg (not redrawn).
// Design chosen by the user on 2026-12-03 (earlier versions in og-versions/): logo on a pink
// circle with "nuCorre" (italic, speed lines) below it, the tagline, topic chips, and a phone with the "Hoje" list plus floating cards.
//
//   npm run og:image            (from routine-front)
//   CHROME_PATH=... npm run og:image   to pick another browser
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const file = (p) => pathToFileURL(join(root, p)).href;
const out = join(root, "public", "og-image.png");

const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((p) => p && existsSync(p));
if (!browser) throw new Error("Chrome/Edge não encontrado. Defina CHROME_PATH.");

// Tokens from src/index.css (Cream Routine).
const C = { creme: "#faf3e8", navy: "#253b57", pink: "#f4a6c1", deep: "#b8336a", done: "#2b7355", muted: "#55667b",
  work: "#4f78b8", cls: "#e08a3c", workout: "#2f9e72", study: "#a35fc9" };
const tint = { work: "#e6e2db", commute: "#dcebf7", workout: "#d8efdf", cls: "#ecdff6", personal: "#fbe0e9", daily: "#f4edc6" };

const rows = (items) => items.map(([t, label, bg, on]) =>
  `<div class="row ${on ? "done" : ""}" style="background:${bg}"><div class="box ${on ? "on" : ""}"></div><span class="t">${t}</span><span class="l">${label}</span></div>`).join("");

const ring = (pct, size, label, sub) => {
  const r = size / 2 - 12, c = 2 * Math.PI * r;
  return `<div style="position:relative;width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" style="transform:rotate(-90deg)"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#f3e7ec" stroke-width="16"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${C.pink}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${c * pct} ${c}"/></svg>
    <div style="position:absolute;inset:0;display:grid;place-content:center;text-align:center"><div style="font-size:${size / 4.6}px;font-weight:800;letter-spacing:-.03em">${label}</div><div style="font-size:14px;color:${C.muted};font-weight:600">${sub}</div></div></div>`;
};

const bars = (h, w) => {
  const days = [["S", .9, C.work], ["T", .75, C.workout], ["Q", 1, C.study], ["Q", .6, C.cls], ["S", .85, C.work], ["S", .45, C.workout], ["D", .3, C.study]];
  return `<div style="display:flex;align-items:flex-end;gap:10px;height:${h + 24}px">${days.map(([l, v, c]) =>
    `<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><div style="width:${w}px;height:${h * v}px;background:${c};border-radius:8px 8px 4px 4px"></div><span style="font-size:14px;font-weight:700;color:${C.muted}">${l}</span></div>`).join("")}</div>`;
};

const heat = (cols, cell) => {
  const shades = ["#f3e7ec", "#f9cfdd", "#f4a6c1", "#e27aa0", "#b8336a"];
  let s = `<div style="display:grid;grid-template-columns:repeat(${cols},${cell}px);gap:5px">`;
  for (let i = 0; i < cols * 7; i++) s += `<span style="width:${cell}px;height:${cell}px;border-radius:5px;background:${shades[(i * 7 + (i % 5) * 3 + (i >> 2)) % 5]}"></span>`;
  return s + "</div>";
};

const chips = [["Rotina", tint.work], ["Hábitos", tint.workout], ["Água", tint.commute], ["Relatórios", tint.cls], ["Bot no Telegram", tint.personal]];

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
  @font-face { font-family: "Inter Variable"; font-weight: 100 900;
    src: url("${file("node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2")}") format("woff2"); }
  @font-face { font-family: "Major Mono Display"; font-weight: 400;
    src: url("${file("node_modules/@fontsource/major-mono-display/files/major-mono-display-latin-400-normal.woff2")}") format("woff2"); }
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body { background: ${C.creme}; color: ${C.navy}; font-family: "Inter Variable", sans-serif; position: relative; }
  .glow { position: absolute; inset: 0; background: radial-gradient(circle at 80% 50%, rgb(244 166 193 / .45), transparent 44%); }
  .left { position: absolute; left: 60px; top: 60px; bottom: 60px; width: 560px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; }
  .brand { display: flex; flex-direction: column; align-items: center; }
  .mark { position: relative; flex: none; width: 156px; height: 156px; display: grid; place-items: center; }
  .mark::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: ${C.pink}; opacity: .35; }
  .mark img { position: relative; height: 146px; }
  .name { margin-top: 18px; display: flex; flex-direction: column; align-items: center; }
  .wordmark { display: flex; align-items: center; gap: 10px; }
  .speed { display: flex; flex-direction: column; gap: 7px; align-items: flex-end; }
  .speed span { height: 7px; border-radius: 9px; background: ${C.pink}; }
  .word { font-weight: 800; font-size: 62px; line-height: 1; letter-spacing: -.045em; font-style: italic; transform: skewX(-9deg); }
  .word .nu { color: ${C.deep}; }
  .sig { font-family: "Major Mono Display", monospace; font-size: 23px; margin-top: 12px; -webkit-text-stroke: .5px currentColor; }
  .sig .by { color: ${C.deep}; } .sig .d { opacity: .5; }
  .tag { font-size: 44px; font-weight: 800; letter-spacing: -.035em; line-height: 1.08; margin-top: 28px; }
  .tag span { color: ${C.deep}; }
  .chips { margin-top: 24px; display: flex; justify-content: center; gap: 8px; white-space: nowrap; }
  .chip { padding: 8px 14px; border-radius: 999px; font-size: 17px; font-weight: 600; }
  .phone { position: absolute; left: 755px; top: 40px; width: 290px; height: 600px; background: ${C.navy}; border-radius: 44px; padding: 12px; box-shadow: 0 30px 60px -25px rgb(37 59 87 / .55); }
  .screen { background: ${C.creme}; border-radius: 34px; height: 100%; padding: 26px 16px; overflow: hidden; }
  .card { position: absolute; background: #fff; border-radius: 22px; padding: 18px; box-shadow: 0 22px 50px -22px rgb(37 59 87 / .35), 0 1px 3px rgb(37 59 87 / .08); }
  .ct { font-size: 15px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: ${C.muted}; margin-bottom: 8px; }
  .row { display: flex; align-items: center; gap: 12px; padding: 9px 12px; border-radius: 12px; margin-bottom: 8px; font-size: 19px; font-weight: 600; }
  .row .t { font-variant-numeric: tabular-nums; font-weight: 500; color: ${C.muted}; font-size: 16px; width: 46px; }
  .row.done .l { text-decoration: line-through; opacity: .55; }
  .box { width: 24px; height: 24px; border-radius: 7px; border: 2.5px solid ${C.navy}; display: grid; place-items: center; flex: none; }
  .box.on { background: ${C.done}; border-color: ${C.done}; }
  .box.on::after { content: ""; width: 6px; height: 11px; border: solid #fff; border-width: 0 3px 3px 0; transform: translateY(-1px) rotate(45deg); }
</style></head><body>
  <div class="glow"></div>
  <div class="left">
    <div class="brand">
      <div class="mark"><img src="${file("public/logo-sticker.svg")}" alt=""></div>
      <div class="name">
        <div class="wordmark">
          <div class="speed">${[38, 26, 16].map((w) => `<span style="width:${w}px"></span>`).join("")}</div>
          <div class="word"><span class="nu">nu</span>Corre</div>
        </div>
        <div class="sig"><span class="d">&lt;</span><span class="by">by</span>cauazin<span class="d">/&gt;</span></div>
      </div>
    </div>
    <div class="tag">Rotina, hábitos e gráficos.<br><span>Tudo sob controle.</span></div>
    <div class="chips">${chips.map(([t, bg]) => `<span class="chip" style="background:${bg}">${t}</span>`).join("")}</div>
  </div>
  <div class="phone"><div class="screen">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="font-size:26px;font-weight:800;letter-spacing:-.03em">Hoje</div><div style="font-size:14px;font-weight:700;color:${C.deep}">3 de 5</div></div>
    <div style="height:8px;background:#efe4d3;border-radius:9px;margin-bottom:16px"><div style="width:60%;height:100%;background:${C.pink};border-radius:9px"></div></div>
    <div style="transform:scale(.84);transform-origin:top left;width:118%">${rows([
      ["06:30", "Acordar", tint.daily, 1], ["07:00", "Treino", tint.workout, 1], ["09:00", "Trabalho", tint.work, 1],
      ["19:00", "Faculdade", tint.cls, 0], ["22:00", "Ler 20 min", tint.personal, 0], ["23:00", "Dormir", tint.commute, 0]])}</div>
  </div></div>
  <div class="card" style="left:640px;top:395px;width:190px;display:grid;place-items:center;padding:16px;transform:rotate(-4deg)">${ring(.75, 124, "1,5 L", "água")}</div>
  <div class="card" style="left:985px;top:145px;width:190px;transform:rotate(4deg)"><div class="ct" style="margin-bottom:6px">Sequência</div><div style="font-size:44px;font-weight:800;letter-spacing:-.03em">12 <span style="font-size:20px;color:${C.muted}">dias</span></div>${heat(6, 17)}</div>
  <div class="card" style="left:985px;top:425px;width:190px;transform:rotate(-3deg)"><div class="ct">Semana</div>${bars(60, 15)}</div>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), "og-"));
try {
  const page = join(dir, "og.html");
  writeFileSync(page, html);
  execFileSync(browser, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    `--user-data-dir=${join(dir, "profile")}`, "--force-device-scale-factor=1",
    "--window-size=1200,630", "--virtual-time-budget=5000", // lets the fonts and the SVG load first
    `--screenshot=${out}`, pathToFileURL(page).href,
  ], { stdio: "ignore" });
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log(`og-image: ${out}`);
