"use strict";
/* motion is on for everyone, with a visible switch to stop it */
const calm = (() => { try { return localStorage.getItem("motion") === "off"; } catch (e) { return false; } })();
if (calm) document.documentElement.classList.add("still");
document.documentElement.classList.add("js");
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => 1 - (1 - clamp(x)) ** 4;
const io = (x) => (x = clamp(x), x < .5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2);
const mix = (a, b, k) => a + (b - a) * k;

/* ---------- a loop that only runs while the element is on screen */
function whileSeen(el, tick) {
  let on = false, last = 0;
  const step = (now) => { if (!on) return; tick(Math.min(60, now - (last || now)), now); last = now; requestAnimationFrame(step); };
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; last = 0; if (on && !was) requestAnimationFrame(step); }).observe(el);
}

/* ---------- the motion graphic: 24 seconds, drawn from the clock */
const JOBS = ["New order", "Invoice", "Stock", "Shipment", "Enquiry", "Report", "Follow-up", "Return", "Quote", "Meeting", "Supply", "Content"];
const LINES = [[0, 4.6, "Every day, the same tasks"], [5, 9.6, "I put them on one clear path"], [10, 14.8, "Then I build what runs them"], [15.2, 19.8, "And I measure the effect"]];
/* the picture follows the voice: pairs of voice second, picture second */
const warp = (M, x) => { if (!M) return x; let i = 0; while (i < M.length - 2 && x >= M[i + 1][0]) i++; const [a, p] = M[i], [b, q] = M[i + 1]; return p + (q - p) * Math.max(0, Math.min(1, (x - a) / (b - a))); };
function film(el) {
  const mini = el.classList.contains("mini"), W = 1600, H = 900, END = 24;
  const big = innerWidth < 700, seed = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v); };
  const nodes = ["Receive", "Check", "Run", "Report"];
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Short clip: scattered tasks are put on one path, then automated, then measured by 72% order growth">
  <g class="jobs">${JOBS.slice(0, big ? 6 : 12).map((j) => `<g><rect x="-140" y="-52" width="280" height="104" rx="20" fill="currentColor" fill-opacity=".07"/><rect class="hit" x="-140" y="-52" width="280" height="104" rx="20" fill="var(--fa,var(--a))" opacity="0"/><text y="16" font-size="46" font-weight="600">${j}</text></g>`).join("")}</g>
  <g class="pipe" opacity="0"><line x1="240" x2="1360" y1="500" y2="500" stroke="currentColor" stroke-opacity=".22" stroke-width="10" stroke-linecap="round"/><line class="run" x1="240" x2="240" y1="500" y2="500" stroke="var(--ok,var(--a))" stroke-width="10" stroke-linecap="round"/>${nodes.map((n, i) => `<g class="nd" transform="translate(${240 + i * 373.3} 500)"><circle r="58" fill="var(--fbg,#0b0c10)" stroke="currentColor" stroke-opacity=".4" stroke-width="6"/><circle class="f" r="55" fill="var(--ok,var(--a))"/><path d="M-20 2l14 15 28-31" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><text y="160" font-size="${big ? 78 : 66}" font-weight="700">${n}</text></g>`).join("")}</g>
  <g class="res" opacity="0"><rect class="b1" x="1010" width="190" rx="14" fill="currentColor" fill-opacity=".28"/><rect class="b2" x="1240" width="190" rx="14" fill="var(--ok,var(--a))"/><text x="1105" y="770" font-size="${big ? 76 : 54}">2025</text><text x="1335" y="770" font-size="${big ? 76 : 54}">2026</text><text class="pc" x="520" y="500" font-size="250" font-weight="800" style="direction:ltr">0%</text><text x="520" y="640" font-size="${big ? 84 : 68}">growth in orders</text></g>
  <text class="fcap" x="800" y="165" font-size="96" font-weight="700"></text>
  <g class="fin" opacity="0"><text x="800" y="410" font-size="118" font-weight="800">Hand me the task</text><text class="f2" x="800" y="580" font-size="118" font-weight="800" style="fill:var(--ffin,var(--fa,var(--a)))">Get the result</text></g></svg><div class="bar"><i></i></div><button type="button" class="pp" aria-label="Pause the clip"></button>${el.dataset.voice ? '<button type="button" class="snd" aria-pressed="false"></button>' : ""}`;
  const q = (s) => el.querySelector(s), jobs = $$(".jobs>g", el), nd = $$(".nd", el), btn = q(".pp"), bar = q(".bar i"), cap = q(".fcap");
  const icon = (p) => { btn.innerHTML = p ? '<svg viewBox="0 0 18 18"><path d="M3 2h4v14H3zM11 2h4v14h-4z"/></svg>' : '<svg viewBox="0 0 18 18"><path d="M4 2l12 7-12 7z"/></svg>'; btn.setAttribute("aria-label", p ? "Pause the clip" : "Play the clip"); };
  const draw = (t) => {
    const line = LINES.find((l) => t >= l[0] && t < l[1] + .4);
    if (line) { const k = ease((t - line[0]) / .7) * (1 - clamp((t - line[1]) / .35)); if (cap.textContent !== line[2]) cap.textContent = line[2]; cap.setAttribute("opacity", k); cap.setAttribute("transform", `translate(0 ${mix(34, 0, ease((t - line[0]) / .7))})`); } else cap.setAttribute("opacity", 0);
    jobs.forEach((g, i) => {
      const born = ease((t - .25 - i * .14) / .6), a = seed(i, 1), b = seed(i, 2);
      const mx = big ? 300 + (i % 3) * 500 + (a - .5) * 90 + Math.sin(t * .9 + i) * 26 : 190 + ((i * 5) % 12) / 11 * 1220 + Math.sin(t * .9 + i) * 26, my = big ? 370 + (i > 2) * 290 + (b - .5) * 70 + Math.cos(t * 1.1 + i * 2) * 24 : 290 + (i % 4) * 142 + Math.cos(t * 1.1 + i * 2) * 24, rot = (a - .5) * 14 + Math.sin(t + i) * 2;
      const C = big ? 3 : 4, col = i % C, row = Math.floor(i / C), gx = big ? 1310 - col * 510 : 1310 - col * 340, gy = big ? 390 + row * 250 : 345 + row * 160;
      const k = io((t - 5 - i * .07) / 1.1), out = io((t - 9.7 - i * .06) / .9);
      const x = mix(mix(mx, gx, k), 240, out), y = mix(mix(my, gy, k), 500, out), s = born * mix(mix(big ? 1.5 : .82 + b * .3, big ? 1.65 : 1.14, k), .12, out);
      g.setAttribute("transform", `translate(${x} ${y}) rotate(${rot * (1 - k)}) scale(${Math.max(.001, s)})`);
      g.setAttribute("opacity", born * (1 - clamp((out - .8) * 5)));
      const hit = ease((t - 6.7 - i * .13) / .35); g.querySelector(".hit").setAttribute("opacity", hit); g.querySelector("text").style.fill = hit > .5 ? "var(--fon,#fff)" : "";
    });
    const p = ease((t - 10.3) / .8) * (1 - clamp((t - 14.8) / .4)); q(".pipe").setAttribute("opacity", p);
    const r = clamp((t - 10.9) / 3); q(".run").setAttribute("x2", mix(240, 1360, r));
    nd.forEach((g, i) => { const k = ease((t - 10.9 - i + .06) / .22); g.querySelector(".f").setAttribute("transform", `scale(${Math.max(.001, k)})`); g.querySelector("path").setAttribute("opacity", k); });
    const v = ease((t - 15.4) / .6) * (1 - clamp((t - 19.8) / .4)), g1 = ease((t - 15.7) / 1), g2 = ease((t - 16.2) / 1.7); q(".res").setAttribute("opacity", v);
    for (const [s, h] of [[".b1", 270 * g1], [".b2", 270 * 1.722 * g2]]) { q(s).setAttribute("height", Math.max(0, h)); q(s).setAttribute("y", 690 - h); }
    q(".pc").textContent = Math.round(72 * g2) + "%";
    const f = ease((t - 20.3) / .8) * (1 - clamp((t - 23.5) / .5)); q(".fin").setAttribute("opacity", f); q(".fin").setAttribute("transform", `translate(${800 * (1 - mix(.94, 1, f))} ${450 * (1 - mix(.94, 1, f))}) scale(${mix(.94, 1, f)})`);
    const f2 = ease((t - 21.6) / .6); q(".f2").setAttribute("opacity", f2); q(".f2").setAttribute("transform", `translate(0 ${mix(40, 0, f2)})`);
    bar.style.transform = `scaleX(${t / END})`;
  };
  let t = calm ? 18.8 : +(el.dataset.t || 0), play = !calm; icon(play); draw(t);
  const M = el.dataset.map ? JSON.parse(el.dataset.map) : null; const snd = q(".snd"); let au = null, on = false;
  const face = () => { if (!snd) return; snd.setAttribute("aria-pressed", on); snd.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7.5h3l4.5-4v13L6 12.5H3z"/>${on ? '<path d="M13 7c1.6 1.6 1.6 4.4 0 6M15.4 4.8c2.9 2.9 2.9 7.5 0 10.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' : '<path d="M13.3 7.8l4.4 4.4M17.7 7.8l-4.4 4.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'}</svg><span>${on ? "Mute" : "Watch with sound"}</span>`; };
  const mute = () => { on = false; if (au) au.pause(); face(); }; face();
  if (snd) snd.onclick = async () => { if (on) return mute(); if (!au) { au = new Audio(el.dataset.voice); au.preload = "auto"; au.onended = () => { mute(); t = calm ? 18.8 : 0; play = !calm; icon(play); draw(t); }; } au.currentTime = 0; t = 0; play = true; on = true; icon(true); face(); try { await au.play(); } catch (e) { mute(); } };
  btn.onclick = () => { play = !play; icon(play); if (on) play ? au.play() : au.pause(); };
  new IntersectionObserver(([e]) => { if (!e.isIntersecting && on) { mute(); } }).observe(el);
  el.seek = (x) => { play = false; t = x; draw(t); };
  whileSeen(el, (dt) => { if (!play) return; t = on ? Math.min(END - .02, warp(M, au.currentTime)) : (t + dt / 1000 * (mini ? 1.25 : 1)) % END; draw(t); });
}

/* ---------- the real weekly schedule, Riyadh time */
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const RUNS = [...DAYS.map((_, d) => [d, 21, 17, "Daily stock and ads alert"]), [0, 22, 47, "Finance file updated from orders"], [3, 22, 47, "Finance file updated from orders"], [1, 8, 50, "Store data and KPI sync"], [1, 8, 52, "Content publishing check"]].sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
const hm = (h, m) => `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
const riyadh = () => { const d = new Date(Date.now() + 108e5); return { d: d.getUTCDay(), m: d.getUTCHours() * 60 + d.getUTCMinutes(), s: d.getUTCSeconds() }; };
function week(el) {
  el.innerHTML = `<div class="wk">${DAYS.map((n, d) => `<div><b>${n}</b>${RUNS.map((r, i) => r[0] === d ? `<u data-i="${i}" style="top:${15 + (r[1] + r[2] / 60) / 24 * 80 + (r[2] === 52 ? 6.5 : 0)}%"></u>` : "").join("")}<s></s></div>`).join("")}</div><p class="wl"></p>`;
  const cols = $$(".wk>div", el), us = $$("u", el), log = el.querySelector(".wl"); let t = 0, shown = -1;
  const say = (i) => { const r = RUNS[i]; log.innerHTML = `<span>${DAYS[r[0]]}</span><span class="n">${hm(r[1], r[2])}</span><span>${r[3]}</span>`; };
  say(0); if (calm) { us.forEach((u) => u.classList.add("on")); return; }
  whileSeen(el, (dt) => {
    t = (t + dt / 1000 / 1.5) % 7.6; const d = Math.floor(t), h = (t - d) * 24;
    cols.forEach((c, i) => { c.classList.toggle("now", i === d); if (i === d) c.querySelector("s").style.top = 15 + h / 24 * 80 + "%"; });
    let cur = -1; us.forEach((u) => { const r = RUNS[u.dataset.i], on = d > r[0] || (d === r[0] && h >= r[1] + r[2] / 60); u.classList.toggle("on", on); if (on) cur = Math.max(cur, +u.dataset.i); });
    if (cur !== shown && cur >= 0) { shown = cur; say(cur); }
  });
}
function next(el) {
  const go = () => { const n = riyadh(), now = n.d * 1440 + n.m + n.s / 60; let best = null; for (const r of RUNS) { let w = r[0] * 1440 + r[1] * 60 + r[2] - now; if (w <= 0) w += 10080; if (!best || w < best[0]) best = [w, r]; } const s = Math.round(best[0] * 60), h = Math.floor(s / 3600); el.querySelector("[data-left]").textContent = `${hm(h, Math.floor(s % 3600 / 60))}:${String(s % 60).padStart(2, "0")}`; el.querySelector("[data-job]").textContent = best[1][3]; };
  go(); setInterval(go, 1000);
}

/* ---------- small parts */
const once = (els, f, o = {}) => { const ob = new IntersectionObserver((l) => l.filter((e) => e.isIntersecting).forEach((e, i) => { ob.unobserve(e.target); f(e.target, i); }), { rootMargin: "0px 0px -8% 0px", ...o }); els.forEach((e) => ob.observe(e)); };
function count(el) { const to = +el.dataset.n, dp = (el.dataset.n.split(".")[1] || "").length, pre = el.dataset.pre || "", suf = el.dataset.suf || ""; const put = (v) => el.textContent = pre + v.toFixed(dp) + suf; if (calm) return put(to); const t0 = performance.now(); const go = (t) => { const k = ease((t - t0) / 1600); put(to * k); if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }
function ring(el) { /* drag, buttons and arrow keys turn a 3D ring of cards */
  const st = el.querySelector(".ring"), c = [...st.children], n = c.length; let a = 0, to = 0, drag = null, idle = 0;
  const lay = () => { const w = c[0].offsetWidth, R = Math.max(w * .62, w * 1.12 / 2 / Math.tan(Math.PI / n)); el.R = R; c.forEach((x, i) => { x.style.transform = `rotateY(${i * 360 / n}deg) translateZ(${R}px)`; }); put(); };
  const put = () => { st.style.transform = `translateZ(${-el.R}px) rotateY(${a}deg)`; c.forEach((x, i) => { const f = Math.cos((a + i * 360 / n) * Math.PI / 180); x.style.opacity = f < -.1 ? 0 : .25 + .75 * clamp(f * 1.25); x.style.visibility = f < -.1 ? "hidden" : ""; }); };
  const turn = (k) => { to = (Math.round(to / (360 / n)) + k) * 360 / n; idle = 0; if (calm) { a = to; put(); } };
  $$("[data-turn]", el).forEach((b) => b.onclick = () => turn(+b.dataset.turn)); el.tabIndex = 0;
  el.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") turn(-1); if (e.key === "ArrowRight") turn(1); });
  st.parentElement.addEventListener("pointerdown", (e) => { drag = [e.clientX, to]; }); addEventListener("pointermove", (e) => { if (drag) { to = drag[1] + (e.clientX - drag[0]) * .16; idle = 0; } }); addEventListener("pointerup", () => { if (drag) { drag = null; turn(0); } }); addEventListener("pointercancel", () => { drag = null; });
  addEventListener("resize", lay); lay(); if (calm) return;
  whileSeen(el, (dt) => { idle += dt; if (!drag && idle > 3800) turn(-1); a += (to - a) * (1 - Math.exp(-dt / 170)); put(); });
}
/* scroll progress of a tall section, smoothed so that a mouse wheel does not step */
function scrub(el, f) {
  let v = -1, to = 0; const read = () => { const r = el.getBoundingClientRect(); to = clamp(-r.top / Math.max(1, r.height - innerHeight)); };
  read(); addEventListener("scroll", read, { passive: true }); addEventListener("resize", () => { read(); v = -1; });
  if (calm) { f(1); return; }
  whileSeen(el, (dt) => { const n = v < 0 ? to : v + (to - v) * (1 - Math.exp(-dt / 90)); if (Math.abs(n - v) > .0002) { v = n; f(v); } });
}
/* layers that lean a little towards the pointer */
function lean(el) {
  if (calm || !matchMedia("(hover:hover) and (pointer:fine)").matches) return;
  const ls = $$("[data-z]", el); let x = 0, y = 0, tx = 0, ty = 0;
  el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; }); el.addEventListener("pointerleave", () => { tx = ty = 0; });
  whileSeen(el, (dt) => { const k = 1 - Math.exp(-dt / 220); x += (tx - x) * k; y += (ty - y) * k; ls.forEach((l) => { l.style.translate = `${(-x * l.dataset.z).toFixed(2)}px ${(-y * l.dataset.z * .5).toFixed(2)}px`; }); });
}
function calc(el) { const [m, x] = $$("input", el), go = () => { const h = Math.round(m.value * x.value * 48 / 60); el.querySelector("[data-m]").textContent = m.value; el.querySelector("[data-x]").textContent = x.value; el.querySelector("[data-h]").textContent = h.toLocaleString("en"); el.querySelector("[data-w]").textContent = (h / 8).toFixed(h < 80 ? 1 : 0); }; m.oninput = x.oninput = go; go(); }
{
  $$(".film").forEach(film); $$(".week").forEach(week); $$("[data-next]").forEach(next); $$(".stage").forEach(ring); $$("[data-calc]").forEach(calc); $$("[data-lean]").forEach(lean);
  once($$("[data-n]"), count); once($$(".rv"), (e, i) => { e.style.setProperty("--d", i * 75 + "ms"); e.classList.add("on"); }); once($$("[data-draw]"), (e) => e.classList.add("go"));
  const flip = (s) => [...s].reverse().join("");
  $$("[data-wa]").forEach((a) => { a.href = `https://wa.me/${flip("009099495669")}?text=${encodeURIComponent("Hello, I saw your website and would like to discuss a job opportunity.")}`; a.target = "_blank"; a.rel = "noopener noreferrer"; });
  $$("[data-mail]").forEach((a) => { const m = flip("moc.liamg@669idamhala.bA"); a.href = "mailto:" + m; a.textContent = m; });
}
