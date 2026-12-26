// partidas completas com robôs: confere as regras, o que cada um enxerga e a chance de salvar o clube
const M = require("./carrega.js"), E = Object.assign({}, M.REBAIXADOS, { newGame: (c, p, n) => M.newGame(c, p, n, "", { modo: "rebaixados" }), applyAction: M.applyAction, gameTick: M.gameTick, view: M.view, SETORES: M.SETORES });
const assert = require("assert"), N = +process.argv[2] || 300; let falhas = 0;
function partida(n, tr, skill) {
  const S = E.newGame("ABCD", "p0", "J0", ""); for (let i = 1; i < n; i++) assert(E.applyAction(S, { t: "join", name: "J" + i }, "p" + i, 0));
  S.settings.tr = tr; let t = 1000; assert(E.applyAction(S, { t: "start" }, "p0", t)); const sus = {}; let k = 0;
  while (S.phase !== "fim" && k++ < 400) {
    t += 4000; const pid0 = "p" + (k % n), v = E.view(S, pid0);
    assert(!v.role && !v.hist && !v.voto && !v.sab === !S.sab?.[pid0], "vazou segredo"); if (v.caso) Object.keys(v.caso).forEach(q => assert(E.P(S, q).setor === E.P(S, pid0).setor)); if (S.phase === "boletim") assert(!JSON.stringify(v.bol).includes("sab"));
    if (S.phase === "trabalho") E.podem(S).forEach(p => {
      const T = S.role[p.pid], low = E.SETORES.slice().sort((a, b) => S.nivel[a] - S.nivel[b]);
      if (T) { if (!S.mala[p.pid] && S.round > 4) E.applyAction(S, { t: "mala" }, p.pid, t); const d = Math.random() < .7 ? low[0] : p.setor; E.applyAction(S, { t: "sala", d }, p.pid, t); const x = Math.random(); if (x < .4) E.applyAction(S, { t: "sabsala" }, p.pid, t); else if (x < .75) E.applyAction(S, { t: "caso", op: "sab" }, p.pid, t); if (!S.op[p.pid]) E.applyAction(S, { t: "caso", op: "gamb" }, p.pid, t); }
      else { E.applyAction(S, { t: "sala", d: Math.random() < skill ? (Math.random() < .6 ? low[0] : low[1]) : E.SETORES[Math.random() * 4 | 0] }, p.pid, t); if (!E.applyAction(S, { t: "caso", op: Math.random() < skill + .1 ? "pagar" : "gamb" }, p.pid, t)) E.applyAction(S, { t: "caso", op: Math.random() < .85 ? "gamb" : "empurrar" }, p.pid, t);
        if (p.setor === "futebol" && S.round > 3) E.applyAction(S, { t: "carta" }, p.pid, t); if (p.setor === "saude" && S.nivel[low[0]] < 35) E.applyAction(S, { t: "carta", d: low[0] }, p.pid, t); }
      assert(S.caixa >= 0); E.applyAction(S, { t: "pronto" }, p.pid, t);
    });
    if (S.phase === "boletim" && S.hist.length) { const h = S.hist[S.hist.length - 1]; E.SETORES.forEach(d => { if (h.salas[d].foi) h.salas[d].quem.forEach(q => { sus[q] = (sus[q] || 0) + 1 / h.salas[d].quem.length; }); }); }
    if (S.phase === "reuniao") E.podem(S).forEach(p => { const L = E.podem(S).filter(x => x.pid !== p.pid).sort((a, b) => (sus[b.pid] || 0) - (sus[a.pid] || 0)); E.applyAction(S, { t: "voto", p: L[0] && (sus[L[0].pid] || 0) > .55 ? L[0].pid : "" }, p.pid, t); });
    if (S.dl) t = Math.max(t, S.dl); E.gameTick(S, t);
  }
  assert(S.phase === "fim", "partida não terminou"); E.view(S, "p1"); return S;
}
for (const n of process.argv[3] ? [+process.argv[3]] : [5, 7, 10, 13, 16]) { const o = []; for (const tr of ["nenhum", "sempre", "surpresa"]) for (const sk of [.35, .75]) { let w = 0, pt = 0; for (let i = 0; i < N; i++) { const S = partida(n, tr, sk); w += S.salvo; pt += S.pts - 27; } o.push(`${tr}/${sk}: ${Math.round(w / N * 100)}% (${(pt / N).toFixed(1)} pts)`); } console.log(n + " pessoas | " + o.join(" | ")); }
console.log("ok");
