// partidas automáticas do Jogo Comprado
Object.assign(global, require("../src/dados.js"));
const E = require("../src/engine.js");
const st = { games: 0, side: {}, reasons: {}, leaks: 0, matches: 0 };
for (let g = 0; g < 300; g++) {
  const n = 4 + g % 7, S = E.newGame("TEST", "p0", "Ana");
  for (let i = 1; i < n; i++) E.applyAction(S, { t: "join", name: "J" + i }, "p" + i, 0);
  E.applyAction(S, { t: "set", k: "tec", v: g % 2 }, "p0", 0);
  if (!E.applyAction(S, { t: "start" }, "p0", 0)) throw "nao comecou";
  let t = 1000, guard = 0;
  while (S.phase === "game" && guard++ < 3000) {
    const G = S.g; t += 1000;
    S.players.forEach(p => { const V = E.view(S, p.pid); V.players.forEach(x => { const R = S.players.find(y => y.pid === x.pid); if (x.pid !== p.pid && x.role && !(p.role !== "time" && R.role === "vendido")) st.leaks++; }); if (V.g.cards && Object.entries(V.g.cards).some(([k, v]) => k !== p.pid && v !== "ok")) st.leaks++; });
    if (G.step === "role" || G.step === "meeting") S.players.forEach(p => E.applyAction(S, { t: "ready" }, p.pid, t));
    else if (G.step === "pick") { const ids = S.players.map(p => p.pid).sort(() => Math.random() - .5).slice(0, E.SIZES[n][G.m]); if (!E.applyAction(S, { t: "pick", ids }, G.capPid, t)) throw "pick"; }
    else if (G.step === "vote") S.players.forEach(p => E.applyAction(S, { t: "vote", v: Math.random() < .65 ? 1 : 0 }, p.pid, t));
    else if (G.step === "play") G.team.forEach(id => { const p = S.players.find(x => x.pid === id); E.applyAction(S, { t: "card", v: p.role === "vendido" && Math.random() < .6 ? "entregar" : "ganhar" }, id, t); });
    else if (G.step === "match") { st.matches++; t = G.dl; }
    else if (G.step === "delacao") { const v = S.players.find(p => p.role === "vendido"), c = S.players.filter(p => p.role !== "vendido"); E.applyAction(S, { t: "delata", pid: c[Math.floor(Math.random() * c.length)].pid }, v.pid, t); }
    E.gameTick(S, t);
  }
  if (S.phase !== "final") throw "nao terminou " + S.g.step;
  st.games++; st.side[S.win.side] = (st.side[S.win.side] || 0) + 1; const r = S.win.reason.split(":")[0].slice(0, 40); st.reasons[r] = (st.reasons[r] || 0) + 1;
  if (g === 5) { E.applyAction(S, { t: "rematch" }, "p0", t); if (S.phase !== "game") throw "revanche"; }
}
console.log("ok:", st.games, "partidas", JSON.stringify(st.side), "jogos", st.matches, "vazamentos", st.leaks); console.log(st.reasons);
