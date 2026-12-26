/* ===== Servidor das salas (Cloudflare Worker + Durable Object) =====
   O jogo roda AQUI. Os jogadores mandam ações e recebem pelo WebSocket só o que podem ver.
   O build.py junta este arquivo com as regras em server/worker.js. */
const AWAY_GRACE = 12000, SILENT_MS = 45000;
export class Room {
  constructor(state, env) {
    this.state = state; this.env = env; this.S = null; this.socks = new Set(); this.last = {}; this.closedAt = {}; this.bye = {};
    this.dirty = false; this.lastS = 0; this.lastSave = 0; this.saveDirty = false; this.loop = null; this.since = Date.now(); this.awayChk = 0;
    state.blockConcurrencyWhile(async () => { try { const j = await state.storage.get("S"); if (j) this.S = JSON.parse(j); if (this.S && !(this.S.settings && this.S.settings.modo)) this.S = null; /* sala do site antigo, de antes da junção */ } catch (e) { } });
  }
  async fetch(req) {
    if (req.headers.get("Upgrade") !== "websocket") return new Response(NOME + ": sala " + (this.S ? this.S.code : "vazia"), { headers: { "content-type": "text/plain; charset=utf-8" } });
    const pair = new WebSocketPair(), [client, ws] = Object.values(pair);
    ws.accept(); ws.pid = null; this.socks.add(ws);
    ws.addEventListener("message", ev => { try { this.onMsg(ws, JSON.parse(ev.data)); } catch (e) { } });
    const gone = () => { if (!this.socks.has(ws)) return; this.socks.delete(ws); if (ws.pid) this.closedAt[ws.pid] = Date.now(); this.awayChk = 0; };
    ws.addEventListener("close", gone); ws.addEventListener("error", gone);
    this.startLoop();
    return new Response(null, { status: 101, webSocket: client });
  }
  async alarm() { if (this.socks.size) { this.startLoop(); await this.save(); await this.state.storage.setAlarm(Date.now() + 30000); } else await this.save(true); }
  send(ws, o) { try { ws.send(JSON.stringify(o)); } catch (e) { } }
  online(pid, t) {
    for (const ws of this.socks) if (ws.pid === pid && t - (this.last[pid] || 0) < SILENT_MS) return true;
    if (this.bye[pid]) return false;
    const c = this.closedAt[pid]; return !!c && t - c < AWAY_GRACE;
  }
  onMsg(ws, m) {
    const t = Date.now(); if (!m || typeof m !== "object") return;
    if (m.t === "hello") {
      const pid = String(m.pid || "").slice(0, 40); if (!pid) return;
      ws.pid = pid; this.last[pid] = t; delete this.bye[pid]; delete this.closedAt[pid];
      if (m.create) {
        if (this.S && this.S.players && this.S.players.length) { if (this.S.owner === pid) return this.welcome(ws); return this.send(ws, { t: "taken" }); }
        if (EM_BREVE.includes(m.create.modo)) m.create.modo = "comprado";
        this.S = newGame(String(m.code || "XXXX").slice(0, 4), pid, m.create.name, m.create.look, m.create); this.commit(); this.save(true);
      }
      if (!this.S) return this.send(ws, { t: "nf" });
      this.welcome(ws); this.awayChk = 0; return;
    }
    const pid = ws.pid; if (!pid || !this.S) return;
    this.last[pid] = t;
    if (m.t === "bye") { this.bye[pid] = true; this.awayChk = 0; return; }
    if (m.t === "in") this.intents(pid, Array.isArray(m.q) ? m.q.slice(0, 40) : [m]);
  }
  welcome(ws) { ws.ok = true; this.sendTo(ws, Date.now()); }
  sendTo(ws, t) { this.S.now = t; const v = view(this.S, ws.pid); v.seq = (this.S.seqs || {})[ws.pid] || 0; this.send(ws, { t: "S", S: v }); }
  sendAll(t) { this.dirty = false; this.lastS = t; this.socks.forEach(ws => { if (ws.ok) this.sendTo(ws, t); }); }
  intents(pid, q) {
    const S = this.S; S.seqs = S.seqs || {}; let ch = false;
    q.slice().sort((x, y) => x.s - y.s).forEach(it => {
      if (!it || typeof it.s !== "number" || it.s <= (S.seqs[pid] || 0)) return;
      S.seqs[pid] = it.s; if (it.a && it.a.t === "set" && it.a.k === "modo" && EM_BREVE.includes(it.a.v)) return; try { if (applyAction(S, it.a || {}, pid, Date.now())) ch = true; } catch (e) { }
    });
    this.commit(); const t = Date.now(); if (ch && t - this.lastS >= 60) this.sendAll(t);
  }
  commit() { this.S.rev = (this.S.rev || 0) + 1; this.dirty = true; this.saveDirty = true; }
  startLoop() { if (this.loop) return; this.loop = setInterval(() => this.tick(), PASSO); this.state.storage.setAlarm(Date.now() + 30000).catch(() => { }); }
  tick() {
    const S = this.S, t = Date.now();
    if (!this.socks.size) { if (t - Math.max(...Object.values(this.closedAt), this.since) > 15000) { clearInterval(this.loop); this.loop = null; this.save(true); } return; }
    if (!S) return;
    try { if (gameTick(S, t)) this.commit(); if (t - this.awayChk > 2000) { this.awayChk = t; this.awayCheck(t); } } catch (e) { }
    if (this.dirty && t - this.lastS >= 100) this.sendAll(t);
    if (this.saveDirty && t - this.lastSave > 10000) this.save();
  }
  async save(now) {
    if (!this.S || (!this.saveDirty && !now)) return;
    this.saveDirty = false; this.lastSave = Date.now();
    try { await this.state.storage.put("S", JSON.stringify(this.S)); } catch (e) { this.saveDirty = true; }
  }
  // quem está online; os controles de anfitrião passam para outro se o criador sair
  awayCheck(t) {
    const S = this.S, on = {}; let ch = false;
    S.players.forEach(p => { on[p.pid] = this.online(p.pid, t) || t - this.since < 12000 ? 1 : 0; });
    if (JSON.stringify(on) !== JSON.stringify(S.on)) { S.on = on; ch = true; }
    const own = S.players.some(p => p.pid === S.owner) ? S.owner : null;
    if (own && S.hostPid !== own && on[own]) { S.hostPid = own; ch = true; }
    else if (!on[S.hostPid]) { const c = S.players.find(p => on[p.pid]); if (c && c.pid !== S.hostPid) { S.hostPid = c.pid; ch = true; } }
    if (ch) this.commit();
  }
}
export default {
  async fetch(req, env) {
    const m = new URL(req.url).pathname.match(/^\/room\/([A-Za-z]{4})$/);
    if (m) return env.ROOMS.get(env.ROOMS.idFromName(m[1].toUpperCase())).fetch(req);
    return new Response(NOME + ": servidor das salas no ar.", { headers: { "content-type": "text/plain; charset=utf-8", "access-control-allow-origin": "*" } });
  }
};
