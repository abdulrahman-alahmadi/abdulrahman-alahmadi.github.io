/* PURA AI: press the desktop icon, the window opens, then its screens change */
$$("[data-ai]").forEach((el) => {
const C = JSON.parse(el.dataset.ai), P = $$(".aw picture", el), B = $$(".at button", el), w = el.querySelector(".aw"), ic = el.querySelector(".ai0"), cap = el.querySelector(".ac");
let i = 0, t = 0, on = calm, auto = !calm, busy = false;
const go = (k) => { i = k; t = 0; P.forEach((p, j) => p.classList.toggle("on", j === k)); B.forEach((b, j) => b.setAttribute("aria-pressed", j === k)); if (cap.textContent !== C[k]) { cap.textContent = C[k]; if (!calm) cap.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" }); } };
const open = () => { if (busy) return; go(0); if (calm) { el.classList.add("op"); return; } busy = true; on = false; el.classList.remove("op"); ic.classList.remove("pr"); setTimeout(() => ic.classList.add("pr"), 650); setTimeout(() => { el.classList.add("op"); }, 1050); setTimeout(() => { busy = false; on = true; t = 0; }, 1900); };
B.forEach((b, k) => b.onclick = () => { auto = false; on = true; el.classList.add("op"); go(k); });
el.querySelector(".ab").onclick = () => { auto = true; el.querySelector(".as").scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" }); open(); };
go(0); if (calm) el.classList.add("op"); let first = true;
whileSeen(el.querySelector(".as"), (dt) => { if (calm) return; if (first) { first = false; open(); } if (!on || !auto) return; t += dt; if (t > 4600) go((i + 1) % P.length); });
});
/* small drawings rest while they are off the screen */
$$(".mg a").forEach((e) => new IntersectionObserver(([x]) => e.classList.toggle("zz", !x.isIntersecting)).observe(e));
