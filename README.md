# Jogo Comprado 🕵️💰

O jogo de blefe do futebol. Todo mundo joga no mesmo time, mas alguns foram comprados pela máfia das apostas. Online, cada um no próprio celular. De 4 a 16 jogadores por sala.

🌐 **Jogar:** https://jogo-comprado.vercel.app

🧱 **Todos os jogos da turma:** https://central-da-resenha.vercel.app (o botão no topo da página inicial leva até lá)

## Como funciona
- O anfitrião escolhe o clube que a turma vai defender (40 clubes das Séries A e B).
- Um jogador é sorteado como **técnico**. Todo mundo sabe quem é, e ele nunca é vendido.
- Os outros recebem uma **posição** fixa num time de 11 (4-3-3) e um papel em segredo. A maioria tem **ficha limpa**, mas alguns estão **vendidos**: 1 com 4 ou 5 jogadores, 2 com 6 ou 7, 3 com 8 a 10. Os vendidos sabem quem são os comparsas.
- A temporada tem até 5 jogos. Em cada um:
  1. O **técnico** escolhe quem da galera é **titular**. Cada um joga na sua posição, e as outras vagas dos 11 ficam com jogadores do clube. Quem não foi escalado vai pro banco.
  2. O elenco **vota** para aprovar ou vetar. Os votos ficam à mostra. Se a maioria vetar, o técnico escala de novo.
  3. Com a escalação aprovada, cada titular escolhe em segredo: **jogar pra ganhar** ou **entregar o jogo**. Só os vendidos podem entregar.
  4. A partida passa ao vivo, com placar de TV. Uma entrega basta pra perder. O **lance suspeito** mostra só o setor (goleiro, defesa, meio-campo ou ataque), nunca o nome. Com 8 jogadores ou mais, o 4º jogo só é perdido com 2 entregas.
  5. **Reunião no vestiário**: súmula, titulares, votos revelados um por um e hora de usar as funções.

## Funções das posições (opcional)
Cada setor tem um poder para usar uma vez na temporada:
- 🧤 **Paredão** (goleiro titular): anula a primeira entrega do jogo.
- 🛡️ **Marcação** (defesa): na reunião, vê em segredo se alguém do último jogo entregou.
- 🔎 **Leitura de jogo** (meio-campo): descobre em segredo se tem pelo menos um vendido entre duas pessoas.
- ⚡ **Pênalti decisivo** (ataque titular): se o time perder por uma entrega só, cobra um pênalti com 50% de chance de virar.

Os vendidos também têm funções, e podem mentir sobre o que viram.

## Como vencer
- O time é campeão com **3 vitórias**.
- Os vendidos vencem com **3 derrotas** ou com **5 escalações vetadas seguidas** (o elenco racha).

## Olheiro e delação (opcional)
Um jogador de ficha limpa é o **olheiro** e sabe quem são os vendidos, mas precisa disfarçar. Se o time for campeão, os vendidos têm uma última chance: apontar quem é o olheiro. Se acertarem, o título é anulado.

## Manchete do jornal (opcional)
Depois de cada jogo, todo mundo sugere em segredo duas pessoas. O jornal sorteia uma das sugestões e publica se tem vendido entre elas. Os vendidos podem plantar até **2 mentiras** por temporada: a notícia sai ao contrário. A tela final mostra quais eram falsas.

## CPI das apostas (opcional)
Se a máfia vencer, o técnico abre a CPI e aponta os vendidos. Se acertar **todos**, o time vira o placar.

## Opções da sala
Clube da turma, olheiro, funções das posições, manchete do jornal, CPI, tempo para escalar (60 s, 90 s ou 2 min) e tempo de reunião no vestiário (45, 60 ou 90 s).

## Extras
Modo claro e escuro, modo streamer (esconde o código da sala e o seu papel), QR code para entrar, revanche com um toque, prêmios da partida (Ator do ano, Olho de águia, Pé-quente…) e imagem do resultado para compartilhar.

## Fim da partida
Depois da contagem, a tela cheia mostra quem venceu: a máfia, com chuva de notas, ou o time, com o troféu. A abertura da CPI também tem a sua cena.

**Replay da máfia:** na tela final, um botão abre a "câmera do vestiário" e conta a temporada jogo a jogo: quem entregou, quem estava vendido e disfarçou, quem votou contra a escalação, quem usou a função da posição e quem plantou cada mentira no jornal. No desfecho aparecem as entregas e mentiras de cada vendido, a delação e o palpite da CPI. Esses segredos só saem do servidor quando a temporada acaba, então nada muda durante a partida.

No fim da partida, o botão **Mandar o resultado no WhatsApp** gera uma imagem com quem era quem e o placar de cada jogo. Na primeira partida, dicas curtas aparecem na hora certa (dá para desligar).

## Logo
Uma pasta de investigação com a foto do camisa 10 e o carimbo "VENDIDO", também na página inicial. O desenho fica em `src/app.js` (`MARCA` e `LOGO`) e os ícones em `src/icons/` e `docs/`.
