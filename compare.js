/* Khaled's day, before and after: one clock drives both rooms. Needs core.js. */
{
const NS = "http://www.w3.org/2000/svg", mk = (p, t, a = {}) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
const col = (a, b, k) => { const f = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16)), A = f(a), B = f(b); return `rgb(${A.map((v, i) => Math.round(mix(v, B[i], clamp(k)))).join()})`; };
const sm = (t, a, d) => { const x = clamp((t - a) / d); return x * x * (3 - 2 * x); };
function room(svg, after) {
  const id = after ? "ka" : "kb"; const df = mk(svg, "defs"), cp = mk(df, "clipPath", { id }); mk(cp, "rect", { x: 540, y: 56, width: 200, height: 170, rx: 14 });
  mk(svg, "rect", { width: 800, height: 520, fill: after ? "#223a31" : "#2c2c2b" });
  const g = mk(svg, "g", { "clip-path": `url(#${id})` }), sky = mk(g, "rect", { x: 540, y: 56, width: 200, height: 170 }), sun = mk(g, "circle", { r: 19 }); mk(g, "path", { d: "M540 226v-46h34v-24h30v40h26v-58h30v44h24v-26h28v30h28v40z", fill: "#1b1b1b", opacity: .55 }); mk(svg, "path", { d: "M640 56v170M540 141h200", stroke: after ? "#223a31" : "#2c2c2b", "stroke-width": 7 });
  /* chair, then the man */
  mk(svg, "path", { d: "M322 420v-118a34 34 0 0 1 34-34h88a34 34 0 0 1 34 34v118z", fill: "#111", opacity: .75 });
  const man = mk(svg, "g"), body = mk(man, "g");
  mk(body, "path", { d: "M268 430c0-84 34-122 92-134h80c58 12 92 50 92 134z", fill: "#f3f3f1" }); mk(body, "path", { d: "M400 300v128", stroke: "#cfcfca", "stroke-width": 3 }); mk(body, "path", { d: "M374 292l26 22 26-22", fill: "none", stroke: "#cfcfca", "stroke-width": 5, "stroke-linejoin": "round" });
  const head = mk(man, "g"); mk(head, "path", { d: "M340 330c-12-52-8-92-2-118 8-44 34-64 62-64s54 20 62 64c6 26 10 66-2 118l-30-22V220h-60v88z", fill: "#fbfbf9" }); mk(head, "path", { d: "M382 262h36v34a18 18 0 0 1-36 0z", fill: "#b08d6e" });
  mk(head, "path", { d: "M362 196c0-22 16-32 38-32s38 10 38 32v28c0 34-18 58-38 58s-38-24-38-58z", fill: "#c6a383" }); mk(head, "path", { d: "M362 226c4 10 10 14 20 14 8-5 28-5 36 0 10 0 16-4 20-14v2c0 36-18 58-38 58s-38-22-38-58z", fill: "#2a2320" });
  const mouth = mk(head, "path", { fill: "none", stroke: "#c6a383", "stroke-width": 4, "stroke-linecap": "round" }), brow = mk(head, "path", { fill: "none", stroke: "#2a2320", "stroke-width": 5, "stroke-linecap": "round" }); mk(head, "path", { d: "M381 211v5M419 211v5", stroke: "#2a2320", "stroke-width": 7, "stroke-linecap": "round" });
  mk(head, "path", { d: "M346 190c6-32 28-42 54-42s48 10 54 42c-16-14-34-19-54-19s-38 5-54 19z", fill: "#fbfbf9" }); mk(head, "path", { d: "M352 172c14-15 30-19 48-19s34 4 48 19M355 161c13-13 28-17 45-17s32 4 45 17", fill: "none", stroke: "#161616", "stroke-width": 7, "stroke-linecap": "round" });
  /* desk */
  mk(svg, "rect", { x: 50, y: 424, width: 700, height: 20, rx: 8, fill: "#8d8d87" }); mk(svg, "path", { d: "M96 444v76M704 444v76", stroke: "#6c6c67", "stroke-width": 14 }); mk(svg, "rect", { x: 326, y: 338, width: 148, height: 88, rx: 10, fill: "#4a4a48" }); mk(svg, "circle", { cx: 400, cy: 382, r: 8, fill: "#74746f" });
  const N = 18, sheets = Array.from({ length: N }, (_, i) => { const L = i % 2, n = Math.floor(i / 2), w = 128, j = Math.sin(i * 12.9) * 9; return { e: mk(svg, "rect", { width: w, height: 15, rx: 3, fill: n % 2 ? "#d8d8d2" : "#f3f3f1" }), x: (L ? 92 : 580) + j, y: 408 - n * 17, r: Math.sin(i * 7.3) * 5 }; });
  const note = after ? null : [[214, 118], [120, 190], [250, 214]].map(([x, y], i) => { const n = mk(svg, "g"); mk(n, "path", { d: "M-46-28h92a12 12 0 0 1 12 12v30a12 12 0 0 1-12 12h-60l-20 16V26h-12a12 12 0 0 1-12-12v-30a12 12 0 0 1 12-12z", fill: "#565653" }); mk(n, "path", { d: "M-34-10h68M-34 8h42", stroke: "#dcdcd8", "stroke-width": 7, "stroke-linecap": "round" }); return { n, x, y, i }; });
  let ticks = null; if (after) { mk(svg, "rect", { x: 74, y: 56, width: 196, height: 226, rx: 16, fill: "#f3f3f1" }); ticks = Array.from({ length: 5 }, (_, i) => { const y = 88 + i * 41; mk(svg, "rect", { x: 144, y: y - 6, width: i % 2 ? 78 : 100, height: 12, rx: 6, fill: "#c9c9c3" }); mk(svg, "circle", { cx: 110, cy: y, r: 14, fill: "#dcdcd6" }); const t = mk(svg, "g"); mk(t, "circle", { r: 15, fill: "#2c6e55" }); mk(t, "path", { d: "M-7 0l5 6 10-11", fill: "none", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }); return { t, y }; }); }
  const dark = mk(svg, "rect", { width: 800, height: 520, fill: "#0d0d0d", opacity: 0 });
  return (s, t) => {
    const day = s / 5, night = sm(s, 3.3, 1); sky.setAttribute("fill", s < 2.6 ? col("#cfd8d8", "#e2dccd", s / 2.6) : col("#e2dccd", "#23282e", (s - 2.6) / 1.5)); sun.setAttribute("cx", 560 + day * 165); sun.setAttribute("cy", 150 - Math.sin(clamp(day * 1.15) * Math.PI) * 66); sun.setAttribute("fill", night > .5 ? "#e8e8e2" : "#fff8e2");
    const load = after ? [4, 4, 2, 1, 0, 0] : [5, 5, 9, 12, 15, 18], i = Math.min(4, Math.floor(s)), n = mix(load[i], load[i + 1], sm(s - i, 0, .8));
    sheets.forEach((h, k) => { const q = clamp(n - k); h.e.setAttribute("opacity", q); h.e.setAttribute("transform", `translate(${h.x} ${h.y - (1 - q) * 46}) rotate(${after ? h.r * .3 : h.r} 64 7)`); });
    const tired = after ? 0 : clamp(s / 4.4), sway = Math.sin(t * 1.5) * 1.6; head.setAttribute("transform", `translate(0 ${tired * 20 + sway}) rotate(${tired * 7} 400 300)`); body.setAttribute("transform", `translate(0 ${sway * .4})`);
    brow.setAttribute("d", after ? "M371 201Q380 195 390 199M410 199Q420 195 429 201" : `M371 ${201 + tired * 4}L390 ${200 - tired * 3}M410 ${200 - tired * 3}L429 ${201 + tired * 4}`); mouth.setAttribute("d", after ? "M389 257Q400 265 411 257" : `M389 ${258 + tired * 2}Q400 ${260 - tired * 7} 411 ${258 + tired * 2}`);
    if (after) { const go = sm(s, 4.05, .7); man.setAttribute("transform", `translate(${go * 150} 0)`); man.setAttribute("opacity", 1 - go); ticks.forEach((k, j) => { const q = sm(s, j + .25, .35); k.t.setAttribute("transform", `translate(110 ${k.y}) scale(${.6 + .4 * q})`); k.t.setAttribute("opacity", q); }); dark.setAttribute("opacity", go * .3); }
    else { note.forEach(({ n: e, x, y, i: j }) => { const q = sm(s, j * .9 + .1, .4); e.setAttribute("opacity", q); e.setAttribute("transform", `translate(${x} ${y + Math.sin(t * 2 + j * 2) * 5}) scale(${.7 + .3 * q})`); }); dark.setAttribute("opacity", night * .22); }
  };
}
$$("[data-day]").forEach((el) => {
  const D = JSON.parse(el.dataset.day), bs = $$(".kt button", el), cards = $$(".kx", el), R = cards.map((c, i) => room(mk(c.querySelector(".kv"), "svg", { viewBox: "0 40 800 404", "aria-hidden": "true" }), i === 1)), STEP = 3.2;
  let s = calm ? 4.7 : 0, t = 0, hold = 0, cur = -1, play = !calm;
  const show = () => { const i = Math.min(4, Math.floor(s)); R.forEach((f) => f(s, t)); if (i !== cur) { cur = i; bs.forEach((b, k) => { b.setAttribute("aria-pressed", k === i); b.classList.toggle("ps", k < i); }); cards.forEach((c, k) => { const p = c.querySelector(".kl"), n = c.querySelector(".kn b"); p.textContent = D.l[k][i]; n.textContent = D.n[k][i]; if (!calm) { p.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" }); } }); } };
  bs.forEach((b, i) => b.onclick = () => { s = calm ? i + .9 : i; hold = calm ? 0 : 5; cur = -1; show(); }); el.day = (x) => { play = false; s = x; show(); }; show();
  whileSeen(el, (dt) => { if (!play) return; t += dt / 1000; const i = Math.floor(s); if (hold > 0) { hold -= dt / 1000; s = Math.min(i + .97, s + dt / 1000 / STEP); } else { s += dt / 1000 / STEP; if (s >= 5) { s = 4.999; hold = 3.4; el.end = 1; } else if (el.end) { el.end = 0; s = 0; } } show(); });
});
}
