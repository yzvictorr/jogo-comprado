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
if (typeof module !== "undefined") module.exports = { DEF, SIZES, NBAD, newGame, applyAction, gameTick, view, P };
