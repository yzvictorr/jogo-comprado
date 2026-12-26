/* ===== Traíra FC: a sala =====
   O que os dois modos têm em comum: pessoas, clube, decoração da sede, começar e recomeçar.
   As regras de cada modo ficam em comprado.js e rebaixados.js. O estado S fica só no servidor. */
const CORES = ["#e5342b", "#2f7f93", "#ffb21f", "#5b8c3a", "#8a4fbf", "#ff7a1f", "#2459b8", "#d9488b", "#16a08a", "#8b5a34", "#6d7a86", "#c2b21a", "#a3232f", "#4db3e6", "#3b3f8f", "#f08a74"];
const MAX_PLAYERS = 16, MODOS = { comprado: COMPRADO, rebaixados: REBAIXADOS }, ITENS = 16, POR_PESSOA = 3, PAREDES = 6;
const DEF = { modo: "comprado", clube: 0, nome: "Unidos da Resenha", cor: 0, olh: 1, fun: 1, cpi: 1, man: 1, tPick: 90, meet: 60, rounds: 10, tr: "surpresa", tWork: 75, tMeet: 90 };
const OPC = { modo: ["comprado", "rebaixados"], clube: [-1].concat(CLUBES.map((_, i) => i)), cor: PALETA.map((_, i) => i), olh: [0, 1], fun: [0, 1], cpi: [0, 1], man: [0, 1], tPick: [60, 90, 120], meet: [45, 60, 90], rounds: [6, 8, 10], tr: ["surpresa", "sempre", "nenhum"], tWork: [50, 75, 110], tMeet: [60, 90, 150] };
const limpa = (s, n) => String(s == null ? "" : s).replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
const modo = S => MODOS[S.settings.modo];
function newGame(code, pid, name, look, x) {
  const S = { code, owner: pid, hostPid: pid, phase: "lobby", dl: 0, settings: Object.assign({}, DEF), players: [], round: 0, chat: [], on: {}, rev: 0, seqs: {}, game: 0, deco: {}, par: {} };
  entra(S, pid, name, look); ["modo", "clube"].forEach(k => { if (x && OPC[k].includes(x[k])) S.settings[k] = x[k]; }); return S;
}
function entra(S, pid, name, look) {
  if (S.players.some(p => p.pid === pid) || S.players.length >= MAX_PLAYERS) return false;
  const used = S.players.map(p => p.color);
  S.players.push({ pid, name: limpa(name, 14) || "Sem nome", look: limpa(look, 44), color: CORES.find(c => !used.includes(c)) || CORES[0], wait: S.phase !== "lobby" }); return true;
}
// volta para a sala de espera sem deixar nada da partida anterior
function zera(S) {
  const fica = ["code", "owner", "hostPid", "settings", "players", "chat", "on", "rev", "seqs", "game", "deco", "par", "now"];
  Object.keys(S).forEach(k => { if (!fica.includes(k)) delete S[k]; });
  S.players = S.players.map(p => ({ pid: p.pid, name: p.name, look: p.look, color: p.color, wait: false })); S.phase = "lobby"; S.dl = 0; S.round = 0;
}
function comeca(S, t) { const m = modo(S); if (S.players.length < m.min) return false; S.game++; m.comeca(S, t); return true; }
function applyAction(S, a, pid, t) {
  if (!a || typeof a !== "object") return false;
  if (a.t === "join") return entra(S, pid, a.name, a.look);
  const p = S.players.find(x => x.pid === pid); if (!p) return false; const host = S.hostPid === pid, sala = S.phase === "lobby";
  switch (a.t) {
    case "eu": p.name = limpa(a.name, 14) || p.name; p.look = limpa(a.look, 44); return true;
    case "chat": { const x = limpa(a.txt, 160); if (!x) return false; S.chat.push({ pid, x }); if (S.chat.length > 60) S.chat.shift(); return true; }
    case "cor": if (!sala || !CORES.includes(a.c) || S.players.some(x => x.color === a.c)) return false; p.color = a.c; return true;
    case "kick": if (!host || !sala || a.pid === pid) return false; S.players = S.players.filter(x => x.pid !== a.pid); delete S.deco[a.pid]; return true;
    case "leave": if (!sala) return false; S.players = S.players.filter(x => x.pid !== pid); delete S.deco[pid]; if (host && S.players[0]) S.hostPid = S.players[0].pid; return true;
    case "set": if (!host || !sala) return false; if (a.k === "nome") { S.settings.nome = limpa(a.v, 22) || DEF.nome; S.settings.clube = -1; return true; } if (!Object.prototype.hasOwnProperty.call(OPC, a.k) || !OPC[a.k].includes(a.v)) return false; S.settings[a.k] = a.v; return true;
    // decoração: cada pessoa manda a lista inteira dos próprios objetos [objeto, sala, x, y]
    case "deco": { if (!sala || !Array.isArray(a.L) || a.L.length > POR_PESSOA) return false; const L = a.L.map(i => Array.isArray(i) ? [i[0] | 0, String(i[1]), Math.round(+i[2]), Math.round(+i[3])] : []); if (!L.every(i => i[0] >= 0 && i[0] < ITENS && SETORES.includes(i[1]) && i[2] >= 0 && i[2] <= 400 && i[3] >= 0 && i[3] <= 200)) return false; S.deco[pid] = L; return true; }
    case "parede": if (!sala || !SETORES.includes(a.d) || !(a.v >= 0 && a.v < PAREDES)) return false; S.par[a.d] = a.v | 0; return true;
    case "start": return host && sala ? comeca(S, t) : false;
    case "again": if (!host || S.phase !== "fim") return false; zera(S); return true;
    case "revanche": if (!host || S.phase !== "fim") return false; zera(S); comeca(S, t); return true;
  }
  return sala ? false : modo(S).applyAction(S, a, pid, t);
}
function gameTick(S, t) { return S.phase === "lobby" || S.phase === "fim" ? false : modo(S).gameTick(S, t); }
function base(S) { return { code: S.code, owner: S.owner, hostPid: S.hostPid, phase: S.phase, phaseT: S.phaseT, dl: S.dl, settings: S.settings, players: S.players, round: S.round, on: S.on, chat: S.chat, now: S.now, rev: S.rev, game: S.game, deco: S.deco, par: S.par }; }
function view(S, pid) { return S.phase === "lobby" ? base(S) : modo(S).view(S, pid); }
