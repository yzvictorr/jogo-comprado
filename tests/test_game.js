// EST=arquivo.json guarda uma partida pronta para olhar a tela final
// partidas automáticas do Jogo Comprado (técnico fixo, 11 posições, olheiro, funções e CPI)
Object.assign(global, require("../src/dados.js"));
const E = require("../src/engine.js");
const st = { games: 0, side: {}, reasons: {}, leaks: 0, matches: 0, powers: {}, saved: 0, pens: 0, cpi: 0, news: 0, lies: 0 };
for (let g = 0; g < 400; g++) {
  const n = 4 + g % 13, S = E.newGame("TEST", "p0", "Ana");
  for (let i = 1; i < n; i++) E.applyAction(S, { t: "join", name: "J" + i }, "p" + i, 0);
  E.applyAction(S, { t: "set", k: "olh", v: g % 2 }, "p0", 0);
  E.applyAction(S, { t: "set", k: "cpi", v: g % 3 ? 1 : 0 }, "p0", 0);
  const man = g % 4 ? 1 : 0; E.applyAction(S, { t: "set", k: "man", v: man }, "p0", 0);
  if (!E.applyAction(S, { t: "start" }, "p0", 0)) throw "nao comecou";
  const tec = S.players.find(p => p.role === "tecnico"); if (!tec || tec.pos != null) throw "tecnico";
  const pos = S.players.filter(p => p.role !== "tecnico").map(p => p.pos); if ((n <= 12 && new Set(pos).size !== n - 1) || pos.some(x => x == null) || new Set(pos).size !== Math.min(11, n - 1)) throw "posicoes";
  let t = 1000, guard = 0;
  while (S.phase === "game" && guard++ < 3000) {
    const G = S.g; t += 1000;
    S.players.forEach(p => {
      const V = E.view(S, p.pid);
      V.players.forEach(x => { const R = S.players.find(y => y.pid === x.pid); if (x.pid !== p.pid && x.role && R.role !== "tecnico" && !(p.role === "vendido" && R.role === "vendido") && !(p.role === "olheiro" && R.role === "vendido")) st.leaks++; if (x.pid !== p.pid && x.intel) st.leaks++; });
      if (V.g.cards && Object.entries(V.g.cards).some(([k, v]) => k !== p.pid && v !== "ok")) st.leaks++;
      if (V.g.res.some(r => r.cards)) st.leaks++;
      if (p.role !== "vendido" && ((V.g.heads || []).some(h => "lie" in h) || (V.g.nw && V.g.nw.lie))) st.leaks++;
      if (V.g.nw && Object.entries(V.g.nw.sug).some(([k, v]) => k !== p.pid && v !== 1)) st.leaks++;
    });
    if (G.step === "news") {
      if (!man) throw "manchete desligada apareceu"; const nh = (G.heads || []).length, used = (G.heads || []).filter(h => h.lie).length; let armed = false;
      S.players.forEach((p, i) => {
        if (g % 5 === 0 && i === 1) return; // alguém que não envia: fecha pelo tempo
        const c = S.players.filter(x => x.role !== "tecnico" && x.pid !== p.pid).sort(() => Math.random() - .5).map(x => x.pid);
        if (E.applyAction(S, { t: "news", ids: [c[0], p.pid] }, p.pid, t) || E.applyAction(S, { t: "news", ids: [c[0], tec.pid] }, p.pid, t) || E.applyAction(S, { t: "news", ids: [c[0]] }, p.pid, t)) throw "sugestao invalida aceita";
        const lie = Math.random() < .5; if (lie && p.role === "vendido" && used < 2) armed = true;
        if (!E.applyAction(S, { t: "news", ids: c.slice(0, 2), lie }, p.pid, t)) throw "sugestao recusada";
      });
      if (g % 5 === 0) { if (G.step !== "news") throw "fechou antes"; t = G.dl; E.gameTick(S, t); }
      if (G.step !== "meeting" || G.heads.length !== nh + 1) throw "manchete nao saiu"; const h = G.heads[nh], real = h.ids.some(id => S.players.find(x => x.pid === id).role === "vendido") ? 1 : 0;
      if (!!h.lie !== armed || h.say !== (armed ? 1 - real : real)) throw "manchete errada"; if (G.heads.filter(x => x.lie).length > 2) throw "mentiras demais"; st.news++; if (h.lie) st.lies++;
    }
    else if (G.step === "role") S.players.forEach(p => E.applyAction(S, { t: "ready" }, p.pid, t));
    else if (G.step === "meeting") {
      S.players.forEach(p => {
        if (p.used || p.pos == null || Math.random() < .5) return; const s = E.POS[p.pos].s, R = G.res[G.res.length - 1], o = S.players.filter(x => x.pid !== p.pid && x.role !== "tecnico");
        if (s === "d") { const c = R.team.filter(id => id !== p.pid); if (c.length && E.applyAction(S, { t: "power", k: "mar", pid: c[0] }, p.pid, t)) st.powers.mar = (st.powers.mar || 0) + 1; }
        if (s === "m" && o.length >= 2 && E.applyAction(S, { t: "power", k: "lei", ids: [o[0].pid, o[1].pid] }, p.pid, t)) st.powers.lei = (st.powers.lei || 0) + 1;
      });
      S.players.forEach(p => E.applyAction(S, { t: "ready" }, p.pid, t));
    }
    else if (G.step === "pick") { const ids = S.players.filter(p => p.role !== "tecnico").sort(() => Math.random() - .5).filter((p, k, A) => A.findIndex(y => y.pos === p.pos) === k).map(p => p.pid).slice(0, E.SIZES[Math.min(10, n - 1)][G.m]); const nt = S.players.find(p => p.role !== "tecnico"); if (E.applyAction(S, { t: "pick", ids }, nt.pid, t)) throw "nao-tecnico escalou"; if (!E.applyAction(S, { t: "pick", ids }, tec.pid, t)) throw "pick"; }
    else if (G.step === "vote") { if (E.applyAction(S, { t: "vote", v: 0 }, tec.pid, t)) throw "tecnico votou"; S.players.forEach(p => E.applyAction(S, { t: "vote", v: Math.random() < .7 ? 1 : 0 }, p.pid, t)); }
    else if (G.step === "play") {
      G.team.forEach(id => { const p = S.players.find(x => x.pid === id); if (p.role !== "vendido" && !p.used && Math.random() < .5) { const s = E.POS[p.pos].s; if (s === "g" && E.applyAction(S, { t: "power", k: "par" }, id, t)) st.powers.par = (st.powers.par || 0) + 1; if (s === "a" && E.applyAction(S, { t: "power", k: "pen" }, id, t)) st.powers.pen = (st.powers.pen || 0) + 1; } });
      G.team.slice().forEach(id => { const p = S.players.find(x => x.pid === id); E.applyAction(S, { t: "card", v: p.role === "vendido" && Math.random() < .6 ? "entregar" : "ganhar" }, id, t); });
    }
    else if (G.step === "match") { st.matches++; if (G.match.saved) st.saved++; if (G.match.pen != null) st.pens++; if (G.match.ev.some(e => !Array.isArray(e.sc))) throw "ev"; t = G.dl; }
    else if (G.step === "delacao") { const v = S.players.find(p => p.role === "vendido"), c = S.players.filter(p => p.role !== "vendido" && p.role !== "tecnico"); E.applyAction(S, { t: "delata", pid: c[Math.floor(Math.random() * c.length)].pid }, v.pid, t); }
    else if (G.step === "cpi") { st.cpi++; const nb = S.players.filter(p => p.role === "vendido").length, c = S.players.filter(p => p.role !== "tecnico").sort(() => Math.random() - .5).slice(0, nb).map(p => p.pid); if (!E.applyAction(S, { t: "cpi", ids: c }, tec.pid, t)) throw "cpi"; }
    E.gameTick(S, t);
    if (S.phase === "game") S.players.forEach(p => { const V = E.view(S, p.pid).g; if (V.res.some(r => r.pw || r.cards) || (V.match && (V.match.pw || V.match.cards)) || (V.heads || []).some(h => h.by !== undefined)) throw "replay vazou antes do fim"; });
  }
  if (S.phase !== "final") throw "nao terminou " + S.g.step;
  { const V = E.view(S, S.players[1].pid).g; if (V.res.some(r => !r.pw || !r.cards) || V.vh.some(v => v.m == null) || (V.heads || []).some(h => h.by === undefined)) throw "faltou dado do replay"; }
  if (process.env.EST && n >= 7 && n <= 10 && (S.g.heads || []).length > 2) { const o = JSON.parse(require("fs").existsSync(process.env.EST) ? require("fs").readFileSync(process.env.EST, "utf8") : "{}"); o[S.win.side] = E.view(S, "p1"); require("fs").writeFileSync(process.env.EST, JSON.stringify(o)); }
  st.games++; st.side[S.win.side] = (st.side[S.win.side] || 0) + 1; const r = S.win.reason.split(/[:.]/)[0].slice(0, 44); st.reasons[r] = (st.reasons[r] || 0) + 1;
  if (g === 5) { E.applyAction(S, { t: "rematch" }, "p0", t); if (S.phase !== "game") throw "revanche"; }
}
console.log("ok:", st.games, "partidas", JSON.stringify(st.side), "jogos", st.matches, "vazamentos", st.leaks, "poderes", JSON.stringify(st.powers), "paredões", st.saved, "pênaltis", st.pens, "CPIs", st.cpi, "manchetes", st.news, "mentiras", st.lies); if (st.leaks) { console.error("VAZOU"); process.exit(1); } console.log(st.reasons);
