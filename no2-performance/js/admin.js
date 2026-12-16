{
const API = window.NO2API, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ESTADOS_R = ["pendiente", "confirmada", "en_curso", "terminada", "cancelada"];
const ESTADOS_L = ["pendiente", "contactado", "demo", "piloto", "cliente", "descartado"];
const COL = { pendiente: "#fcd57a", confirmada: "#dcfe45", en_curso: "#cfcfcf", terminada: "#dcfe45", cancelada: "#777777", contactado: "#ffffff", demo: "#cfcfcf", piloto: "#fcd57a", cliente: "#dcfe45", descartado: "#777777" };
const label = s => s.replace("_", " ").replace(/^./, c => c.toUpperCase());
const today = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; })();
const fmtDate = d => new Date(d + "T12:00").toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" });
let data = { reservas: [], leads: [] }, tab = "reservas", filt = { q: "", estado: "activas" };

function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 3000); }

async function start() {
  const s = await API.getSession();
  if (!s) return showLogin();
  $("#who").textContent = s.email || ""; $("#logout").hidden = false;
  $("#login").hidden = true; $("#dash").hidden = false;
  $("#demoBanner").innerHTML = API.live ? "" : '<div class="demo-banner">Modo demo: ves las reservas hechas desde la web en este mismo navegador. Configura Supabase en js/config.js para tener datos reales y compartidos.</div>';
  await refresh();
}
function showLogin() {
  $("#login").hidden = false; $("#dash").hidden = true; $("#logout").hidden = true; $("#who").textContent = "";
  $("#loginHint").textContent = API.live ? "Entra con el usuario que creaste en Supabase." : "Modo demo: cualquier email y contraseña sirven.";
}
$("#login").addEventListener("submit", async e => {
  e.preventDefault();
  const fd = Object.fromEntries(new FormData(e.target)), msg = $("#login .form-msg");
  if (!fd.email || !fd.password) { msg.className = "form-msg err"; msg.textContent = "Escribe tu email y contraseña."; return; }
  try { await API.login(fd.email, fd.password); start(); }
  catch (err) { msg.className = "form-msg err"; msg.textContent = "Email o contraseña incorrectos."; }
});
$("#logout").addEventListener("click", () => { API.logout(); showLogin(); });
$("#refresh").addEventListener("click", refresh);
$$(".tabs button").forEach(b => b.addEventListener("click", () => { tab = b.dataset.t; $$(".tabs button").forEach(x => x.setAttribute("aria-selected", x === b)); render(); }));

async function refresh() {
  try {
    const [r, l] = await Promise.all([API.list("reservas"), API.list("leads_concesionarios")]);
    data = { reservas: r || [], leads: l || [] }; render();
  } catch (err) {
    if (/JWT|401|403/i.test(err.message)) { API.logout(); return showLogin(); }
    $("#view").innerHTML = `<div class="empty">No se han podido cargar los datos: ${esc(err.message)}</div>`;
  }
}

function kpis() {
  const R = data.reservas, act = R.filter(r => r.estado !== "cancelada");
  const hoy = act.filter(r => r.fecha === today).length;
  const pend = R.filter(r => r.estado === "pendiente").length;
  const prev = act.filter(r => r.fecha >= today).reduce((a, r) => a + (+r.precio_desde || 0), 0);
  const leads = data.leads.filter(l => !["cliente", "descartado"].includes(l.estado)).length;
  $("#kpis").innerHTML = [["Citas hoy", hoy], ["Por confirmar", pend], ["Facturación prevista", prev.toLocaleString("es-ES") + " €"], ["Concesionarios abiertos", leads]]
    .map(([k, v]) => `<div><small>${k}</small><strong>${v}</strong></div>`).join("");
}
const pill = s => `<span class="st" style="background:${COL[s]}22;color:${COL[s]}">${label(s)}</span>`;
const sel = (id, s, list, t) => `<select data-id="${esc(id)}" data-tbl="${t}" aria-label="Estado">${list.map(x => `<option value="${x}" ${x === s ? "selected" : ""}>${label(x)}</option>`).join("")}</select>`;

function render() {
  kpis();
  const v = $("#view"), q = filt.q.toLowerCase();
  const tools = (opts) => `<div class="tools"><input type="search" id="q" placeholder="Buscar nombre, teléfono, coche…" value="${esc(filt.q)}">${opts || ""}</div>`;
  if (tab === "reservas") {
    let rows = data.reservas.filter(r => filt.estado === "todas" || (filt.estado === "activas" ? !["terminada", "cancelada"].includes(r.estado) : r.estado === filt.estado));
    if (q) rows = rows.filter(r => [r.nombre, r.telefono, r.vehiculo, r.matricula, r.servicio].join(" ").toLowerCase().includes(q));
    rows.sort((a, b) => (a.fecha + a.franja).localeCompare(b.fecha + b.franja));
    v.innerHTML = tools(`<select id="fe" aria-label="Filtrar estado"><option value="activas">Activas</option><option value="todas">Todas</option>${ESTADOS_R.map(e => `<option value="${e}">${label(e)}</option>`).join("")}</select>`) +
      (rows.length ? `<div class="scroll"><table class="tbl"><thead><tr><th>Cuándo</th><th>Cliente</th><th>Vehículo</th><th>Servicio</th><th class="r">Desde</th><th>Estado</th></tr></thead><tbody>${rows.map(r => `<tr>
        <td><b>${fmtDate(r.fecha)}</b><small>${esc(r.franja)}</small></td>
        <td>${esc(r.nombre)}<small><a href="tel:${esc(r.telefono)}">${esc(r.telefono)}</a></small></td>
        <td>${esc(r.vehiculo)}<small>${esc(r.matricula || "")} ${esc(r.tamano || "")}</small></td>
        <td>${esc(r.servicio)}${r.notas ? `<small>${esc(r.notas)}</small>` : ""}</td>
        <td class="r">${(+r.precio_desde || 0).toLocaleString("es-ES")} €</td>
        <td>${sel(r.id, r.estado, ESTADOS_R, "reservas")}</td></tr>`).join("")}</tbody></table></div>`
        : `<div class="empty">No hay reservas con este filtro. Las nuevas reservas de la web aparecerán aquí.</div>`);
    $("#fe").value = filt.estado;
    $("#fe").addEventListener("change", e => { filt.estado = e.target.value; render(); });
  } else if (tab === "clientes") {
    const map = new Map();
    for (const r of data.reservas) {
      const k = (r.telefono || "").replace(/\D/g, "");
      const c = map.get(k) || { nombre: r.nombre, telefono: r.telefono, email: r.email, coches: new Set(), visitas: 0, gasto: 0, ultima: "" };
      c.coches.add(r.vehiculo); if (r.estado !== "cancelada") { c.visitas++; c.gasto += +r.precio_desde || 0; }
      if (r.fecha > c.ultima) c.ultima = r.fecha; map.set(k, c);
    }
    let rows = [...map.values()].sort((a, b) => b.ultima.localeCompare(a.ultima));
    if (q) rows = rows.filter(c => [c.nombre, c.telefono, c.email, ...c.coches].join(" ").toLowerCase().includes(q));
    v.innerHTML = tools() + (rows.length ? `<div class="scroll"><table class="tbl"><thead><tr><th>Cliente</th><th>Vehículos</th><th class="r">Visitas</th><th class="r">Gasto estimado</th><th>Última cita</th></tr></thead><tbody>${rows.map(c => `<tr>
      <td>${esc(c.nombre)}<small>${esc(c.telefono)} ${esc(c.email || "")}</small></td><td>${[...c.coches].map(esc).join("<br>")}</td>
      <td class="r">${c.visitas}</td><td class="r">${c.gasto.toLocaleString("es-ES")} €</td><td>${c.ultima ? fmtDate(c.ultima) : ""}</td></tr>`).join("")}</tbody></table></div>`
      : `<div class="empty">Aún no hay clientes. Se crean solos a partir de las reservas.</div>`);
  } else {
    let rows = data.leads;
    if (q) rows = rows.filter(l => [l.empresa, l.nombre, l.telefono, l.dolor].join(" ").toLowerCase().includes(q));
    const tally = {}; data.leads.forEach(l => tally[l.dolor] = (tally[l.dolor] || 0) + 1);
    const top = Object.entries(tally).sort((a, b) => b[1] - a[1])[0];
    v.innerHTML = tools() + (top ? `<p class="muted">Lo que más les duele hasta ahora: <b style="color:var(--wax)">${esc(top[0])}</b> (${top[1]} de ${data.leads.length}).</p>` : "") +
      (rows.length ? `<div class="scroll"><table class="tbl"><thead><tr><th>Concesionario</th><th>Contacto</th><th>Stock</th><th>Problema principal</th><th>Estado</th></tr></thead><tbody>${rows.map(l => `<tr>
      <td><b>${esc(l.empresa)}</b><small>${new Date(l.created_at).toLocaleDateString("es-ES")}</small></td>
      <td>${esc(l.nombre)}<small><a href="tel:${esc(l.telefono)}">${esc(l.telefono)}</a></small></td>
      <td>${esc(l.stock)}</td><td>${esc(l.dolor)}${l.mensaje ? `<small>${esc(l.mensaje)}</small>` : ""}</td>
      <td>${sel(l.id, l.estado, ESTADOS_L, "leads_concesionarios")}</td></tr>`).join("")}</tbody></table></div>`
      : `<div class="empty">Ningún concesionario ha pedido el piloto todavía. Comparte la sección de concesionarios de la web.</div>`);
  }
  const qi = $("#q"); qi.addEventListener("input", e => { filt.q = e.target.value; const pos = e.target.selectionStart; render(); const n = $("#q"); n.focus(); n.setSelectionRange(pos, pos); });
  $$("select[data-id]").forEach(s => s.addEventListener("change", async () => {
    try { await API.update(s.dataset.tbl, s.dataset.id, { estado: s.value }); toast("Estado actualizado: " + label(s.value)); await refresh(); }
    catch { toast("No se ha podido actualizar el estado"); }
  }));
}
start();
}
