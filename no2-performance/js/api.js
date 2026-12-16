// Capa de datos: Supabase por REST (sin librerías) o modo demo con localStorage si no hay configuración.
(() => {
  const C = window.NO2_CONFIG || {};
  const live = !!(C.supabaseUrl && C.supabaseAnonKey);
  const base = (C.supabaseUrl || "").replace(/\/$/, "");
  const SKEY = "no2_session";
  const demoKey = t => "no2_demo_" + t;

  const load = t => { try { return JSON.parse(localStorage.getItem(demoKey(t))) || []; } catch { return []; } };
  const save = (t, rows) => { try { localStorage.setItem(demoKey(t), JSON.stringify(rows)); } catch {} };

  function headers(token) {
    return { apikey: C.supabaseAnonKey, Authorization: "Bearer " + (token || C.supabaseAnonKey), "Content-Type": "application/json" };
  }
  async function req(path, opts = {}, token) {
    const r = await fetch(base + path, { ...opts, headers: { ...headers(token), ...(opts.headers || {}) } });
    if (!r.ok) {
      let msg = r.status + "";
      try { const j = await r.json(); msg = j.message || j.error_description || j.msg || msg; } catch {}
      throw new Error(msg);
    }
    return r.status === 204 ? null : r.json().catch(() => null);
  }

  const session = () => { try { return JSON.parse(localStorage.getItem(SKEY)); } catch { return null; } };

  window.NO2API = {
    live,
    async insert(table, row) {
      if (!live) {
        const rows = load(table);
        rows.unshift({ id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), created_at: new Date().toISOString(), estado: "pendiente", ...row });
        save(table, rows); return;
      }
      await req("/rest/v1/" + table, { method: "POST", body: JSON.stringify(row), headers: { Prefer: "return=minimal" } });
    },
    // Franjas ya ocupadas para un día (función pública que no expone datos personales)
    async busySlots(fecha) {
      if (!live) return load("reservas").filter(r => r.fecha === fecha && r.estado !== "cancelada").map(r => r.franja);
      const rows = await req("/rest/v1/rpc/franjas_ocupadas", { method: "POST", body: JSON.stringify({ dia: fecha }) });
      return (rows || []).map(r => r.franja ?? r);
    },
    async login(email, password) {
      if (!live) { const s = { demo: true, email }; localStorage.setItem(SKEY, JSON.stringify(s)); return s; }
      const j = await req("/auth/v1/token?grant_type=password", { method: "POST", body: JSON.stringify({ email, password }) });
      const s = { token: j.access_token, refresh: j.refresh_token, exp: Date.now() + j.expires_in * 1000, email: j.user?.email };
      localStorage.setItem(SKEY, JSON.stringify(s)); return s;
    },
    async getSession() {
      const s = session();
      if (!s || s.demo || !live) return s;
      if (Date.now() < s.exp - 60000) return s;
      try {
        const j = await req("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: JSON.stringify({ refresh_token: s.refresh }) });
        const n = { token: j.access_token, refresh: j.refresh_token, exp: Date.now() + j.expires_in * 1000, email: j.user?.email };
        localStorage.setItem(SKEY, JSON.stringify(n)); return n;
      } catch { localStorage.removeItem(SKEY); return null; }
    },
    logout() { localStorage.removeItem(SKEY); },
    async list(table) {
      if (!live) return load(table);
      const s = await this.getSession();
      return req("/rest/v1/" + table + "?select=*&order=created_at.desc", {}, s?.token);
    },
    async update(table, id, patch) {
      if (!live) { save(table, load(table).map(r => r.id === id ? { ...r, ...patch } : r)); return; }
      const s = await this.getSession();
      await req("/rest/v1/" + table + "?id=eq." + encodeURIComponent(id), { method: "PATCH", body: JSON.stringify(patch), headers: { Prefer: "return=minimal" } }, s?.token);
    },
  };
})();
