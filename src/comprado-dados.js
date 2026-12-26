/* ===== Jogo Comprado: números, posições e funções (servidor e tela) ===== */
// titulares por jogo e número de vendidos, pelo número de jogadores de linha (todo mundo menos o técnico)
const SIZES = { 3: [2, 2, 2, 2, 2], 4: [2, 3, 2, 3, 3], 5: [2, 3, 2, 3, 3], 6: [2, 3, 4, 3, 4], 7: [2, 3, 3, 4, 4], 8: [3, 4, 4, 5, 5], 9: [3, 4, 4, 5, 5], 10: [3, 4, 5, 5, 6] };
const NBAD = { 3: 1, 4: 1, 5: 2, 6: 2, 7: 3, 8: 3, 9: 3, 10: 4, 11: 4, 12: 5, 13: 5, 14: 5, 15: 5 };
// 4-3-3: posição, setor (g goleiro, d defesa, m meio, a ataque) e lugar no campinho (x, y em %)
const POS = [
  { k: "GOL", n: "Goleiro", s: "g", x: 50, y: 90 }, { k: "LD", n: "Lateral-direito", s: "d", x: 84, y: 70 }, { k: "ZAG", n: "Zagueiro", s: "d", x: 62, y: 76 },
  { k: "ZAG", n: "Zagueiro", s: "d", x: 38, y: 76 }, { k: "LE", n: "Lateral-esquerdo", s: "d", x: 16, y: 70 }, { k: "VOL", n: "Volante", s: "m", x: 50, y: 58 },
  { k: "MEI", n: "Meia", s: "m", x: 72, y: 46 }, { k: "MEI", n: "Meia", s: "m", x: 28, y: 46 }, { k: "PD", n: "Ponta-direita", s: "a", x: 82, y: 22 },
  { k: "CA", n: "Centroavante", s: "a", x: 50, y: 14 }, { k: "PE", n: "Ponta-esquerda", s: "a", x: 18, y: 22 }];
const SETOR = { g: "gol", d: "defesa", m: "meio-campo", a: "ataque" };
// funções (modo "Funções"): uma vez por temporada, pelo setor da posição
const FUN = {
  g: { k: "par", n: "Paredão", d: "Se você for titular, ative antes do jogo: a primeira entrega daquele jogo é anulada." },
  d: { k: "mar", n: "Marcação", d: "Na reunião, escolha alguém que jogou o último jogo: você vê em segredo se ele jogou pra ganhar ou entregou." },
  m: { k: "lei", n: "Leitura de jogo", d: "Na reunião, escolha duas pessoas: você descobre em segredo se tem pelo menos um vendido entre elas." },
  a: { k: "pen", n: "Pênalti decisivo", d: "Se você for titular, ative antes do jogo: se o time perder por uma entrega só, você cobra um pênalti (50%) pra virar." }
};
if (typeof module !== "undefined") module.exports = { SIZES, NBAD, POS, SETOR, FUN };
