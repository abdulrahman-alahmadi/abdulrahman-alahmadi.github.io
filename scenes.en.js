$$("[data-motion]").forEach((b) => { b.textContent = calm ? b.dataset.on : b.dataset.off; b.onclick = () => { try { localStorage.setItem("motion", calm ? "on" : "off"); } catch (e) {} location.reload(); }; });
/* Four line drawings in one hand: thin ink, one green for what is done. Needs core.js. */
{
const RTL = document.documentElement.dir === "rtl", flip = RTL ? ' transform="translate(600 0) scale(-1 1)"' : "";
const svg = (el, body, turn) => { el.innerHTML = `<svg viewBox="0 0 600 320" aria-hidden="true"><g${turn ? flip : ""}>${body}</g></svg>`; return (s) => el.querySelector(s); };
const loop = (el, dur, still, draw) => { let t = 0; draw(still, 0); if (!calm) whileSeen(el, (dt) => { t += dt / 1000; draw((t / dur) % 1, t); }); };
const pts = (f, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return `${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join("L");
const LEM = Array.from({ length: 121 }, (_, i) => { const a = Math.PI / 2 + i / 120 * Math.PI * 2, k = 1 + Math.sin(a) ** 2; return `${(300 + 250 * Math.cos(a) / k).toFixed(1)} ${(160 + 330 * Math.sin(a) * Math.cos(a) / k).toFixed(1)}`; }).join("L");
const ART = {
  /* the plan is dashed; the real line drifts, is corrected, and meets it */
  bars(el) {
    const plan = (x) => 262 - 195 * ((x - 50) / 490) ** 1.35, real = (x) => { const k = (x - 50) / 490; return plan(x) + 70 * k ** .8 * Math.sin(k * 14 + 3.3) * (1 - k) ** 1.2; };
    const q = svg(el, `${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path class="tk" d="M${50 + i * 81.6} 290v10"/>`).join("")}<path class="ln" stroke-dasharray="3 11" d="M${pts(plan, 50, 540, 60)}"/><path class="ink r" pathLength="1" stroke-dasharray="1 1" d="M${pts(real, 50, 540, 160)}"/><circle class="rg" r="20"/><circle class="dt" r="9"/>`);
    const r = q(".r"), d = q(".dt"), g = q(".rg"), tk = $$(".tk", el);
    loop(el, 8, .8, (u) => { const k = io(u / .68), x = 50 + 490 * k, y = real(x), f = clamp((u - .92) / .08), p = clamp((u - .68) / .2); let L = r.L || (r.L = r.getTotalLength()); let a = 0, b = 1; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; r.getPointAtLength(m * L).x < x ? a = m : b = m; } r.style.strokeDashoffset = 1 - b; d.setAttribute("cx", x); d.setAttribute("cy", y); d.classList.toggle("ok", p > 0); g.setAttribute("cx", x); g.setAttribute("cy", y); g.setAttribute("r", 9 + 26 * ease(p)); g.style.opacity = p > 0 ? 1 - p : 0; r.style.opacity = d.style.opacity = 1 - f; tk.forEach((e, i) => e.classList.toggle("on", x >= 50 + i * 81.6)); });
  },
  /* many loose requests join one line; past the gate each one is done */
  track(el) {
    const Y = [40, 84, 128, 172, 216, 260, 292], P = Y.map((y) => `M30 ${y}C190 ${y} 200 166 340 166H570`);
    const q = svg(el, `${P.map((d) => `<path class="ln" d="${d}"/>`).join("")}<path class="ink" d="M340 166H570"/><circle class="gt" cx="352" cy="166" r="19"/>${Y.map(() => '<circle class="dt" r="8"/>').join("")}`, true);
    const ps = $$(".ln", el), ds = $$(".dt", el), L = ps.map((p) => p.getTotalLength()), ord = [3, 0, 5, 1, 6, 2, 4], g = q(".gt");
    loop(el, 9, .55, (u) => { let hit = 0; ds.forEach((d, i) => { const v = (u + ord[i] / 7) % 1, c = ps[i].getPointAtLength(L[i] * v); d.setAttribute("cx", c.x); d.setAttribute("cy", c.y); d.classList.toggle("ok", c.x > 352); d.style.opacity = Math.min(1, v * 14, (1 - v) * 14); hit = Math.max(hit, 1 - Math.abs(c.x - 352) / 34); }); g.setAttribute("r", 19 + 5 * clamp(hit)); });
  },
  /* sixty minutes given back, one mark at a time */
  clock(el) {
    const q = svg(el, `<g transform="translate(300 160)">${Array.from({ length: 60 }, (_, i) => `<path class="mk" d="M0 ${i % 5 ? -118 : -106}V-134" transform="rotate(${i * 6})"/>`).join("")}<path class="ink h" d="M0 0V-84"/><path class="ink m" d="M0 0V-52"/><circle class="dt" r="8"/></g>`);
    const m = $$(".mk", el), h = q(".h"), s = q(".m");
    loop(el, 10, .62, (u) => { const k = io(u / .8), out = io((u - .9) / .1); m.forEach((e, i) => { e.classList.toggle("on", i / 60 < k && i / 60 >= out); }); h.setAttribute("transform", `rotate(${360 * k})`); s.setAttribute("transform", `rotate(${-60 + 30 * k + 30 * 0})`); });
  },
  /* people leave, and the path brings them back through the same door */
  back(el) {
    const q = svg(el, `<path class="ln p" d="M${LEM}Z"/><circle class="rg" cx="300" cy="160" r="30"/><circle class="gt" cx="300" cy="160" r="26"/>${[0, 1, 2, 3, 4].map(() => '<circle class="dt" r="9"/>').join("")}`);
    const p = q(".p"), L = p.getTotalLength(), ds = $$(".dt", el), g = q(".rg");
    loop(el, 13, .33, (u) => { ds.forEach((d, i) => { const v = (u + i / 5) % 1, c = p.getPointAtLength(L * v); d.setAttribute("cx", c.x); d.setAttribute("cy", c.y); d.classList.toggle("ok", v > .5); }); const w = (u * 10) % 1; g.setAttribute("r", 26 + 34 * w); g.style.opacity = .7 * (1 - w); });
  },
};
$$("[data-art]").forEach((e) => ART[e.dataset.art](e));
}
/* Looping illustrations and the strategy section. Needs core.js. */
{
const NS = "http://www.w3.org/2000/svg";
const svg = (el, vb, body, label) => { el.innerHTML = `<svg viewBox="${vb}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${body}</svg>`; return (s) => el.querySelector(s); };
const loop = (el, dur, still, draw) => { let t = 0; draw(calm ? still : 0, 0); if (!calm) whileSeen(el, (dt) => { t += dt / 1000; draw((t / dur) % 1, t); }); };
const wave = (u, a, b) => ease((u - a) / (b - a));
const at = (e, x, y, s = 1, r = 0) => e.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${Math.max(.001, s)})`);
const box = '<rect x="-34" y="-30" width="68" height="60" rx="12" fill="var(--deep)"/><path d="M-10-30v22l10-7 10 7v-22" fill="var(--mist)"/>';
const LTR = document.documentElement.dir === "ltr", FX = LTR ? 'transform="scale(-1 1)"' : "";
const tick = '<circle r="19" fill="var(--ok)" stroke="var(--card)" stroke-width="4"/><path ' + FX + ' d="M-8 1l5 6 11-13" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>';



/* ---------- strategies: goal, steps, check the figure, change the plan, then finish */
{
  const P = window.PLANS || [], el = document.querySelector(".tn"), bs = $$(".sl button", el), li = $$(".sg li", el), goal = el.querySelector(".sgl b"), tag = el.querySelector(".sgl em"), mt = el.querySelector(".mt"), sr = el.querySelector(".sr");
  let run = 0, auto = true, seen = false; const wait = (ms) => new Promise((r) => setTimeout(r, calm ? 0 : ms));
  const swap = (e, t) => { e.textContent = t; if (!calm) e.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 700, easing: "cubic-bezier(.22,1,.36,1)" }); };
  const play = async (i) => {
    const me = ++run, ok = () => me === run, p = P[i]; bs.forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    li.forEach((l) => l.className = ""); mt.className = "mt"; mt.style.setProperty("--m", "0%"); swap(goal, p[2]); tag.textContent = p[1] ? "Applied at Pura" : "Ready to apply"; li.forEach((l, k) => swap(l.querySelector("b"), p[3][k])); swap(sr, "Starting the steps");
    const step = async (k, m) => { li[k].className = "now"; await wait(900); if (!ok()) return; li[k].className = "on"; mt.style.setProperty("--m", m + "%"); await wait(650); };
    await wait(700); for (let k = 0; k < 4; k++) { if (!ok()) return; await step(k, [12, 26, 41, 58][k]); }
    if (!ok()) return; swap(sr, p[4]); li[3].className = "now"; await wait(3000); if (!ok()) return;
    li[2].className = "now"; li[3].className = ""; await wait(900); if (!ok()) return; await step(2, 74); if (!ok()) return; await step(3, 100); if (!ok()) return;
    mt.classList.add("ok"); swap(sr, "Target reached: we lock in what worked and document it."); await wait(4200); if (ok() && auto && seen && !calm) play((i + 1) % P.length);
  };
  bs.forEach((b, i) => b.onclick = () => { auto = false; play(i); }); new IntersectionObserver(([e]) => { const w = seen; seen = e.isIntersecting; if (seen && !w && auto) play(0); }, { threshold: .3 }).observe(el);
}

/* ---------- the plan that rewrites itself when a KPI moves */
{
  const el = document.querySelector(".pn"), ks = $$(".kp", el), ol = el.querySelector(".mv"), S = { cash: 1, orders: 0, stock: 2 };
  const MV = [
    ["Protect cash, delay expenses", (s) => s.cash === 0 ? 9 : s.cash === 1 ? 2.2 : .5],
    ["Profitable offer to move stock", (s) => s.stock === 2 ? 7.5 - s.orders : s.stock === 1 ? 2.6 - s.orders * .4 : 0],
    ["Win back past customers", (s) => s.stock === 0 ? 1.2 : 5.6 - s.orders * 1.7 + (s.cash === 0 ? 1.4 : 0)],
    ["Increase ads", (s) => s.cash === 0 || s.stock === 0 ? 0 : 2 + (2 - s.orders) * 1.5 + (s.cash === 2 ? 2 : 0)],
    ["Reorder in instalments", (s) => s.stock === 0 ? (s.cash === 0 ? 5 : 8.5) : s.stock === 1 ? 1.5 + s.orders * 1.3 : 0],
  ];
  const li = MV.map((m) => { const e = document.createElement("li"); e.innerHTML = `<i></i><b>${m[0]}</b><span></span>`; ol.append(e); return e; });
  const put = () => {
    const sc = MV.map((m, i) => [i, m[1](S)]).sort((a, b) => b[1] - a[1]), was = li.map((e) => e.offsetTop);
    sc.forEach(([i, v], r) => { const e = li[i], off = v <= .5; ol.append(e); e.className = off ? "off" : r < 2 ? "now" : ""; e.querySelector("span").textContent = off ? "Paused" : r < 2 ? "Now" : "Next"; e.querySelector("i").style.transform = `scaleX(${off ? 0 : .22 + v / 11.6})`; });
    if (!calm) li.forEach((e, i) => { const dy = was[i] - e.offsetTop; if (dy) e.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 620, easing: "cubic-bezier(.22,1,.36,1)" }); });
    ks.forEach((k) => $$("button", k).forEach((b) => b.setAttribute("aria-pressed", +b.value === S[k.dataset.k])));
  };
  let auto = !calm, t = 0, n = 0; const DEMO = [{ cash: 0 }, { orders: 2 }, { stock: 0 }, { cash: 2 }, { stock: 2, orders: 0 }, { cash: 1 }];
  ks.forEach((k) => $$("button", k).forEach((b) => b.onclick = () => { auto = false; S[k.dataset.k] = +b.value; put(); }));
  put(); whileSeen(el, (ms) => { if (!auto) return; if ((t += ms) > 3400) { t = 0; Object.assign(S, DEMO[n++ % DEMO.length]); put(); } });
}

/* ---------- the week: ticks fill day by day */
{ const el = document.querySelector(".wm"), I = $$("td i", el).map((i) => [i, i.parentElement.cellIndex]); if (calm) I.forEach(([i]) => i.classList.add("on")); else { let t = 0; whileSeen(el, (dt) => { t = (t + dt / 1000) % 9; I.forEach(([i, d]) => i.classList.toggle("on", t > .3 + d * .7)); }); } }

/* ---------- control room: collect, filter, ask, run */
{
  const el = document.querySelector(".cr"), v = el.querySelector(".cv"), ok = el.querySelector(".ok"), halt = el.querySelector(".hl"), st = el.querySelector(".cs"), num = el.querySelector(".cn");
  const q = svg(v, "0 0 1200 330", `<path d="M1200 165H0" stroke="#404040" stroke-width="86"/><path class="d" d="M1200 165H0" stroke="var(--mist)" stroke-opacity=".5" stroke-width="4" stroke-dasharray="4 24" stroke-linecap="round"/><g transform="translate(850 165)"><rect x="-46" y="-92" width="92" height="184" rx="24" fill="var(--mist)"/><path d="M-22-26h44L5 0v26l-10 8V0z" fill="var(--deep)"/></g><g class="gate" transform="translate(415 165)"><rect class="gt" x="-11" y="-92" width="22" height="92" rx="9" fill="var(--pap)"/><rect class="gb" x="-11" y="0" width="22" height="92" rx="9" fill="var(--pap)"/></g><g class="it"></g><g class="lp" transform="translate(415 32)"><circle r="17" fill="var(--pap)"/></g>`, "Tasks pass a filter, wait for approval, then run");
  const lamp = q(".lp circle"), led = el.querySelector("header>i"), it = q(".it"), gt = q(".gt"), gb = q(".gb"), dash = q(".d"); let I = [], T = 0, born = 0, k = 0, open = 0, gate = 0, stop = false, done = 0, off = 0, man = false, wait = 0;
  const add = (x) => { const g = document.createElementNS(NS, "g"), dup = k++ % 4 === 2; g.innerHTML = `<rect x="-25" y="-25" width="50" height="50" rx="14" fill="${dup ? "none" : "var(--pap)"}" stroke="${dup ? "#e07a6b" : "var(--pap)"}" stroke-width="5" ${dup ? 'stroke-dasharray="9 8"' : ""}/>${dup ? "" : '<path ' + FX + ' d="M-10 1l7 8 14-16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>'}`; it.append(g); I.push({ g, x, y: 165, dup, o: 1, sent: false }); };
  const say = () => { const n = I.filter((i) => !i.dup && !i.sent && i.x < 800).length; st.textContent = stop ? "Everything is stopped" : gate ? "Running the batch" : n > 3 ? "Waiting for your approval" : "Collecting and filtering"; ok.disabled = stop || !!gate || n < 1; ok.classList.toggle("call", !ok.disabled && n > 3); num.textContent = done; const c = stop ? "#e07a6b" : gate ? "#5cc39a" : n > 3 ? "#cdb57c" : "var(--pap)"; lamp.style.fill = c; led.style.background = c; };
  const go = () => { if (stop || gate) return; gate = 1; I.forEach((i) => { if (!i.dup && !i.sent && i.x < 800) i.sent = true; }); };
  ok.onclick = () => { man = true; go(); }; halt.onclick = () => { stop = !stop; halt.setAttribute("aria-pressed", stop); halt.textContent = stop ? "Start again" : "Stop everything"; el.classList.toggle("stop", stop); say(); };
  const step = (ms) => {
    if (stop) return; const s = ms / 1000; T += s; off += s * 60; dash.style.strokeDashoffset = -off;
    const line = I.filter((i) => !i.dup && !i.sent); if (T - born > .95 && line.length < 6) { born = T; add(1240); }
    let slot = 0; I.forEach((i) => { const min = i.sent ? -80 : 470 + 62 * slot; if (!i.dup && !i.sent) slot++; if (i.dup && i.x < 846) { i.y += 210 * s; i.o = clamp(1 - (i.y - 205) / 90); i.x -= 26 * s; } else i.x = Math.max(min, i.x - (i.sent ? 330 : 165) * s); if (i.sent && !i.ok && i.x < 415) { i.ok = 1; done++; const p = i.g.querySelector("path"); if (p) { p.setAttribute("opacity", 1); const r = i.g.querySelector("rect"); r.setAttribute("fill", "#3fa57c"); r.setAttribute("stroke", "#3fa57c"); } } at(i.g, i.x, i.y, 1, i.dup && i.y > 165 ? (i.y - 165) * .4 : 0); i.g.style.opacity = i.o; });
    I = I.filter((i) => { const keep = i.x > -70 && i.o > 0; if (!keep) i.g.remove(); return keep; });
    if (gate && !I.some((i) => i.sent && i.x > 380)) gate = 0; open += ((gate ? 1 : 0) - open) * (1 - Math.exp(-ms / 110)); gt.setAttribute("transform", `translate(0 ${-78 * open})`); gb.setAttribute("transform", `translate(0 ${78 * open})`);
    wait = slot >= 5 && line.every((i) => i.x < 850) ? wait + ms : 0; if (!man && wait > 1700) { ok.animate([{ transform: "scale(1)" }, { transform: "scale(.93)" }, { transform: "scale(1)" }], 340); go(); wait = 0; } say();
  };
  for (let i = 0; i < 260; i++) step(33); if (!calm) whileSeen(v, step);
  /* the same engine, six uses */
  const U = window.USES || [], us = $$(".us button", el), cl = $$(".cl li", el), cw = el.querySelector(".cw"), al = el.querySelector(".ca p"), COL = ["#5cc39a", "#cdb57c", "#e07a6b"];
  let ua = !calm, ut = 0, ui = 0; const use = (i) => { ui = i; const u = U[i]; us.forEach((b, k) => b.setAttribute("aria-pressed", k === i)); cl.forEach((l, k) => l.textContent = u[1][k]); al.textContent = u[3];
    cw.replaceChildren(...u[2].map(([n, w, c]) => { const p = document.createElement("p"), b = document.createElement("b"), t = document.createElement("span"), f = document.createElement("i"); b.textContent = n; b.style.fontWeight = 600; f.style.cssText = `background:${COL[c]};--v:0%`; t.append(f); p.append(b, t); requestAnimationFrame(() => requestAnimationFrame(() => f.style.setProperty("--v", w + "%"))); return p; }));
    if (!calm) [...cl, al].forEach((e, k) => e.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: k * 60, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" })); };
  us.forEach((b, i) => b.onclick = () => { ua = false; use(i); }); use(0); whileSeen(el, (ms) => { if (ua && (ut += ms) > 5200) { ut = 0; use((ui + 1) % U.length); } });
}

/* ---------- ninety days: the bars fill as they come into view */
$$(".pl li").forEach((l, i) => once([l], () => l.style.setProperty("--go", 1)));

/* ---------- movement between sections: one glide, no steps */
{
  const root = document.documentElement, max = () => root.scrollHeight - innerHeight, fine = matchMedia("(hover:hover) and (pointer:fine)").matches; let to = scrollY, cur = scrollY, on = false, last = 0, tau = 170;
  const go = (n) => { const dt = Math.min(50, n - (last || n)); last = n; cur += (to - cur) * (1 - Math.exp(-dt / tau)); if (Math.abs(to - cur) < .4) { cur = to; on = false; } scrollTo({ top: cur, behavior: "instant" }); if (on) requestAnimationFrame(go); };
  const glide = (y, t) => { tau = t; to = Math.max(0, Math.min(max(), y)); if (!on) { on = true; cur = scrollY; last = 0; requestAnimationFrame(go); } };
  if (!calm) {
    if (fine) addEventListener("wheel", (e) => { if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; e.preventDefault(); const d = e.deltaMode === 1 ? e.deltaY * 34 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY; glide((on ? to : scrollY) + d, 170); }, { passive: false });
    ["touchstart", "pointerdown", "keydown"].forEach((k) => addEventListener(k, () => { on = false; }, { passive: true, capture: true }));
    $$(".nav a[href^='#']").forEach((a) => a.addEventListener("click", (e) => { const b = document.querySelector(a.hash); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); const sc = document.querySelector(".sc"); glide(a.hash === "#k" ? sc.offsetTop + (sc.offsetHeight - innerHeight) * .86 : b.getBoundingClientRect().top + scrollY - 30, 330); history.replaceState(null, "", a.hash); }, true));
    /* each section rises in and settles, then eases away */
    const S = $$("main>section.wrap:not(.dr):not(.sn)").map((e) => ({ e, a: 0, z: 0 })), pin = document.querySelector(".stk"); let pz = 0;
    let lt = 0; const frame = (n) => { const dt = Math.min(60, n - (lt || n)), k = 1 - Math.exp(-dt / 150), H = innerHeight; lt = n;
      for (const s of S) { const top = s.e.offsetTop - scrollY, bot = top + s.e.offsetHeight; if (top > H * 1.4 || bot < -H * .4) { s.a = top > 0 ? 0 : 1; continue; } const a = ease((H - top) / (H * .62)), z = clamp((H * .34 - bot) / (H * .34)); s.a += (a - s.a) * k; s.z += (z - s.z) * k; s.e.style.opacity = (Math.min(1, .05 + s.a) * (1 - s.z * .85)).toFixed(3); s.e.style.transform = s.a > .998 && s.z < .002 ? "none" : `translate3d(0,${((1 - s.a) * 90 - s.z * 50).toFixed(1)}px,0) scale(${(1 - (1 - s.a) * .035 - s.z * .02).toFixed(4)})`; }
      requestAnimationFrame(frame); }; requestAnimationFrame(frame);
  }
}
/* ---------- the CV: a plain download on the site, and the viewer's own save inside a preview */
$$("[data-cv]").forEach((a) => a.addEventListener("click", async (e) => { if (!window.claude || !window.claude.use) return; e.preventDefault(); try { const d = await window.claude.use("downloads"); if (!d) return; const r = await fetch(a.getAttribute("href")); await d.save({ filename: a.getAttribute("href"), data: await r.blob() }); } catch (x) { console.log("cv", String(x)); } }));
}
