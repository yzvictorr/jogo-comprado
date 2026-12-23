// GERADO pelo build.py a partir de src/. Não edite aqui.
/* clubes que podem ser o time da turma e os adversários (escudos do Transfermarkt pelo id) */
const CLUBES = [{"id": 614, "n": "Flamengo", "s": "FLA", "a": "#c8102e", "b": "#151515"}, {"id": 1023, "n": "Palmeiras", "s": "PAL", "a": "#006437", "b": "#ffffff"}, {"id": 2462, "n": "Fluminense", "s": "FLU", "a": "#8a1538", "b": "#00613c"}, {"id": 221, "n": "Santos", "s": "SAN", "a": "#ffffff", "b": "#151515"}, {"id": 609, "n": "Cruzeiro", "s": "CRU", "a": "#0033a0", "b": "#ffffff"}, {"id": 199, "n": "Corinthians", "s": "COR", "a": "#151515", "b": "#ffffff"}, {"id": 537, "n": "Botafogo", "s": "BOT", "a": "#151515", "b": "#ffffff"}, {"id": 978, "n": "Vasco", "s": "VAS", "a": "#151515", "b": "#d6001c"}, {"id": 10010, "n": "Bahia", "s": "BAH", "a": "#0055a4", "b": "#e30613"}, {"id": 330, "n": "Atlético-MG", "s": "CAM", "a": "#151515", "b": "#ffffff"}, {"id": 679, "n": "Athletico-PR", "s": "CAP", "a": "#c8102e", "b": "#151515"}, {"id": 6600, "n": "Internacional", "s": "INT", "a": "#e30613", "b": "#ffffff"}, {"id": 585, "n": "São Paulo", "s": "SAO", "a": "#e30613", "b": "#151515"}, {"id": 8793, "n": "Bragantino", "s": "RBB", "a": "#ffffff", "b": "#d6001c"}, {"id": 210, "n": "Grêmio", "s": "GRE", "a": "#0d80bf", "b": "#151515"}, {"id": 776, "n": "Coritiba", "s": "CFC", "a": "#00543a", "b": "#ffffff"}, {"id": 2125, "n": "Vitória", "s": "VIT", "a": "#d6001c", "b": "#151515"}, {"id": 3876, "n": "Mirassol", "s": "MIR", "a": "#f2d200", "b": "#1f9e3a"}, {"id": 10997, "n": "Remo", "s": "REM", "a": "#0b1f6b", "b": "#ffffff"}, {"id": 17776, "n": "Chapecoense", "s": "CHA", "a": "#00843d", "b": "#ffffff"}, {"id": 10870, "n": "Fortaleza", "s": "FOR", "a": "#0b3d91", "b": "#e30613"}, {"id": 8718, "n": "Sport", "s": "SPT", "a": "#d71920", "b": "#151515"}, {"id": 3197, "n": "Goiás", "s": "GOI", "a": "#00703c", "b": "#ffffff"}, {"id": 5677, "n": "Vila Nova", "s": "VIL", "a": "#e30613", "b": "#ffffff"}, {"id": 10492, "n": "Juventude", "s": "JUV", "a": "#00873e", "b": "#ffffff"}, {"id": 7178, "n": "Criciúma", "s": "CRI", "a": "#f2c400", "b": "#151515"}, {"id": 37474, "n": "Furia Novorizontino", "s": "NOV", "a": "#f2c400", "b": "#151515"}, {"id": 11449, "n": "CRB", "s": "CRB", "a": "#e30613", "b": "#ffffff"}, {"id": 15172, "n": "Atlético-GO", "s": "ACG", "a": "#c8102e", "b": "#151515"}, {"id": 16439, "n": "São Bernardo", "s": "SBE", "a": "#f2c400", "b": "#151515"}, {"id": 27214, "n": "Operário-PR", "s": "OPE", "a": "#151515", "b": "#ffffff"}, {"id": 2029, "n": "Ceará", "s": "CEA", "a": "#151515", "b": "#ffffff"}, {"id": 28022, "n": "Cuiabá", "s": "CUI", "a": "#00843d", "b": "#f2c400"}, {"id": 2035, "n": "Avaí", "s": "AVA", "a": "#0b5fb5", "b": "#ffffff"}, {"id": 2863, "n": "América-MG", "s": "AME", "a": "#00843d", "b": "#151515"}, {"id": 9030, "n": "Botafogo-SP", "s": "BFC", "a": "#d6001c", "b": "#ffffff"}, {"id": 64918, "n": "Athletic Club", "s": "ATH", "a": "#151515", "b": "#ffffff"}, {"id": 2646, "n": "Náutico", "s": "NAU", "a": "#e30613", "b": "#ffffff"}, {"id": 1693, "n": "Londrina", "s": "LON", "a": "#3fa9f5", "b": "#ffffff"}, {"id": 1134, "n": "Ponte Preta", "s": "PON", "a": "#151515", "b": "#ffffff"}];
if (false) module.exports = { CLUBES };

/* ===== Jogo Comprado: regras (roda no servidor; o site só mostra) =====
   Todo mundo joga no mesmo time, mas alguns foram comprados pela máfia das apostas.
   A cada jogo o capitão escala o time, o vestiário aprova ou não, e os escalados decidem em segredo
   se jogam pra ganhar ou se entregam. 3 vitórias: o time é campeão. 3 derrotas: os vendidos ganham. */
const DEF = { tec: 1, tPick: 90, meet: 60, club: 0 };
const SIZES = { 4: [2, 3, 2, 3, 3], 5: [2, 3, 2, 3, 3], 6: [2, 3, 4, 3, 4], 7: [2, 3, 3, 4, 4], 8: [3, 4, 4, 5, 5], 9: [3, 4, 4, 5, 5], 10: [3, 4, 4, 5, 5] };
const NBAD = { 4: 1, 5: 2, 6: 2, 7: 3, 8: 3, 9: 3, 10: 4 };
const COLORS = ["#ff4d61", "#3fa9f5", "#f7c948", "#19c37d", "#a98bff", "#ff8a3d", "#2fe0c0", "#ff6fb5", "#c3e86b", "#ffffff"];
const ROLE_MS = 14000, VOTE_MS = 30000, CARD_MS = 25000, MATCH_MS = 16000, DEL_MS = 60000;
const SUSP = ["Frango do goleiro", "Pênalti bobo", "Gol contra", "Recuo errado", "Expulsão infantil", "Perdeu gol feito", "Saiu jogando errado", "Deixou o atacante passar"];
const GOOD = ["Golaço de fora da área", "Cabeçada no ângulo", "Contra-ataque fatal", "Cobrança de falta perfeita", "Tabela na entrada da área", "Gol de bicicleta", "Pênalti convertido", "Chute cruzado"];
function rnd(n) { return Math.floor(Math.random() * n); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function cleanTxt(s, n) { return String(s == null ? "" : s).replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n); }
function P(S, pid) { return S.players.find(p => p.pid === pid); }
function isOn(S, pid) { return !S.on || S.on[pid] !== 0; }
function addLog(S, txt, t) { S.log.push({ txt, t: t || 0 }); if (S.log.length > 60) S.log.splice(0, S.log.length - 60); }
function fx(S, o, t) { S.fxN = (S.fxN || 0) + 1; S.fxl = (S.fxl || []).concat([Object.assign({ id: S.fxN, t }, o)]).slice(-8); }

function newGame(code, pid, name) {
  const S = { code, hostPid: pid, phase: "lobby", players: [], settings: Object.assign({}, DEF), log: [], chat: [], g: null, win: null, fxl: [] };
  addPlayer(S, pid, name); return S;
}
function addPlayer(S, pid, name) {
  if (P(S, pid) || S.players.length >= 10) return false;
  const used = new Set(S.players.map(p => p.color));
  S.players.push({ pid, name: cleanTxt(name, 16) || "Jogador", color: COLORS.find(c => !used.has(c)) || COLORS[S.players.length % COLORS.length], av: "" });
  return true;
}
function need(S) { const n = Math.min(10, Math.max(4, S.players.length)); return SIZES[n][S.g.m]; }
function twoFails(S) { return S.players.length >= 7 && S.g.m === 3; } // no 4º jogo com 7+ jogadores, só perde com 2 entregas
function club(S) { return CLUBES[S.settings.club] || CLUBES[0]; }

function start(S, t) {
  const n = S.players.length, ids = shuffle(S.players.map(p => p.pid)), bad = new Set(ids.slice(0, NBAD[n]));
  const good = ids.filter(id => !bad.has(id));
  S.players.forEach(p => { p.role = bad.has(p.pid) ? "vendido" : "time"; p.ready = false; });
  if (S.settings.tec && good.length >= 3) P(S, good[rnd(good.length)]).role = "tecnico";
  const opps = shuffle(CLUBES.map((c, i) => i).filter(i => i !== S.settings.club));
  S.g = { m: 0, res: [], opps, cap: rnd(n), order: shuffle(S.players.map(p => p.pid)), rejects: 0, step: "role", dl: t + ROLE_MS, team: [], votes: {}, cards: {}, last: null };
  addLog(S, `Começou a temporada do ${club(S).n}. Tem gente comprada no elenco.`, t);
}
function capPid(S) { const G = S.g; G.order = G.order.filter(pid => P(S, pid)); return G.order[G.cap % G.order.length]; }
function toPick(S, t) {
  const G = S.g; G.step = "pick"; G.team = []; G.votes = {}; G.cards = {}; G.dl = t + S.settings.tPick * 1000; G.capPid = capPid(S);
  S.players.forEach(p => p.ready = false);
}
function doPick(S, ids, t) {
  const G = S.g; G.team = ids; G.votes = {}; G.step = "vote"; G.dl = t + VOTE_MS;
  addLog(S, `${P(S, G.capPid).name} escalou: ${ids.map(id => P(S, id).name).join(", ")}`, t);
}
function voteDone(S, t, timeout) {
  const G = S.g, live = S.players.filter(p => isOn(S, p.pid) || G.votes[p.pid] != null);
  if (!timeout && !live.every(p => G.votes[p.pid] != null)) return false;
  S.players.forEach(p => { if (G.votes[p.pid] == null) G.votes[p.pid] = 1; }); // quem não votou aprova
  const yes = Object.values(G.votes).filter(v => v === 1).length, no = S.players.length - yes, ok = yes > no;
  G.last = { team: G.team.slice(), cap: G.capPid, votes: Object.assign({}, G.votes), ok, m: G.m };
  fx(S, { k: "vote", ok, yes, no }, t);
  if (ok) { G.rejects = 0; G.step = "play"; G.cards = {}; G.dl = t + CARD_MS; addLog(S, `O vestiário aprovou a escalação (${yes} a ${no})`, t); }
  else {
    G.rejects++; addLog(S, `O vestiário recusou a escalação (${yes} a ${no}). Recusas seguidas: ${G.rejects}`, t);
    if (G.rejects >= 5) return finish(S, "vendidos", "O vestiário rachou: 5 escalações recusadas seguidas", t), true;
    G.cap++; toPick(S, t);
  }
  return true;
}
function cardsDone(S, t, timeout) {
  const G = S.g; if (!timeout && !G.team.every(id => G.cards[id])) return false;
  G.team.forEach(id => { if (!G.cards[id]) G.cards[id] = "ganhar"; });
  const ent = G.team.filter(id => G.cards[id] === "entregar").length, lost = ent >= (twoFails(S) ? 2 : 1);
  const opp = CLUBES[G.opps[G.m % G.opps.length]], ev = [];
  let gf, ga;
  if (!lost) { gf = 1 + rnd(3); ga = Math.min(gf - 1, rnd(2)); if (ent) ga = Math.min(gf - 1, ga + 1); }
  else { ga = Math.max(1, ent) + rnd(2); gf = Math.min(ga - 1, rnd(2)); }
  const names = G.team.map(id => P(S, id).name), mins = new Set(); const mn = () => { let m; do m = 3 + rnd(88); while (mins.has(m)); mins.add(m); return m; };
  for (let i = 0; i < gf; i++) ev.push({ m: mn(), k: "gol", s: 0, txt: GOOD[rnd(GOOD.length)], who: names[rnd(names.length)] });
  for (let i = 0; i < ga; i++) ev.push({ m: mn(), k: "gol", s: 1, txt: i < ent ? SUSP[rnd(SUSP.length)] : "Gol do " + opp.n, sus: i < ent });
  for (let i = ga; i < ent; i++) ev.push({ m: mn(), k: "sus", s: 1, txt: SUSP[rnd(SUSP.length)], sus: true }); // entrega que não virou gol
  ev.sort((a, b) => a.m - b.m); let a = 0, b = 0; ev.forEach(e => { if (e.k === "gol") { e.s ? b++ : a++; } e.sc = [a, b]; });
  const R = { m: G.m, team: G.team.slice(), cap: G.capPid, ent, lost, opp: G.opps[G.m % G.opps.length], gf, ga, ev, t };
  G.res.push(R); G.match = R; G.step = "match"; G.dl = t + MATCH_MS;
  addLog(S, `Jogo ${G.m + 1}: ${club(S).s} ${gf} x ${ga} ${opp.s}${ent ? ` · ${ent} ${ent === 1 ? "lance suspeito" : "lances suspeitos"}` : ""}`, t);
  return true;
}
function afterMatch(S, t) {
  const G = S.g, W = G.res.filter(r => !r.lost).length, L = G.res.filter(r => r.lost).length;
  if (L >= 3) return finish(S, "vendidos", "O time perdeu 3 jogos: a máfia levou a bolada", t);
  if (W >= 3) {
    const tec = S.players.find(p => p.role === "tecnico");
    if (tec) { G.step = "delacao"; G.dl = t + DEL_MS; G.del = null; addLog(S, "O time foi campeão... mas os vendidos ainda podem delatar o técnico", t); return; }
    return finish(S, "time", "O time ganhou 3 jogos e foi campeão", t);
  }
  G.m++; G.cap++; G.step = "meeting"; G.dl = t + S.settings.meet * 1000; S.players.forEach(p => p.ready = false);
}
function finish(S, side, reason, t) {
  S.phase = "final";
  S.win = { side, reason, t, rank: S.players.map(p => ({ pid: p.pid, role: p.role, won: side === "vendidos" ? p.role === "vendido" : p.role !== "vendido" })).sort((a, b) => b.won - a.won) };
}

function applyAction(S, a, pid, t) {
  // revanche: mesma sala, mesmos jogadores e configurações, começa direto
  if (a && a.t === "rematch") { if (!applyAction(S, { t: "again" }, pid, t)) return false; applyAction(S, { t: "start" }, pid, t); return true; }
  if (!a || typeof a !== "object") return false;
  const p = P(S, pid);
  if (a.t === "join") { if (S.phase !== "lobby") return false; return addPlayer(S, pid, a.name); }
  if (a.t === "chat") { const txt = cleanTxt(a.txt, 200); if (!txt) return false; S.chat.push({ n: p ? p.name : "Visitante", c: p ? p.color : "#8d9bb4", txt, t }); if (S.chat.length > 80) S.chat.splice(0, S.chat.length - 80); return true; }
  if (a.t === "avatar") { if (!p) return false; p.av = cleanTxt(a.av, 4); return true; }
  if (!p) return false;
  const host = pid === S.hostPid;
  if (S.phase === "lobby") {
    if (a.t === "leave") { S.players = S.players.filter(x => x.pid !== pid); if (host && S.players.length) S.hostPid = S.players[0].pid; return true; }
    if (a.t === "rename") { const n = cleanTxt(a.name, 16); if (!n) return false; p.name = n; return true; }
    if (a.t === "kick") { if (!host || a.pid === pid) return false; S.players = S.players.filter(x => x.pid !== a.pid); return true; }
    if (a.t === "set") {
      if (!host) return false; const opts = { tec: [0, 1], tPick: [60, 90, 120], meet: [45, 60, 90], club: CLUBES.map((_, i) => i) };
      if (!opts[a.k]) return false; const v = +a.v; if (!opts[a.k].includes(v)) return false; S.settings[a.k] = v; return true;
    }
    if (a.t === "start") { if (!host || S.players.length < 4) return false; S.log = []; S.win = null; S.phase = "game"; S.startT = t; start(S, t); return true; }
    return false;
  }
  if (S.phase === "final") { if (a.t === "again" && host) { S.phase = "lobby"; S.g = null; S.win = null; S.players.forEach(x => { delete x.role; x.ready = false; }); return true; } return false; }
  const G = S.g; if (!G) return false;
  if (a.t === "endgame" && host) { finish(S, "ninguem", "O anfitrião encerrou a temporada", t); return true; }
  if (a.t === "ready" && (G.step === "role" || G.step === "meeting")) {
    p.ready = true;
    if (S.players.filter(x => isOn(S, x.pid)).every(x => x.ready)) { if (G.step === "role") toPick(S, t); else toPick(S, t); }
    return true;
  }
  if (a.t === "pick" && G.step === "pick" && pid === G.capPid) {
    const ids = Array.isArray(a.ids) ? [...new Set(a.ids.map(String))] : []; if (ids.length !== need(S) || !ids.every(id => P(S, id))) return false;
    doPick(S, ids, t); return true;
  }
  if (a.t === "vote" && G.step === "vote") { G.votes[pid] = a.v ? 1 : 0; voteDone(S, t); return true; }
  if (a.t === "card" && G.step === "play" && G.team.includes(pid)) {
    const v = a.v === "entregar" && p.role === "vendido" ? "entregar" : "ganhar"; G.cards[pid] = v; cardsDone(S, t); return true;
  }
  if (a.t === "skip" && G.step === "match") { G.dl = Math.min(G.dl, t + 600); return true; }
  if (a.t === "delata" && G.step === "delacao" && p.role === "vendido") {
    const tg = P(S, String(a.pid)); if (!tg || tg.role === "vendido") return false;
    G.del = { by: pid, pid: tg.pid };
    if (tg.role === "tecnico") finish(S, "vendidos", `Os vendidos delataram o técnico (${tg.name}) e anularam o título`, t);
    else finish(S, "time", `O time foi campeão: os vendidos delataram ${tg.name}, que não era o técnico`, t);
    return true;
  }
  return false;
}
function gameTick(S, t) {
  if (S.phase !== "game" || !S.g) return false;
  const G = S.g;
  if (G.step === "role" && t >= G.dl) { toPick(S, t); return true; }
  if (G.step === "pick") {
    if (!P(S, G.capPid)) { G.cap++; toPick(S, t); return true; }
    if (!isOn(S, G.capPid) && G.dl - t > 5000) { G.dl = t + 5000; return true; }
    if (t >= G.dl) { doPick(S, shuffle(S.players.map(p => p.pid)).slice(0, need(S)), t); return true; }
  }
  if (G.step === "vote" && t >= G.dl) return voteDone(S, t, true);
  if (G.step === "play") { if (t >= G.dl || G.team.every(id => !isOn(S, id) || G.cards[id])) { if (t >= G.dl || G.team.every(id => G.cards[id])) return cardsDone(S, t, true); } }
  if (G.step === "match" && t >= G.dl) { afterMatch(S, t); return true; }
  if (G.step === "meeting" && t >= G.dl) { toPick(S, t); return true; }
  if (G.step === "delacao" && t >= G.dl) { finish(S, "time", "O time ganhou 3 jogos e foi campeão (os vendidos não delataram ninguém)", t); return true; }
  return false;
}
// o que cada um pode ver: só o próprio papel (vendidos se conhecem; o técnico sabe quem são os vendidos)
function view(S, pid) {
  const V = JSON.parse(JSON.stringify(S)); delete V.seqs; V.seq = (S.seqs || {})[pid] || 0;
  const me = P(S, pid), open = S.phase === "final";
  V.players.forEach(x => {
    const R = P(S, x.pid); if (open || !R.role) return;
    const see = x.pid === pid || (me && me.role === "vendido" && R.role === "vendido") || (me && me.role === "tecnico" && R.role === "vendido");
    if (!see) delete x.role; else if (x.pid !== pid && me.role === "tecnico") x.role = "vendido";
  });
  if (V.g && !open) {
    const G = S.g;
    if (G.step === "vote") V.g.votes = Object.fromEntries(Object.keys(G.votes).map(k => [k, k === pid ? G.votes[k] : -1]));
    V.g.cards = Object.fromEntries(Object.keys(G.cards).map(k => [k, k === pid ? G.cards[k] : "ok"]));
    if (V.g.del) delete V.g.del;
  }
  return V;
}
if (false) module.exports = { DEF, SIZES, NBAD, newGame, applyAction, gameTick, view, P };

/* ===== Jogo Comprado: servidor das salas (Cloudflare Worker + Durable Object) =====
   Cada sala é um "Room": o jogo roda AQUI (dados, cartas, leilões, pênaltis). Os jogadores mandam
   ações e recebem pelo WebSocket o estado da partida (sem a ordem das cartas nem as escolhas secretas dos pênaltis).
   O build.py junta este arquivo com craques.js + palavras.js + engine.js em server/worker.js. */

const AWAY_GRACE = 12000, SILENT_MS = 45000;

export class Room {
  constructor(state, env) {
    this.state = state; this.env = env; this.S = null;
    this.socks = new Set(); this.last = {}; this.closedAt = {}; this.bye = {};
    this.dirty = false; this.lastS = 0; this.lastSave = 0; this.saveDirty = false; this.loop = null; this.since = Date.now(); this.awayChk = 0;
    state.blockConcurrencyWhile(async () => { try { const j = await state.storage.get("S"); if (j) this.S = JSON.parse(j); } catch (e) { } });
  }
  async fetch(req) {
    const url = new URL(req.url);
    if (req.headers.get("Upgrade") !== "websocket") return new Response("Jogo Comprado: sala " + (this.S ? this.S.code : "vazia"), { headers: { "content-type": "text/plain; charset=utf-8" } });
    const pair = new WebSocketPair(), [client, ws] = Object.values(pair);
    ws.accept(); ws.pid = null; this.socks.add(ws);
    ws.addEventListener("message", ev => { try { this.onMsg(ws, JSON.parse(ev.data)); } catch (e) { } });
    const gone = () => { if (!this.socks.has(ws)) return; this.socks.delete(ws); if (ws.pid) this.closedAt[ws.pid] = Date.now(); this.awayChk = 0; };
    ws.addEventListener("close", gone); ws.addEventListener("error", gone);
    this.startLoop();
    return new Response(null, { status: 101, webSocket: client });
  }
  async alarm() { if (this.socks.size) { this.startLoop(); await this.save(); await this.state.storage.setAlarm(Date.now() + 30000); } else await this.save(true); }
  send(ws, o) { try { ws.send(typeof o === "string" ? o : JSON.stringify(o)); } catch (e) { } }
  online(pid, t) {
    if (!pid) return false;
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
        this.S = newGame(String(m.code || "XXXX").slice(0, 4), pid, String(m.create.name || "Anfitrião").slice(0, 16));
        this.commit(); this.save(true);
      }
      if (!this.S) return this.send(ws, { t: "nf" });
      this.welcome(ws); this.awayChk = 0; return;
    }
    const pid = ws.pid; if (!pid || !this.S) return;
    this.last[pid] = t;
    if (m.t === "hb") return;
    if (m.t === "bye") { this.bye[pid] = true; this.awayChk = 0; return; }
    if (m.t === "in") this.intents(pid, Array.isArray(m.q) ? m.q : [m]);
  }
  welcome(ws) { ws.ok = true; this.sendTo(ws, Date.now()); }
  sendTo(ws, t) { this.S.now = t; this.send(ws, { t: "S", S: view(this.S, ws.pid) }); }
  sendAll(t) { this.dirty = false; this.lastS = t; this.socks.forEach(ws => { if (ws.ok) this.sendTo(ws, t); }); }
  intents(pid, q) {
    const S = this.S; S.seqs = S.seqs || {}; let changed = false;
    q.slice().sort((x, y) => x.s - y.s).forEach(it => {
      if (!it || typeof it.s !== "number" || it.s <= (S.seqs[pid] || 0)) return;
      S.seqs[pid] = it.s;
      const a = Object.assign({}, it.a || {});
      let ok = false; try { ok = applyAction(S, a, pid, Date.now()); } catch (e) { ok = false; }
      if (ok) changed = true;
    });
    this.commit(); if (!changed) this.saveDirty = true;
  }
  commit() { this.S.rev = (this.S.rev || 0) + 1; this.dirty = true; this.saveDirty = true; }
  startLoop() { if (this.loop) return; this.loop = setInterval(() => this.tick(), 250); this.state.storage.setAlarm(Date.now() + 30000).catch(() => { }); }
  tick() {
    const S = this.S, t = Date.now();
    if (!this.socks.size) { if (t - Math.max(...Object.values(this.closedAt), this.since) > 15000) { clearInterval(this.loop); this.loop = null; this.save(true); } return; }
    if (!S) return;
    try { if (gameTick(S, t)) this.commit(); if (t - this.awayChk > 2000) { this.awayChk = t; this.awayCheck(t); } } catch (e) { }
    if (this.dirty && t - this.lastS >= 120) this.sendAll(t);
    if (this.saveDirty && t - this.lastSave > 10000) this.save();
  }
  async save(now) {
    if (!this.S || (!this.saveDirty && !now)) return;
    this.saveDirty = false; this.lastSave = Date.now();
    try { await this.state.storage.put("S", JSON.stringify(this.S)); } catch (e) { this.saveDirty = true; }
  }
  // quem está online; os controles de anfitrião passam pra outro se o criador sair
  awayCheck(t) {
    const S = this.S; let ch = false; const on = {};
    S.players.forEach(p => { on[p.pid] = this.online(p.pid, t) || t - this.since < 12000 ? 1 : 0; });
    if (JSON.stringify(on) !== JSON.stringify(S.on)) { S.on = on; ch = true; }
    const own = S.owner && S.players.some(p => p.pid === S.owner) ? S.owner : null;
    if (own && S.hostPid !== own && on[own]) { S.hostPid = own; ch = true; }
    else if (!on[S.hostPid]) { const c = S.players.find(p => on[p.pid]); if (c && c.pid !== S.hostPid) { S.hostPid = c.pid; ch = true; } }
    if (ch) this.commit();
  }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url); const m = u.pathname.match(/^\/room\/([A-Za-z]{4})$/);
    if (m) return env.ROOMS.get(env.ROOMS.idFromName(m[1].toUpperCase())).fetch(req);
    return new Response("Jogo Comprado: servidor das salas no ar.", { headers: { "content-type": "text/plain; charset=utf-8", "access-control-allow-origin": "*" } });
  }
};
