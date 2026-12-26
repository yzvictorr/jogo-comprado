/* ===== base: sala, perfil, sons e desenho dos bonecos (veio do Vestiário em Chamas, com ajustes) =====
   Cada jogo define antes: JOGO = { k, nome, chamada, min, max, cores } e depois: render(), A (ações dos botões), mudou(antes) */
const $ = q => document.querySelector(q);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = (k, v) => { try { k = JOGO.k + "_" + k; if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { } return null; };
const MYPID = store("pid") || (() => { const p = "p" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); store("pid", p); return p; })();
let S = null;
const NET = { ws: null, code: null, seq: Date.now(), queue: [], tries: 0, hb: null, off: 0, joined: false };
const UI = { name: store("name") || "", look: store("look") || sorteiaLook(), mute: !!store("mute"), stream: !!store("stream"), modal: "", err: "", convite: "" };
const me = () => S ? S.players.find(p => p.pid === MYPID) : null, isHost = () => !!S && S.hostPid === MYPID, now = () => Date.now() + NET.off;
const pl = pid => (S && S.players.find(p => p.pid === pid)) || { name: "?", color: "#889", look: "" }, onl = pid => !S.on || S.on[pid] !== 0;
const cel = () => innerWidth < 900;
function toast(t) { const e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove("on"), 3200); }
function act(a) { if (!S) return; const it = { s: ++NET.seq, a }; NET.queue.push(it); srvSend({ t: "in", q: [it] }); }
function srvSend(o) { try { if (NET.ws && NET.ws.readyState === 1) NET.ws.send(JSON.stringify(o)); } catch (e) { } }
function conecta(code, create) {
  NET.code = code; store("last", code); let ws;
  try { ws = new WebSocket(String(window.CG_SERVER).replace(/^http/, "ws").replace(/\/+$/, "") + "/room/" + code); } catch (e) { return religa(); }
  NET.ws = ws;
  ws.onopen = () => { NET.tries = 0; ws.send(JSON.stringify({ t: "hello", pid: MYPID, code, create: create ? Object.assign({ name: UI.name, look: UI.look }, UI.cria)  : undefined })); if (NET.queue.length) srvSend({ t: "in", q: NET.queue }); };
  ws.onmessage = ev => { let m; try { m = JSON.parse(ev.data); } catch (e) { return; } chegou(m); };
  ws.onclose = () => { if (NET.ws === ws) { NET.ws = null; religa(); } };
  clearInterval(NET.hb); NET.hb = setInterval(() => srvSend({ t: "hb" }), 15000);
}
function religa() { if (!NET.code) return; NET.tries++; if (NET.tries === 3) toast("Sem conexão com a sala. Tentando de novo..."); setTimeout(() => { if (NET.code && !NET.ws) conecta(NET.code, false); }, Math.min(8000, 600 * NET.tries)); }
function chegou(m) {
  if (m.t === "nf") { UI.err = "Não achei essa sala. Confira as 4 letras."; return sai(); }
  if (m.t === "taken") { UI.err = "Esse código já está em uso. Tente de novo."; return sai(); }
  if (m.t !== "S") return;
  const prev = S; S = m.S; if (S.now) NET.off = S.now - Date.now(); NET.queue = NET.queue.filter(i => i.s > (S.seq || 0));
  if (!me() && !NET.joined) { NET.joined = true; if (S.players.length < JOGO.max) act({ t: "join", name: UI.name, look: UI.look }); else toast("A sala está cheia. Você entrou para assistir."); }
  if (NET.joined === 2 && !me()) { UI.err = "Você saiu da sala."; return sai(); } if (me()) NET.joined = 2;
  if (!prev || prev.phase !== S.phase) { UI.modal = ""; if (prev) scrollTo(0, 0); }
  store("volta", me() && S.phase !== "fim" ? S.code + ":" + Date.now() : null); render(); mudou(prev);
}
function voltaSala() { const [c, t] = String(store("volta") || "").split(":"); return c && Date.now() - t < 6 * 36e5 ? c : ""; }
function sai() { if (NET.ws) { if (S && S.phase === "lobby" && me()) act({ t: "leave" }); srvSend({ t: "bye" }); const w = NET.ws; NET.ws = null; try { w.close(); } catch (e) { } } NET.code = null; NET.joined = false; NET.queue = []; S = null; UI.modal = ""; UI.convite = ""; store("last", null); history.replaceState(null, "", location.pathname); render(); }
function novoCod() { const L = "ABCDEFGHJKLMNPQRSTUVWXYZ"; return Array.from({ length: 4 }, () => L[Math.random() * L.length | 0]).join(""); }
const link = c => location.origin + location.pathname + "?sala=" + c;
async function convida() { const url = link(S.code); if (navigator.share && cel()) { try { await navigator.share({ title: JOGO.nome, text: "Bora jogar " + JOGO.nome + "! Sala " + S.code, url }); return; } catch (e) { if (e.name === "AbortError") return; } } try { await navigator.clipboard.writeText(url); toast("Link copiado. Manda no grupo!"); } catch (e) { toast(url); } }
function qr() { const go = () => { const e = $("#qrc"); if (!e || e.firstChild || !window.qrcode) return; const q = qrcode(0, "M"); q.addData(link(S.code)); q.make(); e.innerHTML = q.createSvgTag({ cellSize: 8, margin: 2, scalable: true }); }; if (window.qrcode) return go(); if (qr.l) return; qr.l = 1; const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"; s.onload = go; s.onerror = () => { const e = $("#qrc"); if (e) e.textContent = "Não deu para gerar o QR agora. Use o link."; }; document.head.appendChild(s); }

/* ---- desenha a tela mexendo só no que mudou (os bonecos andam sem piscar e o teclado não fecha) ---- */
function pinta(root, html) { const t = root.cloneNode(false); t.innerHTML = html; casa(root, t); }
function casa(a, b) {
  const chave = n => n.nodeType === 1 ? n.getAttribute("data-key") : null, vk = {}; [...a.childNodes].forEach(n => { const k = chave(n); if (k) vk[k] = n; });
  let i = 0; for (const n of [...b.childNodes]) {
    let o = a.childNodes[i]; const k = chave(n);
    if (k && vk[k]) { if (vk[k] !== o) a.insertBefore(vk[k], o || null); o = vk[k]; } else if (o && (k || chave(o))) { a.insertBefore(n, o); i++; continue; }
    if (!o) a.appendChild(n); else if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName) a.replaceChild(n, o);
    else if (n.nodeType !== 1) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; }
    else if (!o.isEqualNode(n)) { if (n.hasAttribute("data-fixo") && o.getAttribute("data-fixo") === n.getAttribute("data-fixo")) { i++; continue; } for (const x of [...o.attributes]) if (!n.hasAttribute(x.name)) o.removeAttribute(x.name); for (const x of n.attributes) if (o.getAttribute(x.name) !== x.value) o.setAttribute(x.name, x.value); if (o.nodeName === "INPUT") { if (o !== document.activeElement && n.hasAttribute("value") && o.value !== n.value) o.value = n.value; } else casa(o, n); }
    i++;
  }
  while (a.childNodes.length > i) a.removeChild(a.lastChild);
}

/* ---- aparência: s = pele, c = cabelo, t = cor do cabelo, a = acessório ---- */
const PELE = ["#ffd9b8", "#f2b98a", "#d99562", "#b06f41", "#7d4a2a", "#57331f"], TINTA = ["#1d1613", "#5b3216", "#a4622a", "#e8b84b", "#c63d22", "#cfd3d6"];
function sorteiaLook() { return NLOOK.map(n => Math.random() * n | 0).join("."); }
function look(s) { const L = String(s || "").split(".").map(Number); return NLOOK.map((n, i) => (L[i] >= 0 ? L[i] | 0 : i) % n); }
function mudaLook(i, d) { const L = look(UI.look), n = NLOOK[i]; L[i] = (L[i] + d + n) % n; UI.look = L.join("."); store("look", UI.look); if (S && me()) act({ t: "eu", name: UI.name, look: UI.look }); render(); }
// cabeça num quadro de 60x60 centrado em 0,0
function cabeca(lk, o) {
  o = o || {}; const [s, c, t, a] = look(lk), P = PELE[s], C = TINTA[t], K = o.k || "#14202b", w = o.w || 3, z = `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const tras = { 3: `<path d="M-21 0C-27-34 27-34 21 0L24 20C12 26-12 26-24 20Z" fill="${C}" ${z}/>`, 5: `<circle cx="0" cy="-10" r="25" fill="${C}" ${z}/>`, 7: `<path d="M12-14C32-16 30 8 24 20C20 12 20 0 12-6Z" fill="${C}" ${z}/>` }[c] || "";
  const frente = ["", `<path d="M-19-4C-22-26 22-26 19-4C14-13 2-14-4-14S-16-11-19-4Z" fill="${C}" ${z}/>`, `<path d="M-19-3C-24-20-14-29-2-26C10-30 24-20 19-3L14-13L6-8L0-15L-8-8L-13-13Z" fill="${C}" ${z}/>`, `<path d="M-20 2C-24-26 24-26 20 2C16-10 6-16-2-15C-6-10-16-8-20 2Z" fill="${C}" ${z}/>`, `<path d="M-5-16C-6-34 6-34 5-16Z" fill="${C}" ${z}/>`, `<path d="M-19-5C-16-20 16-20 19-5C8-13-8-13-19-5Z" fill="${C}"/>`, `<path d="M-20-4C-24-24 6-32 22-16C16-12 6-14 0-13C-8-12-16-12-20-4Z" fill="${C}" ${z}/>`, `<path d="M-20-2C-22-26 22-26 20-4C10-12-6-18-20-2Z" fill="${C}" ${z}/>`, `<g fill="${C}" ${z}><circle cx="-14" cy="-14" r="8"/><circle cx="0" cy="-20" r="9"/><circle cx="14" cy="-14" r="8"/></g>`][c];
  const ac = ["", `<g fill="#dff3f7" fill-opacity=".75" ${z}><circle cx="-8" cy="1" r="6.5"/><circle cx="8" cy="1" r="6.5"/><path d="M-1.5 0H1.5"/></g>`, `<path d="M-10 10C-6 5-2 6 0 8C2 6 6 5 10 10C6 12 2 11 0 10C-2 11-6 12-10 10Z" fill="${C}" ${z}/>`, `<path d="M-18 3C-17 26 17 26 18 3C12 10 8 7 0 7S-12 10-18 3Z" fill="${C}" ${z}/><path d="M-5 13H5" stroke="${P}" stroke-width="3" stroke-linecap="round"/>`, `<path d="M-21-8C-20-30 20-30 21-8Z" fill="${o.cor || "#e5342b"}" ${z}/><path d="M-21-9C-6-14 18-12 32-5C22-3 0-6-21-7Z" fill="${o.cor || "#e5342b"}" ${z}/>`, `<path d="M-20-8C-8-13 8-13 20-8V-3C8-8-8-8-20-3Z" fill="#fff" ${z}/>`, `<path d="M-20 2C-24-32 24-32 20 2" fill="none" stroke="${K}" stroke-width="${w + 3}"/><rect x="-26" y="-5" width="9" height="15" rx="4" fill="#ffc83d" ${z}/><rect x="17" y="-5" width="9" height="15" rx="4" fill="#ffc83d" ${z}/>`, `<g fill="#14202b" ${z}><path d="M-16-3H-1L-3 5C-6 8-12 8-14 5Z"/><path d="M1-3H16L14 5C12 8 6 8 3 5Z"/></g>`][a];
  const m = o.humor || "ok", olho = m === "x" ? `<path d="M-11-2l6 6M-5-2l-6 6M5-2l6 6M11-2l-6 6" ${z} fill="none"/>` : m === "bravo" ? `<path d="M-13-6l9 4M13-6l-9 4" ${z} fill="none"/><circle cx="-7" cy="2" r="2.4" fill="${K}"/><circle cx="7" cy="2" r="2.4" fill="${K}"/>` : `<g class="pisca"><circle cx="-7" cy="1" r="2.5" fill="${K}"/><circle cx="7" cy="1" r="2.5" fill="${K}"/></g>`;
  const boca = { ok: `<path d="M-5 10C-2 13 3 13 6 9" fill="none" ${z}/>`, feliz: `<path d="M-8 8H8C7 17-7 17-8 8Z" fill="#8c1c1c" ${z}/>`, bravo: `<path d="M-5 13C-2 9 3 9 6 13" fill="none" ${z}/>`, medo: `<ellipse cx="0" cy="12" rx="4" ry="5" fill="#8c1c1c" ${z}/>`, x: `<path d="M-6 12L-2 9L2 12L6 9" fill="none" ${z}/>` }[m];
  return `<g>${tras}<circle cx="-19" cy="3" r="4.5" fill="${P}" ${z}/><circle cx="19" cy="3" r="4.5" fill="${P}" ${z}/><path d="M-19-2C-20-22 20-22 19-2C20 12 10 21 0 21S-20 12-19-2Z" fill="${P}" ${z}/>${a === 3 ? "" : boca}${a === 3 ? ac : ""}${olho}${frente}${a === 3 ? "" : ac}</g>`;
}
function rosto(p, o) { return `<svg class="rosto" viewBox="-32 -34 64 64" aria-hidden="true"><circle cx="0" cy="-2" r="30" fill="${p.color || "#889"}"/>${cabeca(p.look, Object.assign({ cor: p.color }, o))}</svg>`; }

/* ---- sons feitos na hora ---- */
let AC; function tom(f, d, tipo, v, q) { if (UI.mute) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime + (q || 0), o = AC.createOscillator(), g = AC.createGain(); o.type = tipo || "square"; if (f.length) { o.frequency.setValueAtTime(f[0], t); o.frequency.exponentialRampToValueAtTime(f[1], t + d); } else o.frequency.value = f; g.gain.setValueAtTime(v || .05, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d); } catch (e) { } }
function chiado(d, v, fq, q) { if (UI.mute) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const n = AC.sampleRate * d | 0, b = AC.createBuffer(1, n, AC.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = AC.createBufferSource(), g = AC.createGain(), f = AC.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = fq || 900; g.gain.value = v || .12; s.buffer = b; s.connect(f).connect(g).connect(AC.destination); s.start(AC.currentTime + (q || 0)); } catch (e) { } }
const SOM = { clique: () => tom(420, .05, "triangle", .06), bom: () => { tom(523, .09, "triangle", .08); tom(784, .16, "triangle", .08, .08); }, ruim: () => tom([240, 90], .3, "sawtooth", .06), passo: () => tom([180, 90], .06, "triangle", .08), apito: () => { tom(2350, .12, "square", .03); tom(2350, .4, "square", .03, .17); }, gol: () => { chiado(1.6, .2, 800); [523, 659, 784, 1046].forEach((f, i) => tom(f, .22, "triangle", .08, i * .1)); }, tique: () => tom(980, .03, "square", .025), fogo: () => chiado(.7, .14, 420), sirene: () => { tom([500, 900], .35, "sawtooth", .04); tom([900, 500], .35, "sawtooth", .04, .35); } };
function treme(p) { try { if (!UI.mute && navigator.vibrate) navigator.vibrate(p); } catch (e) { } }

/* ---- botões: data-a="nome" chama A.nome(elemento) ---- */
const A0 = {
  criar() { if (!nomeOk()) return; UI.err = ""; NET.joined = false; conecta(novoCod(), true); }, entrar() { if (!nomeOk()) return; const c = ($("#cod") ? $("#cod").value : UI.convite).toUpperCase().replace(/[^A-Z]/g, ""); if (c.length !== 4) { UI.err = "O código tem 4 letras."; return render(); } UI.err = ""; NET.joined = false; conecta(c, false); },
  voltar() { NET.joined = false; conecta(voltaSala(), false); }, convida, sair() { if (S && S.phase !== "lobby" && !UI.sairOk) { UI.sairOk = 1; toast("Toque em Sair de novo para confirmar. Dá para voltar depois."); setTimeout(() => { UI.sairOk = 0; }, 3500); return; } UI.sairOk = 0; const v = S && S.phase !== "lobby" && S.phase !== "fim" ? store("volta") : null; sai(); store("volta", v); render(); },
  modal(e) { UI.modal = e.dataset.m || ""; render(); }, fecha() { UI.modal = ""; render(); }, som() { UI.mute = !UI.mute; store("mute", UI.mute ? "1" : null); render(); SOM.clique(); }, stream() { UI.stream = !UI.stream; store("stream", UI.stream ? "1" : null); render(); }, look(e) { mudaLook(+e.dataset.i, +e.dataset.d); }, sorteia() { UI.look = sorteiaLook(); mudaLook(0, 0); },
  comecar() { act({ t: "start" }); }, denovo() { act({ t: "again" }); }, pula() { act({ t: "pula" }); }, expulsa(e) { act({ t: "kick", pid: e.dataset.p }); }, set(e) { const v = e.dataset.v; act({ t: "set", k: e.dataset.k, v: /^\d+$/.test(v) ? +v : v }); }, corJog(e) { act({ t: "cor", c: e.dataset.c }); }, fala() { const i = $("#fala"); if (i && i.value.trim()) { act({ t: "chat", txt: i.value }); i.value = ""; } }
};
function nomeOk() { const i = $("#nome"); if (i) UI.name = i.value.trim().slice(0, 14); if (!UI.name) { UI.err = "Escreva seu nome primeiro."; render(); const n = $("#nome"); if (n) n.focus(); return false; } store("name", UI.name); store("look", UI.look); return true; }
document.addEventListener("click", ev => { const e = ev.target.closest("[data-a]"); if (!e || e.disabled) return; if (e.dataset.a === "fecha" && e.classList.contains("fundo") && ev.target !== e) return; const f = A[e.dataset.a] || A0[e.dataset.a]; if (f) { if (e.dataset.a !== "som") SOM.clique(); f(e, ev); } });
document.addEventListener("keydown", ev => { if (ev.key === "Escape" && UI.modal) A0.fecha(); if (ev.key === "Enter" && ev.target.id === "fala") A0.fala(); if (ev.key === "Enter" && ev.target.id === "cod") A0.entrar(); if (ev.key === "Enter" && ev.target.id === "nome") UI.convite ? A0.entrar() : A0.criar(); });
document.addEventListener("input", ev => { if (ev.target.id === "nome") UI.name = ev.target.value.slice(0, 14); if (ev.target.id === "cod") ev.target.value = ev.target.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4); });
document.addEventListener("change", ev => { if (ev.target.id === "nome" && S && me() && UI.name) { store("name", UI.name); act({ t: "eu", name: UI.name, look: UI.look }); } });
setInterval(() => { if (!S || !S.dl) return; const s = Math.max(0, Math.ceil((S.dl - now()) / 1000)); document.querySelectorAll("[data-rel]").forEach(e => { const x = (s > 59 ? Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") : String(s)); if (e.textContent !== x) { e.textContent = x; if (s <= 5 && s > 0 && e.dataset.rel === "1") SOM.tique(); } e.classList.toggle("fim", s <= 10); }); }, 200);
function liga() { const q = (new URLSearchParams(location.search).get("sala") || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4), l = store("last"); if (l && (!q || q === l) && voltaSala() === l) { UI.convite = q; render(); return conecta(l, false); } if (q.length === 4) UI.convite = q; render(); }
const IC = { som: "M4 9v6h4l5 4V5L8 9zM16 9c2 2 2 4 0 6M18.5 6.5c4 4 4 7 0 11", mudo: "M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6", ajuda: "M9 9c0-4 6-4 6 0c0 3-3 2.5-3 5M12 18v.1", olho: "M2 12c5-8 15-8 20 0c-5 8-15 8-20 0zM12 9a3 3 0 1 0 .1 0", sair: "M14 4H5v16h9M10 12h11M17 8l4 4-4 4", link: "M9 15l6-6M10 7l2-2c4-4 10 2 6 6l-2 2M14 17l-2 2c-4 4-10-2-6-6l2-2", chat: "M4 5h16v11H11l-5 4v-4H4z", foto: "M4 7h4l2-3h4l2 3h4v12H4zM12 10a3 3 0 1 0 .1 0", certo: "M4 13l5 5L20 6", x: "M5 5l14 14M19 5L5 19", dado: "M4 4h16v16H4zM8.5 8.5v.1M15.5 15.5v.1M12 12v.1" };
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="${IC[n]}"/></svg>`;
async function baixaImg(cv, nome) { const b = await new Promise(r => cv.toBlob(r, "image/png")), f = new File([b], nome, { type: "image/png" }); if (cel() && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === "AbortError") return; } } const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast("Imagem salva."); }
function svgImg(svg, w, h) { return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace(/<svg([^>]*)>/, (_, a) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"${a.replace(/ (width|height)="[^"]*"/g, "")}><style>${fontes.css || ""}.tit,.port{font-family:"Passion One",Impact,sans-serif;font-weight:700}.port{font-size:20px}.nom{font-family:Barlow,Arial,sans-serif;font-weight:700}.faixa{font:700 32px "Passion One",Impact,sans-serif;fill:#b3160e}.fumo{fill:#33424f;opacity:.55}</style>`)); }); }
// as fontes vão dentro das imagens; sem isso o letreiro sai com outra letra
async function fontes() {
  await Promise.all(["700 90px 'Passion One'", "700 30px Barlow", "600 30px Barlow"].map(f => document.fonts.load(f))); if (fontes.css) return;
  try { const t = await (await fetch("https://fonts.googleapis.com/css2?family=Passion+One:wght@700&family=Barlow:wght@700&display=swap")).text(); let o = ""; for (const b of t.split("/* ").filter(x => x.startsWith("latin */"))) { const u = b.match(/url\(([^)]+)\)/)[1], x = await (await fetch(u)).blob(), d = await new Promise(r => { const l = new FileReader(); l.onload = () => r(l.result); l.readAsDataURL(x); }); o += b.slice(8).replace(u, d); } fontes.css = o; } catch (e) { }
}
