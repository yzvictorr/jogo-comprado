/* ===== modo Jogo Comprado: telas =====
   As regras ficam no servidor (comprado.js). Aqui cada etapa mostra um palco (campo, vestiário ou jornal) e as decisões ao lado. */
Object.assign(IC, { par: "M7 11V6a2 2 0 0 1 4 0V4a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v8c0 4-3 7-7 7s-6-2-8-6l-1-3c1-2 3-1 4 1", mar: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z", lei: "M10 4a6 6 0 1 0 .1 0M15 15l6 6", pen: "M13 2L5 14h6l-1 8 9-12h-6z", jornal: "M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 13h7", urna: "M4 11h16v9H4zM8 11V4h8v7M10 8l2 2 3-4", alerta: "M12 3L2 20h20zM12 9v5M12 17v.1", mala: "M3 8h18v12H3zM9 8V4h6v4M3 13h18", taca: "M7 4h10v5c0 7-10 7-10 0zM7 6H4c0 4 2 5 4 5M17 6h3c0 4-2 5-4 5M12 14v5M8 20h8", bola: "M12 3a9 9 0 1 0 .1 0M12 8l4 3-1.5 4h-5L8 11z", play: "M7 4l13 8-13 8z" });
const PAPEL = { time: ["Ficha limpa", "#1f7a45"], vendido: ["Vendido", "#e5342b"], olheiro: ["Olheiro", "#2f7f93"], tecnico: ["Técnico", "#ffb21f"] };
const SETORV = { g: "Goleiro", d: "Defesa", m: "Meio-campo", a: "Ataque" };
const Q = () => clubeDe(S.settings), QC = () => { const q = Q(); return [q.a, q.b]; }, adv = i => CLUBES[i] || CLUBES[0], NB1 = p => `<b>${esc((p || {}).name || "?")}</b>`;
const escSvg = (q, cls) => `<svg class="escd ${cls || ""}" viewBox="-40 -42 80 88" role="img" aria-label="${esc(q.n)}">${escudo([q.a, q.b], q.s, 0, 0, 1)}</svg>`;
const tecP = () => gente().find(p => p.role === "tecnico"), souTec = () => (tecP() || {}).pid === MYPID, linha = () => gente().filter(p => p.role !== "tecnico"), nLin = () => Math.min(10, Math.max(3, linha().length));
const titN = () => SIZES[nLin()][S.g.m], nVend = () => NBAD[Math.min(15, Math.max(3, linha().length))], posDe = p => p && p.pos != null ? POS[p.pos] : null, funDe = p => { const q = posDe(p); return q && S.settings.fun ? FUN[q.s] : null; };
function sN(n, a, b) { return `${n} ${n === 1 ? a : b}`; }
const junta = L => L.length < 2 ? L.join("") : L.slice(0, -1).join(", ") + " e " + L[L.length - 1];
/* ---------- palcos ---------- */
function cCampo(ids, o) {
  o = o || {}; const L = linha().filter(p => o.todos || ids.includes(p.pid)).map(p => ({ p, v: p.pos, eu: p.pid === MYPID, fora: !onl(p.pid), est: o.todos ? (ids.includes(p.pid) ? "sel" : o.clic ? "" : "off") : "on", humor: o.humor }));
  return campo({ c: QC(), nome: Q().n, bots: S.g.bots, gente: L, recorte: cel(), notas: o.notas, clic: o.clic });
}
const cSala = (k, L, o) => palcoSala(Object.assign({ k, c: QC(), deco: S.deco, par: S.par, gente: L.map(p => ({ p, eu: p.pid === MYPID, off: !onl(p.pid), humor: o && o.humor })) }, o));
/* ---------- peças ---------- */
function cTopo() {
  const G = S.g, ao = G.step === "match", R = ao ? G.res.slice(0, -1) : G.res, v = R.filter(r => !r.lost).length, d = R.length - v;
  return `<div class="placar pc"><span><small>Jogo</small><b>${Math.min(5, G.m + 1)}<i>/5</i></b></span><span class="salva"><small>Vitórias</small><b>${v}</b></span><span class="cai"><small>Derrotas</small><b>${d}</b></span><span class="vet"><small>Vetos</small><b>${G.rejects}<i>/5</i></b></span>${S.dl && !ao ? `<span class="rel"><small>Tempo</small><b data-rel="1">${relo()}</b></span>` : ""}</div>`;
}
function cTemporada() {
  const G = S.g, sz = SIZES[nLin()], ao = G.step === "match";
  return `<div class="temp">${[0, 1, 2, 3, 4].map(i => { const r = ao && i === G.m ? null : G.res[i], cur = i === G.m && !r, O = adv(G.opps[i % G.opps.length]); return `<div class="tj ${r ? (r.lost ? "l" : "w") : cur ? "cur" : ""}">${escSvg(O)}<span><small>Jogo ${i + 1}</small>${r ? `<b>${r.gf} x ${r.ga}</b>` : `<b>${sz[i]}</b>`}<small>${r ? (r.lost ? "Derrota" : "Vitória") : nLin() >= 7 && i === 3 ? "titulares, 2 entregas" : "titulares"}</small></span></div>`; }).join("")}</div>`;
}
function cCard(p, o) {
  o = o || {}; const q = posDe(p); return `<button class="cand ${o.sel ? "on" : ""} ${UI.espia && p.role === "vendido" && p.pid !== MYPID ? "cump" : ""}" ${o.a ? `data-a="${o.a}" data-p="${p.pid}" aria-pressed="${!!o.sel}"` : "disabled"} style="--c:${p.color}">${rosto(p, { humor: o.humor || "ok" })}<b>${esc(p.name)}</b><small>${o.t || (q ? q.k : "Técnico")}</small>${UI.espia && p.role === "vendido" && p.pid !== MYPID ? "<em>Vendido</em>" : ""}</button>`;
}
function manch(h, limpo) { const [a, b] = h.ids.map(id => limpo ? pl(id).name : NB1(pl(id))); return h.say ? `Tem vendido entre ${a} e ${b}` : `${a} e ${b} estão limpos`; }
function cJornal() {
  const H = S.g.heads || []; if (!H.length) return ""; const L = H[H.length - 1], f = h => UI.espia && h.lie ? ` <em class="falsa">falsa</em>` : "";
  return `<section class="jornal mch"><header><small>Jogo ${L.m + 1}</small><b>Diário do Vestiário</b><small>Edição da noite</small></header><h2>${manch(L)}${f(L)}</h2><p class="av">Pode ser verdade. Ou pode ter sido plantada pelos vendidos.</p>${H.length > 1 ? `<ul class="antigas">${H.slice(0, -1).reverse().map(h => `<li>Jogo ${h.m + 1}: ${manch(h)}${f(h)}</li>`).join("")}</ul>` : ""}</section>`;
}
function cManchetes() { const H = S.g.heads || []; return H.length ? `<details class="ficha dob" data-key="mch"><summary>${ic("jornal")} Manchetes até agora (${H.length})</summary>${H.map(h => `<p>Jogo ${h.m + 1}: ${manch(h)}${UI.espia && h.lie ? ` <em class="falsa">falsa</em>` : ""}</p>`).join("")}</details>` : ""; }
function cSei() {
  const m = me(); if (!m || !m.intel || !m.intel.length) return "";
  return `<section class="ficha pist"><h3>Só você sabe</h3>${m.intel.map(x => x.k === "mar" ? `<p>${NB1(pl(x.pid))} ${x.v === "entregar" ? "<b class='me'>entregou</b>" : "<b class='ma'>jogou pra ganhar</b>"} no jogo ${x.m + 1}.</p>` : `<p>Entre ${NB1(pl(x.ids[0]))} e ${NB1(pl(x.ids[1]))} ${x.v ? "<b class='me'>tem pelo menos um vendido</b>" : "<b class='ma'>ninguém está vendido</b>"}.</p>`).join("")}<p>Você pode contar no vestiário. Ou mentir.</p></section>`;
}
function cFuncao(onde) {
  const m = me(), f = m && funDe(m), G = S.g; if (!f || m.wait) return ""; const jogo = f.k === "par" || f.k === "pen";
  if (onde === "play" ? !jogo || !G.team.includes(MYPID) : jogo) return "";
  const cx = (t, x) => `<div class="func"><h3>${ic(f.k)} ${f.n}</h3><p>${t}</p>${x || ""}</div>`;
  if (onde === "play" && G.pw && G.pw[f.k] === MYPID) return cx("Ativado. Ninguém fica sabendo até o fim da temporada."); if (m.used) return cx("Você já usou a sua função nesta temporada.");
  if (onde === "play") return cx(f.d, `<button class="bt" data-a="poder">Ativar ${f.n.toLowerCase()}</button>`);
  const R = G.res[G.res.length - 1]; if (f.k === "mar") { const c = R ? R.team.filter(id => id !== MYPID) : []; return c.length ? cx(f.d, `<div class="urna">${c.map(id => cCard(pl(id), { a: "marcacao" })).join("")}</div>`) : ""; }
  const L = sel("lei", 2); return cx(f.d, `<div class="urna">${linha().filter(p => p.pid !== MYPID).map(p => cCard(p, { a: "leitura", sel: L.includes(p.pid) })).join("")}</div><button class="bt" data-a="lerjogo" ${L.length === 2 ? "" : "disabled"}>Ler o jogo (${L.length} de 2)</button>`);
}
// escolhas ainda não enviadas (escalação, manchete, leitura e CPI)
function sel(k, n) { return UI["s" + k] = (UI["s" + k] || []).filter(id => linha().some(p => p.pid === id)).slice(0, n); }
function alterna(k, id, n) { const L = sel(k, n), i = L.indexOf(id); if (i >= 0) L.splice(i, 1); else { if (L.length >= n) L.shift(); L.push(id); } render(); }
const esperando = () => { const L = gente(), n = L.filter(p => p.ready).length; return `<p class="aguarda">${n} de ${L.length} prontos</p>`; };
/* ---------- papel secreto ---------- */
function cPapel() {
  const p = me(), q = Q(); if (!p || p.wait || !p.role) return `<main class="wrap papel"><section class="ficha"><h2>A temporada vai começar</h2></section></main>`;
  const r = p.role, ps = posDe(p), f = funDe(p), V = gente().filter(x => x.pid !== MYPID && x.role === "vendido"), nm = L => junta(L.map(NB1));
  const T = { vendido: ["Você foi comprado", `Faça o ${esc(q.n)} perder 3 jogos sem ser descoberto. Quando for titular, uma entrega basta.`], olheiro: ["Você é o olheiro", "Você sabe quem foi comprado, mas não pode se entregar: se o time for campeão, os vendidos tentam te delatar."], time: ["Ficha limpa", `Você joga pra ganhar. Ajude o ${esc(q.n)} a vencer 3 jogos e descubra quem está vendido.`], tecnico: ["Você é o técnico", "Você escala os titulares de cada jogo. Ninguém comprou você, mas você não sabe quem foi comprado. Se a máfia vencer, você comanda a CPI."] }[r];
  return `<main class="wrap papel"><section class="cracha ${UI.virou ? "vira" : ""}"><div class="fren"><span class="furo"></span><b class="cl">${esc(q.n)}</b>${rosto(p, { humor: "feliz" })}<h2>${esc(p.name)}</h2><p>${ps ? `${ps.n}, ${SETORV[ps.s].toLowerCase()}` : "À beira do campo"}</p></div><div class="vers ${r === "vendido" ? "tr" : ""}"><h2>${T[0]}</h2><p>${T[1]}</p>${r === "vendido" ? `<p class="nt">${V.length ? "Também foi comprado: " + nm(V) : "Você está sem comparsas nessa."}</p>` : r === "olheiro" ? `<p class="nt">Vendidos: ${nm(V)}</p>` : ""}</div></section>
  <div class="papel-t">${UI.virou ? `${f ? `<p>Sua função: <b>${f.n}</b>. ${f.d}</p>` : ""}${p.ready ? esperando() : `<button class="bt pri gde" data-a="cpronto">Entendi, bora</button>`}` : `<p>Confira se não tem ninguém olhando para a sua tela.</p><button class="bt pri gde" data-a="vira">Virar o crachá</button>`}</div></main>`;
}
/* ---------- cada etapa: [palco, painel] ---------- */
const C_ETAPA = {
  pick() {
    const G = S.g, N = titN(), eu = souTec(), L = eu ? sel("pick", N) : [], O = adv(G.opps[G.m % G.opps.length]), T = tecP();
    return [cCampo(L, { todos: 1, clic: eu }), `<section class="ficha etp"><div class="conf">${escSvg(Q())}<span>x</span>${escSvg(O)}</div><h2>${eu ? `Escale ${N} titulares` : `${esc((T || {}).name || "O técnico")} está escalando ${N} titulares`}</h2><p>${eu ? "Toque nas pessoas no campo ou na lista. As outras vagas ficam com os jogadores do clube." : "Cada pessoa joga na sua posição. Falem no vestiário: quem vocês querem em campo?"}</p>${eu ? `<div class="urna">${linha().map(p => cCard(p, { a: "escala", sel: L.includes(p.pid) })).join("")}</div><button class="bt pri gde" data-a="escalar" ${L.length === N ? "" : "disabled"}>${L.length === N ? "Confirmar escalação" : `Escolha mais ${N - L.length}`}</button>` : ""}</section>${cManchetes()}`];
  },
  vote() {
    const G = S.g, my = G.votes[MYPID], T = tecP(), B = linha().filter(p => !G.team.includes(p.pid)), m = me(), O = adv(G.opps[G.m % G.opps.length]);
    return [cCampo(G.team), `<section class="ficha etp"><h2>Vocês aprovam essa escalação?</h2><p>${esc((T || {}).name || "O técnico")} escalou ${junta(G.team.map(id => NB1(pl(id))))} contra ${esc(O.n)}. A maioria precisa aprovar, e os votos ficam à mostra.</p>${B.length ? `<p>No banco: ${junta(B.map(p => esc(p.name)))}.</p>` : ""}${G.rejects ? `<p class="alerta">${ic("alerta")} ${sN(G.rejects, "veto seguido", "vetos seguidos")}. No quinto, os vendidos ganham.</p>` : ""}
    ${m && !m.wait && m.role !== "tecnico" ? `<div class="votar"><button class="bt sim ${my === 1 ? "on" : ""}" data-a="cvoto" data-v="1">${ic("certo")} Aprovar</button><button class="bt nao ${my === 0 ? "on" : ""}" data-a="cvoto" data-v="0">${ic("x")} Vetar</button></div>` : `<p class="aguarda">O vestiário está votando a escalação.</p>`}<p class="aguarda">${linha().filter(p => G.votes[p.pid] != null).length} de ${linha().length} votaram</p></section>${cManchetes()}`];
  },
  play() {
    const G = S.g, dentro = G.team.includes(MYPID), c = G.cards[MYPID], v = (me() || {}).role === "vendido";
    return [cSala("futebol", G.team.map(pl), { noite: 1, rot: "Titulares no vestiário escuro" }), `<section class="ficha etp"><h2>${dentro ? "Como você vai jogar?" : "Os titulares estão decidindo"}</h2>${dentro ? (c ? `<p class="aguarda">Escolha feita. Agora é torcer. Ou fingir que torce.</p>` : `<div class="escs"><button class="esc" data-a="ccarta" data-v="ganhar"><b>Jogar pra ganhar</b><small>Dar o sangue pelo ${esc(Q().n)}</small></button><button class="esc sab" data-a="ccarta" data-v="entregar" ${v ? "" : "disabled"}><b>Entregar o jogo</b><small>${v ? "O lance suspeito só mostra o setor" : "Só quem está vendido pode"}</small></button></div>`) : `<p>Cada titular escolhe em segredo: jogar pra ganhar ou entregar.</p>`}${nLin() >= 7 && G.m === 3 ? `<p class="alerta">${ic("alerta")} Neste jogo o time só perde com 2 entregas.</p>` : ""}<p class="aguarda">${G.team.filter(id => G.cards[id]).length} de ${G.team.length} já decidiram</p>${cFuncao("play")}</section>`];
  },
  match() { return [cCampo(S.g.match.team, { notas: cFimJ() && S.g.match.lost, humor: cFimJ() ? (S.g.match.lost ? "medo" : "feliz") : "ok" }), cAoVivo()]; },
  news() {
    const G = S.g, W = G.nw || { sug: {} }, m = me(), v = m && m.role === "vendido", rest = 2 - (G.heads || []).filter(h => h.lie).length, L = sel("news", 2), ok = L.length === 2, pode = v && !W.lie && rest > 0;
    return [cSala("torcida", gente(), { rot: "Entrevistas para o jornal" }), `<section class="ficha etp"><h2>Quem o jornal deve investigar?</h2><p>Escolha duas pessoas. O jornal sorteia a sugestão de alguém e publica se tem vendido entre elas. Ninguém vê o que você enviou.</p>${!m || m.wait ? "" : W.sug[MYPID] ? `<p class="aguarda">Enviado. Esperando o resto do elenco.</p>` : `<div class="urna">${linha().filter(p => p.pid !== MYPID).map(p => cCard(p, { a: "manchete", sel: L.includes(p.pid) })).join("")}</div><button class="bt pri gde" data-a="enviar" data-v="0" ${ok ? "" : "disabled"}>Enviar sugestão</button><button class="esc sab" data-a="enviar" data-v="1" ${ok && pode ? "" : "disabled"}><b>Enviar e plantar mentira</b><small>${!v ? "Só quem está vendido pode" : W.lie ? "Um comparsa já plantou nesta edição" : rest <= 0 ? "Vocês já usaram as 2 mentiras" : `A notícia sai ao contrário. Restam ${rest}`}</small></button>`}<p class="aguarda">${Object.keys(W.sug).length} de ${gente().length} enviaram</p></section>`];
  },
  meeting() {
    const G = S.g, R = G.res[G.res.length - 1], L = G.last, m = me();
    return [cSala("futebol", gente(), { humor: R && R.lost ? "bravo" : "ok" }), `${cJornal()}<section class="ficha etp"><h2>${R && R.lost ? "Perdemos. Quem entregou?" : "Vencemos. Dá pra confiar em todo mundo?"}</h2>${R ? `<div class="sumu ${R.lost ? "l" : "w"}">${escSvg(Q())}<b>${R.gf} x ${R.ga}</b>${escSvg(adv(R.opp))}</div><p>${R.ent ? `<b>${sN(R.ent, "lance suspeito", "lances suspeitos")}</b> no setor: <b>${[...new Set(R.sets)].map(s => SETORV[s]).join(", ")}</b>.` : "Nenhum lance suspeito: todo mundo jogou pra ganhar."}${R.saved ? " O paredão salvou uma entrega." : ""}${R.pen != null ? ` Pênalti decisivo ${R.pen ? "convertido" : "perdido"}.` : ""}</p><p>Titulares: ${R.team.map(id => `<em style="--c:${pl(id).color}">${esc(pl(id).name)}, ${(posDe(pl(id)) || {}).k}</em>`).join(" ")}</p>` : ""}
    ${L ? `<h3>Como cada um votou na escalação</h3><div class="vots">${linha().map(p => `<span class="${L.votes[p.pid] === 1 ? "s" : "n"}">${rosto(p)}<b>${esc(p.name)}</b><small>${L.votes[p.pid] === 1 ? "Aprovou" : "Vetou"}</small></span>`).join("")}</div>` : ""}${cFuncao("meet")}${m && !m.wait ? (m.ready ? "" : `<button class="bt pri gde" data-a="cpronto">Vamos para o próximo jogo</button>`) : ""}${esperando()}</section>`];
  },
  delacao() {
    const v = (me() || {}).role === "vendido"; return [cSala("financas", gente(), { noite: 1, humor: "medo" }), `<section class="ficha etp"><h2>${v ? "Última chance: delate o olheiro" : "Os vendidos estão escolhendo quem delatar"}</h2><p>${v ? "Se vocês acertarem quem é o olheiro, o título é anulado e a máfia vence. Só um de vocês precisa tocar no nome." : "O time ganhou 3 jogos. Mas, se eles acertarem quem é o olheiro, o título é anulado. Olheiro: segura a emoção."}</p>${v ? `<div class="urna">${gente().filter(p => p.role !== "vendido" && p.role !== "tecnico").map(p => cCard(p, { a: "delata" })).join("")}</div>` : ""}</section>`];
  },
  cpi() {
    const eu = souTec(), n = nVend(), L = sel("cpi", n), T = tecP(); return [cSala("financas", gente(), { humor: "medo", rot: "CPI das apostas" }), `<section class="ficha etp"><h2>${eu ? `Aponte ${n > 1 ? `os ${n} vendidos` : "quem está vendido"}` : `${esc((T || {}).name || "O técnico")} comanda a CPI`}</h2><p>${esc(S.g.cpiWhy || "")}. ${eu ? "Se você acertar todos, a CPI vira o placar e o time vence." : "Se o técnico acertar todos os vendidos, o time vira o placar. Ajudem no vestiário. Ou atrapalhem."}</p>${eu ? `<div class="urna">${linha().map(p => cCard(p, { a: "apontar", sel: L.includes(p.pid) })).join("")}</div><button class="bt pri gde" data-a="fecharcpi" ${L.length === n ? "" : "disabled"}>Fechar a CPI (${L.length} de ${n})</button>` : ""}</section>${cManchetes()}`];
  }
};
/* ---------- jogo ao vivo ---------- */
const cMin = () => { const M = S.g.match; return Math.max(0, Math.min(90, Math.floor((now() - M.t - 1200) / 150))); }, cFimJ = () => cMin() >= 90;
function cAoVivo() {
  const M = S.g.match, O = adv(M.opp), mn = cMin(), f = mn >= 90, E = M.ev.filter(e => f || e.m <= mn), sc = E.length ? E[E.length - 1].sc : [0, 0], gol = e => e.k === "gol" || (e.k === "pen" && !e.miss);
  return `<section class="campo"><div class="tele"><div>${escSvg(Q())}<b>${esc(Q().n)}</b><i>${sc[0]}</i></div><span>${f ? "Fim" : mn + "'"}</span><div><i>${sc[1]}</i><b>${esc(O.n)}</b>${escSvg(O)}</div></div><ol class="lances">${E.slice().reverse().map(e => `<li data-key="l${e.m}" class="${e.sus && e.k !== "def" ? "tom" : gol(e) && !e.s ? "gol" : ""}"><i>${e.m}'</i><span>${esc(e.txt)}.${e.sus ? ` <b>Lance suspeito: ${(SETORV[e.set] || "").toLowerCase()}.</b>` : ""}${e.who ? ` ${e.k === "def" ? "Defesa" : e.k === "pen" ? "Bateu" : "Gol"} de <b>${esc(e.who)}</b>${e.k === "pen" ? "" : ` (${e.pos})`}.` : ""}</span></li>`).join("") || "<li><span>Bola rolando.</span></li>"}</ol>${f ? `<p class="fimj ${M.lost ? "D" : "V"}">${M.lost ? `Derrota. ${sN(M.ent, "entrega", "entregas")} entre os titulares` : M.ent ? `Vitória, apesar de ${sN(M.ent, "entrega", "entregas")}` : "Vitória limpa: ninguém entregou"}</p>` : ""}</section>${f || !me() || me().wait ? "" : `<button class="lk" data-a="pulajogo">Pular para o fim do jogo</button>`}`;
}
let cUlt = -1;
setInterval(() => {
  if (!S || S.phase !== "game" || S.g.step !== "match") { cUlt = -1; return; } const M = S.g.match, mn = cMin(); if (mn === cUlt) return; render();
  const nv = M.ev.filter(e => e.m > cUlt && e.m <= mn); if (nv.length <= 2) nv.forEach(e => { if (e.sus && e.k !== "def") { SOM.ruim(); treme(120); } else if (e.k === "gol" || (e.k === "pen" && !e.miss)) (e.s ? SOM.ruim : SOM.gol)(); else SOM.bom(); });
  if ((cUlt < 0 && mn < 3) || (mn >= 90 && cUlt < 90)) SOM.apito(); cUlt = mn;
}, 200);
/* ---------- montagem da partida ---------- */
function cElenco() {
  const T = tecP(), L = linha().slice().sort((a, b) => a.pos - b.pos), li = p => `<li class="${p.pid === MYPID ? "eu" : ""} ${onl(p.pid) ? "" : "off"}">${rosto(p)}<b>${esc(p.name)}</b>${UI.espia && p.role === "vendido" ? "<em class='falsa'>vendido</em>" : ""}<small>${(posDe(p) || { k: "Técnico" }).k}</small></li>`;
  return `<section class="ficha elen"><h3>O elenco</h3><ul>${(T ? [T] : []).concat(L).map(li).join("")}</ul><p>${sN(nVend(), "pessoa vendida", "pessoas vendidas")} no elenco${S.settings.olh ? ", 1 olheiro" : ""}${S.settings.man ? ", até 2 manchetes falsas" : ""}.</p></section>`;
}
function cSumula() { return `<section class="ficha"><h3>Súmula</h3><div class="sml">${S.log.slice(-12).reverse().map(l => `<p>${esc(l.txt)}</p>`).join("")}</div></section>`; }
function cEspiar() { const p = me(); if (!p || p.wait || !p.role) return ""; const V = gente().filter(x => x.pid !== MYPID && x.role === "vendido"); return `<button class="espia ${UI.espia ? "ab" : ""}" data-a="espia">${ic("olho")} ${UI.espia ? `${PAPEL[p.role][0]}${posDe(p) ? ", " + posDe(p).n.toLowerCase() : ""}${V.length ? `. ${p.role === "vendido" ? "Comparsas" : "Vendidos"}: ${V.map(x => esc(x.name)).join(", ")}` : ""}` : "Ver meu papel"}</button>`; }
function cPartida() {
  const [pal, pai] = C_ETAPA[S.g.step](), enc = isHost() ? `<button class="lk cl-br" data-a="encerrar">${UI.fimOk ? "Toque de novo para encerrar" : "Encerrar temporada"}</button>` : "", ass = me() && !me().wait ? "" : `<p class="aviso">Você está assistindo. Entra na próxima temporada.</p>`;
  return `<main class="wrap partida cmp-p c-${S.g.step}"><div class="esq"><div class="casa">${pal}</div>${cTemporada()}${cel() ? "" : `<div class="baixo">${cElenco()}<div class="col">${chat()}${cSumula()}</div></div>`}</div><div class="dir">${dicaBar()}${ass}${pai}${cSei()}${cEspiar()}${cel() ? chat() + cElenco() + cSumula() : ""}${enc}</div></main>`;
}
/* ---------- fim ---------- */
function cPremios() {
  const G = S.g, C = {}, out = [], sujo = id => pl(id).role === "vendido", so = (k, id) => { (C[k] = C[k] || {})[id] = (C[k][id] || 0) + 1; }, top = (k, n, t, min, f) => { const x = Object.entries(C[k] || {}).filter(e => !f || f(e[0])).sort((a, b) => b[1] - a[1])[0]; if (x && x[1] >= (min || 1)) out.push([n, pl(x[0]), t(x[1])]); };
  G.res.forEach(R => R.team.forEach(id => { so(R.lost ? "lost" : "won", id); if ((R.cards || {})[id] === "entregar") so("ent", id); }));
  (G.vh || []).forEach(V => { const tem = V.team.some(sujo); Object.entries(V.votes).forEach(([id, v]) => { if (v === 0) { so("veto", id); if (tem && !sujo(id)) so("aguia", id); } }); }); (G.heads || []).forEach(h => { if (h.lie) so("fake", h.lie); });
  top("fake", "Fonte anônima", n => `plantou ${sN(n, "manchete falsa", "manchetes falsas")}`); top("ent", "Ator do ano", n => `entregou ${sN(n, "jogo", "jogos")} na cara dura`); top("aguia", "Olho de águia", n => `vetou ${sN(n, "escalação", "escalações")} com vendido`); top("veto", "Mais desconfiado", n => `vetou ${n} escalações`, 2); top("won", "Pé-quente", n => `titular em ${sN(n, "vitória", "vitórias")}`, 1, id => !sujo(id)); top("lost", "Pé-frio", n => `ficha limpa, mas titular em ${n} derrotas`, 2, id => !sujo(id)); return out;
}
const cTit = () => S.win.side === "vendidos" ? "A máfia venceu" : S.win.side === "time" ? "Campeão!" : "Sem campeão";
function cPalcoFim(rec) {
  const m = S.win.side === "vendidos", V = gente().filter(p => p.role === "vendido");
  return m ? cSala("financas", V, { noite: 1, humor: "feliz" }) : campo({ c: QC(), nome: Q().n, bots: S.g.bots, gente: linha().map(p => ({ p, v: p.pos, humor: p.role === "vendido" ? "x" : "feliz", eu: p.pid === MYPID && !rec })), recorte: rec == null ? cel() : rec, img: rec });
}
function cFim() {
  const w = S.win, G = S.g, m = w.side === "vendidos", eu = w.rank.find(r => r.pid === MYPID);
  return `<main class="wrap fimg cfim"><section class="fcap ${m ? "cx" : "sv"}">${cPalcoFim()}<div class="fcx"><h1>${cTit()}</h1><p>${esc(w.reason)}.${w.side !== "ninguem" && eu ? ` <b>Você ${eu.won ? "venceu" : "perdeu"}.</b>` : ""}</p>${G.res.length ? `<button class="bt replay" data-a="replay">${ic("play")}<span><b>Replay da máfia</b><small>Quem entregou, quem mentiu e quem desconfiou</small></span></button>` : ""}</div></section>
  <div class="col"><section class="ficha"><h2>Quem era quem</h2><div class="quem">${w.rank.map(r => { const p = pl(r.pid), k = PAPEL[r.role]; return `<div style="--r:${k[1]}">${rosto(p, { humor: w.side === "ninguem" ? "ok" : r.won ? "feliz" : "x" })}<b>${esc(p.name)}</b><span>${k[0]}</span><small>${r.pos != null ? POS[r.pos].k : "Banco"}${r.won && w.side !== "ninguem" ? ", venceu" : ""}</small></div>`; }).join("")}</div>${G.cpi ? `<p>Na CPI, o técnico apontou ${junta(G.cpi.ids.map(id => NB1(pl(id))))} e acertou ${G.cpi.hit}.</p>` : ""}</section>
  ${G.res.length ? `<section class="ficha"><h2>A temporada</h2><ol class="verd">${G.res.map(R => `<li><i class="r${R.lost ? "D" : "V"}">${R.gf} x ${R.ga}</i><span><small>Jogo ${R.m + 1}, contra ${esc(adv(R.opp).n)}</small>${R.ent ? sN(R.ent, "entrega", "entregas") : "Jogo limpo"}. Titulares: ${junta(R.team.map(id => esc(pl(id).name)))}.</span></li>`).join("")}</ol></section>` : ""}
  ${(G.heads || []).length ? `<section class="ficha"><h2>As manchetes</h2><ol class="verd">${G.heads.map(h => `<li><i class="r${h.lie ? "D" : "V"}">${h.lie ? "Mentira" : "Verdade"}</i><span><small>Jogo ${h.m + 1}</small>${manch(h)}</span></li>`).join("")}</ol></section>` : ""}</div>
  <aside><div class="col"><button class="bt pri" data-a="cimagem">${ic("foto")} Imagem para o grupo</button>${isHost() ? `<button class="bt" data-a="revanche">Revanche agora</button><button class="bt" data-a="denovo">Voltar para a sala</button>` : `<p class="aviso">${esc(pl(S.hostPid).name)} pode abrir outra temporada.</p>`}</div><section class="ficha"><h2>Prêmios</h2><div class="prem">${cPremios().map(([n, p, t]) => `<div>${rosto(p)}<span><b>${n}</b>${esc(p.name)}, ${t}</span></div>`).join("") || "<p>Temporada curta demais para premiar alguém.</p>"}</div></section></aside></main>`;
}
async function cImagem() {
  const w = S.win, m = w.side === "vendidos", W = 1080, H = 1350, cv = document.createElement("canvas"), c = cv.getContext("2d"); cv.width = W; cv.height = H; await fontes();
  const arte = await svgImg(cPalcoFim(1), W, 578); c.fillStyle = "#132636"; c.fillRect(0, 0, W, H); c.drawImage(arte, 0, 0, W, 578); c.fillStyle = "#fff6de"; c.fillRect(0, 578, W, H); c.fillStyle = m ? "#e5342b" : w.side === "time" ? "#1f7a45" : "#14202b"; c.fillRect(0, 578, W, 140); c.textAlign = "center";
  const tx = (t, x, y, f, cor, max) => { let s = +f.match(/(\d+)px/)[1]; c.fillStyle = cor || K; c.font = f; while (c.measureText(t).width > max && s > 16) c.font = f.replace(/\d+px/, --s + "px"); c.fillText(t, x, y); };
  tx((w.side === "time" ? Q().n + " campeão" : cTit()).toUpperCase(), 540, 687, "700 116px 'Passion One'", "#fff6de", 1000); tx(w.reason, 540, 762, "600 32px Barlow", K, 1000);
  const R = w.rank, por = R.length > 12 ? 8 : R.length > 6 ? Math.ceil(R.length / 2) : R.length, lin = Math.ceil(R.length / por), tam = lin > 1 ? 104 : 150, im = await Promise.all(R.map(r => svgImg(rosto(pl(r.pid), { humor: r.won ? "feliz" : "x" }), tam, tam)));
  R.forEach((r, i) => { const l = Math.floor(i / por), q = Math.min(por, R.length - l * por), cel1 = Math.min(210, 1020 / por), x = 540 + (i - l * por - (q - 1) / 2) * cel1, y = 790 + l * 190; c.drawImage(im[i], x - tam / 2, y, tam, tam); tx(pl(r.pid).name, x, y + tam + 30, "700 26px Barlow", K, cel1 - 8); c.fillStyle = PAPEL[r.role][1]; c.fillRect(x - cel1 / 2 + 5, y + tam + 38, cel1 - 10, 32); tx(PAPEL[r.role][0], x, y + tam + 62, "700 22px Barlow", r.role === "tecnico" ? K : "#fff", cel1 - 16); });
  const G = S.g.res, lw = Math.min(200, 1000 / Math.max(1, G.length)); G.forEach((r, i) => { const x = 540 + (i - (G.length - 1) / 2) * lw; c.fillStyle = r.lost ? "#e5342b" : "#1f7a45"; c.fillRect(x - lw / 2 + 5, 1184, lw - 10, 88); tx(`${r.gf} x ${r.ga}`, x, 1228, "700 44px 'Passion One'", "#fff", lw - 20); tx(adv(r.opp).n, x, 1259, "600 21px Barlow", "#fff", lw - 20); });
  c.fillStyle = "#c9251d"; c.fillRect(0, 1290, W, 60); tx("Traíra FC", 540, 1334, "700 44px 'Passion One'", "#fff6de", 900); await baixaImg(cv, "traira-fc-resultado.png");
}
/* ---------- cenas e avisos quando a etapa muda ---------- */
function cMudou(a) {
  if (!a) return; const G = S.g, g = a.g;
  if (S.phase === "fim") { if (a.phase !== "game") return; const m = S.win.side === "vendidos", V = gente().filter(p => p.role === "vendido"); if (S.win.side === "ninguem") return; (m ? SOM.ruim : SOM.gol)(); treme([80, 50, 160]);
    cenao({ cls: m ? "maf" : "tit", sm: m ? "Quem estava vendido" : "Campeão da temporada", b: m ? "A máfia venceu" : Q().n, i: S.win.reason, gente: m ? V : gente().filter(p => p.role !== "vendido"), ms: 5200 }); return; }
  if (!g || a.phase !== "game") { UI.virou = false; ["pick", "news", "lei", "cpi"].forEach(k => UI["s" + k] = []); return; }
  if (g.step === G.step) { if (G.step === "vote" && Object.keys(G.votes).length !== Object.keys(g.votes).length) SOM.clique(); return; }
  UI.espia = 0; UI["spick"] = []; UI.snews = []; UI.slei = []; if (cel()) scrollTo(0, 0);
  const faixa = (sm, b, cr, ms) => cena(`<div class="cart ${cr ? "cr" : ""}"><small>${sm}</small><b>${b}</b></div>`, ms || 2000);
  if (g.step === "vote") { const L = G.last, s = linha().filter(p => L.votes[p.pid] === 1).length; faixa(`${s} a ${linha().length - s}`, L.ok ? "Escalação aprovada" : "Escalação vetada", !L.ok); (L.ok ? SOM.bom : SOM.ruim)(); }
  else if (G.step === "pick") { const O = adv(G.opps[G.m % G.opps.length]); faixa(`Jogo ${G.m + 1} de 5`, "Contra " + esc(O.n)); SOM.apito(); }
  else if (G.step === "cpi") { SOM.sirene(); treme(200); cenao({ cls: "cpi", sm: "Última chance do time", b: "CPI das apostas", i: `${(tecP() || {}).name || "O técnico"} vai apontar quem estava vendido`, gente: tecP() ? [tecP()] : [], ms: 3600 }); }
  else if (G.step === "delacao") { SOM.sirene(); cenao({ cls: "cpi", sm: "O time ganhou 3 jogos, mas", b: "Falta a delação", i: "Os vendidos ainda podem derrubar o título", gente: [], ms: 3200 }); }
  else if (G.step === "meeting" && g.step === "news") SOM.bom(); else SOM.tique();
}
/* cena de tela cheia com os personagens: título, queda, máfia e CPI, nos dois modos */
function cenao(o) {
  const L = o.gente.slice(0, 8), c = QC(), n = L.length, maf = o.cls === "maf";
  cena(`<div class="cenao ${o.cls}">${n ? `<svg viewBox="0 0 800 300" aria-hidden="true">${maf || o.cls === "tit" ? Array.from({ length: 16 }, (_, i) => `<g class="nota" style="animation-delay:-${(i * .61 % 7).toFixed(1)}s;--x:${(i * 137 + 30) % 800}px"><rect x="-15" y="-9" width="30" height="18" rx="2" fill="${maf ? "#8fce8a" : i % 2 ? c[0] : c[1]}" stroke="${K}" stroke-width="2.5" transform="rotate(${i * 41 % 90 - 45})"/></g>`).join("") : ""}${L.map((p, i) => boneco(p, 400 + (i - (n - 1) / 2) * Math.min(150, 700 / n), 205, n > 5 ? 1.7 : 2.3, { c, humor: maf || o.cls === "tit" ? "feliz" : o.cls === "cai" ? "x" : "bravo" })).join("")}${o.cls === "tit" ? `<g transform="translate(400 292) scale(1.5)">${ITEM[0][1](c)}</g>` : ""}</svg>` : ""}<div><small>${o.sm}</small><b>${esc(o.b)}</b><i>${esc(o.i)}</i></div></div>`, o.ms);
}
/* ---------- dicas da primeira partida ---------- */
const DICA1 = { pick: "O técnico escala os titulares. Repare quem ele escolhe e quem reclama: isso é pista.", vote: "Aprove ou vete a escalação. O voto fica à mostra. Cinco vetos seguidos dão vitória para a máfia.", play: "Só os titulares decidem agora, em segredo. Uma única entrega já derruba o time. Quem é ficha limpa sempre joga pra ganhar.", meeting: "Quem estava em campo quando o time perdeu? Cruze com as escalações anteriores.", news: "Sugira duas pessoas para o jornal investigar. Depois desconfie: os vendidos podem plantar até 2 manchetes falsas." };
function dicaBar() { const k = S.g.step, v = (store("dicas") || "").split(","); return !DICA1[k] || v.includes(k) || v.includes("fim") ? "" : `<aside class="dica"><p>${DICA1[k]}</p><button class="bt pq" data-a="dicaok" data-k="${k}">Entendi</button><button class="lk" data-a="dicaok" data-k="fim">Sem dicas</button></aside>`; }
const DICAS = ["Quem recusa toda escalação pode estar querendo o vestiário rachado.", "Um vendido raramente se escala sozinho: ele quer um comparsa ou um bode expiatório.", "Uma entrega só basta pra perder. Escalações pequenas são mais seguras no começo.", "O olheiro sabe tudo, mas se falar demais vira alvo na delação.", "Os votos ficam à mostra: guarde quem aprovou o time que perdeu.", "Vendido esperto às vezes joga pra ganhar pra conquistar confiança.", "Na reunião, pergunte por que cada um escalou quem escalou."];
function cRegras() {
  return `<h2>Jogo Comprado</h2><p>De 4 a 16 pessoas. Uma é sorteada como <b>técnico</b>: todo mundo sabe quem é, e ela nunca é vendida. As outras recebem uma posição no time e um papel secreto. A maioria tem ficha limpa, mas algumas estão <b>vendidas</b> para a máfia das apostas e sabem quem são os comparsas.</p><p>Vendidos: 1 com 4 ou 5 pessoas, 2 com 6 ou 7, 3 de 8 a 10, 4 com 11 ou 12 e 5 de 13 a 16.</p><ol class="rg"><li><b>Escalação.</b> São até 5 jogos. O técnico escolhe os titulares e o elenco aprova ou veta, com os votos à mostra. Com 5 vetos seguidos, os vendidos ganham. Com mais de 12 pessoas, algumas dividem a mesma posição e só uma delas entra.</li><li><b>Ganhar ou entregar.</b> Cada titular escolhe em segredo. Uma entrega basta para perder, e o lance suspeito só mostra o setor. Com 8 ou mais pessoas, o 4º jogo só é perdido com 2 entregas.</li><li><b>Jornal.</b> Todo mundo sugere duas pessoas em segredo. Uma sugestão é sorteada e o jornal diz se tem vendido entre elas. Os vendidos podem plantar 2 mentiras por temporada.</li><li><b>Reunião.</b> Conversem sobre o jogo, os votos e a manchete.</li></ol><p><b>Como vencer:</b> o time é campeão com 3 vitórias. Os vendidos vencem com 3 derrotas ou 5 vetos seguidos.</p><p><b>Funções,</b> uma vez por temporada:</p><ul class="rg">${["g", "d", "m", "a"].map(k => `<li><b>${FUN[k].n}</b> (${SETORV[k].toLowerCase()}). ${FUN[k].d}</li>`).join("")}</ul><p><b>Olheiro e delação:</b> uma pessoa de ficha limpa sabe quem são os vendidos. Se o time for campeão, os vendidos tentam adivinhar quem é ela. Se acertarem, o título é anulado.</p><p><b>CPI das apostas:</b> se a máfia vencer, o técnico aponta quem estava vendido. Se acertar todos, o time vira o placar.</p>`;
}
Object.assign(A, {
  cpronto() { act({ t: "ready" }); }, escala(e) { if (souTec() && S.g.step === "pick") { const p = pl(e.dataset.p), L = sel("pick", titN()); UI.spick = L.filter(id => id === p.pid || pl(id).pos !== p.pos); alterna("pick", p.pid, titN()); } }, escalar() { act({ t: "pick", ids: UI.spick }); }, cvoto(e) { act({ t: "vote", v: +e.dataset.v }); }, ccarta(e) { act({ t: "card", v: e.dataset.v }); },
  poder() { act({ t: "power", k: funDe(me()).k }); }, marcacao(e) { act({ t: "power", k: "mar", pid: e.dataset.p }); }, leitura(e) { alterna("lei", e.dataset.p, 2); }, lerjogo() { act({ t: "power", k: "lei", ids: UI.slei }); }, manchete(e) { alterna("news", e.dataset.p, 2); }, enviar(e) { act({ t: "news", ids: UI.snews, lie: e.dataset.v === "1" }); },
  delata(e) { act({ t: "delata", pid: e.dataset.p }); }, apontar(e) { alterna("cpi", e.dataset.p, nVend()); }, fecharcpi() { act({ t: "cpi", ids: UI.scpi }); }, pulajogo() { act({ t: "skip" }); }, espia() { UI.espia = !UI.espia; render(); }, revanche() { act({ t: "revanche" }); }, cimagem() { cImagem().catch(() => toast("Não deu para montar a imagem agora.")); },
  encerrar() { if (UI.fimOk) { UI.fimOk = 0; return act({ t: "endgame" }); } UI.fimOk = 1; render(); setTimeout(() => { UI.fimOk = 0; if (S) render(); }, 3500); }, dicaok(e) { store("dicas", (store("dicas") || "") + "," + e.dataset.k); render(); }
});
