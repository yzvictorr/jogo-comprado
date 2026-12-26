/* ===== modo Jogo Comprado: regras (roda no servidor; o site só mostra) =====
   Todo mundo joga no mesmo time, mas alguns foram comprados pela máfia das apostas.
   O técnico (fixo, sorteado no começo, nunca é vendido) escala os titulares de cada jogo. Cada jogador
   tem uma posição fixa num 4-3-3; as vagas de quem não foi escalado ficam com jogadores do clube.
   O vestiário aprova ou veta, e os titulares decidem em segredo se jogam pra ganhar ou entregam.
   3 vitórias: o time é campeão (mas os vendidos ainda podem delatar o olheiro).
   3 derrotas: os vendidos ganham (mas o técnico ainda pode abrir a CPI e virar o placar). */
const COMPRADO = (() => {
const ROLE_MS = 16000, VOTE_MS = 30000, CARD_MS = 25000, MATCH_MS = 17000, DEL_MS = 60000, CPI_MS = 75000, NEWS_MS = 30000;
const LIES = 2; // manchetes falsas que os vendidos podem plantar na temporada
const BOTS = ["Tiquinho", "Rodrigão", "Juninho", "Marcão", "Pedrinho", "Fabinho", "Leleco", "Wellington", "Dudu", "Biro-Biro", "Zé Roberto", "Gegê", "Paulinho", "Cacá", "Toninho", "Nenê", "Branco", "Dinei", "Válber", "Edinho", "Washington", "Careca"];
const SUSP = {
  g: ["Frango do goleiro", "Saída de gol desastrada", "Rebote no pé do atacante"],
  d: ["Recuo errado da zaga", "Pênalti bobo da defesa", "Gol contra", "A defesa deixou o atacante passar", "Lateral dormiu na marcação"],
  m: ["Passe errado na saída de bola", "O meio-campo perdeu a marcação", "Expulsão infantil no meio", "Falta boba na entrada da área"],
  a: ["O ataque perdeu gol feito", "Pênalti isolado pelo ataque", "Atacante recuou mal e entregou o contra-ataque"]
};
const GOOD = ["Golaço de fora da área", "Cabeçada no ângulo", "Contra-ataque fatal", "Falta no ângulo", "Tabela na entrada da área", "Gol de bicicleta", "Pênalti convertido", "Chute cruzado"];
function rnd(n) { return Math.floor(Math.random() * n); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function cleanTxt(s, n) { return String(s == null ? "" : s).replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n); }
const gs = S => S.players.filter(p => !p.wait); // quem chega no meio só assiste
function P(S, pid) { return gs(S).find(p => p.pid === pid); }
function isOn(S, pid) { return !S.on || S.on[pid] !== 0; }
function addLog(S, txt, t) { S.log.push({ txt, t: t || 0 }); if (S.log.length > 60) S.log.splice(0, S.log.length - 60); }
function fx(S, o, t) { S.fxN = (S.fxN || 0) + 1; S.fxl = (S.fxl || []).concat([Object.assign({ id: S.fxN, t }, o)]).slice(-8); }
function tlSnap(S) { const G = S.g; if (!G) return; G.tl = G.tl || []; G.tl.push({ m: G.res.length, w: G.res.filter(r => !r.lost).length, l: G.res.filter(r => r.lost).length }); }

function field(S) { return gs(S).filter(p => p.role !== "tecnico"); }
function nField(S) { return Math.min(10, Math.max(3, field(S).length)); }
function need(S) { return SIZES[nField(S)][S.g.m]; }
function twoFails(S) { return nField(S) >= 7 && S.g.m === 3; } // no 4º jogo com 7+ de linha, só perde com 2 entregas
function club(S) { return clubeDe(S.settings); }
function tecPid(S) { const p = gs(S).find(x => x.role === "tecnico"); return p ? p.pid : null; }
function setorOf(p) { return p && p.pos != null ? POS[p.pos].s : "m"; }

function start(S, t) {
  const ids = shuffle(gs(S).map(p => p.pid)), tec = ids[0], rest = ids.slice(1), m = Math.min(15, rest.length);
  const bad = new Set(rest.slice(0, NBAD[m])), good = rest.filter(id => !bad.has(id));
  // posições: o goleiro e um de cada setor primeiro, o resto embaralhado
  const order = [0].concat(shuffle([1, 2, 3, 4]).slice(0, 1), shuffle([5, 6, 7]).slice(0, 1), shuffle([8, 9, 10]).slice(0, 1));
  const restSlots = shuffle([...Array(11).keys()].filter(i => !order.includes(i)));
  // mais de 11 na linha: os que sobram dividem posição com alguém (o técnico escolhe um dos dois)
  const extra = []; while (order.length + restSlots.length + extra.length < rest.length) extra.push(...shuffle([...Array(10).keys()].map(i => i + 1)));
  const slots = shuffle(order.concat(restSlots, extra).slice(0, rest.length));
  gs(S).forEach(p => { p.ready = false; p.used = 0; p.intel = []; delete p.pos; p.role = p.pid === tec ? "tecnico" : bad.has(p.pid) ? "vendido" : "time"; });
  rest.forEach((pid, i) => { P(S, pid).pos = slots[i]; });
  if (S.settings.olh && good.length >= 2) P(S, good[rnd(good.length)]).role = "olheiro";
  const opps = shuffle(CLUBES.map((c, i) => i).filter(i => i !== S.settings.clube)), bn = shuffle(BOTS.slice());
  S.g = { m: 0, res: [], opps, bots: club(S).xi || POS.map((_, i) => bn[i]), rejects: 0, step: "role", dl: t + ROLE_MS, team: [], votes: {}, cards: {}, pw: {}, last: null, tl: [] };
  addLog(S, `Começou a temporada do ${club(S).n}. ${P(S, tec).name} é o técnico. Tem gente comprada no elenco.`, t);
}
function toPick(S, t) {
  const G = S.g; G.step = "pick"; G.team = []; G.votes = {}; G.cards = {}; G.pw = {}; G.dl = t + S.settings.tPick * 1000;
  gs(S).forEach(p => p.ready = false);
}
function doPick(S, ids, t) {
  const G = S.g; G.team = ids; G.votes = {}; G.step = "vote"; G.dl = t + VOTE_MS;
  addLog(S, `O técnico escalou: ${ids.map(id => P(S, id).name).join(", ")}`, t);
}
function voteDone(S, t, timeout) {
  const G = S.g, voters = field(S), live = voters.filter(p => isOn(S, p.pid) || G.votes[p.pid] != null);
  if (!timeout && !live.every(p => G.votes[p.pid] != null)) return false;
  voters.forEach(p => { if (G.votes[p.pid] == null) G.votes[p.pid] = 1; }); // quem não votou aprova
  const yes = voters.filter(p => G.votes[p.pid] === 1).length, no = voters.length - yes, ok = yes > no;
  G.last = { team: G.team.slice(), votes: Object.assign({}, G.votes), ok, m: G.m }; (G.vh = G.vh || []).push({ m: G.m, team: G.team.slice(), votes: Object.assign({}, G.votes) });
  fx(S, { k: "vote", ok, yes, no }, t);
  if (ok) { G.rejects = 0; G.step = "play"; G.cards = {}; G.pw = {}; G.dl = t + CARD_MS; addLog(S, `O vestiário aprovou a escalação (${yes} a ${no})`, t); }
  else {
    G.rejects++; addLog(S, `O vestiário vetou a escalação (${yes} a ${no}). Vetos seguidos: ${G.rejects}`, t);
    if (G.rejects >= 5) return endVendidos(S, "O vestiário rachou: 5 escalações vetadas seguidas", t), true;
    toPick(S, t);
  }
  return true;
}
function cardsDone(S, t, timeout) {
  const G = S.g; if (!timeout && !G.team.every(id => G.cards[id])) return false;
  G.team.forEach(id => { if (!G.cards[id]) G.cards[id] = "ganhar"; });
  const entIds = shuffle(G.team.filter(id => G.cards[id] === "entregar")), ent = entIds.length, lim = twoFails(S) ? 2 : 1;
  let eff = ent, saved = null, pen = null;
  if (G.pw.par && ent) { eff--; saved = G.pw.par; } // paredão anula uma entrega
  let lost = eff >= lim;
  if (lost && G.pw.pen && eff === lim) { const ok = Math.random() < 0.5; pen = { pid: G.pw.pen, ok }; if (ok) lost = false; }
  const opp = CLUBES[G.opps[G.m % G.opps.length]], ev = [];
  let gf, ga;
  if (!lost) { gf = 1 + rnd(3); ga = Math.min(gf - 1, rnd(2)); if (pen && pen.ok) { ga = Math.max(1, ga); gf = ga + 1; } }
  else { ga = Math.max(1, eff) + rnd(2); gf = Math.min(ga - 1, rnd(2)); }
  // quem está em campo: titulares da galera nas suas posições + jogadores do clube no resto
  const onPitch = POS.map((_, i) => { const h = G.team.map(id => P(S, id)).find(p => p && p.pos === i); return h ? { name: h.name, pid: h.pid, i } : { name: G.bots[i], i }; });
  const scorer = () => { const w = onPitch.map(x => POS[x.i].s === "a" ? 5 : POS[x.i].s === "m" ? 3 : POS[x.i].s === "d" ? 1 : 0); let r = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < w.length; i++) { r -= w[i]; if (r < 0) return onPitch[i]; } return onPitch[9]; };
  const mins = new Set(), mn = (a, b) => { let m; do m = a + rnd(b - a); while (mins.has(m)); mins.add(m); return m; };
  const susTxt = id => { const s = setorOf(P(S, id)); const L = SUSP[s]; return { txt: L[rnd(L.length)], set: s }; };
  for (let i = 0; i < gf; i++) { const w = pen && pen.ok && i === gf - 1 ? null : scorer(); ev.push(w ? { m: mn(3, 89), k: "gol", s: 0, txt: GOOD[rnd(GOOD.length)], who: w.name, pos: POS[w.i].k } : { m: mn(86, 95), k: "pen", s: 0, txt: "Pênalti decisivo convertido", who: P(S, pen.pid).name, pos: POS[P(S, pen.pid).pos].k }); }
  const counted = entIds.slice(saved ? 1 : 0);
  for (let i = 0; i < ga; i++) { const sid = counted[i]; if (sid) { const x = susTxt(sid); ev.push({ m: mn(3, 89), k: "gol", s: 1, txt: x.txt, set: x.set, sus: true }); } else ev.push({ m: mn(3, 89), k: "gol", s: 1, txt: "Gol do " + opp.n }); }
  for (let i = ga; i < counted.length; i++) { const x = susTxt(counted[i]); ev.push({ m: mn(3, 89), k: "sus", s: 1, txt: x.txt, set: x.set, sus: true }); }
  if (saved) ev.push({ m: mn(3, 89), k: "def", s: 0, txt: "Defesa milagrosa: o paredão salvou um lance suspeito", who: P(S, saved).name, pos: "GOL", sus: true, set: susTxt(entIds[0]).set });
  if (pen && !pen.ok) ev.push({ m: mn(86, 95), k: "pen", s: 0, txt: "Pênalti decisivo perdido", who: P(S, pen.pid).name, pos: POS[P(S, pen.pid).pos].k, miss: true });
  ev.sort((a, b) => a.m - b.m); let a = 0, b = 0; ev.forEach(e => { if (e.k === "gol" || (e.k === "pen" && !e.miss)) { e.s ? b++ : a++; } e.sc = [a, b]; });
  gf = a; ga = b;
  const R = { m: G.m, team: G.team.slice(), ent: eff, raw: ent, lost, opp: G.opps[G.m % G.opps.length], gf, ga, ev, t, saved: !!saved, pen: pen ? pen.ok : null, sets: counted.map(id => setorOf(P(S, id))), cards: Object.assign({}, G.cards), pw: Object.assign({}, G.pw), xi: onPitch.map(x => x.pid || null) };
  G.res.push(R); G.match = R; G.step = "match"; G.dl = t + MATCH_MS; tlSnap(S);
  addLog(S, `Jogo ${G.m + 1}: ${club(S).s} ${gf} x ${ga} ${opp.s}${eff ? ` · ${eff} ${eff === 1 ? "lance suspeito" : "lances suspeitos"} (${[...new Set(R.sets)].map(s => SETOR[s]).join(", ")})` : ""}`, t);
  return true;
}
function afterMatch(S, t) {
  const G = S.g, W = G.res.filter(r => !r.lost).length, L = G.res.filter(r => r.lost).length;
  if (L >= 3) return endVendidos(S, "O time perdeu 3 jogos: a máfia levou a bolada", t);
  if (W >= 3) {
    const olh = gs(S).find(p => p.role === "olheiro");
    if (olh) { G.step = "delacao"; G.dl = t + DEL_MS; G.del = null; addLog(S, "O time foi campeão... mas os vendidos ainda podem delatar o olheiro", t); return; }
    return finish(S, "time", "O time ganhou 3 jogos e foi campeão", t);
  }
  G.m++;
  if (S.settings.man) { G.step = "news"; G.dl = t + NEWS_MS; G.nw = { sug: {}, lie: null }; return; }
  toMeeting(S, t);
}
function toMeeting(S, t) { const G = S.g; G.step = "meeting"; G.dl = t + S.settings.meet * 1000; gs(S).forEach(p => p.ready = false); }
/* Manchete: depois de cada jogo todo mundo sugere em segredo dois nomes. O jornal sorteia uma das sugestões e publica
   se tem vendido entre os dois. Os vendidos podem trocar a notícia pela contrária, até LIES vezes na temporada.
   Só fecha quando todos enviaram ou no fim do tempo, para a demora não entregar quem plantou. */
function liesLeft(S) { return LIES - ((S.g && S.g.heads) || []).filter(h => h.lie).length; }
function newsDone(S, t, timeout) {
  const G = S.g; if (!timeout && !gs(S).every(p => !isOn(S, p.pid) || G.nw.sug[p.pid])) return false;
  const L = Object.keys(G.nw.sug), by = L.length ? L[rnd(L.length)] : null, ids = shuffle((by ? G.nw.sug[by] : shuffle(field(S).map(p => p.pid)).slice(0, 2)).slice());
  const real = ids.some(id => P(S, id).role === "vendido") ? 1 : 0, lie = G.nw.lie || 0;
  (G.heads = G.heads || []).push({ m: G.m - 1, ids, say: lie ? 1 - real : real, lie, by }); G.nw = null;
  const h = G.heads[G.heads.length - 1]; addLog(S, `Manchete: ${headTxt(S, h)}`, t); fx(S, { k: "news" }, t); toMeeting(S, t); return true;
}
function headTxt(S, h) { const [a, b] = h.ids.map(id => P(S, id).name); return h.say ? `tem vendido entre ${a} e ${b}` : `${a} e ${b} estão limpos`; }
function endVendidos(S, reason, t) {
  const G = S.g;
  if (S.settings.cpi && tecPid(S)) { G.step = "cpi"; G.dl = t + CPI_MS; G.cpiWhy = reason; addLog(S, reason + ". O técnico abriu a CPI das apostas!", t); fx(S, { k: "cpi" }, t); return; }
  finish(S, "vendidos", reason, t);
}
function finish(S, side, reason, t) {
  S.phase = "fim";
  S.win = { side, reason, t, rank: gs(S).map(p => ({ pid: p.pid, role: p.role, pos: p.pos, won: side === "vendidos" ? p.role === "vendido" : p.role !== "vendido" })).sort((a, b) => b.won - a.won) };
}
function usePower(S, p, a, t) {
  const G = S.g; if (!S.settings.fun || p.used || p.pos == null || p.role === "tecnico") return false;
  const f = FUN[setorOf(p)]; if (!f || a.k !== f.k) return false;
  if (f.k === "par" || f.k === "pen") {
    if (G.step !== "play" || !G.team.includes(p.pid) || G.pw[f.k]) return false;
    G.pw[f.k] = p.pid; p.used = 1; return true;
  }
  if (G.step !== "meeting") return false;
  if (f.k === "mar") {
    const R = G.res[G.res.length - 1], tg = P(S, String(a.pid)); if (!R || !tg || tg.pid === p.pid || !R.team.includes(tg.pid)) return false;
    p.used = 1; p.intel.push({ k: "mar", pid: tg.pid, m: R.m, v: R.cards[tg.pid] }); return true;
  }
  if (f.k === "lei") {
    const ids = Array.isArray(a.ids) ? [...new Set(a.ids.map(String))] : []; if (ids.length !== 2 || ids.includes(p.pid) || !ids.every(id => { const x = P(S, id); return x && x.role !== "tecnico"; })) return false;
    p.used = 1; p.intel.push({ k: "lei", m: (G.res[G.res.length - 1] || { m: 0 }).m, ids, v: ids.some(id => P(S, id).role === "vendido") ? 1 : 0 }); return true;
  }
  return false;
}

function applyAction(S, a, pid, t) {
  const p = P(S, pid); if (!p || S.phase !== "game") return false;
  const host = pid === S.hostPid;
  const G = S.g; if (!G) return false;
  if (a.t === "endgame" && host) { finish(S, "ninguem", "O anfitrião encerrou a temporada", t); return true; }
  if (a.t === "ready" && (G.step === "role" || G.step === "meeting")) {
    p.ready = true;
    if (gs(S).filter(x => isOn(S, x.pid)).every(x => x.ready)) toPick(S, t);
    return true;
  }
  if (a.t === "pick" && G.step === "pick" && p.role === "tecnico") {
    const ids = Array.isArray(a.ids) ? [...new Set(a.ids.map(String))] : []; if (ids.length !== need(S) || !ids.every(id => { const x = P(S, id); return x && x.role !== "tecnico"; }) || new Set(ids.map(id => P(S, id).pos)).size !== ids.length) return false;
    doPick(S, ids, t); return true;
  }
  if (a.t === "vote" && G.step === "vote" && p.role !== "tecnico") { G.votes[pid] = a.v ? 1 : 0; voteDone(S, t); return true; }
  if (a.t === "card" && G.step === "play" && G.team.includes(pid)) {
    const v = a.v === "entregar" && p.role === "vendido" ? "entregar" : "ganhar"; G.cards[pid] = v; cardsDone(S, t); return true;
  }
  if (a.t === "news" && G.step === "news") {
    const ids = Array.isArray(a.ids) ? [...new Set(a.ids.map(String))] : [];
    if (G.nw.sug[pid] || ids.length !== 2 || ids.includes(pid) || !ids.every(id => { const x = P(S, id); return x && x.role !== "tecnico"; })) return false;
    G.nw.sug[pid] = ids; if (a.lie && p.role === "vendido" && !G.nw.lie && liesLeft(S) > 0) G.nw.lie = pid;
    newsDone(S, t); return true;
  }
  if (a.t === "power") return usePower(S, p, a, t);
  if (a.t === "skip" && G.step === "match") { G.dl = Math.min(G.dl, t + 600); return true; }
  if (a.t === "delata" && G.step === "delacao" && p.role === "vendido") {
    const tg = P(S, String(a.pid)); if (!tg || tg.role === "vendido" || tg.role === "tecnico") return false;
    G.del = { by: pid, pid: tg.pid };
    if (tg.role === "olheiro") finish(S, "vendidos", `Os vendidos delataram o olheiro (${tg.name}) e anularam o título`, t);
    else finish(S, "time", `O time foi campeão: os vendidos delataram ${tg.name}, que não era o olheiro`, t);
    return true;
  }
  if (a.t === "cpi" && G.step === "cpi" && p.role === "tecnico") {
    const ids = Array.isArray(a.ids) ? [...new Set(a.ids.map(String))] : [], nb = gs(S).filter(x => x.role === "vendido").length;
    if (ids.length !== nb || !ids.every(id => { const x = P(S, id); return x && x.role !== "tecnico"; })) return false;
    const hit = ids.filter(id => P(S, id).role === "vendido").length; G.cpi = { ids, hit };
    if (hit === nb) finish(S, "time", `A CPI das apostas pegou todos os vendidos: o técnico ${p.name} virou o placar`, t);
    else finish(S, "vendidos", `${G.cpiWhy}. A CPI do técnico acertou ${hit} de ${nb} e acabou em pizza`, t);
    return true;
  }
  return false;
}
function gameTick(S, t) {
  if (S.phase !== "game" || !S.g) return false;
  const G = S.g;
  if (G.step === "role" && t >= G.dl) { toPick(S, t); return true; }
  if (G.step === "pick") {
    const tec = tecPid(S);
    if (tec && !isOn(S, tec) && G.dl - t > 6000) { G.dl = t + 6000; return true; }
    if (t >= G.dl) { doPick(S, shuffle(field(S).map(p => p.pid)).slice(0, need(S)), t); return true; }
  }
  if (G.step === "vote" && t >= G.dl) return voteDone(S, t, true);
  if (G.step === "play") { if (t >= G.dl || G.team.every(id => !isOn(S, id) || G.cards[id])) { if (t >= G.dl || G.team.every(id => G.cards[id])) return cardsDone(S, t, true); } }
  if (G.step === "match" && t >= G.dl) { afterMatch(S, t); return true; }
  if (G.step === "news" && (t >= G.dl || gs(S).every(p => !isOn(S, p.pid) || G.nw.sug[p.pid]))) return newsDone(S, t, true);
  if (G.step === "meeting" && t >= G.dl) { toPick(S, t); return true; }
  if (G.step === "delacao" && t >= G.dl) { finish(S, "time", "O time ganhou 3 jogos e foi campeão (os vendidos não delataram ninguém)", t); return true; }
  if (G.step === "cpi" && t >= G.dl) { finish(S, "vendidos", `${G.cpiWhy}. O técnico não fechou a CPI a tempo`, t); return true; }
  return false;
}
// o que cada um pode ver: só o próprio papel (vendidos se conhecem; o olheiro sabe quem são os vendidos; o técnico todos veem)
function view(S, pid) {
  const V = JSON.parse(JSON.stringify(S)); delete V.seqs; V.dl = V.g && !["fim"].includes(S.phase) ? V.g.dl : 0; delete V.fxl; delete V.fxN;
  const me = P(S, pid), open = S.phase === "fim";
  V.players.forEach(x => {
    const R = P(S, x.pid);
    if (x.pid !== pid && !open) { delete x.intel; }
    if (open || !R || !R.role || R.role === "tecnico") return;
    const see = x.pid === pid || (me && me.role === "vendido" && R.role === "vendido") || (me && me.role === "olheiro" && R.role === "vendido");
    if (!see) delete x.role; else if (x.pid !== pid && me.role === "olheiro") x.role = "vendido";
    if (x.pid !== pid && !(me && me.role === "vendido" && R.role === "vendido")) delete x.used;
  });
  if (V.g && !open) {
    const G = S.g;
    if (G.step === "vote") V.g.votes = Object.fromEntries(Object.keys(G.votes).map(k => [k, k === pid ? G.votes[k] : -1]));
    V.g.cards = Object.fromEntries(Object.keys(G.cards).map(k => [k, k === pid ? G.cards[k] : "ok"]));
    V.g.pw = Object.fromEntries(Object.entries(G.pw || {}).filter(([, v]) => v === pid));
    V.g.res.forEach(r => { delete r.cards; delete r.pw; }); // quem usou função e quem sugeriu a manchete só aparecem no replay do fim
    if (V.g.heads) V.g.heads.forEach(h => { delete h.by; });
    if (V.g.match) { delete V.g.match.cards; delete V.g.match.pw; }
    if (V.g.del) delete V.g.del;
    // manchete: ninguém vê a sugestão dos outros; só os vendidos sabem o que foi plantado
    const bad = me && me.role === "vendido"; if (V.g.heads && !bad) V.g.heads.forEach(h => { delete h.lie; });
    if (V.g.nw) V.g.nw = { sug: Object.fromEntries(Object.keys(G.nw.sug).map(k => [k, k === pid ? G.nw.sug[k] : 1])), lie: bad ? G.nw.lie : null };
  }
  return V;
}
function comeca(S, t) { S.log = []; S.win = null; S.fxl = []; S.phase = "game"; S.phaseT = t; start(S, t); }
return { min: 4, comeca, applyAction, gameTick, view };
})();
