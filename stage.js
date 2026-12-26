/* The opening film and the goal scenes: the same blocks keep moving, nothing cuts. Needs core.js. */
{
const NSV = "http://www.w3.org/2000/svg", RTL = document.dir === "rtl", GR = "#55b08c", WH = "#f3f3f1", GY = "#5a5a58";
const make = (p, t, a = {}) => { const e = document.createElementNS(NSV, t); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
const hex = (h) => h[0] === "r" ? h.match(/\d+/g).map(Number) : [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16)), tint = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(mix(v, B[i], k))).join()})`; };
const seg = (t, a, d) => io((t - a) / d), lerp = (A, B, k) => A.map((v, i) => mix(v, B[i], k));
const rect = (e, [cx, cy, w, h], s = 1) => { e.setAttribute("x", cx - w * s / 2); e.setAttribute("y", cy - h * s / 2); e.setAttribute("width", Math.max(0, w * s)); e.setAttribute("height", Math.max(0, h * s)); };
/* one sound button for both films */
const sound = (b, on, C) => { b.setAttribute("aria-pressed", on); b.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7.5h3l4.5-4v13L6 12.5H3z"/><path d="${on ? "M13 7c1.6 1.6 1.6 4.4 0 6M15.4 4.8c2.9 2.9 2.9 7.5 0 10.4" : "M13.3 7.8l4.4 4.4M17.7 7.8l-4.4 4.4"}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg><span>${on ? C.off : C.hear}</span>`; };
const X = (x, W) => RTL ? W - x : x;

/* ---------- the film: a day of sixteen half hours */
$$("[data-film2]").forEach((el) => {
  const C = JSON.parse(el.dataset.film2), W = 1600, H = 900, END = 25, big = innerWidth < 700, sv = make(el, "svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": C.cap.join(" ") });
  const txt = (x, y, s, t, o = {}) => { const e = make(sv, "text", { x, y, "font-size": s, "font-weight": 600, fill: WH, opacity: 0, ...o }); e.textContent = t; return e; };
  const cap = txt(800, 170, big ? 112 : 92, ""), N = 16, G = 11;
  const ring = make(sv, "g", { opacity: 0 }), r1 = make(ring, "circle", { r: 118, fill: "none", stroke: GR, "stroke-width": 16, "stroke-dasharray": "58 35", "stroke-linecap": "round" }); make(ring, "circle", { r: 74, fill: "#2b2b2b" }); make(ring, "path", { d: "M-28 2l20 21 40-44", fill: "none", stroke: GR, "stroke-width": 13, "stroke-linecap": "round", "stroke-linejoin": "round" });
  const B = Array.from({ length: N }, () => make(sv, "rect", { rx: 16 }));
  const la = txt(0, 0, big ? 66 : 48, C.rep, { fill: "#bdbdb9" }), lb = txt(0, 0, big ? 66 : 48, C.dev), lc = txt(800, 790, big ? 66 : 48, C.more), ln = make(sv, "path", { fill: "none", stroke: GR, "stroke-width": 12, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1", "stroke-dashoffset": 1 });
  const dot = make(sv, "circle", { r: 20, fill: GR, opacity: 0 }), e1 = txt(800, 420, big ? 128 : 116, C.end[0]), e2 = txt(800, 590, big ? 128 : 116, C.end[1], { fill: GR });
  const day = (i) => [X(177 + (i % 8) * 178, W), 410 + (i > 7) * 158, 158, 138], rx = 800, ry = 742;
  const cols = [1, 2, 3, 4, 6]; let k0 = 0; const stair = cols.flatMap((n, c) => Array.from({ length: n }, (_, j) => [340 + c * 230, 780 - j * 88, 190, 76, c]));
  const lab = (e, a, b) => { e.setAttribute("x", (a[0] + b[0]) / 2); e.setAttribute("y", 720); }; lb.setAttribute("y", 720);
  lab(la, day(0), day(7)); la.setAttribute("x", X(177 + 1.1 * 178, W)); lb.setAttribute("x", X(177 + 5.7 * 178, W));
  const T = [[.3, 4.3], [4.9, 9.3], [9.9, 13.6], [14.1, 18], [18.4, 21.3]];
  const chips = $$("li", el.parentElement.querySelector(".fc"));
  const draw = (t) => {
    const c = T.findIndex((s) => t >= s[0] && t < s[1] + .5); if (c >= 0) { if (cap.textContent !== C.cap[c]) { cap.textContent = C.cap[c]; cap.setAttribute("font-size", Math.min(big ? 112 : 92, 1500 / (C.cap[c].length * .56))); } const k = ease((t - T[c][0]) / .7) * (1 - clamp((t - T[c][1]) / .4)); cap.setAttribute("opacity", k); cap.setAttribute("y", 170 + 30 * (1 - ease((t - T[c][0]) / .7))); } else cap.setAttribute("opacity", 0);
    const fin = seg(t, 21.2, 1), stairK = (i) => seg(t, 14 + i * .05, 1.3);
    B.forEach((e, i) => {
      const born = ease((t - .5 - i * .07) / .6), d = day(i), rep = i < G; let p = d, col = rep ? GY : WH, s = born, o = born;
      if (rep) { const f = seg(t, 5.2 + i * .28, .95), b = seg(t, 10 + i * .13, .9); p = lerp(d, [rx, ry, 50, 44], f * (1 - b)); col = tint(GY, WH, b); s = born * (1 - .9 * f * (1 - b)); o = born * (1 - clamp((f - .85) * 7) * (1 - clamp(b * 5))); }
      
      const q = stairK(i), z = stair[i]; p = lerp(p, z, q); if (z[4] === 4 && t > 18) col = tint(WH, GR, seg(t, 18.6, .8)); rect(e, p, s); e.setAttribute("fill", col); e.setAttribute("opacity", o * (1 - fin));
    });
    const R = ease((t - 4.9) / .7) * (1 - seg(t, 11.9, .7)); ring.setAttribute("opacity", R); let hit = 0; for (let i = 0; i < G; i++) hit = Math.max(hit, 1 - Math.abs(t - 6.1 - i * .28) / .14); ring.setAttribute("transform", `translate(${rx} ${ry}) scale(${.6 + .22 * R + .06 * clamp(hit)})`); r1.setAttribute("transform", `rotate(${t * 60})`);
    const l0 = ease((t - 1.6) / .7) * (1 - clamp((t - 4.6) / .4)); la.setAttribute("opacity", l0); lb.setAttribute("opacity", l0); lc.setAttribute("opacity", ease((t - 12.3) / .6) * (1 - clamp((t - 13.8) / .4)));
    const L = seg(t, 18.5, 1.6); ln.setAttribute("d", "M300 690L570 600L800 515L1030 425L1290 250"); ln.setAttribute("stroke-dashoffset", 1 - L); ln.setAttribute("opacity", (L > 0 ? 1 : 0) * (1 - fin)); dot.setAttribute("cx", 1290); dot.setAttribute("cy", 250); dot.setAttribute("opacity", seg(t, 19.8, .4) * (1 - fin));
    const f1 = ease((t - 21.8) / .7) * (1 - clamp((t - 24.5) / .45)), f2 = ease((t - 22.6) / .7) * (1 - clamp((t - 24.5) / .45)); e1.setAttribute("opacity", f1); e2.setAttribute("opacity", f2); e2.setAttribute("y", 590 + 34 * (1 - f2));
    const ch = t < 4.9 ? -1 : t < 9.9 ? 0 : t < 14 ? 1 : t < 18.4 ? 2 : 3; chips.forEach((x, i) => x.classList.toggle("on", i <= ch)); bar.style.transform = `scaleX(${t / END})`;
  };
  const bb = document.createElement("div"); bb.className = "bar"; bb.innerHTML = "<i></i>"; const bar = bb.firstChild, bt = document.createElement("button"); bt.type = "button"; bt.className = "pp"; el.append(bb, bt);
  let t = calm ? 20.8 : 0, play = !calm; const face = () => { bt.innerHTML = play ? '<svg viewBox="0 0 18 18"><path d="M3 2h4v14H3zM11 2h4v14h-4z"/></svg>' : '<svg viewBox="0 0 18 18"><path d="M4 2l12 7-12 7z"/></svg>'; bt.setAttribute("aria-label", play ? C.stop : C.play); }; face(); draw(t);
  let au = null, on = false, sf = () => {};
  const mute = () => { on = false; if (au) au.pause(); sf(); };
  if (C.voice) {
    const sb = document.createElement("button"); sb.type = "button"; sb.className = "snd"; el.append(sb); sf = () => sound(sb, on, C); sf();
    sb.onclick = async () => { if (on) return mute(); if (!au) { au = new Audio(C.voice); au.onended = () => { mute(); t = calm ? 20.8 : 0; play = !calm; face(); draw(t); }; } au.currentTime = 0; t = 0; play = true; on = true; face(); sf(); try { await au.play(); } catch (e) { mute(); } };
    new IntersectionObserver(([e]) => { if (!e.isIntersecting && on) mute(); }).observe(el);
  }
  bt.onclick = () => { play = !play; face(); if (on) play ? au.play() : au.pause(); }; el.seek = (x) => { play = false; t = x; draw(t); face(); };
  whileSeen(el, (dt) => { if (play) { t = on ? Math.min(END - .02, warp(C.map, au.currentTime)) : (t + dt / 1000) % END; draw(t); } });
});

/* ---------- goals: pick one, watch its three moves */
$$("[data-goals]").forEach((el) => {
  const D = JSON.parse(el.dataset.goals), bs = $$(".gp2 button", el), st = $$(".g3s button", el), h = el.querySelector("h3"), k = el.querySelector(".gk2 b"), a = el.querySelector(".btn"), sv = make(el.querySelector(".gv2"), "svg", { viewBox: "0 0 800 440", "aria-hidden": "true" });
  const scene = [
    /* sales: find the strong one, back it, then it lifts the rest */
    () => { const b = [150, 210, 120, 270, 180], r = b.map(() => make(sv, "rect", { rx: 14 })), g = make(sv, "path", { fill: "none", stroke: GR, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1", d: "M105 268L252 222L400 172L548 118L690 52" }), d = make(sv, "circle", { r: 15, fill: GR, cx: 690, cy: 52 }), rg = make(sv, "g"); make(rg, "circle", { r: 40, fill: GR }); make(rg, "path", { d: "M-16 1l12 13 22-26", fill: "none", stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" });
      return (s) => { const p = seg(s, .3, .5), q = seg(s, 1, .6), u = seg(s, 2, .6); r.forEach((e, i) => { const w = i === 3, h0 = b[i] * ease((s + .25 - i * .06) / .25), h1 = w ? 330 : 80, x0 = 105 + i * 147, x1 = w ? 400 : [120, 230, 570, 0, 680][i], h2 = [110, 156, 206, 258, 322][i]; const hh = mix(mix(h0, h1, q), h2, u), x = mix(mix(x0, x1, q), x0, u); rect(e, [x, 410 - hh / 2, mix(mix(104, w ? 130 : 84, q), 104, u), hh]); e.setAttribute("fill", u > .4 ? (i === 4 ? tint(WH, GR, u) : tint(GY, WH, u)) : w ? tint(GY, WH, p) : GY); }); const pl = seg(s, 1.45, .25) * (1 - seg(s, 1.95, .2)); rg.setAttribute("transform", `translate(400 150) scale(${.6 + .4 * pl})`); rg.setAttribute("opacity", pl); g.setAttribute("stroke-dashoffset", 1 - seg(s, 2.25, .5)); g.setAttribute("opacity", s > 2.2 ? 1 : 0); d.setAttribute("opacity", seg(s, 2.6, .2)); }; },
    /* time: loose tasks go into the system, free hours come out */
    () => { const r = Array.from({ length: 15 }, () => make(sv, "rect", { rx: 12 })), g = make(sv, "g"), c = make(g, "circle", { r: 78, fill: "none", stroke: GR, "stroke-width": 13, "stroke-dasharray": "40 25", "stroke-linecap": "round" }); make(g, "path", { d: "M-22 2l16 17 32-36", fill: "none", stroke: GR, "stroke-width": 11, "stroke-linecap": "round", "stroke-linejoin": "round" });
      return (s) => { const u = seg(s, 1, .3) * (1 - seg(s, 2.6, .3)); g.setAttribute("opacity", u); g.setAttribute("transform", `translate(400 220) scale(${.8 + .2 * u})`); c.setAttribute("transform", `rotate(${s * 150})`); r.forEach((e, i) => { const rep = i % 5 !== 2, x = 116 + (i % 5) * 142, y = 90 + Math.floor(i / 5) * 130, j = (Math.sin(i * 91.7) * 1), born = ease((s + .3 - i * .02) / .3), m = seg(s, .35 + i * .02, .3), f = rep ? seg(s, 1.05 + i * .035, .4) : 0, b = rep ? seg(s, 2 + i * .025, .4) : 0; let p = [mix(x + j * 34, x, m), mix(y - j * 26, y, m), 122, 106]; p = lerp(p, [400, 220, 26, 24], f * (1 - b)); rect(e, p, born); e.setAttribute("fill", rep ? tint(GY, GR, b) : WH); e.setAttribute("opacity", rep ? 1 - clamp((f - .8) * 5) * (1 - clamp(b * 5)) : 1 - u); }); }; },
    /* cost: find the waste, compare, drop it */
    () => { const w = [620, 520, 560, 470, 590, 500], bad = [1, 4], o = make(sv, "rect", { x: 90, y: 26, width: 620, height: 388, rx: 18, fill: "none", stroke: "#777", "stroke-width": 4, "stroke-dasharray": "4 14", "stroke-linecap": "round" }), r = w.map(() => make(sv, "rect", { rx: 13 })), ar = make(sv, "path", { d: "M752 60v210M722 238l30 34 30-34", fill: "none", stroke: GR, "stroke-width": 10, "stroke-linecap": "round", "stroke-linejoin": "round" }), sc = make(sv, "path", { stroke: GR, "stroke-width": 6, "stroke-linecap": "round" });
      return (s) => { const v = clamp((s - .15) / .7), yS = 26 + 388 * v; sc.setAttribute("d", `M74 ${yS}H726`); sc.setAttribute("opacity", v > 0 && v < 1 ? 1 : 0); const c = seg(s, 1.05, .6), d = seg(s, 2.05, .6); o.setAttribute("opacity", d); let n = 0; r.forEach((e, i) => { const B = bad.includes(i), y0 = 58 + i * 65, y1 = 414 - (3 - n) * 65 - 26; if (!B) n++; const mk = B ? seg(s, .15 + i * .11, .2) : 0, wd = mix(w[i], w[i] * .8, B ? 0 : c); let p = [90 + wd / 2, B ? y0 + 330 * d * d : mix(y0, y1, d), wd * ease((s + .3 - i * .04) / .3), 52]; if (B) p[0] += 120 * d; rect(e, p); e.setAttribute("fill", B ? tint(GY, "#c4685c", mk) : tint(tint(GY, WH, c), GR, d)); e.setAttribute("opacity", B ? 1 - d : 1); }); ar.setAttribute("opacity", seg(s, 2.45, .3)); }; },
    /* loyalty: people leave, get an answer, and keep coming back */
    () => { const lp = make(sv, "ellipse", { cx: 400, cy: 220, rx: 290, ry: 165, fill: "none", stroke: "#4a4a48", "stroke-width": 5 }), sh = make(sv, "g"); make(sh, "circle", { r: 66, fill: WH }); make(sh, "path", { d: "M-30-8l7-19h46l7 19M-30-8a10 10 0 0 0 20 0 10 10 0 0 0 20 0 10 10 0 0 0 20 0M-24 6v24h48V6", fill: "none", stroke: "#1b1b1b", "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }); sh.setAttribute("transform", "translate(400 220)"); const L = Array.from({ length: 9 }, () => make(sv, "path", { stroke: GR, "stroke-width": 4, "stroke-linecap": "round" })), r = L.map(() => { const g = make(sv, "g"); make(g, "circle", { r: 27 }); make(g, "circle", { cy: -7, r: 8, fill: "#1b1b1b" }); make(g, "path", { d: "M-14 16a14 12 0 0 1 28 0z", fill: "#1b1b1b" }); return g; });
      return (s) => { const back = seg(s, 1.05, .6), on = seg(s, 2, .5); lp.setAttribute("opacity", back); r.forEach((g, i) => { const a = i / 9 * Math.PI * 2 + s * .55, out = seg(s, .25 + i * .03, .6) * (1 - back), f = 1 + .55 * out, keep = i % 4 === 0 ? 1 : 0, x = 400 + 290 * f * Math.cos(a), y = 220 + 165 * f * Math.sin(a), b = ease((s + .3 - i * .03) / .3); g.setAttribute("transform", `translate(${x} ${y}) scale(${b})`); g.setAttribute("opacity", 1 - .85 * out * (keep ? .2 : 1)); g.firstChild.setAttribute("fill", tint(GY.replace("5a5a58", "a5a5a1"), GR, on)); const q = clamp((s - 1 - i * .06) / .35) * (1 - seg(s, 1.9, .3)); L[i].setAttribute("d", `M${mix(400, x, .3)} ${mix(220, y, .3)}L${mix(400, x, .3 + .5 * q)} ${mix(220, y, .3 + .5 * q)}`); L[i].setAttribute("opacity", q > 0 ? 1 : 0); }); }; },
  ];
  let s = 0, dr, cur = 0; const S = 3.1;
  const show = () => { dr(s); st.forEach((b, i) => { b.classList.toggle("on", s >= i); b.style.setProperty("--p", clamp(s - i)); }); };
  const set = (i) => { cur = i; sv.innerHTML = ""; dr = scene[i](); s = calm ? 2.99 : 0; const d = D[i]; bs.forEach((b, n) => b.setAttribute("aria-pressed", n === i)); h.textContent = d.h; k.textContent = d.k; a.href = a.href.split("?text=")[0] + "?text=" + encodeURIComponent(d.m); st.forEach((b, n) => { b.querySelector("b").textContent = d.s[n]; }); if (!calm) [h, k, ...st].forEach((e, n) => e.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: n * 45, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" })); show(); };
  let hold = 0; bs.forEach((b, i) => b.onclick = () => { hold = 0; set(i); }); st.forEach((b, i) => b.onclick = () => { s = calm ? i + .99 : i; hold = 0; show(); }); el.goal = (i, x) => { set(i); s = x; hold = 1e9; show(); };
  set(0); if (!calm) whileSeen(el, (dt) => { if (hold > 0) { hold -= dt; if (hold <= 0) s = 0; return; } s += dt / 1000 / S; if (s >= 3) { s = 2.999; hold = 3200; } show(); });
});
/* ---------- brand film: plays only on screen */
$$("video[data-loop]").forEach((v) => {
  v.muted = true; const C = v.dataset.voice ? { voice: v.dataset.voice, hear: v.dataset.hear, off: v.dataset.off } : null;
  if (C) {
    const b = v.parentElement.querySelector(".snd"); let au = null, on = false; const mute = () => { on = false; v.dataset.on = "0"; if (au) au.pause(); sound(b, on, C); }; sound(b, on, C);
    b.onclick = async () => { if (on) return mute(); if (!au) { au = new Audio(C.voice); au.onended = mute; } on = true; v.dataset.on = "1"; sound(b, on, C); v.currentTime = 0; au.currentTime = 0; try { v.play().catch(() => {}); await au.play(); } catch (e) { mute(); } };
    new IntersectionObserver(([e]) => { if (!e.isIntersecting && on) { mute(); v.pause(); } }).observe(v);
  }
  if (calm) { v.controls = true; return; }
  new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => { v.controls = true; }); else if (v.dataset.on !== "1") v.pause(); }, { threshold: .25 }).observe(v);
});
}
