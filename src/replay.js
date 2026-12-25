/* ==== REPLAY DA MÁFIA: no fim da temporada, mostra rodada a rodada quem entregou, quem mentiu e quem desconfiou ==== */
const RPL = { el: null, i: 0 };
const rNm = id => `<b>${esc((pl(id) || {}).name || "?")}</b>`, rJunta = L => L.length < 2 ? L.join("") : L.slice(0, -1).join(", ") + " e " + L[L.length - 1];
function rplCenas() {
  const G = S && S.g; if (!G || !G.res || !G.res.length || !S.win) return [];
  const sujo = id => (pl(id) || {}).role === "vendido", bad = S.players.filter(p => p.role === "vendido"), olh = S.players.find(p => p.role === "olheiro"), out = [{ k: "abre", bad, olh }];
  const VH = G.vh || [], usos = []; S.players.forEach(p => (p.intel || []).forEach(x => usos.push(Object.assign({ by: p.pid }, x))));
  G.res.forEach(R => {
    const V = VH.filter(v => v.m === R.m), ok = V[V.length - 1], C = R.cards || {}, ent = R.team.filter(id => C[id] === "entregar"), limpos = R.team.filter(id => sujo(id) && C[id] !== "entregar"), not = ok ? Object.keys(ok.votes).filter(id => ok.votes[id] === 0) : [], bons = not.filter(id => !sujo(id)), pw = R.pw || {}, L = [];
    if (pw.par) L.push(["🧤", `${rNm(pw.par)} ativou o Paredão${R.saved ? " e anulou uma entrega" : ", mas ninguém tinha entregado"}.`]);
    if (pw.pen) L.push(["⚡", R.pen == null ? `${rNm(pw.pen)} preparou o Pênalti decisivo, mas ele não foi preciso.` : `${rNm(pw.pen)} bateu o Pênalti decisivo e ${R.pen ? "virou o jogo" : "perdeu"}.`]);
    usos.filter(x => x.m === R.m).forEach(x => L.push(x.k === "mar" ? ["🛡️", `${rNm(x.by)} investigou ${rNm(x.pid)} e viu que ${x.v === "entregar" ? "entregou" : "jogou pra ganhar"}.`] : ["🔎", `${rNm(x.by)} descobriu que ${x.v ? "havia vendido" : "não havia vendido"} entre ${rNm(x.ids[0])} e ${rNm(x.ids[1])}.`]));
    const fala = ent.length ? (bons.length ? `${rJunta(ent.map(rNm))} ${ent.length > 1 ? "entregaram" : "entregou"}. ${rJunta(bons.map(rNm))} ${bons.length > 1 ? "tinham vetado" : "tinha vetado"} essa escalação.` : `${rJunta(ent.map(rNm))} ${ent.length > 1 ? "entregaram" : "entregou"}, e ninguém de ficha limpa tinha vetado a escalação.`) : limpos.length ? `${rJunta(limpos.map(rNm))} ${limpos.length > 1 ? "estavam vendidos e jogaram limpo" : "estava vendido e jogou limpo"} para não levantar suspeita.` : "Jogo limpo: não havia nenhum vendido em campo.";
    out.push({ k: "jogo", R, C, ent, not, vetos: Math.max(0, V.length - 1), L, fala, h: (G.heads || []).find(h => h.m === R.m) });
  });
  const n = {}; bad.forEach(p => n[p.pid] = { e: 0, l: 0, m: 0 });
  G.res.forEach(R => R.team.forEach(id => { if (n[id]) (R.cards || {})[id] === "entregar" ? n[id].e++ : n[id].l++; })); (G.heads || []).forEach(h => { if (h.lie && n[h.lie]) n[h.lie].m++; });
  out.push({ k: "fim", n, bad: bad.slice().sort((a, b) => n[b.pid].e + n[b.pid].m - n[a.pid].e - n[a.pid].m) }); return out;
}
function rplCard(id, cls, selo, i) { const p = pl(id); if (!p) return ""; const q = posOf(p); return `<div class="rp-c ${cls}" style="--c:${p.color};--i:${i}"><span class="rp-av">${AV(p)}</span><b>${esc(p.name)}</b><small>${q ? q.n : "Técnico"}</small><em>${selo}</em></div>`; }
function rplHTML(c) {
  const G = S.g;
  if (c.k === "abre") return `<h2>Quem estava vendido</h2><p class="rp-f">Durante a temporada só eles sabiam${c.olh ? ` (e ${rNm(c.olh.pid)}, o olheiro)` : ""}. Agora a turma vê o que aconteceu em cada jogo.</p><div class="rp-g">${c.bad.map((p, i) => rplCard(p.pid, "ent", "Vendido", i)).join("")}${c.olh ? rplCard(c.olh.pid, "olh", "Olheiro", c.bad.length) : ""}</div>`;
  if (c.k === "jogo") {
    const R = c.R, O = oppC(R.opp), h = c.h;
    return `<div class="rp-pl ${R.lost ? "l" : "w"}">${crest(clubC(), "md")}<b class="num">${R.gf} × ${R.ga}</b>${crest(O, "md")}<span>${R.lost ? "Derrota" : "Vitória"}</span></div>
    <div class="rp-g">${R.team.map((id, i) => { const e = c.C[id] === "entregar", v = (pl(id) || {}).role === "vendido"; return rplCard(id, e ? "ent" : v ? "dis" : "ok", e ? "Entregou" : v ? "Disfarçou" : "Jogou pra ganhar", i); }).join("")}</div>
    <p class="rp-f">${c.fala}</p><div class="rp-l">
      <div><i>🗳️</i><span>${c.vetos ? `${c.vetos} ${c.vetos > 1 ? "escalações foram vetadas" : "escalação foi vetada"} antes desta. ` : ""}${c.not.length ? `Quem votou contra: ${rJunta(c.not.map(id => rNm(id) + ((pl(id) || {}).role === "vendido" ? " (vendido)" : "")))}.` : "Ninguém votou contra esta escalação."}</span></div>
      ${c.L.map(x => `<div><i>${x[0]}</i><span>${x[1]}</span></div>`).join("")}
      ${h ? `<div class="${h.lie ? "f" : "v"}"><i>📰</i><span>Manchete: “${headSay(h).replace(/<\/?b>/g, "")}”. ${h.lie ? `<strong>Mentira</strong> plantada por ${rNm(h.lie)}${h.by && h.by !== h.lie ? `, em cima da sugestão de ${rNm(h.by)}` : ""}.` : `<strong>Verdade</strong>${h.by ? `, por sugestão de ${rNm(h.by)}` : ""}.`}</span></div>` : ""}</div>`;
  }
  const pl1 = (n, a, b) => `${n} ${n === 1 ? a : b}`, d = G.del, cp = G.cpi;
  return `<h2>${S.win.side === "vendidos" ? "A máfia venceu" : S.win.side === "time" ? "O time venceu" : "Temporada encerrada"}</h2><p class="rp-f">${esc(S.win.reason)}.</p>
    <div class="rp-g">${c.bad.map((p, i) => rplCard(p.pid, "ent", pl1(c.n[p.pid].e, "entrega", "entregas"), i)).join("")}</div><div class="rp-l">
      ${c.bad.map(p => { const x = c.n[p.pid]; return `<div><i>🎭</i><span>${rNm(p.pid)}: entregou ${pl1(x.e, "vez", "vezes")}, disfarçou ${pl1(x.l, "vez", "vezes")} e plantou ${pl1(x.m, "mentira", "mentiras")} no jornal.</span></div>`; }).join("")}
      ${d ? `<div><i>🤫</i><span>${rNm(d.by)} delatou ${rNm(d.pid)}, que ${(pl(d.pid) || {}).role === "olheiro" ? "era mesmo o olheiro" : "não era o olheiro"}.</span></div>` : ""}
      ${cp ? `<div><i>🏛️</i><span>Na CPI, o técnico apontou ${rJunta(cp.ids.map(id => rNm(id) + ((pl(id) || {}).role === "vendido" ? " (certo)" : " (inocente)")))}.</span></div>` : ""}</div>`;
}
function rplBtn() { const n = rplCenas().length; return n ? `<button class="rp-open" data-rpl="open"><span class="rp-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l14 8-14 8z"/></svg></span><span><b>Replay da máfia</b><small>Veja jogo a jogo quem entregou, quem mentiu e quem desconfiou</small></span></button>` : ""; }
function rplDraw() {
  const L = rplCenas(); if (!L.length) return rplClose(); RPL.i = Math.max(0, Math.min(L.length - 1, RPL.i)); const c = L[RPL.i], fim = RPL.i === L.length - 1;
  if (!RPL.el) { RPL.el = document.createElement("div"); RPL.el.className = "rpl"; RPL.el.setAttribute("role", "dialog"); RPL.el.setAttribute("aria-label", "Replay da máfia"); document.body.appendChild(RPL.el); document.body.style.overflow = "hidden"; }
  RPL.el.innerHTML = `<div class="rp-top"><span class="rp-rec">Câmera do vestiário</span><b>${c.k === "abre" ? "Abertura" : c.k === "fim" ? "Desfecho" : `Jogo ${c.R.m + 1}`}</b><button data-rpl="close" aria-label="Fechar o replay">${ic("x")}</button></div>
    <div class="rp-tab">${L.map((x, i) => `<button data-rpl="go" data-i="${i}" class="${i === RPL.i ? "on" : ""} ${x.k === "jogo" ? (x.R.lost ? "l" : "w") : ""}" aria-label="${x.k === "abre" ? "Abertura" : x.k === "fim" ? "Desfecho" : "Jogo " + (x.R.m + 1)}">${x.k === "abre" ? "Início" : x.k === "fim" ? "Fim" : x.R.m + 1}</button>`).join("")}</div>
    <div class="rp-m"><div class="rp-in">${rplHTML(c)}</div></div>
    <div class="rp-bt"><button class="btn" data-rpl="prev" ${RPL.i ? "" : "disabled"}>Voltar</button><button class="btn gold" data-rpl="${fim ? "close" : "next"}">${fim ? "Fechar o replay" : "Próximo"}</button></div>`;
  if (c.k === "jogo" && c.ent.length) setTimeout(() => { if (RPL.el) SFX.bad(); }, 550); else SFX.tick();
}
function rplClose() { if (!RPL.el) return; RPL.el.remove(); RPL.el = null; document.body.style.overflow = ""; }
function rplCheck() { if (RPL.el && (!S || S.phase !== "final")) rplClose(); } // a revanche começou
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-rpl]"); if (!b) return; e.preventDefault(); e.stopPropagation(); const a = b.dataset.rpl;
  if (a === "close") return rplClose(); if (a === "open") RPL.i = 0; if (a === "next") RPL.i++; if (a === "prev") RPL.i--; if (a === "go") RPL.i = +b.dataset.i; rplDraw();
}, true);
document.addEventListener("keydown", e => { if (!RPL.el) return; if (e.key === "Escape") rplClose(); if (e.key === "ArrowRight" && RPL.i < rplCenas().length - 1) { RPL.i++; rplDraw(); } if (e.key === "ArrowLeft" && RPL.i) { RPL.i--; rplDraw(); } });
/* ==== /REPLAY ==== */
