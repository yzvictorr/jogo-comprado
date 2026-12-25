// GERADO pelo build.py a partir de src/. Não edite aqui.
/* clubes que podem ser o time da turma e os adversários (escudos do Transfermarkt pelo id) */
const CLUBES = [{"id": 614, "n": "Flamengo", "s": "FLA", "a": "#c8102e", "b": "#151515"}, {"id": 1023, "n": "Palmeiras", "s": "PAL", "a": "#006437", "b": "#ffffff"}, {"id": 2462, "n": "Fluminense", "s": "FLU", "a": "#8a1538", "b": "#00613c"}, {"id": 221, "n": "Santos", "s": "SAN", "a": "#ffffff", "b": "#151515"}, {"id": 609, "n": "Cruzeiro", "s": "CRU", "a": "#0033a0", "b": "#ffffff"}, {"id": 199, "n": "Corinthians", "s": "COR", "a": "#151515", "b": "#ffffff"}, {"id": 537, "n": "Botafogo", "s": "BOT", "a": "#151515", "b": "#ffffff"}, {"id": 978, "n": "Vasco", "s": "VAS", "a": "#151515", "b": "#d6001c"}, {"id": 10010, "n": "Bahia", "s": "BAH", "a": "#0055a4", "b": "#e30613"}, {"id": 330, "n": "Atlético-MG", "s": "CAM", "a": "#151515", "b": "#ffffff"}, {"id": 679, "n": "Athletico-PR", "s": "CAP", "a": "#c8102e", "b": "#151515"}, {"id": 6600, "n": "Internacional", "s": "INT", "a": "#e30613", "b": "#ffffff"}, {"id": 585, "n": "São Paulo", "s": "SAO", "a": "#e30613", "b": "#151515"}, {"id": 8793, "n": "Bragantino", "s": "RBB", "a": "#ffffff", "b": "#d6001c"}, {"id": 210, "n": "Grêmio", "s": "GRE", "a": "#0d80bf", "b": "#151515"}, {"id": 776, "n": "Coritiba", "s": "CFC", "a": "#00543a", "b": "#ffffff"}, {"id": 2125, "n": "Vitória", "s": "VIT", "a": "#d6001c", "b": "#151515"}, {"id": 3876, "n": "Mirassol", "s": "MIR", "a": "#f2d200", "b": "#1f9e3a"}, {"id": 10997, "n": "Remo", "s": "REM", "a": "#0b1f6b", "b": "#ffffff"}, {"id": 17776, "n": "Chapecoense", "s": "CHA", "a": "#00843d", "b": "#ffffff"}, {"id": 10870, "n": "Fortaleza", "s": "FOR", "a": "#0b3d91", "b": "#e30613"}, {"id": 8718, "n": "Sport", "s": "SPT", "a": "#d71920", "b": "#151515"}, {"id": 3197, "n": "Goiás", "s": "GOI", "a": "#00703c", "b": "#ffffff"}, {"id": 5677, "n": "Vila Nova", "s": "VIL", "a": "#e30613", "b": "#ffffff"}, {"id": 10492, "n": "Juventude", "s": "JUV", "a": "#00873e", "b": "#ffffff"}, {"id": 7178, "n": "Criciúma", "s": "CRI", "a": "#f2c400", "b": "#151515"}, {"id": 37474, "n": "Furia Novorizontino", "s": "NOV", "a": "#f2c400", "b": "#151515"}, {"id": 11449, "n": "CRB", "s": "CRB", "a": "#e30613", "b": "#ffffff"}, {"id": 15172, "n": "Atlético-GO", "s": "ACG", "a": "#c8102e", "b": "#151515"}, {"id": 16439, "n": "São Bernardo", "s": "SBE", "a": "#f2c400", "b": "#151515"}, {"id": 27214, "n": "Operário-PR", "s": "OPE", "a": "#151515", "b": "#ffffff"}, {"id": 2029, "n": "Ceará", "s": "CEA", "a": "#151515", "b": "#ffffff"}, {"id": 28022, "n": "Cuiabá", "s": "CUI", "a": "#00843d", "b": "#f2c400"}, {"id": 2035, "n": "Avaí", "s": "AVA", "a": "#0b5fb5", "b": "#ffffff"}, {"id": 2863, "n": "América-MG", "s": "AME", "a": "#00843d", "b": "#151515"}, {"id": 9030, "n": "Botafogo-SP", "s": "BFC", "a": "#d6001c", "b": "#ffffff"}, {"id": 64918, "n": "Athletic Club", "s": "ATH", "a": "#151515", "b": "#ffffff"}, {"id": 2646, "n": "Náutico", "s": "NAU", "a": "#e30613", "b": "#ffffff"}, {"id": 1693, "n": "Londrina", "s": "LON", "a": "#3fa9f5", "b": "#ffffff"}, {"id": 1134, "n": "Ponte Preta", "s": "PON", "a": "#151515", "b": "#ffffff"}];
if (false) module.exports = { CLUBES };

/* ===== Jogo Comprado: regras (roda no servidor; o site só mostra) =====
   Todo mundo joga no mesmo time, mas alguns foram comprados pela máfia das apostas.
   O técnico (fixo, sorteado no começo, nunca é vendido) escala os titulares de cada jogo. Cada jogador
   tem uma posição fixa num 4-3-3; as vagas de quem não foi escalado ficam com jogadores do clube.
   O vestiário aprova ou veta, e os titulares decidem em segredo se jogam pra ganhar ou entregam.
   3 vitórias: o time é campeão (mas os vendidos ainda podem delatar o olheiro).
   3 derrotas: os vendidos ganham (mas o técnico ainda pode abrir a CPI e virar o placar). */
const DEF = { olh: 1, fun: 1, cpi: 1, man: 1, tPick: 90, meet: 60, club: 0 };
// titulares por jogo e número de vendidos, pelo número de jogadores de linha (todo mundo menos o técnico)
const SIZES = { 3: [2, 2, 2, 2, 2], 4: [2, 3, 2, 3, 3], 5: [2, 3, 2, 3, 3], 6: [2, 3, 4, 3, 4], 7: [2, 3, 3, 4, 4], 8: [3, 4, 4, 5, 5], 9: [3, 4, 4, 5, 5], 10: [3, 4, 5, 5, 6] };
const NBAD = { 3: 1, 4: 1, 5: 2, 6: 2, 7: 3, 8: 3, 9: 3, 10: 4, 11: 4, 12: 5, 13: 5, 14: 5, 15: 5 };
const MAX_PLAYERS = 16;
const COLORS = ["#ff4d61", "#3fa9f5", "#f7c948", "#19c37d", "#a98bff", "#ff8a3d", "#2fe0c0", "#ff6fb5", "#c3e86b", "#ffffff", "#8d99ae", "#1e6bd6", "#e056fd", "#ffd6a5", "#9b5de5", "#00bbf9"];
const ROLE_MS = 16000, VOTE_MS = 30000, CARD_MS = 25000, MATCH_MS = 17000, DEL_MS = 60000, CPI_MS = 75000, NEWS_MS = 30000;
const LIES = 2; // manchetes falsas que os vendidos podem plantar na temporada
// 4-3-3: posição, setor (g goleiro, d defesa, m meio, a ataque) e lugar no campinho (x, y em %)
const POS = [
  { k: "GOL", n: "Goleiro", s: "g", x: 50, y: 90 }, { k: "LD", n: "Lateral-direito", s: "d", x: 84, y: 70 }, { k: "ZAG", n: "Zagueiro", s: "d", x: 62, y: 76 },
  { k: "ZAG", n: "Zagueiro", s: "d", x: 38, y: 76 }, { k: "LE", n: "Lateral-esquerdo", s: "d", x: 16, y: 70 }, { k: "VOL", n: "Volante", s: "m", x: 50, y: 58 },
  { k: "MEI", n: "Meia", s: "m", x: 72, y: 46 }, { k: "MEI", n: "Meia", s: "m", x: 28, y: 46 }, { k: "PD", n: "Ponta-direita", s: "a", x: 82, y: 22 },
  { k: "CA", n: "Centroavante", s: "a", x: 50, y: 14 }, { k: "PE", n: "Ponta-esquerda", s: "a", x: 18, y: 22 }];
const SETOR = { g: "gol", d: "defesa", m: "meio-campo", a: "ataque" };
// funções (modo "Funções"): uma vez por temporada, pelo setor da posição
const FUN = {
  g: { k: "par", n: "Paredão", ic: "🧤", d: "Se você for titular, ative antes do jogo: a primeira entrega daquele jogo é anulada." },
  d: { k: "mar", n: "Marcação", ic: "🛡️", d: "Na reunião, escolha alguém que jogou o último jogo: você vê em segredo se ele jogou pra ganhar ou entregou." },
  m: { k: "lei", n: "Leitura de jogo", ic: "🔎", d: "Na reunião, escolha duas pessoas: você descobre em segredo se tem pelo menos um vendido entre elas." },
  a: { k: "pen", n: "Pênalti decisivo", ic: "⚡", d: "Se você for titular, ative antes do jogo: se o time perder por uma entrega só, você cobra um pênalti (50%) pra virar." }
};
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
function P(S, pid) { return S.players.find(p => p.pid === pid); }
function isOn(S, pid) { return !S.on || S.on[pid] !== 0; }
function addLog(S, txt, t) { S.log.push({ txt, t: t || 0 }); if (S.log.length > 60) S.log.splice(0, S.log.length - 60); }
function fx(S, o, t) { S.fxN = (S.fxN || 0) + 1; S.fxl = (S.fxl || []).concat([Object.assign({ id: S.fxN, t }, o)]).slice(-8); }
function tlSnap(S) { const G = S.g; if (!G) return; G.tl = G.tl || []; G.tl.push({ m: G.res.length, w: G.res.filter(r => !r.lost).length, l: G.res.filter(r => r.lost).length }); }

function newGame(code, pid, name) {
  const S = { code, hostPid: pid, phase: "lobby", players: [], settings: Object.assign({}, DEF), log: [], chat: [], g: null, win: null, fxl: [] };
  addPlayer(S, pid, name); return S;
}
function addPlayer(S, pid, name) {
  if (P(S, pid) || S.players.length >= MAX_PLAYERS) return false;
  const used = new Set(S.players.map(p => p.color));
  S.players.push({ pid, name: cleanTxt(name, 16) || "Jogador", color: COLORS.find(c => !used.has(c)) || COLORS[S.players.length % COLORS.length], av: "" });
  return true;
}
function field(S) { return S.players.filter(p => p.role !== "tecnico"); }
function nField(S) { return Math.min(10, Math.max(3, field(S).length)); }
function need(S) { return SIZES[nField(S)][S.g.m]; }
function twoFails(S) { return nField(S) >= 7 && S.g.m === 3; } // no 4º jogo com 7+ de linha, só perde com 2 entregas
function club(S) { return CLUBES[S.settings.club] || CLUBES[0]; }
function tecPid(S) { const p = S.players.find(x => x.role === "tecnico"); return p ? p.pid : null; }
function setorOf(p) { return p && p.pos != null ? POS[p.pos].s : "m"; }

function start(S, t) {
  const ids = shuffle(S.players.map(p => p.pid)), tec = ids[0], rest = ids.slice(1), m = Math.min(15, rest.length);
  const bad = new Set(rest.slice(0, NBAD[m])), good = rest.filter(id => !bad.has(id));
  // posições: o goleiro e um de cada setor primeiro, o resto embaralhado
  const order = [0].concat(shuffle([1, 2, 3, 4]).slice(0, 1), shuffle([5, 6, 7]).slice(0, 1), shuffle([8, 9, 10]).slice(0, 1));
  const restSlots = shuffle([...Array(11).keys()].filter(i => !order.includes(i)));
  // mais de 11 na linha: os que sobram dividem posição com alguém (o técnico escolhe um dos dois)
  const extra = []; while (order.length + restSlots.length + extra.length < rest.length) extra.push(...shuffle([...Array(10).keys()].map(i => i + 1)));
  const slots = shuffle(order.concat(restSlots, extra).slice(0, rest.length));
  S.players.forEach(p => { p.ready = false; p.used = 0; p.intel = []; delete p.pos; p.role = p.pid === tec ? "tecnico" : bad.has(p.pid) ? "vendido" : "time"; });
  rest.forEach((pid, i) => { P(S, pid).pos = slots[i]; });
  if (S.settings.olh && good.length >= 2) P(S, good[rnd(good.length)]).role = "olheiro";
  const opps = shuffle(CLUBES.map((c, i) => i).filter(i => i !== S.settings.club)), bn = shuffle(BOTS.slice());
  S.g = { m: 0, res: [], opps, bots: POS.map((_, i) => bn[i]), rejects: 0, step: "role", dl: t + ROLE_MS, team: [], votes: {}, cards: {}, pw: {}, last: null, tl: [] };
  addLog(S, `Começou a temporada do ${club(S).n}. ${P(S, tec).name} é o técnico. Tem gente comprada no elenco.`, t);
}
function toPick(S, t) {
  const G = S.g; G.step = "pick"; G.team = []; G.votes = {}; G.cards = {}; G.pw = {}; G.dl = t + S.settings.tPick * 1000;
  S.players.forEach(p => p.ready = false);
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
    const olh = S.players.find(p => p.role === "olheiro");
    if (olh) { G.step = "delacao"; G.dl = t + DEL_MS; G.del = null; addLog(S, "O time foi campeão... mas os vendidos ainda podem delatar o olheiro", t); return; }
    return finish(S, "time", "O time ganhou 3 jogos e foi campeão", t);
  }
  G.m++;
  if (S.settings.man) { G.step = "news"; G.dl = t + NEWS_MS; G.nw = { sug: {}, lie: null }; return; }
  toMeeting(S, t);
}
function toMeeting(S, t) { const G = S.g; G.step = "meeting"; G.dl = t + S.settings.meet * 1000; S.players.forEach(p => p.ready = false); }
/* Manchete: depois de cada jogo todo mundo sugere em segredo dois nomes. O jornal sorteia uma das sugestões e publica
   se tem vendido entre os dois. Os vendidos podem trocar a notícia pela contrária, até LIES vezes na temporada.
   Só fecha quando todos enviaram ou no fim do tempo, para a demora não entregar quem plantou. */
function liesLeft(S) { return LIES - ((S.g && S.g.heads) || []).filter(h => h.lie).length; }
function newsDone(S, t, timeout) {
  const G = S.g; if (!timeout && !S.players.every(p => !isOn(S, p.pid) || G.nw.sug[p.pid])) return false;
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
  S.phase = "final";
  S.win = { side, reason, t, rank: S.players.map(p => ({ pid: p.pid, role: p.role, pos: p.pos, won: side === "vendidos" ? p.role === "vendido" : p.role !== "vendido" })).sort((a, b) => b.won - a.won) };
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
  // revanche: mesma sala, mesmos jogadores e configurações, começa direto
  if (a && a.t === "rematch") { if (!applyAction(S, { t: "again" }, pid, t)) return false; applyAction(S, { t: "start" }, pid, t); return true; }
  if (!a || typeof a !== "object") return false;
  const p = P(S, pid);
  if (a.t === "join") { if (S.phase !== "lobby") return false; return addPlayer(S, pid, a.name); }
  if (a.t === "chat") { const txt = cleanTxt(a.txt, 200); if (!txt) return false; S.chat.push({ n: p ? p.name : "Visitante", c: p ? p.color : "#8d9bb4", txt, t }); if (S.chat.length > 80) S.chat.splice(0, S.chat.length - 80); return true; }
  if (a.t === "avatar") { if (!p) return false; p.av = cleanTxt(a.av, 7); return true; }
  if (!p) return false;
  const host = pid === S.hostPid;
  if (S.phase === "lobby") {
    if (a.t === "leave") { S.players = S.players.filter(x => x.pid !== pid); if (host && S.players.length) S.hostPid = S.players[0].pid; return true; }
    if (a.t === "rename") { const n = cleanTxt(a.name, 16); if (!n) return false; p.name = n; return true; }
    if (a.t === "kick") { if (!host || a.pid === pid) return false; S.players = S.players.filter(x => x.pid !== a.pid); return true; }
    if (a.t === "set") {
      if (!host) return false; const opts = { olh: [0, 1], fun: [0, 1], cpi: [0, 1], man: [0, 1], tPick: [60, 90, 120], meet: [45, 60, 90], club: CLUBES.map((_, i) => i) };
      if (!opts[a.k]) return false; const v = +a.v; if (!opts[a.k].includes(v)) return false; S.settings[a.k] = v; return true;
    }
    if (a.t === "start") { if (!host || S.players.length < 4) return false; S.log = []; S.win = null; S.phase = "game"; S.startT = t; start(S, t); return true; }
    return false;
  }
  if (S.phase === "final") { if (a.t === "again" && host) { S.phase = "lobby"; S.g = null; S.win = null; S.players.forEach(x => { delete x.role; delete x.pos; delete x.intel; delete x.used; x.ready = false; }); return true; } return false; }
  const G = S.g; if (!G) return false;
  if (a.t === "endgame" && host) { finish(S, "ninguem", "O anfitrião encerrou a temporada", t); return true; }
  if (a.t === "ready" && (G.step === "role" || G.step === "meeting")) {
    p.ready = true;
    if (S.players.filter(x => isOn(S, x.pid)).every(x => x.ready)) toPick(S, t);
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
    const ids = Array.isArray(a.ids) ? [...new Set(a.ids.map(String))] : [], nb = S.players.filter(x => x.role === "vendido").length;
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
  if (G.step === "news" && (t >= G.dl || S.players.every(p => !isOn(S, p.pid) || G.nw.sug[p.pid]))) return newsDone(S, t, true);
  if (G.step === "meeting" && t >= G.dl) { toPick(S, t); return true; }
  if (G.step === "delacao" && t >= G.dl) { finish(S, "time", "O time ganhou 3 jogos e foi campeão (os vendidos não delataram ninguém)", t); return true; }
  if (G.step === "cpi" && t >= G.dl) { finish(S, "vendidos", `${G.cpiWhy}. O técnico não fechou a CPI a tempo`, t); return true; }
  return false;
}
// o que cada um pode ver: só o próprio papel (vendidos se conhecem; o olheiro sabe quem são os vendidos; o técnico todos veem)
function view(S, pid) {
  const V = JSON.parse(JSON.stringify(S)); delete V.seqs; V.seq = (S.seqs || {})[pid] || 0;
  const me = P(S, pid), open = S.phase === "final";
  V.players.forEach(x => {
    const R = P(S, x.pid);
    if (x.pid !== pid && !open) { delete x.intel; }
    if (open || !R.role || R.role === "tecnico") return;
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
if (false) module.exports = { DEF, SIZES, NBAD, POS, FUN, newGame, applyAction, gameTick, view, P };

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
