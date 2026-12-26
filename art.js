/* The main page: value scenes, tabs, steps, links. Needs core.js. */
{
$$("[data-motion]").forEach((b) => { b.textContent = calm ? b.dataset.on : b.dataset.off; b.onclick = () => { try { localStorage.setItem("motion", calm ? "on" : "off"); } catch (e) {} location.reload(); }; });
/* the photo moves a little slower than the page */
{ const im = document.querySelector(".hero picture"); if (im && !calm) { let v = 0; whileSeen(document.querySelector(".hero"), (dt) => { v += (scrollY - v) * (1 - Math.exp(-dt / 90)); im.style.transform = `translate3d(0,${(v * .16).toFixed(1)}px,0)`; }); } }


/* ---------- every scene restarts in a loop while it is on screen */
const cyc = (el, dur, f, still) => { if (calm) return f(still); let t = 0; whileSeen(el, (dt) => { t = (t + dt / 1000) % dur; f(t); }); };
/* one order through the system: four stations, one clock */
$$("[data-jr]").forEach((el) => {
  const B = $$(".jt button", el), P = $$(".jp", el), rail = el.querySelector(".jt"), V = P.map((p) => p.querySelector(".vz"));
  const orders = (v, t) => $$(".vr", v).forEach((r, i) => { const n = Math.max(0, Math.min(3, Math.floor((t - i * .5) / 1.25))); if (r.n === n) return; r.n = n; r.querySelector(".st").textContent = window.PH[n]; r.classList.toggle("ok", n === 3); $$(".tr i", r).forEach((e, k) => e.classList.toggle("on", k <= n)); });
  const F = [orders, (v, t) => v.classList.toggle("go", t > .3), (v, t) => $$(".vq>*", v).forEach((e, i) => e.classList.toggle("on", t > .3 + i * 1.1)), (v, t) => { $$(".vc p", v).forEach((p, i) => p.classList.toggle("on", t > .3 + i * 1.4)); $$(".sr5 i", v).forEach((s, i) => s.classList.toggle("on", t > 4.2 + i * .2)); }];
  const D = [7.5, 6, 6.5, 7.5]; let i = 0, t = calm ? 99 : 0, auto = !calm;
  const go = (k) => { i = k; t = calm ? 99 : 0; B.forEach((b, n) => { b.setAttribute("aria-selected", n === k); b.tabIndex = n === k ? 0 : -1; b.classList.toggle("dn", n < k); }); P.forEach((p, n) => p.classList.toggle("on", n === k)); F[k](V[k], t); rail.style.setProperty("--p", k / 3); };
  B.forEach((b, k) => { b.onclick = () => { auto = false; go(k); }; b.onkeydown = (e) => { const r = document.dir === "rtl" ? -1 : 1, d = { ArrowRight: r, ArrowLeft: -r }[e.key]; if (!d) return; e.preventDefault(); auto = false; go((k + d + 4) % 4); B[i].focus({ preventScroll: true }); }; });
  go(0); whileSeen(el, (dt) => { if (calm) return; t += dt / 1000; F[i](V[i], t); if (auto) { rail.style.setProperty("--p", Math.min(1, (i + clamp(t / D[i])) / 3)); if (t > D[i]) go((i + 1) % 4); } });
});
/* ---------- tabs: click, tap or arrow keys */
$$("[data-tabs]").forEach((el) => {
  const bs = $$("[role=tab]", el), cs = $$(".rc", el), pn = el.querySelector(".tp");
  const set = (i, focus) => { bs.forEach((b, n) => { b.setAttribute("aria-selected", n === i); b.tabIndex = n === i ? 0 : -1; }); cs.forEach((c, n) => { c.hidden = n !== i; }); pn.setAttribute("aria-labelledby", bs[i].id); if (focus) bs[i].focus({ preventScroll: true });
    if (!calm) [...cs[i].children].forEach((e, n) => e.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { duration: 560, delay: n * 55, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }));
    if (innerWidth <= 760 && focus !== undefined) { const r = pn.getBoundingClientRect(); if (r.top > innerHeight * .55) scrollBy({ top: r.top - innerHeight * .3, behavior: calm ? "auto" : "smooth" }); } };
  bs.forEach((b, i) => { b.onclick = () => set(i, true); b.onkeydown = (e) => { const d = { ArrowDown: 1, ArrowUp: -1, ArrowLeft: document.dir === "rtl" ? 1 : -1, ArrowRight: document.dir === "rtl" ? -1 : 1 }[e.key]; if (d) { e.preventDefault(); set((i + d + bs.length) % bs.length, true); } }; });
});
/* ---------- the four steps light up one after another */
/* ---------- ready messages */
{ const flip = (s) => [...s].reverse().join(""); $$("[data-msg]").forEach((a) => { a.href = `https://wa.me/${flip("009099495669")}?text=${encodeURIComponent(a.dataset.msg)}`; a.target = "_blank"; a.rel = "noopener noreferrer"; }); }
/* ---------- which part is on screen */
{
  const as = $$(".nav a[href^='#']"), ss = as.map((a) => document.querySelector(a.hash)); const go = () => { let c = -1; ss.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .5) c = i; }); as.forEach((a, i) => i === c ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")); };
  addEventListener("scroll", () => requestAnimationFrame(go), { passive: true }); go();
}

/* ---------- movement between sections: one glide, no steps */
{
  const root = document.documentElement, max = () => root.scrollHeight - innerHeight, fine = matchMedia("(hover:hover) and (pointer:fine)").matches; let to = scrollY, cur = scrollY, on = false, last = 0, tau = 170;
  const go = (n) => { const dt = Math.min(50, n - (last || n)); last = n; cur += (to - cur) * (1 - Math.exp(-dt / tau)); if (Math.abs(to - cur) < .4) { cur = to; on = false; } scrollTo({ top: cur, behavior: "instant" }); if (on) requestAnimationFrame(go); };
  const glide = (y, t) => { tau = t; to = Math.max(0, Math.min(max(), y)); if (!on) { on = true; cur = scrollY; last = 0; requestAnimationFrame(go); } };
  if (!calm) {
    if (fine) addEventListener("wheel", (e) => { if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; e.preventDefault(); const d = e.deltaMode === 1 ? e.deltaY * 34 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY; glide((on ? to : scrollY) + d, 170); }, { passive: false });
    ["touchstart", "pointerdown", "keydown"].forEach((k) => addEventListener(k, () => { on = false; }, { passive: true, capture: true }));
    $$("a[href^='#']").forEach((a) => a.addEventListener("click", (e) => { const b = document.querySelector(a.hash); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); glide(b.getBoundingClientRect().top + scrollY - 24, 330); history.replaceState(null, "", a.hash); }, true));
    /* each section rises in and settles, then eases away */
    const S = $$("main>section.wrap").map((e) => ({ e, a: 0, z: 0 })); 
    let lt = 0; const frame = (n) => { const dt = Math.min(60, n - (lt || n)), k = 1 - Math.exp(-dt / 150), H = innerHeight; lt = n;
      for (const s of S) { const top = s.e.offsetTop - scrollY, bot = top + s.e.offsetHeight; if (top > H * 1.4 || bot < -H * .4) { s.a = top > 0 ? 0 : 1; continue; } const a = ease((H - top) / (H * .62)), z = clamp((H * .34 - bot) / (H * .34)); s.a += (a - s.a) * k; s.z += (z - s.z) * k; s.e.style.opacity = (Math.min(1, .05 + s.a) * (1 - s.z * .85)).toFixed(3); s.e.style.transform = s.a > .998 && s.z < .002 ? "none" : `translate3d(0,${((1 - s.a) * 90 - s.z * 50).toFixed(1)}px,0) scale(${(1 - (1 - s.a) * .035 - s.z * .02).toFixed(4)})`; }
      requestAnimationFrame(frame); }; requestAnimationFrame(frame);
  }
}
/* ---------- the CV: a plain download on the site, and the viewer's own save inside a preview */
$$("[data-cv]").forEach((a) => a.addEventListener("click", async (e) => { if (!window.claude || !window.claude.use) return; e.preventDefault(); try { const d = await window.claude.use("downloads"); if (!d) return; const r = await fetch(a.getAttribute("href")); await d.save({ filename: a.getAttribute("href"), data: await r.blob() }); } catch (x) { console.log("cv", String(x)); } }));
}
