// a casca comum: troca de modo, clube, decoração, quem chega no meio e limpeza entre partidas
const E = require("./carrega.js"), assert = require("assert"), ok = (S, a, p, t) => E.applyAction(S, a, p || "p0", t || 1000);
const J = x => JSON.stringify(x), S = E.newGame("ABCD", "p0", "Ana", "1.1.1.1.1.1", { modo: "rebaixados", clube: 5 });
assert(S.settings.modo === "rebaixados" && S.settings.clube === 5); for (let i = 1; i < 7; i++) assert(ok(S, { t: "join", name: "<b>J" + i, look: "" }, "p" + i)); assert(!/[<>]/.test(J(S.players)));
assert(!ok(S, { t: "set", k: "modo", v: "comprado" }, "p1")); assert(!ok(S, { t: "set", k: "constructor", v: 1 })); assert(!ok(S, { t: "set", k: "clube", v: 99 }));
assert(ok(S, { t: "deco", L: [[1, "futebol", 50, 60], [2, "saude", 400, 200]] }, "p2")); assert(!ok(S, { t: "deco", L: [[1, "cozinha", 5, 5]] }, "p2")); assert(!ok(S, { t: "deco", L: [[99, "saude", 5, 5]] }, "p2")); assert(!ok(S, { t: "deco", L: [1, 2, 3, 4] }, "p2")); assert(!ok(S, { t: "deco", L: [[1, "saude", NaN, 5]] }, "p2")); assert(ok(S, { t: "parede", d: "saude", v: 3 }, "p3")); assert(!ok(S, { t: "parede", d: "saude", v: 9 }, "p3"));
const nomes = E.CLUBES.map(c => c.n);
for (let r = 0; r < 60; r++) for (const m of ["rebaixados", "comprado"]) {
  assert(ok(S, { t: "set", k: "modo", v: m })); assert(ok(S, { t: "set", k: "clube", v: r % 3 ? r % 40 : -1 })); if (!(r % 3)) assert(ok(S, { t: "set", k: "nome", v: "Real Resenha FC" }));
  assert(!ok(S, { t: "start" }, "p1")); assert(ok(S, { t: "start" })); const nosso = r % 3 ? nomes[r % 40] : "Real Resenha FC";
  assert(ok(S, { t: "join", name: "Tarde", look: "" }, "tarde")); assert(S.players[7].wait);
  if (m === "rebaixados") { assert(!S.tab.some(x => x.nome === nosso) && !S.adv.some(a => a[0] === nosso) && new Set(S.tab.map(x => x.nome)).size === 7); assert(S.adv.every(a => typeof a[1] === "number")); }
  else { assert(!S.players[7].role && S.players.filter(p => p.role === "tecnico").length === 1); assert(S.g.bots.length === 11 && S.g.bots.every(Boolean)); assert(!S.g.opps.some(i => nomes[i] === nosso)); }
  let t = 1000, k = 0; while (S.phase !== "fim" && k++ < 3000) { t += 2000; const dl = S.g ? S.g.dl : S.dl; t = Math.max(t, dl); const v = E.view(S, "tarde"); assert(!v.traidor && !v.role && !v.hist); if (m === "comprado") { assert(v.players.every(p => !p.role || p.role === "tecnico"), "assistente viu papel"); assert(v.dl === S.g.dl); } E.gameTick(S, t); }
  assert(S.phase === "fim", m + " não terminou"); assert(ok(S, { t: "again" })); const v = J(E.view(S, "p1")); assert(!/"role"|"g":|"hist"|"win"|"intel"|"used"|"pos"|"setor"/.test(v + J(S)), "sobrou segredo"); S.players = S.players.filter(p => p.pid !== "tarde"); assert(S.deco.p2.length === 2);
}
console.log("ok: sala, modos e decoração");
