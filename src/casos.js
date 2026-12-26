/* ===== Rebaixados: textos do jogo (problemas de cada setor, notícias, adversários) =====
   caso = [título, o que aconteceu, pagar, gambiarra] */
const SETORES = ["futebol", "financas", "saude", "torcida"];
const SNOME = { futebol: "Futebol", financas: "Finanças", saude: "Saúde", torcida: "Torcida" };
const CASOS = {
  futebol: [
    ["Centroavante sumiu", "O camisa 9 não apareceu no treino e o celular só cai na caixa postal.", "Mandar buscar em casa", "Botar o roupeiro de 9 no coletivo"],
    ["Briga no treino", "O zagueiro e o volante se pegaram por causa de uma vaga na garagem.", "Pagar um churrasco de paz", "Escalar os dois lado a lado"],
    ["Gramado careca", "A área do gol virou um terrão. A bola quica para onde quer.", "Trocar a grama", "Pintar a terra de verde"],
    ["Técnico quer sair", "Chegou proposta de um clube da Arábia e ele já baixou aplicativo de tradução.", "Dar um aumento", "Esconder o passaporte"],
    ["Bola murcha", "Das 20 bolas do treino, só 3 estão cheias.", "Comprar bolas novas", "Encher na boca"],
    ["Goleiro com medo", "O goleiro sonhou que tomava sete e pediu para jogar de luva dupla.", "Contratar um psicólogo", "Dizer que o jogo é amistoso"],
    ["Reforço errado", "Contrataram o irmão gêmeo do lateral. O que não joga bola.", "Desfazer o contrato", "Treinar o irmão até sábado"],
    ["Tática vazou", "A prancheta do técnico apareceu no grupo da torcida rival.", "Montar um esquema novo", "Vazar uma tática falsa também"],
    ["Uniforme encolheu", "Lavaram tudo na água quente. Está servindo no time sub-11.", "Mandar fazer outro", "Jogar de regata mesmo"],
    ["Capitão rebelde", "O capitão disse que só entra em campo se escolher a música do vestiário.", "Comprar uma caixa de som", "Fingir que quebrou o rádio"],
    ["Ninguém acerta pênalti", "No treino foram 30 cobranças e nenhum gol. Uma acertou o ônibus.", "Trazer um especialista", "Mandar chutar no meio"],
    ["Ônibus quebrou", "O ônibus do time parou no pé da serra, com o ar ligado e o motor não.", "Chamar um guincho", "Descer todo mundo e empurrar"]
  ],
  financas: [
    ["Salário atrasado", "Faz dois meses que o elenco recebe só bom dia.", "Pagar uma parte", "Prometer para sexta"],
    ["Conta de luz", "A companhia mandou o último aviso. O refletor já está piscando.", "Quitar a conta", "Puxar um fio do vizinho"],
    ["Patrocinador fugiu", "A marca do peito descobriu a posição do time na tabela.", "Fazer um jantar de negócios", "Botar o mercadinho do cunhado"],
    ["Oficial de justiça", "Tem um homem de pasta na recepção perguntando pelo presidente.", "Fazer um acordo", "Dizer que o presidente viajou"],
    ["Nota fria", "O contador achou uma compra de 400 pares de meia esquerda.", "Contratar uma auditoria", "Guardar no fundo da gaveta"],
    ["Cartão estourado", "Alguém comprou uma banheira de hidromassagem no cartão do clube.", "Pagar a fatura", "Parcelar em 48 vezes"],
    ["Bilheteria sumiu", "O dinheiro do último jogo entrou no cofre, mas não saiu dele.", "Trocar o cofre", "Contar de novo com fé"],
    ["Impostos", "Chegou uma carta grossa da Receita. Carta grossa nunca é boa.", "Negociar a dívida", "Devolver ao remetente"],
    ["Penhora da taça", "Querem levar o único troféu do clube, o do torneio de 1987.", "Pagar o credor", "Entregar uma réplica de gesso"],
    ["Empresário cobrando", "Um empresário jura que tem 40% do goleiro. E mostrou qual parte.", "Comprar a parte dele", "Pedir o contrato em três vias"],
    ["Cantina no vermelho", "A coxinha dá prejuízo e o dono da cantina quer o clube de sócio.", "Cobrir o rombo", "Diminuir a coxinha"],
    ["Internet cortada", "Sem internet, ninguém inscreve jogador na federação.", "Pagar a operadora", "Usar o wi-fi da padaria"]
  ],
  saude: [
    ["Surto de virose", "Metade do elenco comeu o mesmo camarão. A outra metade comeu o resto.", "Chamar um médico", "Dar chá para todo mundo"],
    ["Joelho do craque", "O joelho do camisa 10 está fazendo barulho de porta velha.", "Fazer uma ressonância", "Enfaixar bem apertado"],
    ["Banheira vazando", "A banheira de gelo rachou e o vestiário virou lagoa.", "Chamar o encanador", "Tapar com chiclete"],
    ["Cano estourado", "Tem água saindo pela tomada. Ninguém quer encostar.", "Trocar o encanamento", "Colocar um balde"],
    ["Dopado sem querer", "O atacante tomou o xarope da avó e o exame é amanhã.", "Pagar um laboratório", "Mandar beber dois galões de água"],
    ["Massagista de férias", "O massagista foi para a praia e levou a maca junto.", "Contratar outro", "Usar um rolo de macarrão"],
    ["Peso do elenco", "A balança do clube pediu demissão depois da segunda-feira.", "Contratar nutricionista", "Regular a balança para menos"],
    ["Insônia geral", "A concentração fica do lado de uma casa de forró.", "Trocar de hotel", "Distribuir algodão"],
    ["Gelo acabou", "Três tornozelos inchados e nenhuma pedra de gelo.", "Comprar uma máquina", "Usar picolé"],
    ["Canela sem proteção", "As caneleiras sumiram e tem jogo contra o time mais violento da série.", "Comprar caneleiras", "Usar papelão na meia"],
    ["Fisioterapeuta brigado", "Ele só atende quem pedir desculpas pelo bolão de 2022.", "Dar um bônus", "Mandar flores sem cartão"],
    ["Bicho no colchão", "O alojamento inteiro acordou se coçando.", "Dedetizar", "Virar o colchão do outro lado"]
  ],
  torcida: [
    ["Protesto no portão", "Uns cinquenta torcedores trouxeram faixa, bumbo e cadeira de praia.", "Receber com café e conversa", "Sair pela porta dos fundos"],
    ["Mascote preso", "O mascote brigou com o mascote rival e foi parar na delegacia.", "Pagar a fiança", "Vestir o estagiário"],
    ["Meme do presidente", "O tropeço do presidente já tem três milhões de visualizações.", "Fazer uma campanha", "Postar um meme pior por cima"],
    ["Ingresso caro", "O ingresso custa mais que um rodízio e a torcida foi ao rodízio.", "Fazer promoção", "Dizer que inclui estacionamento"],
    ["Bandeirão rasgou", "O bandeirão rasgou bem no meio do nome do clube.", "Mandar costurar", "Remendar com fita"],
    ["Ídolo magoado", "O maior ídolo do clube foi barrado na portaria. Ele estava de crachá.", "Fazer uma homenagem", "Mandar um áudio longo"],
    ["Bumbo confiscado", "A polícia levou o bumbo e a arquibancada virou biblioteca.", "Comprar outro", "Batucar na lata de lixo"],
    ["Loja vazia", "Só sobrou camisa tamanho 12 anos e uma caneca trincada.", "Repor o estoque", "Vender a caneca como histórica"],
    ["Rádio detonando", "O locutor passou duas horas falando mal do clube. Sem intervalo.", "Comprar um anúncio", "Ligar fingindo ser torcedor"],
    ["Setor interditado", "O bombeiro achou um degrau que não leva a lugar nenhum.", "Reformar a arquibancada", "Pôr um vaso de planta na frente"],
    ["Sócio cancelando", "A fila para cancelar está maior que a fila do jogo.", "Dar um brinde", "Tirar o botão de cancelar do site"],
    ["Hino errado", "Tocaram o hino do rival no último jogo. Inteiro. Com a segunda parte.", "Gravar o hino de novo", "Pedir para a torcida cantar mais alto"]
  ]
};
// notícia da rodada: [manchete, setor atingido, quanto, quanto entra no caixa]
const NOTICIAS = [
  ["Chuva alaga o centro de treinamento", "saude", -8, 0], ["Vaquinha da torcida bate a meta", "financas", 6, 2], ["Jornal diz que o elenco está rachado", "futebol", -8, 0],
  ["Presidente promete craque e apresenta o sobrinho", "torcida", -8, 0], ["Clube vende porta velha do estádio como relíquia", "financas", 5, 2], ["Fiscal aparece sem avisar", "financas", -8, 0],
  ["Garoto da base faz cinco no treino", "futebol", 8, 0], ["Ex-jogador famoso visita o vestiário", "torcida", 8, 0], ["Médico aposentado se oferece para ajudar", "saude", 8, 0],
  ["Calor de 40 graus na semana do jogo", "saude", -8, 0], ["Vídeo da torcida cantando emociona o país", "torcida", 9, 1], ["Rival oferece mala branca para o adversário", "futebol", -7, 0],
  ["Prefeitura libera verba atrasada", "financas", 7, 2], ["Semana tranquila. Ninguém confia", "futebol", 0, 0]
];
const RIVAIS = 7; // quantos clubes brigam com o nosso na parte de baixo
const ADVERS = [0, 14, -4, -8, 9, -10, 6, 1, -6, 12, -2, 4]; // força de cada adversário da temporada
if (typeof module !== "undefined") module.exports = { SETORES, SNOME, CASOS, NOTICIAS, RIVAIS, ADVERS };
