// junta os arquivos das regras como o build faz e devolve as funções do servidor
const fs = require("fs"), vm = require("vm"), path = require("path"), ctx = { module: undefined, console, Math }; vm.createContext(ctx);
let s = ["clubes.js", "casos.js", "comprado-dados.js", "comprado.js", "rebaixados.js", "engine.js"].map(f => fs.readFileSync(path.join(__dirname, "../src", f), "utf8")).join("\n");
vm.runInContext(s + "\n;globalThis.E={newGame,applyAction,gameTick,view,POS,SIZES,SETORES,CLUBES,COMPRADO,REBAIXADOS}", ctx); module.exports = ctx.E;
