/* ===== modo Rebaixados: regras =====
   Roda no servidor da sala. O estado S fica só no servidor; cada jogador recebe view(S, pid),
   sem os papéis, as escolhas e as sabotagens dos outros. */
const REBAIXADOS = (() => {
const CASA_INI = 60, CRISE = 35, SALVA = 4; // SALVA: clubes que caem na parte de baixo da tabela
const T_PAPEL = 25000, T_BOL = 30000, T_JOGO = 17000, T_VER = 9000;
const DECAI = 12, UCASO = 14, UPLANT = 24, META = 1.3; // equilíbrio: quanto cada setor perde por rodada, quanto valem os problemas e o plantão, pontos por rodada para escapar
const CHAIN = { financas: "futebol", futebol: "torcida", saude: "futebol", torcida: "financas" };

function rnd(n) { return Math.floor(Math.random() * n); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
function cleanTxt(s, n) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n); }
function P(S, pid) { return S.players.find(p => p.pid === pid); }
function ativos(S) { return S.players.filter(p => !p.wait); }
function podem(S) { return ativos(S).filter(p => !susp(S, p.pid)); }
function susp(S, pid) { return !!(S.susp && S.susp[pid] >= S.round); }
function isOn(S, pid) { return !S.on || S.on[pid] !== 0; }
function phase(S, k, t, ms) { S.phase = k; S.phaseT = t; S.dl = ms ? t + ms : 0; S.pronto = {}; }
function qtdTraidores(n, modo) {
  if (modo === "nenhum") return 0;
  const T = n <= 6 ? [0, 1, 1, 1] : n <= 9 ? [0, 1, 1, 2, 2] : n <= 12 ? [0, 1, 2, 2, 2, 3] : [1, 1, 2, 2, 3];
  const k = T[rnd(T.length)]; return modo === "sempre" ? Math.max(1, k) : k;
}
function start(S, t) {
  S.players.forEach(p => { p.wait = false; });
  const ids = shuffle(S.players.map(p => p.pid)), n = ids.length, R = S.settings.rounds;
  ids.forEach((pid, i) => { P(S, pid).setor = SETORES[i % 4]; });
  S.role = {}; shuffle(ids.slice()).slice(0, qtdTraidores(n, S.settings.tr)).forEach(pid => { S.role[pid] = 1; });
  S.round = 0; S.game++; S.nivel = {}; S.crise = {}; SETORES.forEach(d => { S.nivel[d] = CASA_INI; S.crise[d] = 0; });
  S.caixa = Math.ceil(n * .6); S.susp = {}; S.usou = {}; S.mala = {}; S.priv = {}; S.hist = []; S.reuFeita = 0; S.ligou = {}; S.st = {}; S.usados = []; S.nots = shuffle(NOTICIAS.map((_, i) => i));
  ids.forEach(pid => { S.st[pid] = { pagou: 0, gamb: 0, ok: 0, empurrou: 0, sab: 0, plant: 0, certo: 0, susp: 0 }; });
  // a tabela já vem com a pontuação final de cada rival sorteada; o que muda é em quais rodadas eles pontuam
  const corte = R * (S.settings.tr === "nenhum" ? 1.7 : META), alvo = [corte * .55, corte * .7, corte * .85, corte, corte + 2.4, corte + 3.6, corte + 5];
  const outros = CLUBES.map(c => c.n).filter(n => n !== clubeDe(S.settings).n), nomes = shuffle(outros.slice(0, 20)).slice(0, RIVAIS); // rivais e adversários da Série A
  S.tab = nomes.map((nome, i) => { const ini = 28 + [-1, -2, -1, 0, 1, 2, 3][i], plano = Array(R).fill(0); let f = Math.round(alvo[i] + Math.random() * 1.6 - .8), k = 0; while (f > 0 && k++ < 300) { const j = rnd(R), a = plano[j] === 0 ? (Math.random() < .6 && f >= 3 ? 3 : 1) : 0; plano[j] += a; f -= a; } return { nome, pts: ini, plano }; });
  S.pts = 27; const resto = shuffle(outros.slice(0, 20).filter(n => !nomes.includes(n))); S.adv = shuffle(ADVERS.slice()).slice(0, R).map((x, i) => [resto[i % resto.length], x]); while (S.adv.length < R) S.adv.push([resto[rnd(resto.length)], ADVERS[rnd(ADVERS.length)]]);
  phase(S, "papel", t, T_PAPEL);
}
function staff(S, d) { return podem(S).filter(p => p.setor === d); }
function novaRodada(S, t) {
  S.round++; S.caso = {}; S.loc = {}; S.op = {}; S.sab = {}; S.bonus = 0; S.malaR = 0; S.avisos = [];
  const n = ativos(S).length, not = NOTICIAS[S.nots[(S.round - 1) % S.nots.length]];
  S.not = not;
  let entra = Math.round(n * .5) + not[3] + (S.nivel.torcida >= 65 ? 1 : 0) - (S.crise.financas ? 1 : 0);
  S.entrou = Math.max(1, entra); S.caixa = Math.min(n * 2, S.caixa + S.entrou);
  S.nivel[not[1]] = clamp(S.nivel[not[1]] + not[2], 0, 100);
  podem(S).forEach(p => {
    let L = CASOS[p.setor].map((_, i) => p.setor + i).filter(k => !S.usados.includes(k)); if (!L.length) { S.usados = S.usados.filter(k => k.indexOf(p.setor) !== 0); L = CASOS[p.setor].map((_, i) => p.setor + i).filter(k => !Object.values(S.caso).some(c => c.k === k)); }
    const k = L[rnd(L.length)]; S.usados.push(k); const i = +k.slice(p.setor.length);
    S.caso[p.pid] = { k, d: p.setor, i, alvo: shuffle(SETORES.filter(x => x !== p.setor))[0] }; S.loc[p.pid] = p.setor;
  });
  phase(S, "trabalho", t, S.settings.tWork * 1000);
}
function fechaTrabalho(S, t) {
  const n = ativos(S).length, antes = Object.assign({}, S.nivel), D = {}, B = {};
  SETORES.forEach(d => { D[d] = -(DECAI + (S.settings.tr === "nenhum" ? 2 : 0)) * (.4 + S.nivel[d] / 100); B[d] = { itens: [], plant: 0, ruim: 0, cadeia: 0 }; });
  SETORES.forEach(d => { if (S.crise[d]) { const x = -4 * Math.min(2, S.crise[d]); D[CHAIN[d]] += x; B[CHAIN[d]].cadeia += x; B[CHAIN[d]].de = d; } });
  const cam = {};
  podem(S).forEach(p => {
    const c = S.caso[p.pid], u = UCASO / Math.max(1, staff(S, p.setor).length), st = S.st[p.pid]; if (!c) return; let op = S.op[p.pid] || "nada", res;
    if (op === "pagar") { D[p.setor] += u; res = "ok"; st.pagou++; }
    else if (op === "gamb") { st.gamb++; if (Math.random() < .55) { D[p.setor] += u * .85; res = "ok"; st.ok++; } else { D[p.setor] -= u * .8; res = "ruim"; } }
    else if (op === "empurrar") { D[c.alvo] -= Math.min(9, u * .7); res = "foi"; st.empurrou++; B[c.alvo].itens.push({ k: c.k, r: "veio", de: p.setor }); }
    else if (op === "sab") { D[p.setor] -= Math.max(9, u); res = "ruim"; st.sab++; }
    else { D[p.setor] -= u * .5; res = "nada"; }
    B[p.setor].itens.push({ k: c.k, r: res }); cam[p.pid] = { op, r: res };
  });
  const salas = {};
  SETORES.forEach(d => {
    const L = podem(S).filter(p => S.loc[p.pid] === d), sb = L.filter(p => S.sab[p.pid]), h = L.length - sb.length;
    let g = UPLANT / n * h; if (g > 13) g = 13 + (g - 13) * .35; L.forEach(p => { if (S.sab[p.pid]) S.st[p.pid].sab++; else S.st[p.pid].plant++; });
    const acid = L.length && Math.random() < .13, ruim = sb.length ? 11 + 4 * (sb.length - 1) : acid ? 9 : 0;
    if (!staff(S, d).length) D[d] -= 6;
    D[d] += g - ruim; B[d].plant = Math.round(g); B[d].ruim = ruim ? 1 : 0;
    salas[d] = { quem: L.map(p => p.pid), foi: sb.length ? "sab" : acid ? "acid" : "" , sabs: sb.map(p => p.pid) };
  });
  SETORES.forEach(d => { S.nivel[d] = Math.round(clamp(S.nivel[d] + D[d], 0, 100)); B[d].de0 = antes[d]; B[d].para = S.nivel[d]; const era = S.crise[d]; S.crise[d] = S.nivel[d] < CRISE ? era + 1 : 0; B[d].nova = !era && S.crise[d] ? 1 : 0; });
  S.bol = B; S.hist.push({ r: S.round, cam, salas, mala: S.malaR ? S.malaPid : null });
  phase(S, "boletim", t, T_BOL);
}
function forca(S) { const v = S.nivel; return v.futebol * .4 + v.saude * .25 + v.torcida * .2 + v.financas * .15; }
function jogo(S, t) {
  const a = S.adv[S.round - 1], f = forca(S) + (S.bonus || 0) - (S.malaR ? 20 : 0), dif = f - (55 + a[1] * .7) + (Math.random() * 18 - 9);
  const r = dif > 4.5 ? "V" : dif > -4.5 ? "E" : "D";
  let gp = r === "V" ? 1 + rnd(3) : r === "E" ? rnd(3) : rnd(2), gc = r === "V" ? rnd(gp) : r === "E" ? gp : gp + 1 + rnd(2);
  const est = S.malaR || Math.random() < .12, v = S.nivel, pior = SETORES.slice().sort((x, y) => v[x] - v[y])[0], melhor = SETORES.slice().sort((x, y) => v[y] - v[x])[0];
  const RUIM = { futebol: ["Zaga bate cabeça e a bola sobra", "Ninguém marcou o segundo pau"], financas: ["Atacante para no meio do lance e pergunta do salário", "Chuteira sem sola, escorregão na área"], saude: ["Lateral sente a coxa e pede para sair", "O time não aguenta mais correr"], torcida: ["Vaia toma conta e o goleiro se assusta", "Silêncio no estádio, só se ouve o rival"] };
  const BOM = { futebol: ["Jogada ensaiada sai igual ao treino", "Tabela linda pela direita"], financas: ["Com o bicho em dia, o volante vira leão", "Chuteira nova, chute no ângulo"], saude: ["Fôlego sobrando, contra-ataque veloz", "O camisa 10 voltou inteiro"], torcida: ["A arquibancada empurra e o time vai junto", "O bumbo acelera e a defesa rival treme"] };
  const L = []; for (let i = 0; i < gp; i++) L.push({ g: 1, t: BOM[i % 2 ? SETORES[rnd(4)] : melhor][rnd(2)] }); for (let i = 0; i < gc; i++) L.push({ g: -1, t: RUIM[i % 2 ? SETORES[rnd(4)] : pior][rnd(2)] });
  if (est) L.push({ g: 0, t: "Lance muito estranho. O juiz mandou seguir" }); shuffle([dif > 0 ? "Bola na trave do adversário" : "Nosso goleiro salva em cima da linha", "O técnico chuta a garrafinha de água", "Cachorro invade o campo e dribla dois", "Escanteio batido direto para fora", "Falta perigosa explode na barreira"]).slice(0, Math.max(0, 5 - L.length)).forEach(x => L.push({ g: 0, t: x }));
  shuffle(L); const mins = L.map(() => 4 + rnd(86)).sort((x, y) => x - y); L.forEach((x, i) => { x.m = mins[i]; });
  S.jogo = { adv: a[0], gp, gc, r, L, ant: { pos: posicao(S), pts: S.pts, tab: S.tab.map(x => ({ nome: x.nome, pts: x.pts })) } }; S.pts += r === "V" ? 3 : r === "E" ? 1 : 0;
  S.tab.forEach(x => { x.pts += x.plano[S.round - 1] || 0; });
  S.nivel.torcida = clamp(S.nivel.torcida + (r === "V" ? 5 : r === "D" ? -4 : 0), 0, 100);
  S.hist[S.hist.length - 1].jogo = { adv: a[0], gp, gc, r }; S.hist[S.hist.length - 1].pos = posicao(S);
  phase(S, "jogo", t, T_JOGO);
}
function posicao(S) { return 13 + S.tab.filter(x => x.pts > S.pts).length; } // empate salva: somos o time da casa
function salvo(S) { return posicao(S) <= 20 - SALVA; }
function depoisJogo(S, t) {
  if (S.round >= S.settings.rounds) return fim(S, t);
  if (S.chamou || (S.round >= 2 && S.round % 2 === 0)) return reuniao(S, t);
  novaRodada(S, t);
}
function reuniao(S, t) { S.voto = {}; S.quemChamou = S.chamou || ""; S.chamou = ""; phase(S, "reuniao", t, S.settings.tMeet * 1000); }
function fechaVoto(S, t) {
  const c = {}; Object.values(S.voto).forEach(v => { c[v || "-"] = (c[v || "-"] || 0) + 1; });
  const top = Object.entries(c).sort((a, b) => b[1] - a[1]); let alvo = "";
  if (top.length && top[0][0] !== "-" && (!top[1] || top[1][1] < top[0][1])) alvo = top[0][0];
  Object.entries(S.voto).forEach(([q, v]) => { if (v && S.role[v]) S.st[q].certo++; });
  if (alvo) { S.susp[alvo] = S.round + 2; S.st[alvo].susp++; }
  S.ver = { alvo, voto: S.voto, c }; S.hist[S.hist.length - 1].susp = alvo;
  phase(S, "veredito", t, T_VER);
}
function fim(S, t) { S.salvo = salvo(S); S.pos = posicao(S); phase(S, "fim", t, 0); }
function votantes(S) { return podem(S); }
function todos(S, L, f) { const on = L.filter(p => isOn(S, p.pid)); return on.length > 0 && on.every(f); }
function gameTick(S, t) {
  const v = S.dl && t >= S.dl, ok = L => todos(S, L, p => S.pronto[p.pid]);
  if (S.phase === "papel" && (v || ok(ativos(S)))) { novaRodada(S, t); return true; }
  if (S.phase === "trabalho" && (v || ok(podem(S)))) { fechaTrabalho(S, t); return true; }
  if (S.phase === "boletim" && (v || ok(ativos(S)))) { jogo(S, t); return true; }
  if (S.phase === "jogo" && v) { depoisJogo(S, t); return true; }
  if (S.phase === "reuniao" && (v || todos(S, votantes(S), p => p.pid in S.voto))) { fechaVoto(S, t); return true; }
  if (S.phase === "veredito" && v) { novaRodada(S, t); return true; }
  return false;
}
function priv(S, pid, o) { (S.priv[pid] = S.priv[pid] || []).push(Object.assign({ r: S.round }, o)); }
function applyAction(S, a, pid, t) {
  const p = P(S, pid); if (!p) return false; const host = S.hostPid === pid, pode = !p.wait && S.role && !susp(S, pid);
  switch (a.t) {
    case "pula": if (!host || !S.dl || t - S.phaseT < 3000) return false; S.dl = t; return true;
    case "caso": if (S.phase !== "trabalho" || !pode || S.pronto[pid] || !S.caso[pid]) return false; {
      const old = S.op[pid], op = a.op; if (!["pagar", "gamb", "empurrar", "sab"].includes(op) || old === op) return false;
      if (op === "sab" && (!S.role[pid] || S.sab[pid])) return false; if (op === "pagar" && S.caixa < 1) return false;
      if (old === "pagar") S.caixa++; if (op === "pagar") S.caixa--; S.op[pid] = op; return true; }
    case "sala": if (S.phase !== "trabalho" || !pode || S.pronto[pid] || !SETORES.includes(a.d)) return false; S.loc[pid] = a.d; return true;
    case "sabsala": if (S.phase !== "trabalho" || !pode || S.pronto[pid] || !S.role[pid] || S.op[pid] === "sab") return false; if (S.sab[pid]) delete S.sab[pid]; else S.sab[pid] = 1; return true;
    case "mala": if (S.phase !== "trabalho" || !pode || !S.role[pid] || S.mala[pid]) return false; S.mala[pid] = S.round; S.malaR = 1; S.malaPid = pid; return true;
    case "pronto": if (S.phase === "trabalho" && (!pode || !S.op[pid])) return false; if (!["papel", "trabalho", "boletim"].includes(S.phase) || p.wait) return false; S.pronto[pid] = 1; return true;
    case "convocar": if (!["boletim", "jogo"].includes(S.phase) || !pode || S.ligou[pid] || S.chamou || S.round >= S.settings.rounds || S.round % 2 === 0) return false; S.ligou[pid] = 1; S.chamou = pid; return true;
    case "voto": if (S.phase !== "reuniao" || !pode || pid in S.voto) return false; if (a.p && (a.p === pid || !podem(S).some(x => x.pid === a.p))) return false; S.voto[pid] = a.p || ""; return true;
    case "carta": {
      if (!["trabalho", "boletim", "reuniao"].includes(S.phase) || !pode || S.usou[pid]) return false; const ult = S.hist[S.hist.length - 1];
      if (p.setor === "futebol") { if (S.phase !== "trabalho") return false; S.bonus += 12; S.avisos.push("Alguém do Futebol fez uma preleção de arrepiar. O time entra mais forte."); }
      else if (p.setor === "saude") { if (S.phase !== "trabalho" || !SETORES.includes(a.d)) return false; S.nivel[a.d] = clamp(S.nivel[a.d] + 16, 0, 100); if (S.nivel[a.d] >= CRISE) S.crise[a.d] = 0; S.avisos.push("Pronto-socorro em " + SNOME[a.d] + ": o setor respirou."); }
      else if (p.setor === "financas") { const c = ult && ult.cam[a.p]; if (!c || a.p === pid) return false; priv(S, pid, { k: "aud", p: a.p, op: c.op, de: ult.r }); }
      else { const s = ult && ult.salas[a.d]; if (!s) return false; priv(S, pid, { k: "radio", d: a.d, foi: s.foi, de: ult.r }); }
      S.usou[pid] = 1; return true; }
  }
  return false;
}
/* ---------- o que cada um pode ver ---------- */
function view(S, pid) {
  const p = P(S, pid), f = S.phase === "fim", V = base(S);
  if (S.phase === "lobby" || !S.role) return V;
  Object.assign(V, { nivel: S.nivel, crise: S.crise, caixa: S.caixa, entrou: S.entrou, susp: S.susp, loc: S.loc, not: S.not, pts: S.pts, pos: posicao(S), tab: S.tab.map(x => ({ nome: x.nome, pts: x.pts })), prox: S.adv[Math.max(0, S.round - 1)], pronto: S.pronto, avisos: S.avisos, chamou: S.chamou, euLiguei: !!S.ligou[pid], euUsei: !!S.usou[pid], euMala: S.mala[pid] || 0, priv: S.priv[pid] || [], traidor: p && !p.wait ? !!S.role[pid] : false, op: (S.op || {})[pid] || "", sab: !!(S.sab || {})[pid], quemChamou: S.quemChamou });
  if (S.caso && p && !p.wait) { V.caso = {}; Object.keys(S.caso).forEach(q => { if (q === pid || S.caso[q].d === p.setor) V.caso[q] = S.caso[q]; }); }
  V.res = S.hist.map(h => ({ r: h.r, jogo: h.jogo, pos: h.pos, susp: h.susp, salas: Object.fromEntries(SETORES.map(d => [d, { quem: h.salas[d].quem, ruim: !!h.salas[d].foi }])) }));
  if (S.phase === "trabalho") V.res = V.res.filter(h => h.r < S.round);
  if (["boletim", "jogo"].includes(S.phase)) V.bol = S.bol; if (S.phase === "jogo") V.jogo = S.jogo;
  if (S.phase === "reuniao") { V.votou = Object.keys(S.voto); V.meuVoto = S.voto[pid]; } if (S.phase === "veredito") V.ver = S.ver;
  if (f) Object.assign(V, { salvo: S.salvo, pos: S.pos, role: S.role, st: S.st, hist: S.hist });
  return V;
}
return { min: 5, comeca: start, applyAction, gameTick, view, posicao, salvo, ativos, podem, susp, forca, P };
})();
