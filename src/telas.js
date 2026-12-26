/* ================= Jogo Comprado: telas ================= */
const ROLE = { time: { n: "Ficha limpa", c: "#2fd16a" }, vendido: { n: "Vendido", c: "#ff3b4a" }, olheiro: { n: "Olheiro", c: "#3fa9f5" }, tecnico: { n: "Técnico", c: "#f7c948" } };
const POSV = [
  { k: "GOL", n: "Goleiro", s: "g", x: 50, y: 90, num: 1 }, { k: "LD", n: "Lateral-direito", s: "d", x: 84, y: 70, num: 2 }, { k: "ZAG", n: "Zagueiro", s: "d", x: 62, y: 76, num: 3 },
  { k: "ZAG", n: "Zagueiro", s: "d", x: 38, y: 76, num: 4 }, { k: "LE", n: "Lateral-esquerdo", s: "d", x: 16, y: 70, num: 6 }, { k: "VOL", n: "Volante", s: "m", x: 50, y: 58, num: 5 },
  { k: "MEI", n: "Meia", s: "m", x: 72, y: 46, num: 8 }, { k: "MEI", n: "Meia", s: "m", x: 28, y: 46, num: 10 }, { k: "PD", n: "Ponta-direita", s: "a", x: 82, y: 22, num: 7 },
  { k: "CA", n: "Centroavante", s: "a", x: 50, y: 14, num: 9 }, { k: "PE", n: "Ponta-esquerda", s: "a", x: 18, y: 22, num: 11 }];
const SETORV = { g: "Goleiro", d: "Defesa", m: "Meio-campo", a: "Ataque" };
const FUNV = {
  g: { k: "par", n: "Paredão", ic: "🧤", d: "Se você for titular, ative antes do jogo: a primeira entrega daquele jogo é anulada." },
  d: { k: "mar", n: "Marcação", ic: "🛡️", d: "Na reunião, escolha alguém que jogou o último jogo: você vê em segredo se ele jogou pra ganhar ou entregou." },
  m: { k: "lei", n: "Leitura de jogo", ic: "🔎", d: "Na reunião, escolha duas pessoas: você descobre em segredo se tem pelo menos um vendido entre elas." },
  a: { k: "pen", n: "Pênalti decisivo", ic: "⚡", d: "Se você for titular, ative antes do jogo: se o time perder por uma entrega só, você cobra um pênalti (50%) pra virar." }
};
function clubC() { return CLUBES[(S && S.settings.club) || 0] || CLUBES[0]; }
function oppC(i) { return CLUBES[i] || CLUBES[1]; }
function crestImg(C) { return `https://tmssl.akamaized.net/images/wappen/head/${C.id}.png`; }
function myRole() { const m = me(); return m && m.role; }
function tecP() { return S && S.players.find(p => p.role === "tecnico"); }
function amTec() { const t = tecP(); return !!t && t.pid === MYPID; }
function fieldP() { return S.players.filter(p => p.role !== "tecnico"); }
function nField() { return Math.min(10, Math.max(3, (S.g ? fieldP().length : S.players.length - 1))); }
function sizes() { return ({ 3: [2, 2, 2, 2, 2], 4: [2, 3, 2, 3, 3], 5: [2, 3, 2, 3, 3], 6: [2, 3, 4, 3, 4], 7: [2, 3, 3, 4, 4], 8: [3, 4, 4, 5, 5], 9: [3, 4, 4, 5, 5], 10: [3, 4, 5, 5, 6] })[nField()]; }
function nBad() { const n = Math.min(15, Math.max(3, S.g ? fieldP().length : S.players.length - 1)); return ({ 3: 1, 4: 1, 5: 2, 6: 2, 7: 3, 8: 3, 9: 3, 10: 4, 11: 4 })[n] || 5; }
function posOf(p) { return p && p.pos != null ? POSV[p.pos] : null; }
function funOf(p) { const q = posOf(p); return q && S.settings.fun ? FUNV[q.s] : null; }
function teamKit() { const C = clubC(), i = AVKITS.findIndex(k => k[4] === C.n); return i >= 0 ? i : ["p", C.a, C.b, "", C.n, { co: C.b }]; }
function maleta(cls) { return `<svg class="maleta ${cls || ""}" viewBox="0 0 64 56" aria-hidden="true"><rect x="22" y="2" width="20" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="4"/><rect x="3" y="10" width="58" height="42" rx="7" fill="currentColor"/><rect x="3" y="24" width="58" height="5" fill="rgba(0,0,0,.28)"/><rect x="27" y="20" width="10" height="13" rx="2" fill="#f7c948"/><text x="32" y="47" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="13" fill="rgba(0,0,0,.45)">R$</text></svg>`; }
function apito() { return `<svg class="apito" viewBox="0 0 64 48" aria-hidden="true"><path d="M8 20 h26 a14 14 0 1 1 -2 18 L16 38 a8 8 0 0 1 -8 -8 z" fill="currentColor"/><circle cx="44" cy="29" r="6" fill="rgba(0,0,0,.3)"/><path d="M8 20 l-4 -8 h14 l4 8" fill="currentColor" opacity=".7"/></svg>`; }

/* ---------- início ---------- */
function inviteView() {
  return `<section class="invwrap"><div class="card col play invcard" id="jogar"><span class="kick">Você foi convidado</span><h2>Sala <b class="num">${codeTxt(UI.invite)}</b></h2><label class="f" for="nm">Seu nome<input type="text" id="nm" maxlength="16" value="${esc(UI.name)}" placeholder="Ex.: Igão" autocomplete="off" enterkeyhint="go"></label><div class="f">Sua camisa${kitPicker(store("jc_av"), UI.name)}</div><input type="hidden" id="code" value="${esc(UI.invite)}"><button class="btn gold big" data-a="join">Entrar na sala</button><div class="err">${esc(UI.err)}</div><button class="btn sm ghost" data-a="noinv">Ver o jogo ou criar outra sala</button></div></section>`;
}
function heroArt() {
  const H = [["Ana", 0, 9], ["Beto", 3, 11], ["Caio", 7, 5], ["Duda", 2, 1], ["Edu", 19, 10]];
  return `<div class="vest" aria-hidden="true"><div class="v-wall"></div><div class="v-lamp l1"></div><div class="v-lamp l2"></div><div class="v-rail"></div>
    ${H.map(([n, k, num], i) => `<div class="v-hang h${i} ${i === 2 ? "sus" : ""}"><span class="v-hk"></span>${kitSVG(k, String(num), { back: 1, name: n })}<span class="v-nm">${n}</span></div>`).join("")}
    <div class="v-env"></div><div class="v-stamp">VENDIDO?</div><div class="v-bench"></div><span class="v-prop b1">⚽</span><span class="v-prop b2">👟</span><span class="v-prop b3">🧴</span>
    <div class="v-bug"><span>${esc(CLUBES[2].s)}</span><b>0 × 1</b><i>LANCE SUSPEITO</i></div></div>`;
}
// cartão de criar/entrar na sala, usado pela página inicial
function playCard() {
  return `<div class="card col play" id="jogar">
    <div class="row"><span class="pi">${ico("grupo")}</span><div><h3>Jogar online</h3><span class="muted small">Crie uma sala e mande o link. De 4 a 16 pessoas, cada uma no seu celular.</span></div></div>
    <label class="f" for="nm">Seu nome<input type="text" id="nm" maxlength="16" value="${esc(UI.name)}" placeholder="Ex.: Igão" autocomplete="off"></label>
    <div class="f">Sua camisa${kitPicker(store("jc_av"), UI.name)}</div>
    ${window.CG_SERVER ? `<div class="row"><button class="btn gold big" data-a="create">Criar sala</button><span class="muted small">ou</span><input type="${UI.streamer ? "password" : "text"}" id="code" maxlength="4" placeholder="Código" value="${esc(UI.invite)}" style="max-width:130px;text-transform:uppercase" autocomplete="off"><button class="btn big" data-a="join">Entrar</button></div>
    ${rooms().length ? `<div class="row"><span class="small muted">Voltar para:</span>${rooms().slice(0, 3).map(r => `<button class="btn sm" data-a="rejoin" data-k="${esc(r.code)}">Sala ${codeTxt(r.code)}</button>`).join("")}</div>` : ""}`
    : `<div class="warn">O servidor das salas ainda não foi configurado nesta versão (arquivo <b>config.js</b>).</div>`}
    <div class="err">${esc(UI.err)}</div></div>`;
}
function homeView() {
  if (UI.invite && !NET.code) return inviteView();
  const H = [["Ana", 0, 9], ["Beto", 3, 11], ["Caio", 7, 5], ["Duda", 2, 1], ["Edu", 19, 10]];
  return `<section class="hm hm-jc"><header><span>Dossiê 07/26</span><span>Confidencial</span></header>
    <div class="rel"><div class="hlogo">${MARCA}</div><h1>Tem gente vendida no seu time</h1>
      <p>Todo mundo joga no mesmo time, mas alguns foram comprados pela <mark tabindex="0">máfia das apostas</mark>. O técnico escala, o vestiário aprova e os titulares decidem em segredo: jogar pra ganhar ou <mark tabindex="0">entregar o jogo</mark>.</p>
      <p>Descubra quem está vendido antes de a temporada acabar.</p></div>
    <div class="susp" aria-hidden="true">${H.map(([n, k, num], i) => `<figure class="f${i}">${kitSVG(k, String(num), { back: 1, name: n })}<figcaption>${n}</figcaption></figure>`).join("")}<svg class="circ" viewBox="0 0 120 150"><path d="M64 6C22 2 6 40 8 82s26 66 58 62 50-40 46-80S92 8 50 12" pathLength="1"/></svg><b class="stp">Vendido?</b></div>
    <div class="anexo">${playCard()}<div class="row hbt"><button class="btn" data-a="rules">Como funciona</button></div></div>
    <div class="autos"><h2>Como acontece</h2><ol>${[["O técnico escala", "Ele escolhe quem da turma é titular. O resto dos 11 é do clube."], ["O vestiário vota", "O voto fica à mostra. Cinco vetos seguidos e o elenco racha."], ["Ganhar ou entregar", "Cada titular decide em segredo. Uma entrega basta para perder, e o lance suspeito só revela o setor."], ["Delação e CPI", "Se o time for campeão, os vendidos tentam adivinhar o olheiro. Se a máfia vencer, o técnico abre a CPI."]].map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol></div></section>`;
}

/* ---------- sala ---------- */
function lobbyView() {
  const st = S.settings, h = isHost(), dis = !h, n = S.players.length, C = clubC();
  const NB = { 3: 1, 4: 1, 5: 2, 6: 2, 7: 3, 8: 3, 9: 3 };
  return `<section class="banner"><div><span class="kick">Sala de espera</span><h2>Sala ${codeTxt(S.code)}</h2><p>Manda o link pros amigos: quem abrir entra direto na sala.</p></div><div class="row bx"><button class="btn sm gold icb" data-a="copy">${ic("link")} ${isMobile() ? "Enviar link" : "Copiar link"}</button><button class="btn sm icb" data-a="qr">${ic("qr")} QR code</button></div></section>
  <div class="side"><div class="col">
    <div class="card col"><div class="row"><h3>O time da turma</h3><span class="spacer"></span><span class="clubpick">${crest(C, "md")}<b>${esc(C.n)}</b></span></div>
      <span class="small muted">${h ? "Escolha o clube que vocês vão defender (e que alguém vai trair)." : "O anfitrião escolhe o clube."}</span>
      <div class="clubs">${CLUBES.map((c, i) => `<button class="clb ${st.club === i ? "on" : ""}" data-a="set" data-k="club" data-v="${i}" ${dis ? "disabled" : ""} title="${esc(c.n)}">${crest(c, "sm")}<span>${esc(c.s)}</span></button>`).join("")}</div></div>
    <div class="card col"><h3>Regras da sala</h3>
      <label class="f">Olheiro e delação${seg("olh", st.olh, [[1, "Com olheiro"], [0, "Sem olheiro"]], dis)}<small class="muted">Um jogador honesto é o olheiro e sabe quem são os vendidos. Se o time for campeão, os vendidos ainda podem tentar adivinhar quem é ele e roubar o título.</small></label>
      <label class="f">Funções das posições${seg("fun", st.fun, [[1, "Com funções"], [0, "Sem funções"]], dis)}<small class="muted">Cada setor tem um poder pra usar uma vez: 🧤 Paredão, 🛡️ Marcação, 🔎 Leitura de jogo e ⚡ Pênalti decisivo.</small></label>
      <label class="f">CPI das apostas${seg("cpi", st.cpi, [[1, "Com CPI"], [0, "Sem CPI"]], dis)}<small class="muted">Se a máfia vencer, o técnico tem uma última chance: apontar todos os vendidos. Se acertar, o time vira o placar.</small></label>
      <label class="f">Manchete do jornal${seg("man", st.man, [[1, "Com manchete"], [0, "Sem manchete"]], dis)}<small class="muted">Depois de cada jogo sai uma notícia dizendo se tem vendido entre duas pessoas. Mas os vendidos podem plantar até 2 mentiras na temporada.</small></label>
      <div class="grid2"><label class="f">Tempo para escalar${seg("tPick", st.tPick, [[60, "60 s"], [90, "90 s"], [120, "2 min"]], dis)}</label><label class="f">Reunião no vestiário${seg("meet", st.meet, [[45, "45 s"], [60, "60 s"], [90, "90 s"]], dis)}</label></div>
      <div class="lineups">${[4, 5, 6, 7, 8, 9, 10].map(k => `<span class="${Math.min(10, Math.max(4, n)) === k ? "on" : ""}"><b>${k}</b> jogadores · técnico + ${k - 1} em campo · ${NB[k - 1]} ${NB[k - 1] === 1 ? "vendido" : "vendidos"}</span>`).join("")}</div>
    </div>
  </div><div class="col">
    <div class="card col"><div class="row"><h3>Na sala</h3><span class="spacer"></span><span class="pill">${n}/16</span></div>
      <div class="people">${S.players.map(p => `<div class="person" style="--c:${p.color}"><i class="av">${AV(p)}</i><b>${esc(p.name)}</b>${p.pid === S.hostPid ? `<span class="pill">anfitrião</span>` : ""}${p.pid === MYPID ? `<span class="pill you">você</span>` : h && p.pid !== MYPID ? `<button class="btn sm ghost" data-a="kick" data-k="${p.pid}">${ic("x")}</button>` : ""}</div>`).join("")}</div>
      ${me() ? `<div class="row"><input type="text" id="rn" maxlength="16" value="${esc(me().name)}" style="flex:1"><button class="btn sm" data-a="rename">Trocar nome</button></div>` : ""}
      ${h ? `<button class="btn gold big" data-a="start" ${n >= 4 ? "" : "disabled"}>${n >= 4 ? "Começar a temporada" : `Precisa de pelo menos 4 jogadores (faltam ${4 - n})`}</button>` : `<div class="flash small">Esperando o anfitrião começar.</div>`}
      ${dicaBox()}</div>
    ${chatBox()}
  </div></div>`;
}

/* ---------- campinho com os 11 ---------- */
// mode: "pick" (técnico escolhe), "show" (titulares + clube)
function pitchHTML(team, mode, sel) {
  const G = S.g, tk = teamKit(), inTeam = id => team.includes(id), picked = sel || [];
  const humans = {}; fieldP().forEach(p => { if (p.pos != null) (humans[p.pos] = humans[p.pos] || []).push(p); });
  const tok = (p, i) => {
    const q0 = POSV[i], H = humans[i] || [];
    if (mode === "pick" && H.length > 1) return H.map((h, k) => one(h, Object.assign({}, q0, { x: q0.x + (k - (H.length - 1) / 2) * 13 }), true)).join("");
    const h = mode === "pick" ? H[0] : H.find(x => inTeam(x.pid));
    return one(h, q0, false, i);
  };
  const one = (h, q, dup, i) => {
    if (h && (mode === "pick" || inTeam(h.pid))) {
      const on = mode === "pick" ? picked.includes(h.pid) : true, mine = h.pid === MYPID;
      return `<button class="ptk hum ${on ? "on" : "off"} ${mine ? "me" : ""} ${h.role === "vendido" && h.pid !== MYPID ? "bad" : ""}" style="left:${q.x}%;top:${q.y}%;--c:${h.color}" ${mode === "pick" ? `data-a="tpick" data-k="${h.pid}"` : "disabled"}><span class="p11k">${AV(h)}</span><b class="hn">${esc(h.name)}</b><em>${q.k}</em></button>`;
    }
    return `<span class="ptk bot" style="left:${q.x}%;top:${q.y}%"><span class="p11k">${kitSVG(tk, String(q.num))}</span><b>${esc(G.bots[i] || "")}</b><em>${q.k}</em></span>`;
  };
  return `<div class="pitch11"><div class="p-lines"><i class="p-box t"></i><i class="p-box b"></i><i class="p-mid"></i><i class="p-circ"></i></div>${POSV.map(tok).join("")}</div>`;
}
function benchHTML(team) {
  const B = fieldP().filter(p => !team.includes(p.pid)); if (!B.length) return "";
  return `<div class="bench"><span class="small muted">No banco:</span>${B.map(p => tag(p.pid, `<em class="bpos">${posOf(p) ? posOf(p).k : ""}</em>`)).join("")}</div>`;
}

/* ---------- jogo ---------- */
function seasonBar() {
  const G = S.g, C = clubC(), sz = sizes(), T = tecP();
  const slots = [0, 1, 2, 3, 4].map(i => { const r = G.res[i], cur = i === G.m && !r, O = oppC(G.opps[i % G.opps.length]);
    return `<div class="slot ${r ? (r.lost ? "l" : "w") : cur ? "cur" : ""}"><span class="sl-n">Jogo ${i + 1}</span>${crest(O, "sm")}${r ? `<b class="num">${r.gf} × ${r.ga}</b><em>${r.lost ? "DERROTA" : "VITÓRIA"}</em>` : `<b class="num">${sz[i]}</b><em>${nField() >= 7 && i === 3 ? "titulares · 2 entregas" : "titulares"}</em>`}</div>`; }).join("");
  const W = G.res.filter(r => !r.lost).length, L = G.res.filter(r => r.lost).length;
  return `<section class="season"><div class="ss-club">${crest(C, "lg")}<div><span class="kick">Temporada</span><b>${esc(C.n)}</b><small>${W} ${W === 1 ? "vitória" : "vitórias"} · ${L} ${L === 1 ? "derrota" : "derrotas"}${T ? ` · técnico: ${esc(T.name)}` : ""}</small></div></div>
    <div class="slots">${slots}</div><div class="rej" title="Escalações vetadas seguidas"><span>Vetos</span>${[0, 1, 2, 3, 4].map(i => `<i class="${i < G.rejects ? "on" : ""}"></i>`).join("")}</div></section>`;
}
function roleCard() {
  const m = me(); if (!m || !m.role) return "";
  const r = m.role, C = clubC(), q = posOf(m), f = funOf(m), others = S.players.filter(p => p.pid !== MYPID && p.role === "vendido");
  const T = { vendido: ["Comprado", "Faça o " + esc(C.n) + " perder 3 jogos sem ser descoberto. Quando for titular, uma entrega basta.", "VENDIDO"], olheiro: ["Olheiro", "Você sabe quem foi comprado, mas não pode se entregar: se o time for campeão, os vendidos tentam te delatar.", "SIGILOSO"], time: ["Ficha limpa", "Você joga pra ganhar. Ajude o " + esc(C.n) + " a vencer 3 jogos e descubra quem está vendido.", "APROVADO"], tecnico: ["Técnico", "Você escala os titulares de cada jogo. Ninguém comprou você, mas você não sabe quem foi comprado. Se a máfia vencer, você comanda a CPI.", "OFICIAL"] }[r];
  const photo = r === "tecnico" ? `<span class="ds-apito">${apito()}</span>` : kitSVG(kitIdx(m.av, m.name), String(kitNum(m.av) || (q ? q.num : "")));
  const crew = r === "vendido" ? (others.length ? `<div class="ds-crew"><span>Seus comparsas:</span>${others.map(p => tag(p.pid)).join("")}</div>` : `<div class="ds-crew"><span>Você está sozinho nessa.</span></div>`) : r === "olheiro" ? `<div class="ds-crew"><span>Os vendidos são:</span>${others.map(p => tag(p.pid)).join("")}</div>` : "";
  return `<div class="dossie r-${r} ${UI.hideRole ? "hid" : ""}" data-a="hiderole"><span class="ds-clip"></span>
    <div class="ds-ph">${photo}</div><div class="ds-head"><span class="ds-lnk">ARQUIVO Nº ${String(1000 + (m.name.length * 137) % 9000).padStart(4, "0")} · ${esc(C.s)}</span><span class="ds-lnk">RESULTADO DO SORTEIO:</span><h3>${T[0]}</h3><span class="ds-lnk">${q ? `Posição: ${q.n.toUpperCase()} · ${SETORV[q.s]}` : "À beira do campo"}</span></div>
    <span class="ds-stamp">${T[2]}</span><p>${T[1]}</p>${crew}
    ${f ? `<div class="ds-fun"><b>${f.ic} Sua função: ${f.n}</b><small>${f.d}</small></div>` : ""}
    <em class="ds-hide">toque para ${UI.hideRole ? "mostrar" : "esconder"}</em></div>`;
}
function plCard(pid, o) {
  o = o || {}; const p = pl(pid), q = posOf(p);
  return `<button class="plc ${o.sel ? "sel" : ""} ${o.dim ? "dim" : ""} ${p.role ? "rk-" + p.role : ""}" ${o.a ? `data-a="${o.a}" data-k="${pid}"` : "disabled"} style="--c:${p.color}"><span class="plk">${AV(p)}</span><b>${esc(p.name)}</b>${q ? `<span class="ppos">${q.k}</span>` : ""}${o.extra || ""}${p.role === "vendido" && pid !== MYPID ? `<em class="mk">vendido</em>` : ""}${!online(pid) ? `<small>offline</small>` : ""}</button>`;
}
function powerBox(where) {
  const m = me(); if (!m || !S.settings.fun || m.role === "tecnico" || m.pos == null) return "";
  const f = funOf(m), G = S.g; if (!f) return "";
  if (where === "play" && ((f.k !== "par" && f.k !== "pen") || !G.team.includes(MYPID))) return "";
  if (where === "meet" && f.k !== "mar" && f.k !== "lei") return "";
  if (m.used) return `<div class="pwbox used"><b>${f.ic} ${f.n}</b><small>Você já usou a sua função nesta temporada.</small></div>`;
  if (where === "play") {
    if ((f.k !== "par" && f.k !== "pen") || !G.team.includes(MYPID)) return "";
    if (G.pw && G.pw[f.k] === MYPID) return `<div class="pwbox on"><b>${f.ic} ${f.n} ativado</b><small>Ninguém fica sabendo até o fim do jogo.</small></div>`;
    return `<div class="pwbox"><b>${f.ic} ${f.n}</b><small>${f.d}</small><button class="btn sm gold" data-a="power" data-k="${f.k}">Ativar ${f.n.toLowerCase()}</button></div>`;
  }
  if (where === "meet") {
    const R = G.res[G.res.length - 1];
    if (f.k === "mar") { const c = R ? R.team.filter(id => id !== MYPID) : []; if (!c.length) return ""; return `<div class="pwbox"><b>${f.ic} ${f.n}</b><small>${f.d}</small><div class="pwpick">${c.map(id => plCard(id, { a: "pmar" })).join("")}</div></div>`; }
    if (f.k === "lei") { UI.lei = (UI.lei || []).filter(id => S.players.some(p => p.pid === id)); const c = fieldP().filter(p => p.pid !== MYPID); return `<div class="pwbox"><b>${f.ic} ${f.n}</b><small>${f.d}</small><div class="pwpick">${c.map(p => plCard(p.pid, { a: "plei", sel: UI.lei.includes(p.pid) })).join("")}</div><button class="btn sm gold" data-a="pleigo" ${UI.lei.length === 2 ? "" : "disabled"}>Ler o jogo (${UI.lei.length}/2)</button></div>`; }
  }
  return "";
}
function intelBox() {
  const m = me(); if (!m || !m.intel || !m.intel.length) return "";
  return `<div class="intel"><b>🔒 Só você sabe</b>${m.intel.map(x => x.k === "mar" ? `<div>🛡️ Marcação: <b>${esc(pl(x.pid).name)}</b> ${x.v === "entregar" ? `<span class="bad">ENTREGOU</span>` : `<span class="good">jogou pra ganhar</span>`} no jogo ${x.m + 1}.</div>` : `<div>🔎 Leitura de jogo: entre <b>${esc(pl(x.ids[0]).name)}</b> e <b>${esc(pl(x.ids[1]).name)}</b> ${x.v ? `<span class="bad">tem pelo menos um vendido</span>` : `<span class="good">ninguém está vendido</span>`}.</div>`).join("")}<small class="muted">Você pode contar no chat, ou mentir.</small></div>`;
}
/* manchete do jornal: a última em destaque e as anteriores em lista; os vendidos veem quais são falsas */
function headSay(h) { const [a, b] = h.ids.map(id => `<b>${esc(pl(id).name)}</b>`); return h.say ? `Tem vendido entre ${a} e ${b}` : `${a} e ${b} estão limpos`; }
function newsBox(small) {
  const H = (S.g && S.g.heads) || []; if (!H.length) return "";
  const L = H[H.length - 1], lie = h => h.lie ? ` <em class="jnl-f">falsa</em>` : "", old = H.slice(0, -1).reverse();
  if (small) return `<details class="jnl-mini"><summary>📰 Manchetes até agora (${H.length})</summary>${H.map(h => `<div>Jogo ${h.m + 1}: ${headSay(h)}${lie(h)}</div>`).join("")}</details>`;
  return `<div class="jnl"><div class="jnl-top"><span>Diário do Vestiário</span><span>Edição do jogo ${L.m + 1}</span></div><h3>${headSay(L)}${lie(L)}</h3><small>Pode ser verdade. Ou pode ter sido plantada pelos vendidos.</small>${old.length ? `<div class="jnl-old">${old.map(h => `<div>Jogo ${h.m + 1}: ${headSay(h)}${lie(h)}</div>`).join("")}</div>` : ""}</div>`;
}
function newsPanel(head) {
  const G = S.g, W = G.nw || { sug: {} }, m = me(), sent = W.sug[MYPID], bad = myRole() === "vendido", left = 2 - (G.heads || []).filter(h => h.lie).length;
  const c = fieldP().filter(p => p.pid !== MYPID); UI.news = (UI.news || []).filter(id => c.some(p => p.pid === id)); const ok = UI.news.length === 2;
  const why = !bad ? "Só quem está vendido pode" : W.lie ? "Um comparsa já plantou nesta edição" : left <= 0 ? "Vocês já usaram as 2 mentiras" : `A notícia sai ao contrário. Restam ${left}`;
  return `<div class="card col apanel">${head("Fechamento do jornal", "Quem o jornal deve investigar?", G.dl)}
    <p class="small">Escolha <b>duas pessoas</b>. O jornal sorteia a sugestão de alguém e publica se tem vendido entre elas. Ninguém vê o que você enviou.</p>
    ${!m ? "" : sent ? `<div class="flash">Enviado. Esperando o resto do elenco.</div>` : `<div class="plgrid">${c.map(p => plCard(p.pid, { a: "npick", sel: UI.news.includes(p.pid) })).join("")}</div>
    <div class="jnl-send"><button class="btn gold big" data-a="nsend" data-k="0" ${ok ? "" : "disabled"}>Enviar sugestão (${UI.news.length}/2)</button><button class="btn jnl-lie" data-a="nsend" data-k="1" ${ok && bad && !W.lie && left > 0 ? "" : "disabled"}><b>Enviar e plantar mentira</b><small>${why}</small></button></div>`}
    <span class="small muted">${Object.keys(W.sug).length} de ${S.players.length} enviaram</span></div>`;
}
function mainPanel() {
  const G = S.g, m = me(), T = tecP(), N = sizes()[G.m], O = oppC(G.opps[G.m % G.opps.length]);
  const head = (k, h, dl) => `<div class="ahead"><span class="kick">${k}</span><span class="spacer"></span>${dlEl(dl)}</div><h2 class="aph">${h}</h2>`;
  const nf = fieldP().length;
  if (G.step === "role") return `<div class="card col apanel">${head("Antes do primeiro jogo", "Confira o seu papel", G.dl)}${roleCard()}<div class="row"><button class="btn gold big" data-a="ready" ${m && m.ready ? "disabled" : ""}>${m && m.ready ? "Esperando os outros…" : "Entendi, bora"}</button><span class="small muted">${S.players.filter(p => p.ready).length} de ${S.players.length} prontos</span></div></div>`;
  if (G.step === "pick") {
    const mine = amTec(); UI.pick = (UI.pick || []).filter(id => fieldP().some(p => p.pid === id)).slice(0, N);
    return `<div class="card col apanel">${head(`Jogo ${G.m + 1} · contra o ${esc(O.n)}`, mine ? `Escale ${N} titulares da galera` : `${esc(T ? T.name : "O técnico")} está escalando ${N} titulares`, G.dl)}
      ${newsBox(1)}<div class="vs">${crest(clubC(), "md")}<span>×</span>${crest(O, "md")}</div>
      ${pitchHTML(mine ? UI.pick : [], "pick", mine ? UI.pick : [])}
      ${mine ? `<div class="row"><button class="btn gold big" data-a="tconfirm" ${UI.pick.length === N ? "" : "disabled"}>Confirmar escalação (${UI.pick.length}/${N})</button><span class="small muted">Toque nos jogadores da galera. As outras vagas ficam com os jogadores do clube.</span></div>` : `<p class="small muted">Cada um joga na sua posição. Falem no chat: quem vocês querem em campo?</p>`}</div>`;
  }
  if (G.step === "vote") {
    const my = G.votes[MYPID], voters = fieldP();
    return `<div class="card col apanel">${head(`Jogo ${G.m + 1} · votação no vestiário`, "Vocês aprovam essa escalação?", G.dl)}
      <p class="small muted">${esc(T ? T.name : "O técnico")} escalou ${G.team.length} titulares da galera. A maioria do elenco precisa aprovar. ${G.rejects ? `Já foram <b>${G.rejects}</b> veto${G.rejects > 1 ? "s" : ""} seguido${G.rejects > 1 ? "s" : ""}: no 5º, os vendidos ganham.` : ""}</p>
      ${newsBox(1)}${pitchHTML(G.team, "show")}${benchHTML(G.team)}
      ${m && m.role !== "tecnico" ? `<div class="vbtn2"><button class="vy ${my === 1 ? "on" : ""}" data-a="vote" data-k="1">👍 Aprovar</button><button class="vn ${my === 0 ? "on" : ""}" data-a="vote" data-k="0">✋ Vetar</button></div>` : `<div class="flash small">O vestiário está votando a sua escalação.</div>`}
      <div class="voted">${voters.map(p => `<span class="${G.votes[p.pid] != null ? "ok" : ""}" style="--c:${p.color}"><i class="av">${AV(p)}</i>${esc(p.name)}</span>`).join("")}</div></div>`;
  }
  if (G.step === "play") {
    const inT = G.team.includes(MYPID), chose = G.cards[MYPID];
    return `<div class="card col apanel">${head(`Jogo ${G.m + 1} · contra o ${esc(O.n)}`, inT ? "Como você vai jogar?" : "Os titulares estão decidindo…", G.dl)}
      ${inT ? (chose ? `<div class="flash">Escolha feita. Agora é torcer (ou fingir que torce).</div>` : `<div class="cards2"><button class="pcard2 win" data-a="card" data-k="ganhar"><span>${ico("estadio")}</span><b>Jogar pra ganhar</b><small>Dar o sangue pelo ${esc(clubC().s)}</small></button>
        <button class="pcard2 lose" data-a="card" data-k="entregar" ${myRole() === "vendido" ? "" : "disabled"}><span>${maleta()}</span><b>Entregar o jogo</b><small>${myRole() === "vendido" ? "O lance suspeito só mostra o setor" : "Só quem está vendido pode"}</small></button></div>`) : ""}
      ${powerBox("play")}
      <div class="plgrid">${G.team.map(id => plCard(id, { extra: G.cards[id] ? `<em class="okm">${ico("estrela")} decidiu</em>` : `<em class="wt">pensando…</em>` })).join("")}</div>
      ${nField() >= 7 && G.m === 3 ? `<p class="small">Neste jogo o time só perde com <b>2 entregas</b>.</p>` : ""}</div>`;
  }
  if (G.step === "match") return `<div class="card col apanel matchp" id="matchbox">${matchHTML()}</div>`;
  if (G.step === "news") return newsPanel(head);
  if (G.step === "meeting") {
    const R = G.res[G.res.length - 1], L = G.last;
    return `<div class="card col apanel">${head("Reunião no vestiário", R && R.lost ? "Perdemos. Quem entregou?" : "Vencemos. Mas dá pra confiar em todo mundo?", G.dl)}
      ${newsBox()}
      ${R ? `<div class="sumula"><div class="tvres ${R.lost ? "l" : "w"}"><span>${esc(clubC().s)}</span><b class="num">${R.gf} × ${R.ga}</b><span class="o">${esc(oppC(R.opp).s)}</span><i>${R.lost ? "DERROTA" : "VITÓRIA"}</i></div>
        <div class="su-sus">${R.ent ? `🚨 <b>${R.ent}</b> ${R.ent === 1 ? "lance suspeito" : "lances suspeitos"}: <b>${[...new Set(R.sets)].map(s => SETORV[s]).join(", ")}</b>` : "Nenhum lance suspeito: todo mundo jogou pra ganhar"}${R.saved ? " · 🧤 o paredão salvou uma entrega" : ""}${R.pen != null ? ` · ⚡ pênalti decisivo ${R.pen ? "convertido" : "perdido"}` : ""}</div>
        <div class="su-team"><span class="small muted">Titulares:</span>${R.team.map(id => tag(id, `<em class="bpos">${posOf(pl(id)) ? posOf(pl(id)).k : ""}</em>`)).join("")}</div></div>` : ""}
      ${L ? `<div class="votes"><span class="small muted">Como cada um votou na escalação:</span><div class="vflip">${fieldP().map((p, i) => `<div class="vf ${L.votes[p.pid] === 1 ? "y" : "n"}" style="--d:${i * 90}ms"><i class="av">${AV(p)}</i><b>${esc(p.name)}</b><em>${L.votes[p.pid] === 1 ? "APROVOU" : "VETOU"}</em></div>`).join("")}</div></div>` : ""}
      ${powerBox("meet")}${intelBox()}
      <div class="row"><button class="btn gold big" data-a="ready" ${m && m.ready ? "disabled" : ""}>${m && m.ready ? "Esperando os outros…" : "Pronto pro próximo jogo"}</button><span class="small muted">${S.players.filter(p => p.ready).length} de ${S.players.length} prontos</span></div></div>`;
  }
  if (G.step === "delacao") {
    const amBad = myRole() === "vendido";
    return `<div class="card col apanel">${head("O time foi campeão… será?", amBad ? "Última chance: delate o olheiro" : "Os vendidos estão escolhendo quem delatar", G.dl)}
      <p>${amBad ? "Se vocês acertarem quem é o olheiro, o título é anulado e a máfia vence. Combinem no chat (só um de vocês precisa apertar)." : "Se eles acertarem quem é o olheiro, o título é anulado. Olheiro: segura a emoção."}</p>
      ${amBad ? `<div class="plgrid">${S.players.filter(p => p.role !== "vendido" && p.role !== "tecnico").map(p => plCard(p.pid, { a: "delata" })).join("")}</div>` : ""}</div>`;
  }
  if (G.step === "cpi") {
    const mine = amTec(), nb = nBad(); UI.cpi = (UI.cpi || []).filter(id => fieldP().some(p => p.pid === id)).slice(0, nb);
    return `<div class="card col apanel cpip">${head("CPI das apostas", mine ? `Aponte os ${nb} vendido${nb > 1 ? "s" : ""}` : `${esc(T ? T.name : "O técnico")} comanda a CPI`, G.dl)}
      <p>${esc(G.cpiWhy || "")}. ${mine ? `Se você acertar <b>todos</b> os vendidos, a CPI vira o placar e o time vence.` : `Se o técnico acertar todos os vendidos, o time vira o placar. Ajudem no chat (ou atrapalhem).`}</p>
      ${mine ? `<div class="plgrid">${fieldP().map(p => plCard(p.pid, { a: "cpipick", sel: UI.cpi.includes(p.pid) })).join("")}</div><button class="btn gold big" data-a="cpigo" ${UI.cpi.length === nb ? "" : "disabled"}>Fechar a CPI (${UI.cpi.length}/${nb})</button>` : ""}</div>`;
  }
  return "";
}
function minuteNow(M) { return Math.max(0, Math.min(90, Math.floor((now() - M.t - 1200) / 150))); }
function evTxt(e) { return e.sus ? `${SETORV[e.set] || ""} · LANCE SUSPEITO` : e.k === "def" ? `defesa de ${esc(e.who)}` : e.who ? `${e.k === "pen" ? "pênalti de" : "gol de"} ${esc(e.who)} (${e.pos})` : ""; }
function matchHTML() {
  const M = S.g.match; if (!M) return ""; const C = clubC(), O = oppC(M.opp), mn = minuteNow(M), done = mn >= 90;
  const evs = M.ev.filter(e => done || e.m <= mn); const sc = evs.length ? evs[evs.length - 1].sc : [0, 0];
  return `<div class="ahead"><span class="kick">Jogo ${M.m + 1} · ao vivo</span><span class="spacer"></span>${!done ? `<button class="btn sm ghost" data-a="skip">Pular ⏩</button>` : ""}</div>
    <div class="tvbar"><span class="live">${done ? "ENCERRADO" : "● AO VIVO"}</span><span>Campeonato da Resenha</span></div>
    <div class="sb" style="--ca:${C.a};--cd:${O.a}"><div class="st">${crest(C, "xl")}<b>${esc(C.n)}</b></div><div class="sc"><b class="num">${sc[0]}</b><span>:</span><b class="num">${sc[1]}</b><em class="num ${done ? "end" : ""}">${done ? "FIM" : mn + "'"}</em></div><div class="st">${crest(O, "xl")}<b>${esc(O.n)}</b></div></div>
    <div class="mbar"><i style="width:${Math.min(100, mn / 90 * 100)}%"></i></div>
    <div class="evs">${evs.slice().reverse().map(e => `<div class="ev ${e.sus ? "sus" : ""} s${e.s} ${!done && mn - e.m < 3 ? "nw" : ""}"><span class="num">${e.m}'</span><i>${e.k === "def" ? "🧤" : e.k === "pen" ? (e.miss ? "❌" : "⚡") : e.sus ? "🚨" : e.k === "gol" ? "⚽" : "•"}</i><b>${esc(e.txt)}</b><small>${evTxt(e)}</small></div>`).join("") || `<div class="muted small">Bola rolando…</div>`}</div>
    ${done ? `<div class="mres ${M.lost ? "d" : "a"}">${M.lost ? `Derrota. ${M.ent} ${M.ent === 1 ? "entrega" : "entregas"} entre os titulares.` : M.ent ? `Vitória, apesar de ${M.ent} entrega${M.ent > 1 ? "s" : ""}!` : "Vitória limpa: ninguém entregou."}</div>` : ""}`;
}
let lastMin = -1;
function liveMatch() {
  if (!S || !S.g || S.g.step !== "match") { lastMin = -1; return; }
  const el = document.getElementById("matchbox"); if (!el || (HOLD.down && Date.now() - HOLD.at < 1500)) return; el.innerHTML = matchHTML();
  const M = S.g.match, mn = minuteNow(M);
  if (mn !== lastMin) {
    const nw = M.ev.filter(e => e.m > lastMin && e.m <= mn), C = clubC(), O = oppC(M.opp);
    if (nw.length <= 2) nw.forEach(e => { const goal = (e.k === "gol" || (e.k === "pen" && !e.miss)); if (typeof tvLower === "function") tvLower({ k: goal ? "goal" : "", tag: e.sus ? "🚨" : e.k === "def" ? "🧤" : e.k === "pen" ? "⚡" : "GOL", min: e.m + "'", txt: e.sus ? "Lance suspeito na " + (SETORV[e.set] || "").toLowerCase() : e.s ? "Gol do " + O.n : e.k === "def" ? "Defesa milagrosa de " + e.who : (e.miss ? "Pênalti perdido por " : "Gol de ") + e.who, sub: `${C.s} ${e.sc[0]} x ${e.sc[1]} ${O.s}`, c: e.sus ? "#ff3b4a" : e.s ? O.a : C.a }); if (goal && !e.s) { SFX.goal(); if (typeof tvReplay === "function") setTimeout(() => tvReplay({ right: true, c: C.a, c2: O.a, who: "Gol de " + e.who, sub: `${C.s} ${e.sc[0]} x ${e.sc[1]} ${O.s}` }), 700); } else if (e.sus) SFX.bad(); });
    if (lastMin < 0 && mn < 3) SFX.whistle(); if (mn >= 90 && lastMin < 90) { SFX.whistle(); if (!M.lost) confetti(60); }
    lastMin = mn;
  }
}
setInterval(liveMatch, 200);
function sidePanel() {
  const T = tecP();
  return `<div class="card col"><h3>O elenco</h3><div class="plist2">${T ? `<div class="pl2 rk-tecnico" style="--c:${T.color}"><i class="av">${AV(T)}</i><b>${esc(T.name)}</b><span class="pill tec">técnico</span>${T.pid === MYPID ? `<span class="pill you">você</span>` : ""}</div>` : ""}
    ${fieldP().slice().sort((a, b) => (a.pos == null ? 99 : a.pos) - (b.pos == null ? 99 : b.pos)).map(p => { const q = posOf(p); return `<div class="pl2 ${p.role ? "rk-" + p.role : ""}" style="--c:${p.color}"><i class="av">${AV(p)}</i><b>${esc(p.name)}</b>${p.pid === MYPID ? `<span class="pill you">você</span>` : ""}${p.role === "vendido" && p.pid !== MYPID ? `<span class="pill bad">vendido</span>` : ""}${q ? `<span class="ppos">${q.k}</span>` : ""}</div>`; }).join("")}</div>
    <span class="small muted">${nBad()} ${nBad() === 1 ? "vendido" : "vendidos"} no elenco${S.settings.olh ? " · 1 olheiro" : ""}${S.settings.fun ? " · funções ligadas" : ""}${S.settings.man ? " · até 2 manchetes falsas" : ""}</span></div>`;
}
function logBox() { return `<div class="card col"><h3>Súmula</h3><div class="log">${S.log.slice(-12).reverse().map(l => `<div>${esc(l.txt)}</div>`).join("")}</div></div>`; }
function gameView() {
  const mob = isMobile(), host = isHost() ? `<div class="row"><button class="btn sm ghost" data-a="endgame">${UI.endAsk ? "Encerrar mesmo?" : "Encerrar temporada"}</button></div>` : "";
  const r = me() && me().role, mini = S.g.step !== "role" && r ? `<div class="minirole r-${r}" data-a="peek">${r === "vendido" ? maleta() : r === "olheiro" ? ico("olho") : r === "tecnico" ? apito() : crest(clubC(), "sm")}<span>${UI.peek ? ROLE[r].n + (posOf(me()) ? " · " + posOf(me()).n : "") : "Toque para ver seu papel"}</span></div>` : "";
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
  const G = S.g;
  return `<section class="champ2 ${bad ? "mafia" : ""}" style="--c:${bad ? "#ff3b4a" : C.a}">${head}<p>${esc(w.reason)}</p></section>${shareTop()}${rplBtn()}
  <div class="card col"><h3>Quem era quem</h3><div class="reveal">${w.rank.map(r => { const p = pl(r.pid), q = r.pos != null ? POSV[r.pos] : null; return `<div class="rv r-${r.role} ${r.won ? "won" : ""}" style="--c:${p.color}"><span class="plk">${AV(p)}</span><b>${esc(p.name)}</b><em>${ROLE[r.role] ? ROLE[r.role].n : ""}${q ? " · " + q.k : ""}</em>${r.won ? `<small>venceu</small>` : ""}</div>`; }).join("")}</div>
    ${G && G.cpi ? `<p class="small">CPI: o técnico apontou ${G.cpi.ids.map(id => esc(pl(id).name)).join(", ")} e acertou ${G.cpi.hit}.</p>` : ""}</div>
  ${G ? `<div class="card col"><h3>A temporada</h3><div class="seasonres">${G.res.map(R => `<div class="sr ${R.lost ? "l" : "w"}"><span>Jogo ${R.m + 1}</span>${crest(oppC(R.opp), "sm")}<b class="num">${R.gf} × ${R.ga}</b><small>${R.ent ? R.ent + " entrega" + (R.ent > 1 ? "s" : "") : "limpo"}</small><div class="sr-t">${R.team.map(id => `<i class="av" title="${esc(pl(id).name)}">${AV(pl(id))}</i>`).join("")}</div></div>`).join("")}</div></div>` : ""}
  ${G && G.heads && G.heads.length ? `<div class="card col"><h3>As manchetes</h3><div class="jnl-fin">${G.heads.map(h => `<div class="${h.lie ? "f" : "v"}"><span>Jogo ${h.m + 1}: ${headSay(h)}</span><em>${h.lie ? "MENTIRA" : "VERDADE"}</em></div>`).join("")}</div></div>` : ""}
  ${endBar()}`;
}

/* ---------- regras ---------- */
function rulesModal() {
  return `<div class="modal" data-a="rulesclose"><div class="mbox rules" data-stop="1"><button class="btn sm ghost mx" data-a="rulesclose">${ic("x")}</button><span class="kick">Regras</span><h2>Jogo Comprado</h2>
    <p>De 4 a 16 jogadores. No começo, um é sorteado como <b>técnico</b> (todo mundo sabe quem é, e ele nunca é vendido). Os outros entram em campo e recebem uma <b>posição</b> num time de 11 (4-3-3) e um papel secreto: a maioria tem <b>ficha limpa</b>, mas alguns estão <b>vendidos</b> para a máfia das apostas (1 vendido com 4 ou 5 jogadores, 2 com 6 ou 7, 3 com 8 a 10, 4 com 11 ou 12, 5 com 13 a 16). Com mais de 12 na sala, alguns dividem a mesma posição e o técnico escolhe qual dos dois entra. Os vendidos sabem quem são os comparsas.</p>
    <h4>A escalação</h4><p>A temporada tem até 5 jogos. Em cada um, o técnico escolhe quais jogadores da galera são <b>titulares</b>; cada um joga na sua posição e as outras vagas dos 11 ficam com os jogadores do clube. O elenco vota para aprovar ou vetar, e os votos ficam à mostra. Se a maioria vetar, o técnico escala de novo. Com <b>5 vetos seguidos</b>, o elenco racha e os vendidos ganham.</p>
    <h4>Ganhar ou entregar</h4><p>Com a escalação aprovada, cada titular escolhe em segredo: <b>jogar pra ganhar</b> ou <b>entregar o jogo</b> (só os vendidos podem entregar). Uma entrega basta para perder. Ninguém sabe de quem foi: o lance suspeito só mostra o <b>setor</b> (gol, defesa, meio-campo ou ataque). Com 8 ou mais jogadores na sala, o 4º jogo só é perdido com 2 entregas.</p>
    <h4>Funções das posições</h4><p>Com a opção ligada, cada setor tem um poder para usar uma vez na temporada. 🧤 <b>Paredão</b> (goleiro titular): anula a primeira entrega do jogo. 🛡️ <b>Marcação</b> (defesa): na reunião, vê em segredo se alguém do último jogo entregou. 🔎 <b>Leitura de jogo</b> (meio): descobre em segredo se tem vendido entre duas pessoas. ⚡ <b>Pênalti decisivo</b> (ataque titular): se o time perder por uma entrega só, cobra um pênalti com 50% de chance de virar. Os vendidos também têm funções, e podem mentir sobre o que viram.</p>
    <h4>Como vencer</h4><p>O time é campeão com <b>3 vitórias</b>. Os vendidos vencem com <b>3 derrotas</b> ou com 5 vetos seguidos.</p>
    <h4>Replay da máfia</h4><p>No fim da temporada, a tela final tem um botão que mostra jogo a jogo quem entregou, quem disfarçou, quem votou contra e quem plantou as mentiras do jornal.</p><h4>Olheiro e delação</h4><p>Com a opção ligada, um jogador de ficha limpa é o <b>olheiro</b> e sabe quem são os vendidos. Se o time for campeão, os vendidos têm uma última chance: apontar quem é o olheiro. Se acertarem, o título é anulado.</p>
    <h4>Manchete do jornal</h4><p>Com a opção ligada, depois de cada jogo todo mundo sugere em segredo <b>duas pessoas</b>. O jornal sorteia uma das sugestões e publica se tem vendido entre elas. Só que os vendidos podem <b>plantar uma mentira</b>, e aí a notícia sai ao contrário. Eles têm 2 mentiras por temporada, e o jogo só mostra quais eram falsas no fim. Vendido que nunca mente facilita a vida do time.</p>
    <h4>CPI das apostas</h4><p>Com a opção ligada, se a máfia vencer, o técnico abre a CPI e aponta quem ele acha que está vendido. Se acertar <b>todos</b>, o time vira o placar.</p></div></div>`;
}
