/* ================= Jogo Comprado: telas ================= */
const ROLE = { time: { n: "Jogador honesto", c: "#2fd16a" }, vendido: { n: "Vendido", c: "#ff3b4a" }, tecnico: { n: "Técnico", c: "#3fa9f5" } };
function clubC() { return CLUBES[(S && S.settings.club) || 0] || CLUBES[0]; }
function oppC(i) { return CLUBES[i] || CLUBES[1]; }
function crestImg(C) { return `https://tmssl.akamaized.net/images/wappen/head/${C.id}.png`; }
function myRole() { const m = me(); return m && m.role; }
function sizes() { const n = Math.min(10, Math.max(4, S.players.length)); return ({ 4: [2, 3, 2, 3, 3], 5: [2, 3, 2, 3, 3], 6: [2, 3, 4, 3, 4], 7: [2, 3, 3, 4, 4], 8: [3, 4, 4, 5, 5], 9: [3, 4, 4, 5, 5], 10: [3, 4, 4, 5, 5] })[n]; }
function nBad() { return ({ 4: 1, 5: 2, 6: 2, 7: 3, 8: 3, 9: 3, 10: 4 })[Math.min(10, Math.max(4, S.players.length))]; }
function maleta(cls) { return `<svg class="maleta ${cls || ""}" viewBox="0 0 64 56" aria-hidden="true"><rect x="22" y="2" width="20" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="4"/><rect x="3" y="10" width="58" height="42" rx="7" fill="currentColor"/><rect x="3" y="24" width="58" height="5" fill="rgba(0,0,0,.28)"/><rect x="27" y="20" width="10" height="13" rx="2" fill="#f7c948"/><text x="32" y="47" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="13" fill="rgba(0,0,0,.45)">R$</text></svg>`; }

/* ---------- início ---------- */
function inviteView() {
  return `<section class="invwrap"><div class="card col play invcard" id="jogar"><span class="kick">Você foi convidado</span><h2>Sala <b class="num">${codeTxt(UI.invite)}</b></h2><label class="f" for="nm">Seu nome<input type="text" id="nm" maxlength="16" value="${esc(UI.name)}" placeholder="Ex.: Igão" autocomplete="off" enterkeyhint="go"></label><div class="f">Sua camisa${kitPicker(store("jc_av"), UI.name)}</div><input type="hidden" id="code" value="${esc(UI.invite)}"><button class="btn gold big" data-a="join">Entrar na sala</button><div class="err">${esc(UI.err)}</div><button class="btn sm ghost" data-a="noinv">Ver o jogo ou criar outra sala</button></div></section>`;
}
function heroArt() {
  const P = [["Ana", 0], ["Beto", 3], ["Caio", 7], ["Duda", 11], ["Edu", 15]];
  return `<div class="hart"><div class="h-pitch"></div>${P.map(([n, k], i) => `<div class="h-pl p${i} ${i === 2 ? "sus" : ""}"><span class="h-kit">${kitSVG(k, n[0])}</span><b>${n}</b>${i === 2 ? `<em class="h-stamp">VENDIDO?</em>` : ""}</div>`).join("")}
    <div class="h-env"><span>${maleta()}</span><small>R$ 500 mil<br>pra perder</small></div><div class="h-score"><b>1</b><span>×</span><b>3</b><small>LANCE SUSPEITO</small></div></div>`;
}
function homeView() {
  if (UI.invite && !NET.code) return inviteView();
  return `<section class="hero6"><div class="hcol"><div class="hlogo">${MARCA}</div><span class="kick">De 4 a 10 jogadores · online</span>
    <h1>Tem gente vendida<br><em>no seu time.</em></h1>
    <p>Todo mundo joga no mesmo time, mas alguns foram comprados pela máfia das apostas. O capitão escala, o vestiário aprova e os escalados decidem em segredo: <b>jogar pra ganhar ou entregar o jogo</b>. Descubra quem está vendido antes de cair.</p>
    <div class="row hcta"><a class="btn gold big" href="#jogar">Jogar agora</a><button class="btn big" data-a="rules">Como funciona</button></div></div>
    ${heroArt()}</section>
  <div class="feat4">${[[ico("grupo"), "O capitão escala", "A cada jogo um capitão diferente escolhe quem entra em campo. Escalar um vendido é pedir pra perder."], [ico("balao"), "O vestiário vota", "Todo mundo aprova ou recusa a escalação, e o voto de cada um fica à mostra. 5 recusas seguidas e o vestiário racha."], [maleta("fi"), "Ganhar ou entregar", "Os escalados escolhem em segredo. Uma entrega basta pra perder o jogo, e ninguém sabe de quem foi."], [ico("olho"), "Técnico e delação", "O técnico sabe quem são os vendidos, mas não pode se entregar: se o time for campeão, os vendidos ainda podem delatá-lo."]].map(([i, t, d]) => `<div><span class="fi">${i}</span><b>${t}</b><span>${d}</span></div>`).join("")}</div>
  ${UI.invite ? `<div class="flash invite" style="margin-top:18px">${ico("casa")} Você foi convidado para a sala <b>${codeTxt(UI.invite)}</b>. Coloque seu nome e clique em <b>Entrar</b>.</div>` : ""}
  <div class="card col play" id="jogar" style="margin-top:22px">
    <div class="row"><span class="pi">${ico("grupo")}</span><div><h3>Jogar online</h3><span class="muted small">Crie uma sala e mande o link. De 4 a 10 pessoas, cada uma no seu celular.</span></div></div>
    <div class="grid2"><label class="f" for="nm">Seu nome<input type="text" id="nm" maxlength="16" value="${esc(UI.name)}" placeholder="Ex.: Igão" autocomplete="off"></label>
    <div class="f">Sua camisa${kitPicker(store("jc_av"), UI.name)}</div></div>
    ${window.CG_SERVER ? `<div class="row"><button class="btn gold big" data-a="create">Criar sala</button><span class="muted small">ou</span><input type="${UI.streamer ? "password" : "text"}" id="code" maxlength="4" placeholder="Código" value="${esc(UI.invite)}" style="max-width:130px;text-transform:uppercase" autocomplete="off"><button class="btn big" data-a="join">Entrar</button></div>
    ${rooms().length ? `<div class="row"><span class="small muted">Voltar para:</span>${rooms().slice(0, 3).map(r => `<button class="btn sm" data-a="rejoin" data-k="${esc(r.code)}">Sala ${codeTxt(r.code)}</button>`).join("")}</div>` : ""}`
    : `<div class="warn">O servidor das salas ainda não foi configurado nesta versão (arquivo <b>config.js</b>).</div>`}
    <div class="err">${esc(UI.err)}</div></div>`;
}

/* ---------- sala ---------- */
function lobbyView() {
  const st = S.settings, h = isHost(), dis = !h, n = S.players.length, C = clubC();
  return `<section class="banner"><div><span class="kick">Sala de espera</span><h2>Sala ${codeTxt(S.code)}</h2><p>Manda o link pros amigos: quem abrir entra direto na sala.</p></div><div class="row bx"><button class="btn sm gold icb" data-a="copy">${ic("link")} ${isMobile() ? "Enviar link" : "Copiar link"}</button><button class="btn sm icb" data-a="qr">${ic("qr")} QR code</button></div></section>
  <div class="side"><div class="col">
    <div class="card col"><div class="row"><h3>O time da turma</h3><span class="spacer"></span><span class="clubpick">${crest(C, "md")}<b>${esc(C.n)}</b></span></div>
      <span class="small muted">${h ? "Escolha o clube que vocês vão defender (e que alguém vai trair)." : "O anfitrião escolhe o clube."}</span>
      <div class="clubs">${CLUBES.map((c, i) => `<button class="clb ${st.club === i ? "on" : ""}" data-a="set" data-k="club" data-v="${i}" ${dis ? "disabled" : ""} title="${esc(c.n)}">${crest(c, "sm")}<span>${esc(c.s)}</span></button>`).join("")}</div></div>
    <div class="card col"><h3>Regras da sala</h3>
      <label class="f">Técnico e delação${seg("tec", st.tec, [[1, "Com técnico"], [0, "Sem papéis especiais"]], dis)}<small class="muted">Um jogador honesto é o técnico: ele sabe quem são os vendidos. Se o time for campeão, os vendidos ainda podem tentar adivinhar quem é o técnico e roubar o título.</small></label>
      <div class="grid2"><label class="f">Tempo para escalar${seg("tPick", st.tPick, [[60, "60 s"], [90, "90 s"], [120, "2 min"]], dis)}</label><label class="f">Reunião no vestiário${seg("meet", st.meet, [[45, "45 s"], [60, "60 s"], [90, "90 s"]], dis)}</label></div>
      <div class="lineups">${[4, 5, 6, 7, 8, 9, 10].map(k => `<span class="${Math.min(10, Math.max(4, n)) === k ? "on" : ""}"><b>${k}</b> jogadores · ${({ 4: 1, 5: 2, 6: 2, 7: 3, 8: 3, 9: 3, 10: 4 })[k]} ${k === 4 ? "vendido" : "vendidos"}</span>`).join("")}</div>
    </div>
  </div><div class="col">
    <div class="card col"><div class="row"><h3>Na sala</h3><span class="spacer"></span><span class="pill">${n}/10</span></div>
      <div class="people">${S.players.map(p => `<div class="person" style="--c:${p.color}"><i class="av">${AV(p)}</i><b>${esc(p.name)}</b>${p.pid === S.hostPid ? `<span class="pill">anfitrião</span>` : ""}${p.pid === MYPID ? `<span class="pill you">você</span>` : h && p.pid !== MYPID ? `<button class="btn sm ghost" data-a="kick" data-k="${p.pid}">${ic("x")}</button>` : ""}</div>`).join("")}</div>
      ${me() ? `<div class="row"><input type="text" id="rn" maxlength="16" value="${esc(me().name)}" style="flex:1"><button class="btn sm" data-a="rename">Trocar nome</button></div>` : ""}
      ${h ? `<button class="btn gold big" data-a="start" ${n >= 4 ? "" : "disabled"}>${n >= 4 ? "Começar a temporada" : `Precisa de pelo menos 4 jogadores (faltam ${4 - n})`}</button>` : `<div class="flash small">Esperando o anfitrião começar.</div>`}
      ${dicaBox()}</div>
    ${chatBox()}
  </div></div>`;
}

/* ---------- jogo ---------- */
function seasonBar() {
  const G = S.g, C = clubC(), sz = sizes();
  const slots = [0, 1, 2, 3, 4].map(i => { const r = G.res[i], cur = i === G.m && !r, O = oppC(G.opps[i % G.opps.length]);
    return `<div class="slot ${r ? (r.lost ? "l" : "w") : cur ? "cur" : ""}"><span class="sl-n">Jogo ${i + 1}</span>${crest(O, "sm")}${r ? `<b class="num">${r.gf} × ${r.ga}</b><em>${r.lost ? "DERROTA" : "VITÓRIA"}</em>` : `<b class="num">${sz[i]}</b><em>${S.players.length >= 7 && i === 3 ? "escalados · 2 entregas" : "escalados"}</em>`}</div>`; }).join("");
  const W = G.res.filter(r => !r.lost).length, L = G.res.filter(r => r.lost).length;
  return `<section class="season"><div class="ss-club">${crest(C, "lg")}<div><span class="kick">Temporada</span><b>${esc(C.n)}</b><small>${W} ${W === 1 ? "vitória" : "vitórias"} · ${L} ${L === 1 ? "derrota" : "derrotas"} · 3 pra decidir</small></div></div>
    <div class="slots">${slots}</div><div class="rej" title="Escalações recusadas seguidas"><span>Recusas</span>${[0, 1, 2, 3, 4].map(i => `<i class="${i < G.rejects ? "on" : ""}"></i>`).join("")}</div></section>`;
}
function roleCard() {
  const m = me(); if (!m || !m.role) return "";
  const r = m.role, others = S.players.filter(p => p.pid !== MYPID && p.role === "vendido");
  const C = clubC();
  const body = r === "vendido" ? `<div class="rc-ic">${maleta()}</div><b>VOCÊ ESTÁ VENDIDO</b><p>A máfia das apostas te pagou para o ${esc(C.n)} perder 3 jogos. Quando for escalado, entregue o jogo sem dar bandeira.</p>${others.length ? `<div class="rc-mates"><span>Seus comparsas</span>${others.map(p => tag(p.pid)).join("")}</div>` : `<div class="rc-mates"><span>Você está sozinho nessa.</span></div>`}`
    : r === "tecnico" ? `<div class="rc-ic">${ico("olho")}</div><b>VOCÊ É O TÉCNICO</b><p>Você sabe quem foi comprado, mas não pode falar abertamente: se o time for campeão, os vendidos tentam adivinhar quem é o técnico e roubar o título.</p><div class="rc-mates"><span>Os vendidos são</span>${others.map(p => tag(p.pid)).join("")}</div>`
    : `<div class="rc-ic">${crest(C, "lg")}</div><b>VOCÊ É HONESTO</b><p>Você joga pra ganhar. Ajude o ${esc(C.n)} a vencer 3 jogos e descubra quem está vendido pelo jeito de votar e de escalar.</p>`;
  return `<div class="rolecard r-${r} ${UI.hideRole ? "hid" : ""}" data-a="hiderole">${body}<em class="small">toque para ${UI.hideRole ? "mostrar" : "esconder"}</em></div>`;
}
function plCard(pid, o) {
  o = o || {}; const p = pl(pid), G = S.g, cap = G && G.capPid === pid, inTeam = G && G.team.includes(pid);
  return `<button class="plc ${o.sel ? "sel" : ""} ${o.dim ? "dim" : ""} ${p.role ? "rk-" + p.role : ""}" ${o.a ? `data-a="${o.a}" data-k="${pid}"` : "disabled"} style="--c:${p.color}"><span class="plk">${AV(p)}</span>${cap ? `<i class="arm">C</i>` : ""}<b>${esc(p.name)}</b>${o.extra || ""}${p.role === "vendido" && pid !== MYPID ? `<em class="mk">vendido</em>` : ""}${!online(pid) ? `<small>offline</small>` : ""}</button>`;
}
function mainPanel() {
  const G = S.g, m = me(), cap = pl(G.capPid), N = sizes()[G.m], O = oppC(G.opps[G.m % G.opps.length]);
  const head = (k, h, dl) => `<div class="ahead"><span class="kick">${k}</span><span class="spacer"></span>${dlEl(dl)}</div><h2 class="aph">${h}</h2>`;
  if (G.step === "role") return `<div class="card col apanel">${head("Antes do primeiro jogo", "Confira o seu papel", G.dl)}${roleCard()}<div class="row"><button class="btn gold big" data-a="ready" ${m && m.ready ? "disabled" : ""}>${m && m.ready ? "Esperando os outros…" : "Entendi, bora"}</button><span class="small muted">${S.players.filter(p => p.ready).length} de ${S.players.length} prontos</span></div></div>`;
  if (G.step === "pick") {
    const mine = G.capPid === MYPID; UI.pick = (UI.pick || []).filter(id => S.players.some(p => p.pid === id)).slice(0, N);
    return `<div class="card col apanel">${head(`Jogo ${G.m + 1} · contra o ${esc(O.n)}`, mine ? `Você é o capitão: escale ${N}` : `${esc(cap.name)} está escalando ${N}`, G.dl)}
      <div class="vs">${crest(clubC(), "md")}<span>×</span>${crest(O, "md")}</div>
      <div class="plgrid">${S.players.map(p => plCard(p.pid, mine ? { a: "tpick", sel: UI.pick.includes(p.pid) } : {})).join("")}</div>
      ${mine ? `<div class="row"><button class="btn gold big" data-a="tconfirm" ${UI.pick.length === N ? "" : "disabled"}>Confirmar escalação (${UI.pick.length}/${N})</button><span class="small muted">Você pode se escalar.</span></div>` : `<p class="small muted">Enquanto isso, falem no chat: quem vocês querem em campo?</p>`}</div>`;
  }
  if (G.step === "vote") {
    const my = G.votes[MYPID];
    return `<div class="card col apanel">${head(`Jogo ${G.m + 1} · votação no vestiário`, "Vocês aprovam essa escalação?", G.dl)}
      <p class="small muted">${esc(cap.name)} escalou estes ${G.team.length}. A maioria precisa aprovar. ${G.rejects ? `Já foram <b>${G.rejects}</b> recusa${G.rejects > 1 ? "s" : ""} seguida${G.rejects > 1 ? "s" : ""}: na 5ª, os vendidos ganham.` : ""}</p>
      <div class="plgrid">${G.team.map(id => plCard(id)).join("")}</div>
      ${m ? `<div class="row vbtns"><button class="btn big vyes ${my === 1 ? "on" : ""}" data-a="vote" data-k="1">${ico("estrela")} Aprovar</button><button class="btn big vno ${my === 0 ? "on" : ""}" data-a="vote" data-k="0">${ic("x")} Recusar</button></div>` : ""}
      <div class="voted">${S.players.map(p => `<span class="${G.votes[p.pid] != null ? "ok" : ""}" style="--c:${p.color}"><i class="av">${AV(p)}</i>${esc(p.name)}</span>`).join("")}</div></div>`;
  }
  if (G.step === "play") {
    const inT = G.team.includes(MYPID), chose = G.cards[MYPID];
    return `<div class="card col apanel">${head(`Jogo ${G.m + 1} · contra o ${esc(O.n)}`, inT ? "Como você vai jogar?" : "Os escalados estão decidindo…", G.dl)}
      ${inT ? (chose ? `<div class="flash">Escolha feita. Agora é torcer (ou fingir que torce).</div>` : `<div class="cards2"><button class="pcard2 win" data-a="card" data-k="ganhar"><span>${ico("estadio")}</span><b>Jogar pra ganhar</b><small>Dar o sangue pelo ${esc(clubC().s)}</small></button>
        <button class="pcard2 lose" data-a="card" data-k="entregar" ${myRole() === "vendido" ? "" : "disabled"}><span>${maleta()}</span><b>Entregar o jogo</b><small>${myRole() === "vendido" ? "Ninguém vai saber que foi você" : "Só quem está vendido pode"}</small></button></div>`) : ""}
      <div class="plgrid">${G.team.map(id => plCard(id, { extra: G.cards[id] ? `<em class="okm">${ico("estrela")} decidiu</em>` : `<em class="wt">pensando…</em>` })).join("")}</div>
      ${S.players.length >= 7 && G.m === 3 ? `<p class="small">Neste jogo o time só perde com <b>2 entregas</b>.</p>` : ""}</div>`;
  }
  if (G.step === "match") return `<div class="card col apanel matchp" id="matchbox">${matchHTML()}</div>`;
  if (G.step === "meeting") {
    const R = G.res[G.res.length - 1], L = G.last;
    return `<div class="card col apanel">${head("Reunião no vestiário", R && R.lost ? "Perdemos. Quem entregou?" : "Vencemos. Mas dá pra confiar em todo mundo?", G.dl)}
      ${R ? `<div class="sumula"><div class="su-res ${R.lost ? "l" : "w"}">${crest(clubC(), "md")}<b class="num">${R.gf} × ${R.ga}</b>${crest(oppC(R.opp), "md")}</div><div class="su-sus">${R.ent ? `<b>${R.ent}</b> ${R.ent === 1 ? "entrega" : "entregas"} na escalação` : "Nenhuma entrega: todo mundo jogou pra ganhar"}</div>
        <div class="su-team"><span class="small muted">Em campo:</span>${R.team.map(id => tag(id)).join("")}</div></div>` : ""}
      ${L ? `<div class="votes"><span class="small muted">Como cada um votou na escalação de ${esc(pl(L.cap).name)}:</span><div class="vlist">${S.players.map(p => `<span class="${L.votes[p.pid] === 1 ? "y" : "n"}">${tag(p.pid)}<b>${L.votes[p.pid] === 1 ? "aprovou" : "recusou"}</b></span>`).join("")}</div></div>` : ""}
      <div class="row"><button class="btn gold big" data-a="ready" ${m && m.ready ? "disabled" : ""}>${m && m.ready ? "Esperando os outros…" : "Pronto pro próximo jogo"}</button><span class="small muted">${S.players.filter(p => p.ready).length} de ${S.players.length} prontos · próximo capitão: ${esc(pl(G.order[(G.cap) % G.order.length]).name)}</span></div></div>`;
  }
  if (G.step === "delacao") {
    const amBad = myRole() === "vendido";
    return `<div class="card col apanel">${head("O time foi campeão… será?", amBad ? "Última chance: delate o técnico" : "Os vendidos estão escolhendo quem delatar", G.dl)}
      <p>${amBad ? "Se vocês acertarem quem é o técnico, o título é anulado e a máfia vence. Combinem no chat (só um de vocês precisa apertar)." : "Se eles acertarem quem é o técnico, o título é anulado. Técnico: segura a emoção."}</p>
      ${amBad ? `<div class="plgrid">${S.players.filter(p => p.role !== "vendido").map(p => plCard(p.pid, { a: "delata" })).join("")}</div>` : ""}</div>`;
  }
  return "";
}
function minuteNow(M) { return Math.max(0, Math.min(90, Math.floor((now() - M.t - 1200) / 150))); }
function matchHTML() {
  const M = S.g.match; if (!M) return ""; const C = clubC(), O = oppC(M.opp), mn = minuteNow(M), done = mn >= 90;
  const evs = M.ev.filter(e => done || e.m <= mn); const sc = evs.length ? evs[evs.length - 1].sc : [0, 0];
  return `<div class="ahead"><span class="kick">Jogo ${M.m + 1} · ao vivo</span><span class="spacer"></span>${!done ? `<button class="btn sm ghost" data-a="skip">Pular ⏩</button>` : ""}</div>
    <div class="tvbar"><span class="live">${done ? "ENCERRADO" : "● AO VIVO"}</span><span>Campeonato da Resenha</span></div>
    <div class="sb" style="--ca:${C.a};--cd:${O.a}"><div class="st">${crest(C, "xl")}<b>${esc(C.n)}</b></div><div class="sc"><b class="num">${sc[0]}</b><span>:</span><b class="num">${sc[1]}</b><em class="num ${done ? "end" : ""}">${done ? "FIM" : mn + "'"}</em></div><div class="st">${crest(O, "xl")}<b>${esc(O.n)}</b></div></div>
    <div class="mbar"><i style="width:${Math.min(100, mn / 90 * 100)}%"></i></div>
    <div class="evs">${evs.slice().reverse().map(e => `<div class="ev ${e.sus ? "sus" : ""} s${e.s} ${!done && mn - e.m < 3 ? "nw" : ""}"><span class="num">${e.m}'</span><i>${e.sus ? "🚨" : e.k === "gol" ? "⚽" : "•"}</i><b>${esc(e.txt)}</b><small>${e.sus ? "LANCE SUSPEITO" : e.who ? "gol de " + esc(e.who) : ""}</small></div>`).join("") || `<div class="muted small">Bola rolando…</div>`}</div>
    ${done ? `<div class="mres ${M.lost ? "d" : "a"}">${M.lost ? `Derrota. ${M.ent} ${M.ent === 1 ? "entrega" : "entregas"} na escalação.` : M.ent ? `Vitória, apesar de ${M.ent} entrega${M.ent > 1 ? "s" : ""}!` : "Vitória limpa: ninguém entregou."}</div>` : ""}`;
}
let lastMin = -1;
function liveMatch() {
  if (!S || !S.g || S.g.step !== "match") { lastMin = -1; return; }
  const el = document.getElementById("matchbox"); if (!el || (HOLD.down && Date.now() - HOLD.at < 1500)) return; el.innerHTML = matchHTML();
  const M = S.g.match, mn = minuteNow(M);
  if (mn !== lastMin) {
    const nw = M.ev.filter(e => e.m > lastMin && e.m <= mn), C = clubC(), O = oppC(M.opp);
    if (nw.length <= 2) nw.forEach(e => { if (typeof tvLower === "function") tvLower({ k: e.k === "gol" ? "goal" : "", tag: e.sus ? "🚨" : "GOL", min: e.m + "'", txt: e.sus ? "Lance suspeito: " + e.txt : e.s ? "Gol do " + O.n : "Gol de " + e.who, sub: `${C.s} ${e.sc[0]} x ${e.sc[1]} ${O.s}`, c: e.sus ? "#ff3b4a" : e.s ? O.a : C.a }); if (e.k === "gol" && !e.s) { SFX.goal(); if (typeof tvReplay === "function") setTimeout(() => tvReplay({ right: true, c: C.a, c2: O.a, who: "Gol de " + e.who, sub: `${C.s} ${e.sc[0]} x ${e.sc[1]} ${O.s}` }), 700); } else if (e.sus) SFX.bad(); });
    if (lastMin < 0 && mn < 3) SFX.whistle(); if (mn >= 90 && lastMin < 90) { SFX.whistle(); if (!M.lost) confetti(60); }
    lastMin = mn;
  }
}
setInterval(liveMatch, 200);
function sidePanel() {
  const G = S.g;
  return `<div class="card col"><h3>O elenco</h3><div class="plist2">${S.players.map(p => `<div class="pl2 ${p.role ? "rk-" + p.role : ""}" style="--c:${p.color}"><i class="av">${AV(p)}</i><b>${esc(p.name)}</b>${G.capPid === p.pid ? `<i class="arm">C</i>` : ""}${p.pid === MYPID ? `<span class="pill you">você</span>` : ""}${p.role === "vendido" && p.pid !== MYPID ? `<span class="pill bad">vendido</span>` : ""}</div>`).join("")}</div>
    <span class="small muted">${nBad()} ${nBad() === 1 ? "vendido" : "vendidos"} no elenco${S.settings.tec ? " · 1 técnico" : ""}</span></div>`;
}
function logBox() { return `<div class="card col"><h3>Súmula</h3><div class="log">${S.log.slice(-12).reverse().map(l => `<div>${esc(l.txt)}</div>`).join("")}</div></div>`; }
function gameView() {
  const mob = isMobile(), host = isHost() ? `<div class="row"><button class="btn sm ghost" data-a="endgame">${UI.endAsk ? "Encerrar mesmo?" : "Encerrar temporada"}</button></div>` : "";
  const mini = S.g.step !== "role" && me() && me().role ? `<div class="minirole r-${me().role}" data-a="peek">${me().role === "vendido" ? maleta() : me().role === "tecnico" ? ico("olho") : crest(clubC(), "sm")}<span>${UI.peek ? ROLE[me().role].n : "Toque para ver seu papel"}</span></div>` : "";
  if (mob) {
    const tabs = `<nav class="bnav">${[["jogo", "Jogo", "estadio"], ["elenco", "Elenco", "grupo"], ["chat", "Resenha", "balao"]].map(([k, n, i]) => `<button class="${UI.tab === k ? "on" : ""}" data-a="tab" data-k="${k}">${ico(i)}<span>${n}</span></button>`).join("")}</nav>`;
    return tabs + seasonBar() + (UI.tab === "elenco" ? sidePanel() + logBox() + host : UI.tab === "chat" ? chatBox() : mini + mainPanel());
  }
  return seasonBar() + `<div class="side"><div class="col">${mini}${mainPanel()}</div><div class="col">${sidePanel()}${chatBox()}${logBox()}${host}</div></div>`;
}

/* ---------- fim ---------- */
function finalView() {
  const w = S.win, C = clubC(), bad = w.side === "vendidos", none = w.side === "ninguem";
  const head = bad ? `<div class="champtf">${trofeu3d({ html: maleta(), c: "#ff3b4a" })}</div><span class="kick">A máfia venceu</span><h1>Jogo comprado</h1>` : none ? `<span class="kick">Temporada encerrada</span><h1>Sem campeão</h1>` : `<div class="champtf">${trofeu3d({ img: crestImg(C), c: C.a })}</div><span class="kick">Campeão da temporada</span><h1>${esc(C.n)}</h1>`;
  return `<section class="champ2 ${bad ? "mafia" : ""}" style="--c:${bad ? "#ff3b4a" : C.a}">${head}<p>${esc(w.reason)}</p></section>
  <div class="card col"><h3>Quem era quem</h3><div class="reveal">${w.rank.map(r => { const p = pl(r.pid); return `<div class="rv r-${r.role} ${r.won ? "won" : ""}" style="--c:${p.color}"><span class="plk">${AV(p)}</span><b>${esc(p.name)}</b><em>${ROLE[r.role] ? ROLE[r.role].n : ""}</em>${r.won ? `<small>venceu</small>` : ""}</div>`; }).join("")}</div></div>
  ${S.g ? `<div class="card col"><h3>A temporada</h3><div class="seasonres">${S.g.res.map(R => `<div class="sr ${R.lost ? "l" : "w"}"><span>Jogo ${R.m + 1}</span>${crest(oppC(R.opp), "sm")}<b class="num">${R.gf} × ${R.ga}</b><small>${R.ent ? R.ent + " entrega" + (R.ent > 1 ? "s" : "") : "limpo"}</small><div class="sr-t">${R.team.map(id => `<i class="av" title="${esc(pl(id).name)}">${AV(pl(id))}</i>`).join("")}</div></div>`).join("")}</div></div>` : ""}
  ${endBar()}`;
}

/* ---------- regras ---------- */
function rulesModal() {
  return `<div class="modal" data-a="rulesclose"><div class="mbox rules" data-stop="1"><button class="btn sm ghost mx" data-a="rulesclose">${ic("x")}</button><span class="kick">Regras</span><h2>Jogo Comprado</h2>
    <p>De 4 a 10 jogadores, todos no mesmo time. No começo cada um recebe um papel em segredo: a maioria é <b>honesta</b>, mas alguns estão <b>vendidos</b> para a máfia das apostas (1 vendido com 4 jogadores, 2 com 5 ou 6, 3 com 7 a 9, 4 com 10). Os vendidos sabem quem são os comparsas.</p>
    <h4>O jogo</h4><p>A temporada tem até 5 jogos. Em cada um, o <b>capitão</b> da vez (roda entre todos) escala alguns jogadores. Todo mundo vota para aprovar ou recusar a escalação, e os votos ficam à mostra. Se a maioria recusar, o próximo capitão escala. Com <b>5 recusas seguidas</b>, o vestiário racha e os vendidos ganham.</p>
    <h4>Ganhar ou entregar</h4><p>Com a escalação aprovada, cada escalado escolhe em segredo: <b>jogar pra ganhar</b> ou <b>entregar o jogo</b> (só os vendidos podem entregar). Uma entrega basta para perder, e ninguém sabe de quem foi: só aparece quantas entregas houve. Com 7 jogadores ou mais, o 4º jogo só é perdido com 2 entregas.</p>
    <h4>Reunião no vestiário</h4><p>Depois de cada jogo vem a súmula, quem estava em campo e como cada um votou. É hora de discutir no chat e desconfiar.</p>
    <h4>Como vencer</h4><p>O time é campeão com <b>3 vitórias</b>. Os vendidos vencem com <b>3 derrotas</b> ou com 5 recusas seguidas.</p>
    <h4>Técnico e delação</h4><p>Com a opção ligada, um jogador honesto é o <b>técnico</b> e sabe quem são os vendidos. Se o time for campeão, os vendidos têm uma última chance: apontar quem é o técnico. Se acertarem, o título é anulado e a máfia vence.</p></div></div>`;
}
