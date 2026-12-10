{
const C = window.NO2_CONFIG || {}, CAT = window.NO2_CATALOG, SIZES = window.NO2_SIZES, API = window.NO2API;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const eur = n => Math.round(n).toLocaleString("es-ES");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;
const ALL = CAT.flatMap(g => g.items.map(i => ({ ...i, cat: g.cat, b2b: !!g.b2b })));
const byId = id => ALL.find(i => i.id === id);

/* ---------- Iconos ---------- */
const ICONS = {
  "lavado-premium": '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
  interior: '<path d="M7 20V9a3 3 0 0 1 3-3h1a3 3 0 0 1 3 3v6h3a2 2 0 0 1 2 2v3"/><path d="M5 20h15"/>',
  integral: '<path d="M12 2l2.4 6.2L21 9l-5 4.4L17.5 20 12 16.6 6.5 20 8 13.4 3 9l6.6-.8z"/>',
  ceramico: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  "correccion-1": '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 4v2M12 18v2M4 12h2M18 12h2"/>',
  "correccion-2": '<circle cx="12" cy="12" r="8"/><path d="M8 12a4 4 0 0 1 8 0"/><path d="M12 4v2M12 18v2"/>',
  aranazos: '<path d="M4 18L18 4"/><path d="M8 20L20 8" opacity=".5"/><path d="M14 4l6 6"/>',
  carplay: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M8 10h2v2H8zM14 10h2v2h-2z"/>',
  "insonorizacion-2": '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"/>',
  "insonorizacion-4": '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 8a5 5 0 0 1 0 8"/>',
  "web-conce": '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  "crm-conce": '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  "pack-conce": '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><path d="M17 14v6M14 17h6"/>',
};
const icon = id => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[id] || ICONS.integral}</svg>`;

/* ---------- Preloader ---------- */
const loader = $("#loader"), pctEl = $("#pct");
document.body.classList.add("loading");
let pct = 0, loaded = false;
addEventListener("load", () => loaded = true);
setTimeout(() => loaded = true, 2500);
(function tick() {
  pct = Math.min(100, pct + (loaded ? 6 : Math.max(.4, (88 - pct) * .04)));
  pctEl.textContent = Math.floor(pct);
  loader.style.setProperty("--p", pct + "%");
  if (pct < 100) requestAnimationFrame(tick);
  else setTimeout(() => { loader.classList.add("done"); document.body.classList.remove("loading"); document.body.classList.add("ready"); }, 250);
})();
if (reduce) { loaded = true; }

/* ---------- Titular letra a letra ---------- */
let ci = 0;
$$(".split").forEach(el => {
  el.innerHTML = [...el.textContent].map(ch => ch === " " ? " " : `<span class="ch" style="--i:${ci++}">${esc(ch)}</span>`).join("");
});

/* ---------- Estelas de velocidad (canvas) ---------- */
const cv = $("#speed"), ctx = cv.getContext("2d");
let W = 0, H = 0, DPR = Math.min(devicePixelRatio || 1, 2), mx = .5, my = .5, heroVisible = true;
const parts = Array.from({ length: 140 }, () => newPart(true));
function newPart(rand) {
  const a = Math.random() * Math.PI * 2;
  return { a, d: rand ? Math.random() * 600 : Math.random() * 40, v: 2 + Math.random() * 6, hot: Math.random() < .12 };
}
function size() { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
const ro = new ResizeObserver(size); ro.observe(cv);
function frame() {
  if (heroVisible) {
    ctx.clearRect(0, 0, W, H);
    const cx = W * (.5 + (mx - .5) * .12), cy = H * (.5 + (my - .5) * .12), max = Math.hypot(W, H) * .6;
    for (const p of parts) {
      p.d += p.v * (1 + p.d / 160); p.v *= 1.004;
      if (p.d > max) Object.assign(p, newPart(false));
      const len = Math.min(120, p.v * 6 + p.d * .08);
      const x1 = cx + Math.cos(p.a) * p.d, y1 = cy + Math.sin(p.a) * p.d;
      const x0 = cx + Math.cos(p.a) * (p.d - len), y0 = cy + Math.sin(p.a) * (p.d - len);
      const alpha = Math.min(1, p.d / 220) * .8;
      ctx.strokeStyle = p.hot ? `rgba(255,120,60,${alpha})` : `rgba(140,215,255,${alpha * .7})`;
      ctx.lineWidth = p.hot ? 1.6 : 1;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    }
  }
  if (!reduce) requestAnimationFrame(frame);
}
frame();
const heroObs = new IntersectionObserver(e => heroVisible = e[0].isIntersecting);
heroObs.observe($(".hero"));

/* ---------- Ratón: túnel, brillo y botones magnéticos ---------- */
const tw = $(".tunnel-wrap"), tunnel = $("#tunnel"), cursor = $(".cursor");
addEventListener("pointermove", e => {
  mx = e.clientX / innerWidth; my = e.clientY / innerHeight;
  tw.style.setProperty("--px", 50 + (mx - .5) * 24 + "%");
  tw.style.setProperty("--py", 50 + (my - .5) * 24 + "%");
  if (fine) { cursor.style.setProperty("--cx", e.clientX + "px"); cursor.style.setProperty("--cy", e.clientY + "px"); }
}, { passive: true });
if (fine && !reduce) $$(".magnetic").forEach(b => {
  b.addEventListener("pointermove", e => {
    const r = b.getBoundingClientRect();
    b.style.setProperty("--mx", (e.clientX - r.left - r.width / 2) * .25 + "px");
    b.style.setProperty("--my", (e.clientY - r.top - r.height / 2) * .35 + "px");
  });
  b.addEventListener("pointerleave", () => { b.style.setProperty("--mx", "0px"); b.style.setProperty("--my", "0px"); });
});

/* ---------- Scroll: navegación, túnel, barra de progreso, NO2 que se llena ---------- */
const nav = $("#nav"), prog = $("#navProgress"), heroInner = $(".hero-inner"), aboutBig = $(".about-big");
let lastY = 0;
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  nav.classList.toggle("scrolled", y > 40);
  nav.classList.toggle("hide", y > 600 && y > lastY + 4 && !$("#links").classList.contains("open"));
  if (y < lastY - 4) nav.classList.remove("hide");
  lastY = y;
  prog.style.setProperty("--sp", h > 0 ? y / h : 0);
  const k = Math.min(1, y / innerHeight);
  tunnel.style.setProperty("--tz", k * 900 + "px");
  tunnel.style.setProperty("--rz", k * 8 + "deg");
  heroInner.style.transform = `translateY(${k * 120}px) scale(${1 - k * .08})`;
  heroInner.style.opacity = 1 - k * 1.2;
  const r = aboutBig.getBoundingClientRect();
  const f = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height * .2)));
  aboutBig.style.setProperty("--fill", (100 - f * 100) + "%");
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const burger = $("#burger"), links = $("#links");
burger.addEventListener("click", () => {
  const o = links.classList.toggle("open"); burger.setAttribute("aria-expanded", o);
  burger.setAttribute("aria-label", o ? "Cerrar menú" : "Abrir menú");
});
$$("a", links).forEach(a => a.addEventListener("click", () => { links.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

const secObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$("a", links).forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => secObs.observe(s));

/* ---------- Revelado y contadores ---------- */
function countUp(el) {
  const to = +el.dataset.count, t0 = performance.now();
  (function step(t) { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
}
const revObs = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  $$("[data-count]", e.target).forEach(countUp);
  revObs.unobserve(e.target);
}), { threshold: .15 });
$$(".reveal").forEach(el => revObs.observe(el));

/* ---------- Tarjetas: inclinación y foco de luz ---------- */
function bindTilt(el, amt = 6) {
  if (!fine || reduce) return;
  el.addEventListener("pointermove", e => {
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--sx", x * 100 + "%"); el.style.setProperty("--sy", y * 100 + "%");
    el.style.transform = `perspective(900px) rotateY(${(x - .5) * amt}deg) rotateX(${(.5 - y) * amt}deg)`;
  });
  el.addEventListener("pointerleave", () => el.style.transform = "");
}
$$(".tilt").forEach(el => bindTilt(el, 8));

/* ---------- Servicios segmentados ---------- */
const bento = $("#bento"), seg = $(".seg"), pill = $(".seg-pill");
const layout = { particular: ["integral", "correccion-2", "carplay", "ceramico", "aranazos", "insonorizacion-4", "interior", "lavado-premium", "correccion-1", "insonorizacion-2"], empresa: ["pack-conce", "web-conce", "crm-conce"] };
const sizeCls = { particular: ["xl", "", "wide", "wide", "", "", "", "wide", "wide"], empresa: ["xl", "", ""] };
function renderSeg(which) {
  bento.innerHTML = layout[which].slice(0, which === "particular" ? 9 : 3).map((id, i) => {
    const s = byId(id);
    const price = s.monthly ? (s.from ? `desde ${eur(s.from)} € <small>+ ${s.monthly} €/mes</small>` : `${s.monthly} €/mes <small>sin coste de alta</small>`) : `desde ${eur(s.from)} €`;
    return `<article class="svc ${sizeCls[which][i]}" style="--i:${i}">
      <div class="ico">${icon(id)}</div>
      <h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p>
      <span class="from">${price}</span></article>`;
  }).join("");
  $$(".svc", bento).forEach(el => bindTilt(el, 5));
  $$("button", seg).forEach(b => b.setAttribute("aria-selected", b.dataset.seg === which));
  const on = $(`[data-seg=${which}]`, seg);
  pill.style.setProperty("--pl", on.offsetLeft + "px"); pill.style.setProperty("--pw", on.offsetWidth + "px");
  bento.setAttribute("aria-labelledby", "tab-" + which);
}
$$("button", seg).forEach(b => b.addEventListener("click", () => renderSeg(b.dataset.seg)));
seg.addEventListener("keydown", e => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  const next = $('[aria-selected="false"]', seg); next.focus(); renderSeg(next.dataset.seg);
});
renderSeg("particular");
addEventListener("resize", () => renderSeg($('[aria-selected="true"]', seg).dataset.seg));
document.fonts && document.fonts.ready.then(() => renderSeg($('[aria-selected="true"]', seg).dataset.seg));

/* ---------- Antes / después ---------- */
const ba = $("#ba"), baR = $("#baRange");
baR.addEventListener("input", () => ba.style.setProperty("--x", baR.value + "%"));
if (!reduce) {
  const baObs = new IntersectionObserver(e => {
    if (!e[0].isIntersecting) return; baObs.disconnect();
    const t0 = performance.now();
    (function sweep(t) {
      const k = Math.min(1, (t - t0) / 1800), v = 50 + Math.sin(k * Math.PI * 2) * 30 * (1 - k);
      baR.value = v; ba.style.setProperty("--x", v + "%"); if (k < 1) requestAnimationFrame(sweep);
    })(t0);
  }, { threshold: .5 });
  baObs.observe(ba);
}

/* ---------- Configurador de precio + lista ---------- */
const cService = $("#cService"), cSizes = $("#cSizes"), cCombo = $("#cCombo");
const optGroups = (filter = () => true) => CAT.map(g => `<optgroup label="${esc(g.cat)}">${g.items.filter(filter).map(i => `<option value="${i.id}">${esc(i.name)}</option>`).join("")}</optgroup>`).join("");
cService.innerHTML = optGroups(); cService.value = "integral";
cSizes.insertAdjacentHTML("beforeend", SIZES.map((s, i) => `<label class="pill"><input type="radio" name="csize" value="${s.id}" ${i ? "" : "checked"}><span>${esc(s.label)}</span></label>`).join(""));
function calc() {
  const s = byId(cService.value), sz = SIZES.find(z => z.id === $("input[name=csize]:checked").value);
  const k = s.size ? sz.k : 1;
  cSizes.disabled = !s.size; cSizes.style.opacity = s.size ? 1 : .4;
  const canCombo = !s.b2b && s.id !== "lavado-premium";
  cCombo.disabled = !canCombo; cCombo.parentElement.style.opacity = canCombo ? 1 : .4;
  let total = s.from * k;
  if (canCombo && cCombo.checked) total += byId("lavado-premium").from * (sz?.k || 1) * .8;
  animateNum($("#cPrice"), total === s.from ? s.from : Math.round(total / 5) * 5);
  $("#cMonthly").textContent = s.monthly ? `+ ${s.monthly} €/mes` : "";
  $("#cDesc").textContent = s.desc;
  $("#cTime").textContent = "Tiempo aproximado: " + s.time;
  $("#cBook span").textContent = s.b2b ? "Pedir piloto gratis" : "Reservar este servicio";
  $("#cBook").setAttribute("href", s.b2b ? "#piloto" : "#reservar");
}
let numRaf;
function animateNum(el, to) {
  cancelAnimationFrame(numRaf);
  const from = +el.dataset.v || 0, t0 = performance.now(); el.dataset.v = to;
  (function step(t) { const k = reduce ? 1 : Math.min(1, (t - t0) / 600); el.textContent = eur(from + (to - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) numRaf = requestAnimationFrame(step); })(t0);
}
[cService, cCombo].forEach(el => el.addEventListener("change", calc));
cSizes.addEventListener("change", calc);
calc();
$("#cBook").addEventListener("click", () => {
  const s = byId(cService.value); if (s.b2b) return;
  $("#bService").value = s.id; $("#bSize").value = $("input[name=csize]:checked").value;
});
$("#pricelist").innerHTML = CAT.map(g => `<div><h3>${esc(g.cat)}</h3><ul>${g.items.map(i => `<li><span>${esc(i.name)}</span><b>${i.monthly ? (i.from ? eur(i.from) + " € + " : "") + i.monthly + " €/mes" : "desde " + eur(i.from) + " €"}</b></li>`).join("")}</ul></div>`).join("");

/* ---------- Reserva ---------- */
const SLOTS = ["09:00", "11:00", "13:00", "16:00", "18:00"];
const bForm = $("#bookForm"), bDate = $("#bDate"), bSlots = $("#bSlots");
$("#bService").innerHTML = optGroups(i => !i.monthly);
$("#bService").querySelectorAll("optgroup").forEach(g => { if (!g.children.length) g.remove(); });
$("#bSize").innerHTML = SIZES.map(s => `<option value="${s.id}">${esc(s.label)}</option>`).join("");
const localDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
bDate.min = localDate(tomorrow); bDate.value = localDate(tomorrow);
if (tomorrow.getDay() === 0) { tomorrow.setDate(tomorrow.getDate() + 1); bDate.value = localDate(tomorrow); }
async function renderSlots() {
  const d = bDate.value, isSunday = d && new Date(d + "T12:00").getDay() === 0;
  let busy = [];
  try { if (d) busy = await API.busySlots(d); } catch {}
  bSlots.innerHTML = '<legend>Franja horaria</legend>' + (isSunday ? '<p class="tiny">Los domingos está cerrado. Elige otro día.</p>' :
    SLOTS.map((s, i) => `<label class="pill"><input type="radio" name="franja" value="${s}" ${busy.includes(s) ? "disabled" : ""}><span>${s}</span></label>`).join(""));
  const first = $("input[name=franja]:not(:disabled)", bSlots); if (first) first.checked = true;
}
bDate.addEventListener("change", renderSlots); renderSlots();

function validate(form) {
  let ok = true;
  $$("[required]", form).forEach(el => {
    const bad = el.type === "checkbox" ? !el.checked : !el.value.trim() || (el.type === "tel" && el.value.replace(/\D/g, "").length < 9);
    el.setAttribute("aria-invalid", bad); if (bad && ok) { el.focus(); ok = false; }
  });
  return ok;
}
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 4200); }
const demoNote = API.live ? "" : " (modo demo: se guarda solo en este navegador)";

bForm.addEventListener("submit", async e => {
  e.preventDefault();
  const msg = $(".form-msg", bForm); msg.className = "form-msg"; msg.textContent = "";
  if (!validate(bForm)) { msg.classList.add("err"); msg.textContent = "Revisa los campos marcados en naranja."; return; }
  const fd = Object.fromEntries(new FormData(bForm));
  if (!fd.franja) { msg.classList.add("err"); msg.textContent = "Elige una franja horaria libre."; return; }
  const s = byId(fd.servicio), sz = SIZES.find(z => z.id === fd.tamano);
  const row = { servicio: s.name, tamano: sz.label, precio_desde: Math.round(s.from * (s.size ? sz.k : 1)), vehiculo: fd.vehiculo.trim(), matricula: (fd.matricula || "").trim().toUpperCase() || null, fecha: fd.fecha, franja: fd.franja, nombre: fd.nombre.trim(), telefono: fd.telefono.trim(), email: fd.email || null, notas: fd.notas || null };
  const btn = $("button[type=submit]", bForm); btn.disabled = true;
  try {
    await API.insert("reservas", row);
    msg.classList.add("ok");
    msg.textContent = `Reserva recibida para el ${new Date(fd.fecha + "T12:00").toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })} a las ${fd.franja}. Te confirmamos en menos de 24 horas${demoNote}.`;
    toast("Reserva recibida");
    if (C.whatsapp) {
      const text = `Hola, acabo de reservar ${row.servicio} para mi ${row.vehiculo} el ${fd.fecha} a las ${fd.franja}. Soy ${row.nombre}.`;
      msg.insertAdjacentHTML("beforeend", ` <a href="https://wa.me/${esc(C.whatsapp)}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">Avisar también por WhatsApp</a>`);
    }
    bForm.reset(); bDate.value = fd.fecha; renderSlots();
  } catch (err) {
    msg.classList.add("err");
    msg.textContent = /duplicate|unique|409/i.test(err.message) ? "Esa franja se acaba de ocupar. Elige otra, por favor." : "No se ha podido guardar la reserva. Inténtalo de nuevo o escríbenos por WhatsApp.";
    renderSlots();
  } finally { btn.disabled = false; }
});

/* ---------- Piloto concesionarios ---------- */
const pForm = $("#piloto");
pForm.addEventListener("submit", async e => {
  e.preventDefault();
  const msg = $(".form-msg", pForm); msg.className = "form-msg";
  if (!validate(pForm)) { msg.classList.add("err"); msg.textContent = "Revisa los campos marcados en naranja."; return; }
  const fd = Object.fromEntries(new FormData(pForm));
  const btn = $("button[type=submit]", pForm); btn.disabled = true;
  try {
    await API.insert("leads_concesionarios", { empresa: fd.empresa.trim(), nombre: fd.nombre.trim(), telefono: fd.telefono.trim(), stock: fd.stock, dolor: fd.dolor, mensaje: fd.mensaje || null });
    msg.classList.add("ok"); msg.textContent = "Solicitud recibida. Te llamamos esta semana para preparar el piloto" + demoNote + ".";
    toast("Solicitud de piloto recibida"); pForm.reset();
  } catch { msg.classList.add("err"); msg.textContent = "No se ha podido enviar. Inténtalo de nuevo en un momento."; }
  finally { btn.disabled = false; }
});
$$("input,select,textarea").forEach(el => el.addEventListener("input", () => el.removeAttribute("aria-invalid")));

/* ---------- Contacto y pie ---------- */
const contact = [];
if (C.whatsapp) contact.push(`<a href="https://wa.me/${esc(C.whatsapp)}" target="_blank" rel="noopener">WhatsApp: +${esc(C.whatsapp)}</a>`);
if (C.instagram) contact.push(`<a href="https://instagram.com/${esc(C.instagram)}" target="_blank" rel="noopener">Instagram: @${esc(C.instagram)}</a>`);
if (C.email) contact.push(`<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`);
if (C.ciudad) contact.push(`<span>Servicio en ${esc(C.ciudad)} y alrededores</span>`);
$("#contactBox").innerHTML = contact.join("");
$("#footLinks").innerHTML = contact.filter(c => c.startsWith("<a")).join("");
$("#year").textContent = new Date().getFullYear();
}
