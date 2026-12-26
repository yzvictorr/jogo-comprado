# Traíra FC 🐟

Tem gente comprada no seu time. Jogo online de traição e futebol, cada pessoa no próprio celular, de 4 a 16 por sala.

🌐 **Jogar:** https://traira-fc.vercel.app

O **Jogo Comprado** agora faz parte do Traíra FC, com as mesmas regras. O segundo modo, **Rebaixados**, está pronto no código e aparece como **Em breve**.

🧱 **Todos os jogos da turma:** https://central-da-resenha.vercel.app

## A sala
- **Modo:** Jogo Comprado (4 a 16 pessoas). O Rebaixados (5 a 16) aparece na sala como "Em breve".
- **Clube:** um dos 40 clubes das Séries A e B ou um clube inventado, com nome e cores da turma.
- **Personagem:** cada pessoa monta o seu numa vitrine que mostra cada opção no próprio boneco. São 14 partes: pele, olhos, boca, marcas, corte e cor do cabelo, barba, chapéus e óculos, joias, detalhes (faixa de capitão, luvas, cachecol, capa), camisa, chuteira, tipo de corpo e comemoração. É só visual, não muda nada no jogo. Ele aparece no campo, na sede, no fim e na imagem do grupo.
- **Decoração:** cada pessoa coloca até 3 objetos nas salas da sede e pode mudar a cor das paredes.

## Modo Jogo Comprado
- Uma pessoa é o **técnico**, que todo mundo conhece e nunca é vendido. As outras recebem uma posição e um papel secreto: **ficha limpa** ou **vendido**.
- A temporada tem até 5 jogos. Em cada um, o técnico escala, o elenco aprova ou veta, os titulares decidem em segredo se jogam pra ganhar ou entregam (só os vendidos podem), a partida passa ao vivo e a turma conversa na reunião.
- As vagas que sobram no time ficam com jogadores reais do clube. Eles nunca são vendidos nem aparecem nas manchetes.
- O time vence com **3 vitórias**. Os vendidos vencem com **3 derrotas** ou **5 vetos seguidos**.
- Com 8 pessoas ou mais, o 4º jogo só é perdido com 2 entregas.

Opcionais:
- **Funções das posições:** Paredão, Marcação, Leitura de jogo e Pênalti decisivo, uma vez por temporada.
- **Olheiro:** sabe quem são os vendidos. Se o time for campeão, os vendidos podem anular o título acertando quem é o olheiro.
- **Manchete do jornal:** diz se há vendido entre duas pessoas. Os vendidos podem plantar até 2 mentiras.
- **CPI das apostas:** se a máfia vencer, o técnico vira o placar se apontar todos os vendidos.

No fim, o **Replay da máfia** conta jogo a jogo quem entregou, quem mentiu e quem desconfiou.

## Modo Rebaixados (em breve)
- A turma inteira cuida do mesmo clube, que começa em 17º, e tem algumas rodadas para não cair.
- Cada pessoa trabalha em um setor: **Finanças, Futebol, Saúde ou Torcida**. A cada rodada aparece um problema para resolver, com caixa limitado.
- O estado dos setores pesa no resultado do jogo, e a sede vai quebrando ou melhorando na tela.
- Pode haver **traidor** na diretoria sabotando em segredo. Nas reuniões, a turma vota em quem suspeita.
- Os adversários são os clubes reais da Série A.

## Extras
Convite por link ou QR code, chat, modo streamer (esconde o código e o papel), dicas na primeira partida, revanche com um toque, prêmios e imagem do resultado para o grupo.

## Logo
Uma traíra com faixa de capitão e uma nota na boca. A marca fica em `src/marca.svg` e o ícone em `src/logo.svg`, com as versões em PNG em `src/icons/`.

## Para mexer no código
- `src/`: tudo o que se edita. `python build.py` gera `docs/index.html` (o site) e `server/worker.js` (as salas). Não edite os gerados à mão.
- `src/comprado.js` e `src/rebaixados.js`: regras de cada modo. `src/engine.js`: a sala, comum aos dois.
- `src/sede.js` e `src/itens.js`: desenho da sede, do campo e dos objetos.
- Modos em breve: a lista `EM_BREVE`, em `src/clubes.js`, bloqueia o modo no site e no servidor. Para liberar o Rebaixados, tire-o da lista.
- Testes: `node tests/sala.js`, `node tests/comprado.js 200` e `node tests/rebaixados.js 20 10`.
- O site fica na Vercel (pasta `docs`) e as salas no Cloudflare Workers (`wrangler.jsonc`). O servidor continua com o nome `jogo-comprado-salas`. O endereço antigo, jogo-comprado.vercel.app, leva para o novo (`vercel.json`).
