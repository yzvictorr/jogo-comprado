// GERADO pelo build.py a partir de src/. Não edite aqui.
const NOME = "Traíra FC", PASSO = 250;
/* clubes das Séries A e B: cores e um time de 11, na ordem de POS (GOL, LD, ZAG, ZAG, LE, VOL, MEI, MEI, PD, CA, PE) */
const CLUBES = [{"n":"Flamengo","s":"FLA","a":"#c8102e","b":"#151515","xi":["Agustín Rossi","Guillermo Varela","Léo Pereira","Léo Ortiz","Ayrton Lucas","Erick Pulgar","Jorginho","Evertton Araújo","Luiz Araújo","Pedro","Samuel Lino"]},{"n":"Palmeiras","s":"PAL","a":"#006437","b":"#ffffff","xi":["Carlos Miguel","Khellven","Gustavo Gómez","Alexander Barboza","Joaquín Piquerez","Marlon Freitas","Emiliano Martínez","Andreas Pereira","Jhon Arias","José Manuel López","Ramón Sosa"]},{"n":"Fluminense","s":"FLU","a":"#8a1538","b":"#00613c","xi":["Fábio","Guga","Thiago Silva","Ignácio","Guilherme Arana","Martinelli","Otávio","Hércules","Agustín Canobbio","Hulk","Jefferson Savarino"]},{"n":"Santos","s":"SAN","a":"#ffffff","b":"#151515","xi":["Gabriel Brazão","Gabriel Menino","Lucas Veríssimo","Willian Arão","Neymar","Arthur Melo","Gustavinho","Christian Oliva","Benjamín Rollheiser","Gabriel Barbosa","Everton"]},{"n":"Cruzeiro","s":"CRU","a":"#0033a0","b":"#ffffff","xi":["Otávio","William","Fabrício Bruno","Jonathan Jesus","Gabriel Rojas","Lucas Romero","Zé Lucas","Lucas Silva","Gabriel Pec","Kaio Jorge","Luis Sinisterra"]},{"n":"Corinthians","s":"COR","a":"#151515","b":"#ffffff","xi":["Hugo Souza","Matheuzinho","Gabriel Paulista","André Ramalho","Matheus Bidu","Raniele","Allan","Charles","Kaio César","Yuri Alberto","Vitinho"]},{"n":"Botafogo","s":"BOT","a":"#151515","b":"#ffffff","xi":["Gabriel Batista","Vitinho","Arthur Chaves","Kaio","Alex Telles","Allan","Domingos Andrade","Danilo","Hakim Ziyech","Arthur Cabral","Álvaro Montoro"]},{"n":"Vasco","s":"VAS","a":"#151515","b":"#d6001c","xi":["Léo Jardim","José Luis Rodríguez","Carlos Cuesta","Robert Renan","Cuiabano","Santiago Sosa","Thiago Mendes","Cauan Barros","Nuno Moreira","Bruno Duarte","Andrés Gómez"]},{"n":"Bahia","s":"BAH","a":"#0055a4","b":"#e30613","xi":["Ronaldo","Román Gómez","David Duarte","Kanu","Luciano Juba","Nicolás Acevedo","Erick","Caio Alexandre","Cristian Olivera","Willian José","Erick Pulga"]},{"n":"Atlético-MG","s":"CAM","a":"#151515","b":"#ffffff","xi":["Everson","Angelo Preciado","Lyanco","Ruan","Renan Lodi","Kevin Castaño","Alexsander","Fred","Alan Minda","Mateo Cassierra","Tomás Cuello"]},{"n":"Athletico-PR","s":"CAP","a":"#c8102e","b":"#151515","xi":["Mycael","Gastón Benavídez","Arthur Dias","Juan Felipe Aguirre","Lucas Esquivel","Luiz Gustavo","Juan Portilla","Jádson","Leozinho","Kevin Viveros","Stiven Mendoza"]},{"n":"Internacional","s":"INT","a":"#e30613","b":"#ffffff","xi":["Sergio Rochet","Bruno Gomes","Guillermo Maripán","Victor Gabriel","Alexandro Bernabei","Rodrigo Villagra","Ronaldo","Thiago Maia","Niclas Eliasson","Alerrandro","Johan Carbonero"]},{"n":"São Paulo","s":"SAO","a":"#e30613","b":"#151515","xi":["Carlos Coronel","Pedro Lima","Rafael Tolói","Sabino","Enzo Díaz","Newton","Pablo Maia","Marcos Antônio","Artur","André Silva","Ferreirinha"]},{"n":"Bragantino","s":"RBB","a":"#ffffff","b":"#d6001c","xi":["Cleiton","Agustín Sant'Anna","Gustavo Marques","Alix Vinicius","Juninho Capixaba","Gabriel","Fabinho","Matheus Fernandes","Lucas Barbosa","Isidro Pitta","Henry Mosquera"]},{"n":"Grêmio","s":"GRE","a":"#0d80bf","b":"#151515","xi":["Weverton","João Pedro","Gustavo Martins","Fabián Balbuena","Marlon","Danilo Barbosa","Filip Krovinovic","Mathías Villasanti","Tetê","Carlos Vinícius","Francis Amuzu"]},{"n":"Coritiba","s":"CFC","a":"#00543a","b":"#ffffff","xi":["Pedro Morisco","Fabricio Bustos","Jacy","Tiago Cóser","Felipe Jonatan","Nicolás Fonseca","Richard","Sebastián Gómez","Lucas Ronier","Pedro Rocha","Breno Lopes"]},{"n":"Vitória","s":"VIT","a":"#d6001c","b":"#151515","xi":["Lucas Arcanjo","Mateus Silva","Riccieli","Cacá","Luan Cândido","Walace","Baralhas","Rúben Ismael","Erick","Renato Kayzer","Renê"]},{"n":"Mirassol","s":"MIR","a":"#f2d200","b":"#1f9e3a","xi":["Walter","Igor Formiga","Willian Machado","Lucas Oliveira","Reinaldo","Neto Moura","Wallisson","Gustavo Cazonatti","Negueba","Bruno Santos","Alesson"]},{"n":"Remo","s":"REM","a":"#0b1f6b","b":"#ffffff","xi":["Ivan","João Lucas","Zé Ivaldo","Tchamba","Marlon","Leonel Picco","Zé Welison","Zé Ricardo","Antonio Galeano","Gabriel Taliari","Jajá"]},{"n":"Chapecoense","s":"CHA","a":"#00843d","b":"#ffffff","xi":["Anderson","Dudu","Doma","João Paulo","Bruno Pacheco","Carvalheira","Camilo","Yago Felipe","Marcinho","Perotti","Maurício Garcez"]},{"n":"Fortaleza","s":"FOR","a":"#0b3d91","b":"#e30613","xi":["João Ricardo","Maílton","Tomás Cardona","Bastos","Gabriel Fuentes","Ryan","Jailson","Ronald","Pedro Henrique","Juan Miritello","Luiz Fernando"]},{"n":"Sport","s":"SPT","a":"#d71920","b":"#151515","xi":["Denis","Claudinho","Marcelo Benevenuto","Marcelo Ajul","Felipinho","Patrick de Paula","Willian Oliveira","Zé Gabriel","Chrystian Barletta","Dudu Teodora","Carlos de Pena"]},{"n":"Goiás","s":"GOI","a":"#00703c","b":"#ffffff","xi":["Tadeu","Rodrigo Soares","Ramon Menezes","Luisão","Nicolas","Filipe Machado","Lucas Rodrigues","Juninho","Wellington Rato","Anselmo Ramon","Kadu"]},{"n":"Vila Nova","s":"VIL","a":"#e30613","b":"#ffffff","xi":["Helton Leite","Hayner","Anderson","Tiago Pagnussat","Willian Formiga","Higor Meritão","João Vieira","Willian Maranhão","Janderson","Dellatorre","Ryan"]},{"n":"Juventude","s":"JUV","a":"#00873e","b":"#ffffff","xi":["Jandrei","Nathan","Messias","Rodrigo Sam","Diogo Barbosa","Lucas Mineiro","Gabriel Pires","Mandaca","Manuel Castro","Alisson Safira","Fábio Lima"]},{"n":"Criciúma","s":"CRI","a":"#f2c400","b":"#151515","xi":["Airton","Willean Lepo","César Martins","Bruno Alves","Marcelo Hermes","Ronald","Eduardo","Jean Irmer","Jhonata Robert","Cauê","Diego Gonçalves"]},{"n":"Furia Novorizontino","s":"NOV","a":"#f2c400","b":"#151515","xi":["Jordi","Madson","Patrick","Lucas Ribeiro","Maykon Jesus","Luís Oyama","Léo Naldi","Marlon","Vinícius Paiva","Carlão","Robson"]},{"n":"CRB","s":"CRB","a":"#e30613","b":"#ffffff","xi":["Matheus Albino","Hereda","Fábio Alemão","Bressan","Lucas Lovat","Patrick de Lucca","Luizão","Lucas Kallyel","Dadá Belmonte","Mikael","Guilherme Pato"]},{"n":"Atlético-GO","s":"ACG","a":"#c8102e","b":"#151515","xi":["Paulo Vítor","Ewerthon","Junior Barreto","Natã","Guilherme Lopes","Netinho","Leandro Vilela","Henrique Freitas","Marrony","Gustavo Coutinho","Gustavo Maia"]},{"n":"São Bernardo","s":"SBE","a":"#f2c400","b":"#151515","xi":["Alex Alves","Rodrigo Ferreira","Jemerson","Augusto","Pará","Romisson","Foguinho","Rodrigo Andrade","Fabrício Daniel","Daniel Amorim","Pedro Vitor"]},{"n":"Operário-PR","s":"OPE","a":"#151515","b":"#ffffff","xi":["Vagner","Mikael Doka","Miranda","José Cuenú","Gabriel Feliciano","Matheus Trindade","Índio","Juan Zuluaga","Berto","Pablo","Maxwell"]},{"n":"Ceará","s":"CEA","a":"#151515","b":"#ffffff","xi":["Richard Costa","Rafael Ramos","Luizão","Éder","Sávio","Zanocelo","Richardson","João Gabriel","Nicolás Ferreira","Wendel","Lenny Lobato"]},{"n":"Cuiabá","s":"CUI","a":"#00843d","b":"#f2c400","xi":["Marcelo Carné","Igor Inocêncio","João Basso","Alan Empereur","Lorenzo","Raul","Calebe Costa","Luiz Otávio","Jean Dias","Pedro Henrique","Kauan Cristtyan"]},{"n":"Avaí","s":"AVA","a":"#0b5fb5","b":"#ffffff","xi":["Igor Bohn","Wallison","Reynaldo","Jefferson","Quaresma","Zé Ricardo","Paulo Vitor","Wenderson","Gaspar","Léo Gamalho","Léo Chú"]},{"n":"América-MG","s":"AME","a":"#00843d","b":"#151515","xi":["Gustavo","Alex Silva","Luca Sosa","Emerson","Tobias Ostchega","Val Soares","Gustavo Barreto","Alê","Matías Segovia","Gonzalo Mastriani","Paulo Victor"]},{"n":"Botafogo-SP","s":"BFC","a":"#d6001c","b":"#ffffff","xi":["Victor Souza","Gabriel Inocêncio","Wallace","Vilar","Patrick Brey","Leandro Maciel","Matheus Sales","Thiaguinho","Kelvin","Hygor","Arthur Caíke"]},{"n":"Athletic Club","s":"ATH","a":"#151515","b":"#ffffff","xi":["Luan Polli","Zeca","Lucas Belezi","Philipe Sampaio","Enzo","Felipe Negrucci","Kauan Rodrigues","Jota","Yarlen","Ronaldo Tavares","Dixon Vera"]},{"n":"Náutico","s":"NAU","a":"#e30613","b":"#ffffff","xi":["Gastón Guruceaga","Matheus Ribeiro","Mateus Silva","Betão","Igor Fernandes","Wenderson","Léo Oliveira","Samuel","Benjamín Borasi","Derek","Vinícius"]},{"n":"Londrina","s":"LON","a":"#3fa9f5","b":"#ffffff","xi":["Mauricio Kozlinski","Nino Paraíba","Heron","Gabriel Lacerda","Kevyn","João Tavares","Chumbinho","Tarik","William Pottker","Gilberto","Herbert"]},{"n":"Ponte Preta","s":"PON","a":"#151515","b":"#ffffff","xi":["Vinicius Ferrari","Júlio","Lucas Cunha","Sergio Palacios","Danilo Barcelos","Murilo","Rodrigo Souza","André Lima","Peu","Brandão","Jonathan Cafu"]}];
// modos que aparecem como "Em breve" e ainda não podem ser jogados; para liberar, tire daqui
const EM_BREVE = ["rebaixados"];
const PALETA = [["#e5342b", "#fff6de"], ["#2459b8", "#fff6de"], ["#1f7a45", "#fff6de"], ["#14202b", "#fff6de"], ["#ffb21f", "#14202b"], ["#7a2230", "#8fd6dd"]];
// o clube da sala: um real (settings.clube) ou um inventado pela turma (clube = -1, com nome e cor)
function clubeDe(st) {
  if (st.clube >= 0 && CLUBES[st.clube]) return CLUBES[st.clube];
  const n = st.nome || "Unidos da Resenha", w = n.split(/\s+/).filter(x => x.length > 2), p = PALETA[st.cor] || PALETA[0];
  return { n, s: (w.length > 2 ? w.slice(0, 3).map(x => x[0]).join("") : n.replace(/[^A-Za-zÀ-ú]/g, "").slice(0, 3)).toUpperCase() || "FC", a: p[0], b: p[1], xi: null };
}
if (false) module.exports = { CLUBES, PALETA, clubeDe };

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
if (false) module.exports = { SETORES, SNOME, CASOS, NOTICIAS, RIVAIS, ADVERS };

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
if (false) module.exports = { SIZES, NBAD, POS, SETOR, FUN };

/* ===== modo Jogo Comprado: regras (roda no servidor; o site só mostra) =====
   Todo mundo joga no mesmo time, mas alguns foram comprados pela máfia das apostas.
   O técnico (fixo, sorteado no começo, nunca é vendido) escala os titulares de cada jogo. Cada jogador
   tem uma posição fixa num 4-3-3; as vagas de quem não foi escalado ficam com jogadores do clube.
   O vestiário aprova ou veta, e os titulares decidem em segredo se jogam pra ganhar ou entregam.
   3 vitórias: o time é campeão (mas os vendidos ainda podem delatar o olheiro).
   3 derrotas: os vendidos ganham (mas o técnico ainda pode abrir a CPI e virar o placar). */
const COMPRADO = (() => {
const ROLE_MS = 16000, VOTE_MS = 30000, CARD_MS = 25000, MATCH_MS = 17000, DEL_MS = 60000, CPI_MS = 75000, NEWS_MS = 30000;
const LIES = 2; // manchetes falsas que os vendidos podem plantar na temporada
const BOTS = ["Tiquinho", "Rodrigão", "Juninho", "Marcão", "Pedrinho", "Fabinho", "Leleco", "Wellington", "Dudu", "Biro-Biro", "Zé Roberto", "Gegê", "Paulinho", "Cacá", "Toninho", "Nenê", "Branco", "Dinei", "Válber", "Edinho", "Washington", "Careca"];
const SUSP = {
  g: ["Frango do goleiro", "Saída de gol desastrada", "Rebote no pé do atacante"],
  d: ["Recuo errado da zaga", "Pênalti bobo da defesa", "Gol contra", "A defesa deixou o atacante passar", "Lateral dormiu na marcação"],
  m: ["Passe errado na saída de bola", "O meio-campo perdeu a marcação", "Expulsão infantil no meio", "Falta boba na entrada da área"],
  a: ["O ataque perdeu gol feito", "Pênalti isolado pelo ataque", "Atacante recuou mal e entregou o contra-ataque"]
};
const GOOD = ["Golaço de fora da área", "Cabeçada no ângulo", "Contra-ataque fatal", "Falta no ângulo", "Tabela na entrada da área", "Gol de bicicleta", "Pênalti convertido", "Chute cruzado"];
function rnd(n) { return Math.floor(Math.random() * n); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function cleanTxt(s, n) { return String(s == null ? "" : s).replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n); }
const gs = S => S.players.filter(p => !p.wait); // quem chega no meio só assiste
function P(S, pid) { return gs(S).find(p => p.pid === pid); }
function isOn(S, pid) { return !S.on || S.on[pid] !== 0; }
function addLog(S, txt, t) { S.log.push({ txt, t: t || 0 }); if (S.log.length > 60) S.log.splice(0, S.log.length - 60); }
function fx(S, o, t) { S.fxN = (S.fxN || 0) + 1; S.fxl = (S.fxl || []).concat([Object.assign({ id: S.fxN, t }, o)]).slice(-8); }
function tlSnap(S) { const G = S.g; if (!G) return; G.tl = G.tl || []; G.tl.push({ m: G.res.length, w: G.res.filter(r => !r.lost).length, l: G.res.filter(r => r.lost).length }); }

function field(S) { return gs(S).filter(p => p.role !== "tecnico"); }
function nField(S) { return Math.min(10, Math.max(3, field(S).length)); }
function need(S) { return SIZES[nField(S)][S.g.m]; }
function twoFails(S) { return nField(S) >= 7 && S.g.m === 3; } // no 4º jogo com 7+ de linha, só perde com 2 entregas
function club(S) { return clubeDe(S.settings); }
function tecPid(S) { const p = gs(S).find(x => x.role === "tecnico"); return p ? p.pid : null; }
function setorOf(p) { return p && p.pos != null ? POS[p.pos].s : "m"; }

function start(S, t) {
  const ids = shuffle(gs(S).map(p => p.pid)), tec = ids[0], rest = ids.slice(1), m = Math.min(15, rest.length);
  const bad = new Set(rest.slice(0, NBAD[m])), good = rest.filter(id => !bad.has(id));
  // posições: o goleiro e um de cada setor primeiro, o resto embaralhado
  const order = [0].concat(shuffle([1, 2, 3, 4]).slice(0, 1), shuffle([5, 6, 7]).slice(0, 1), shuffle([8, 9, 10]).slice(0, 1));
  const restSlots = shuffle([...Array(11).keys()].filter(i => !order.includes(i)));
  // mais de 11 na linha: os que sobram dividem posição com alguém (o técnico escolhe um dos dois)
  const extra = []; while (order.length + restSlots.length + extra.length < rest.length) extra.push(...shuffle([...Array(10).keys()].map(i => i + 1)));
  const slots = shuffle(order.concat(restSlots, extra).slice(0, rest.length));
  gs(S).forEach(p => { p.ready = false; p.used = 0; p.intel = []; delete p.pos; p.role = p.pid === tec ? "tecnico" : bad.has(p.pid) ? "vendido" : "time"; });
  rest.forEach((pid, i) => { P(S, pid).pos = slots[i]; });
  if (S.settings.olh && good.length >= 2) P(S, good[rnd(good.length)]).role = "olheiro";
  const opps = shuffle(CLUBES.map((c, i) => i).filter(i => i !== S.settings.clube)), bn = shuffle(BOTS.slice());
  S.g = { m: 0, res: [], opps, bots: club(S).xi || POS.map((_, i) => bn[i]), rejects: 0, step: "role", dl: t + ROLE_MS, team: [], votes: {}, cards: {}, pw: {}, last: null, tl: [] };
  addLog(S, `Começou a temporada do ${club(S).n}. ${P(S, tec).name} é o técnico. Tem gente comprada no elenco.`, t);
}
function toPick(S, t) {
  const G = S.g; G.step = "pick"; G.team = []; G.votes = {}; G.cards = {}; G.pw = {}; G.dl = t + S.settings.tPick * 1000;
  gs(S).forEach(p => p.ready = false);
}
function doPick(S, ids, t) {
  const G = S.g; G.team = ids; G.votes = {}; G.step = "vote"; G.dl = t + VOTE_MS;
  addLog(S, `O técnico escalou: ${ids.map(id => P(S, id).name).join(", ")}`, t);
}
function voteDone(S, t, timeout) {
  const G = S.g, voters = field(S), live = voters.filter(p => isOn(S, p.pid) || G.votes[p.pid] != null);
  if (!timeout && !live.every(p => G.votes[p.pid] != null)) return false;
  voters.forEach(p => { if (G.votes[p.pid] == null) G.votes[p.pid] = 1; }); // quem não votou aprova
  const yes = voters.filter(p => G.votes[p.pid] === 1).length, no = voters.length - yes, ok = yes > no;
  G.last = { team: G.team.slice(), votes: Object.assign({}, G.votes), ok, m: G.m }; (G.vh = G.vh || []).push({ m: G.m, team: G.team.slice(), votes: Object.assign({}, G.votes) });
  fx(S, { k: "vote", ok, yes, no }, t);
  if (ok) { G.rejects = 0; G.step = "play"; G.cards = {}; G.pw = {}; G.dl = t + CARD_MS; addLog(S, `O vestiário aprovou a escalação (${yes} a ${no})`, t); }
  else {
    G.rejects++; addLog(S, `O vestiário vetou a escalação (${yes} a ${no}). Vetos seguidos: ${G.rejects}`, t);
    if (G.rejects >= 5) return endVendidos(S, "O vestiário rachou: 5 escalações vetadas seguidas", t), true;
    toPick(S, t);
  }
  return true;
}
function cardsDone(S, t, timeout) {
  const G = S.g; if (!timeout && !G.team.every(id => G.cards[id])) return false;
  G.team.forEach(id => { if (!G.cards[id]) G.cards[id] = "ganhar"; });
  const entIds = shuffle(G.team.filter(id => G.cards[id] === "entregar")), ent = entIds.length, lim = twoFails(S) ? 2 : 1;
  let eff = ent, saved = null, pen = null;
  if (G.pw.par && ent) { eff--; saved = G.pw.par; } // paredão anula uma entrega
  let lost = eff >= lim;
  if (lost && G.pw.pen && eff === lim) { const ok = Math.random() < 0.5; pen = { pid: G.pw.pen, ok }; if (ok) lost = false; }
  const opp = CLUBES[G.opps[G.m % G.opps.length]], ev = [];
  let gf, ga;
  if (!lost) { gf = 1 + rnd(3); ga = Math.min(gf - 1, rnd(2)); if (pen && pen.ok) { ga = Math.max(1, ga); gf = ga + 1; } }
  else { ga = Math.max(1, eff) + rnd(2); gf = Math.min(ga - 1, rnd(2)); }
  // quem está em campo: titulares da galera nas suas posições + jogadores do clube no resto
  const onPitch = POS.map((_, i) => { const h = G.team.map(id => P(S, id)).find(p => p && p.pos === i); return h ? { name: h.name, pid: h.pid, i } : { name: G.bots[i], i }; });
  const scorer = () => { const w = onPitch.map(x => POS[x.i].s === "a" ? 5 : POS[x.i].s === "m" ? 3 : POS[x.i].s === "d" ? 1 : 0); let r = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < w.length; i++) { r -= w[i]; if (r < 0) return onPitch[i]; } return onPitch[9]; };
  const mins = new Set(), mn = (a, b) => { let m; do m = a + rnd(b - a); while (mins.has(m)); mins.add(m); return m; };
  const susTxt = id => { const s = setorOf(P(S, id)); const L = SUSP[s]; return { txt: L[rnd(L.length)], set: s }; };
  for (let i = 0; i < gf; i++) { const w = pen && pen.ok && i === gf - 1 ? null : scorer(); ev.push(w ? { m: mn(3, 89), k: "gol", s: 0, txt: GOOD[rnd(GOOD.length)], who: w.name, pos: POS[w.i].k } : { m: mn(86, 95), k: "pen", s: 0, txt: "Pênalti decisivo convertido", who: P(S, pen.pid).name, pos: POS[P(S, pen.pid).pos].k }); }
  const counted = entIds.slice(saved ? 1 : 0);
  for (let i = 0; i < ga; i++) { const sid = counted[i]; if (sid) { const x = susTxt(sid); ev.push({ m: mn(3, 89), k: "gol", s: 1, txt: x.txt, set: x.set, sus: true }); } else ev.push({ m: mn(3, 89), k: "gol", s: 1, txt: "Gol do " + opp.n }); }
  for (let i = ga; i < counted.length; i++) { const x = susTxt(counted[i]); ev.push({ m: mn(3, 89), k: "sus", s: 1, txt: x.txt, set: x.set, sus: true }); }
  if (saved) ev.push({ m: mn(3, 89), k: "def", s: 0, txt: "Defesa milagrosa: o paredão salvou um lance suspeito", who: P(S, saved).name, pos: "GOL", sus: true, set: susTxt(entIds[0]).set });
  if (pen && !pen.ok) ev.push({ m: mn(86, 95), k: "pen", s: 0, txt: "Pênalti decisivo perdido", who: P(S, pen.pid).name, pos: POS[P(S, pen.pid).pos].k, miss: true });
  ev.sort((a, b) => a.m - b.m); let a = 0, b = 0; ev.forEach(e => { if (e.k === "gol" || (e.k === "pen" && !e.miss)) { e.s ? b++ : a++; } e.sc = [a, b]; });
  gf = a; ga = b;
  const R = { m: G.m, team: G.team.slice(), ent: eff, raw: ent, lost, opp: G.opps[G.m % G.opps.length], gf, ga, ev, t, saved: !!saved, pen: pen ? pen.ok : null, sets: counted.map(id => setorOf(P(S, id))), cards: Object.assign({}, G.cards), pw: Object.assign({}, G.pw), xi: onPitch.map(x => x.pid || null) };
  G.res.push(R); G.match = R; G.step = "match"; G.dl = t + MATCH_MS; tlSnap(S);
  addLog(S, `Jogo ${G.m + 1}: ${club(S).s} ${gf} x ${ga} ${opp.s}${eff ? ` · ${eff} ${eff === 1 ? "lance suspeito" : "lances suspeitos"} (${[...new Set(R.sets)].map(s => SETOR[s]).join(", ")})` : ""}`, t);
  return true;
}
function afterMatch(S, t) {
  const G = S.g, W = G.res.filter(r => !r.lost).length, L = G.res.filter(r => r.lost).length;
  if (L >= 3) return endVendidos(S, "O time perdeu 3 jogos: a máfia levou a bolada", t);
  if (W >= 3) {
    const olh = gs(S).find(p => p.role === "olheiro");
    if (olh) { G.step = "delacao"; G.dl = t + DEL_MS; G.del = null; addLog(S, "O time foi campeão... mas os vendidos ainda podem delatar o olheiro", t); return; }
    return finish(S, "time", "O time ganhou 3 jogos e foi campeão", t);
  }
  G.m++;
  if (S.settings.man) { G.step = "news"; G.dl = t + NEWS_MS; G.nw = { sug: {}, lie: null }; return; }
  toMeeting(S, t);
}
function toMeeting(S, t) { const G = S.g; G.step = "meeting"; G.dl = t + S.settings.meet * 1000; gs(S).forEach(p => p.ready = false); }
/* Manchete: depois de cada jogo todo mundo sugere em segredo dois nomes. O jornal sorteia uma das sugestões e publica
   se tem vendido entre os dois. Os vendidos podem trocar a notícia pela contrária, até LIES vezes na temporada.
   Só fecha quando todos enviaram ou no fim do tempo, para a demora não entregar quem plantou. */
function liesLeft(S) { return LIES - ((S.g && S.g.heads) || []).filter(h => h.lie).length; }
function newsDone(S, t, timeout) {
  const G = S.g; if (!timeout && !gs(S).every(p => !isOn(S, p.pid) || G.nw.sug[p.pid])) return false;
  const L = Object.keys(G.nw.sug), by = L.length ? L[rnd(L.length)] : null, ids = shuffle((by ? G.nw.sug[by] : shuffle(field(S).map(p => p.pid)).slice(0, 2)).slice());
  const real = ids.some(id => P(S, id).role === "vendido") ? 1 : 0, lie = G.nw.lie || 0;
  (G.heads = G.heads || []).push({ m: G.m - 1, ids, say: lie ? 1 - real : real, lie, by }); G.nw = null;
  const h = G.heads[G.heads.length - 1]; addLog(S, `Manchete: ${headTxt(S, h)}`, t); fx(S, { k: "news" }, t); toMeeting(S, t); return true;
}
function headTxt(S, h) { const [a, b] = h.ids.map(id => P(S, id).name); return h.say ? `tem vendido entre ${a} e ${b}` : `${a} e ${b} estão limpos`; }
function endVendidos(S, reason, t) {
  const G = S.g;
  if (S.settings.cpi && tecPid(S)) { G.step = "cpi"; G.dl = t + CPI_MS; G.cpiWhy = reason; addLog(S, reason + ". O técnico abriu a CPI das apostas!", t); fx(S, { k: "cpi" }, t); return; }
  finish(S, "vendidos", reason, t);
}
function finish(S, side, reason, t) {
  S.phase = "fim";
  S.win = { side, reason, t, rank: gs(S).map(p => ({ pid: p.pid, role: p.role, pos: p.pos, won: side === "vendidos" ? p.role === "vendido" : p.role !== "vendido" })).sort((a, b) => b.won - a.won) };
}
function usePower(S, p, a, t) {
  const G = S.g; if (!S.settings.fun || p.used || p.pos == null || p.role === "tecnico") return false;
  const f = FUN[setorOf(p)]; if (!f || a.k !== f.k) return false;
  if (f.k === "par" || f.k === "pen") {
    if (G.step !== "play" || !G.team.includes(p.pid) || G.pw[f.k]) return false;
    G.pw[f.k] = p.pid; p.used = 1; return true;
  }
  if (G.step !== "meeting") return false;
  if (f.k === "mar") {
    const R = G.res[G.res.length - 1], tg = P(S, String(a.pid)); if (!R || !tg || tg.pid === p.pid || !R.team.includes(tg.pid)) return false;
    p.used = 1; p.intel.push({ k: "mar", pid: tg.pid, m: R.m, v: R.cards[tg.pid] }); return true;
  }
  if (f.k === "lei") {
    const ids = Array.isArray(a.ids) ? [...new Set(a.ids.map(String))] : []; if (ids.length !== 2 || ids.includes(p.pid) || !ids.every(id => { const x = P(S, id); return x && x.role !== "tecnico"; })) return false;
    p.used = 1; p.intel.push({ k: "lei", m: (G.res[G.res.length - 1] || { m: 0 }).m, ids, v: ids.some(id => P(S, id).role === "vendido") ? 1 : 0 }); return true;
  }
  return false;
}

function applyAction(S, a, pid, t) {
  const p = P(S, pid); if (!p || S.phase !== "game") return false;
  const host = pid === S.hostPid;
  const G = S.g; if (!G) return false;
  if (a.t === "endgame" && host) { finish(S, "ninguem", "O anfitrião encerrou a temporada", t); return true; }
  if (a.t === "ready" && (G.step === "role" || G.step === "meeting")) {
    p.ready = true;
    if (gs(S).filter(x => isOn(S, x.pid)).every(x => x.ready)) toPick(S, t);
    return true;
  }
  if (a.t === "pick" && G.step === "pick" && p.role === "tecnico") {
    const ids = Array.isArray(a.ids) ? [...new Set(a.ids.map(String))] : []; if (ids.length !== need(S) || !ids.every(id => { const x = P(S, id); return x && x.role !== "tecnico"; }) || new Set(ids.map(id => P(S, id).pos)).size !== ids.length) return false;
    doPick(S, ids, t); return true;
  }
  if (a.t === "vote" && G.step === "vote" && p.role !== "tecnico") { G.votes[pid] = a.v ? 1 : 0; voteDone(S, t); return true; }
  if (a.t === "card" && G.step === "play" && G.team.includes(pid)) {
    const v = a.v === "entregar" && p.role === "vendido" ? "entregar" : "ganhar"; G.cards[pid] = v; cardsDone(S, t); return true;
  }
  if (a.t === "news" && G.step === "news") {
    const ids = Array.isArray(a.ids) ? [...new Set(a.ids.map(String))] : [];
    if (G.nw.sug[pid] || ids.length !== 2 || ids.includes(pid) || !ids.every(id => { const x = P(S, id); return x && x.role !== "tecnico"; })) return false;
    G.nw.sug[pid] = ids; if (a.lie && p.role === "vendido" && !G.nw.lie && liesLeft(S) > 0) G.nw.lie = pid;
    newsDone(S, t); return true;
  }
  if (a.t === "power") return usePower(S, p, a, t);
  if (a.t === "skip" && G.step === "match") { G.dl = Math.min(G.dl, t + 600); return true; }
  if (a.t === "delata" && G.step === "delacao" && p.role === "vendido") {
    const tg = P(S, String(a.pid)); if (!tg || tg.role === "vendido" || tg.role === "tecnico") return false;
    G.del = { by: pid, pid: tg.pid };
    if (tg.role === "olheiro") finish(S, "vendidos", `Os vendidos delataram o olheiro (${tg.name}) e anularam o título`, t);
    else finish(S, "time", `O time foi campeão: os vendidos delataram ${tg.name}, que não era o olheiro`, t);
    return true;
  }
  if (a.t === "cpi" && G.step === "cpi" && p.role === "tecnico") {
    const ids = Array.isArray(a.ids) ? [...new Set(a.ids.map(String))] : [], nb = gs(S).filter(x => x.role === "vendido").length;
    if (ids.length !== nb || !ids.every(id => { const x = P(S, id); return x && x.role !== "tecnico"; })) return false;
    const hit = ids.filter(id => P(S, id).role === "vendido").length; G.cpi = { ids, hit };
    if (hit === nb) finish(S, "time", `A CPI das apostas pegou todos os vendidos: o técnico ${p.name} virou o placar`, t);
    else finish(S, "vendidos", `${G.cpiWhy}. A CPI do técnico acertou ${hit} de ${nb} e acabou em pizza`, t);
    return true;
  }
  return false;
}
function gameTick(S, t) {
  if (S.phase !== "game" || !S.g) return false;
  const G = S.g;
  if (G.step === "role" && t >= G.dl) { toPick(S, t); return true; }
  if (G.step === "pick") {
    const tec = tecPid(S);
    if (tec && !isOn(S, tec) && G.dl - t > 6000) { G.dl = t + 6000; return true; }
    if (t >= G.dl) { doPick(S, shuffle(field(S).map(p => p.pid)).slice(0, need(S)), t); return true; }
  }
  if (G.step === "vote" && t >= G.dl) return voteDone(S, t, true);
  if (G.step === "play") { if (t >= G.dl || G.team.every(id => !isOn(S, id) || G.cards[id])) { if (t >= G.dl || G.team.every(id => G.cards[id])) return cardsDone(S, t, true); } }
  if (G.step === "match" && t >= G.dl) { afterMatch(S, t); return true; }
  if (G.step === "news" && (t >= G.dl || gs(S).every(p => !isOn(S, p.pid) || G.nw.sug[p.pid]))) return newsDone(S, t, true);
  if (G.step === "meeting" && t >= G.dl) { toPick(S, t); return true; }
  if (G.step === "delacao" && t >= G.dl) { finish(S, "time", "O time ganhou 3 jogos e foi campeão (os vendidos não delataram ninguém)", t); return true; }
  if (G.step === "cpi" && t >= G.dl) { finish(S, "vendidos", `${G.cpiWhy}. O técnico não fechou a CPI a tempo`, t); return true; }
  return false;
}
// o que cada um pode ver: só o próprio papel (vendidos se conhecem; o olheiro sabe quem são os vendidos; o técnico todos veem)
function view(S, pid) {
  const V = JSON.parse(JSON.stringify(S)); delete V.seqs; V.dl = V.g && !["fim"].includes(S.phase) ? V.g.dl : 0; delete V.fxl; delete V.fxN;
  const me = P(S, pid), open = S.phase === "fim";
  V.players.forEach(x => {
    const R = P(S, x.pid);
    if (x.pid !== pid && !open) { delete x.intel; }
    if (open || !R || !R.role || R.role === "tecnico") return;
    const see = x.pid === pid || (me && me.role === "vendido" && R.role === "vendido") || (me && me.role === "olheiro" && R.role === "vendido");
    if (!see) delete x.role; else if (x.pid !== pid && me.role === "olheiro") x.role = "vendido";
    if (x.pid !== pid && !(me && me.role === "vendido" && R.role === "vendido")) delete x.used;
  });
  if (V.g && !open) {
    const G = S.g;
    if (G.step === "vote") V.g.votes = Object.fromEntries(Object.keys(G.votes).map(k => [k, k === pid ? G.votes[k] : -1]));
    V.g.cards = Object.fromEntries(Object.keys(G.cards).map(k => [k, k === pid ? G.cards[k] : "ok"]));
    V.g.pw = Object.fromEntries(Object.entries(G.pw || {}).filter(([, v]) => v === pid));
    V.g.res.forEach(r => { delete r.cards; delete r.pw; }); // quem usou função e quem sugeriu a manchete só aparecem no replay do fim
    if (V.g.heads) V.g.heads.forEach(h => { delete h.by; });
    if (V.g.match) { delete V.g.match.cards; delete V.g.match.pw; }
    if (V.g.del) delete V.g.del;
    // manchete: ninguém vê a sugestão dos outros; só os vendidos sabem o que foi plantado
    const bad = me && me.role === "vendido"; if (V.g.heads && !bad) V.g.heads.forEach(h => { delete h.lie; });
    if (V.g.nw) V.g.nw = { sug: Object.fromEntries(Object.keys(G.nw.sug).map(k => [k, k === pid ? G.nw.sug[k] : 1])), lie: bad ? G.nw.lie : null };
  }
  return V;
}
function comeca(S, t) { S.log = []; S.win = null; S.fxl = []; S.phase = "game"; S.phaseT = t; start(S, t); }
return { min: 4, comeca, applyAction, gameTick, view };
})();

/* ===== modo Rebaixados: regras =====
   Roda no servidor da sala. O estado S fica só no servidor; cada jogador recebe view(S, pid),
   sem os papéis, as escolhas e as sabotagens dos outros. */
const REBAIXADOS = (() => {
const CASA_INI = 60, CRISE = 35, SALVA = 4; // SALVA: clubes que caem na parte de baixo da tabela
const T_PAPEL = 25000, T_BOL = 30000, T_JOGO = 17000, T_VER = 9000;
const DECAI = 12, UCASO = 14, UPLANT = 24, META = 1.3; // equilíbrio: quanto cada setor perde por rodada, quanto valem os problemas e o plantão, pontos por rodada para escapar
const CHAIN = { financas: "futebol", futebol: "torcida", saude: "futebol", torcida: "financas" };

function rnd(n) { return Math.floor(Math.random() * n); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
function cleanTxt(s, n) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n); }
function P(S, pid) { return S.players.find(p => p.pid === pid); }
function ativos(S) { return S.players.filter(p => !p.wait); }
function podem(S) { return ativos(S).filter(p => !susp(S, p.pid)); }
function susp(S, pid) { return !!(S.susp && S.susp[pid] >= S.round); }
function isOn(S, pid) { return !S.on || S.on[pid] !== 0; }
function phase(S, k, t, ms) { S.phase = k; S.phaseT = t; S.dl = ms ? t + ms : 0; S.pronto = {}; }
function qtdTraidores(n, modo) {
  if (modo === "nenhum") return 0;
  const T = n <= 6 ? [0, 1, 1, 1] : n <= 9 ? [0, 1, 1, 2, 2] : n <= 12 ? [0, 1, 2, 2, 2, 3] : [1, 1, 2, 2, 3];
  const k = T[rnd(T.length)]; return modo === "sempre" ? Math.max(1, k) : k;
}
function start(S, t) {
  S.players.forEach(p => { p.wait = false; });
  const ids = shuffle(S.players.map(p => p.pid)), n = ids.length, R = S.settings.rounds;
  ids.forEach((pid, i) => { P(S, pid).setor = SETORES[i % 4]; });
  S.role = {}; shuffle(ids.slice()).slice(0, qtdTraidores(n, S.settings.tr)).forEach(pid => { S.role[pid] = 1; });
  S.round = 0; S.game++; S.nivel = {}; S.crise = {}; SETORES.forEach(d => { S.nivel[d] = CASA_INI; S.crise[d] = 0; });
  S.caixa = Math.ceil(n * .6); S.susp = {}; S.usou = {}; S.mala = {}; S.priv = {}; S.hist = []; S.reuFeita = 0; S.ligou = {}; S.st = {}; S.usados = []; S.nots = shuffle(NOTICIAS.map((_, i) => i));
  ids.forEach(pid => { S.st[pid] = { pagou: 0, gamb: 0, ok: 0, empurrou: 0, sab: 0, plant: 0, certo: 0, susp: 0 }; });
  // a tabela já vem com a pontuação final de cada rival sorteada; o que muda é em quais rodadas eles pontuam
  const corte = R * (S.settings.tr === "nenhum" ? 1.7 : META), alvo = [corte * .55, corte * .7, corte * .85, corte, corte + 2.4, corte + 3.6, corte + 5];
  const outros = CLUBES.map(c => c.n).filter(n => n !== clubeDe(S.settings).n), nomes = shuffle(outros.slice(0, 20)).slice(0, RIVAIS); // rivais e adversários da Série A
  S.tab = nomes.map((nome, i) => { const ini = 28 + [-1, -2, -1, 0, 1, 2, 3][i], plano = Array(R).fill(0); let f = Math.round(alvo[i] + Math.random() * 1.6 - .8), k = 0; while (f > 0 && k++ < 300) { const j = rnd(R), a = plano[j] === 0 ? (Math.random() < .6 && f >= 3 ? 3 : 1) : 0; plano[j] += a; f -= a; } return { nome, pts: ini, plano }; });
  S.pts = 27; const resto = shuffle(outros.slice(0, 20).filter(n => !nomes.includes(n))); S.adv = shuffle(ADVERS.slice()).slice(0, R).map((x, i) => [resto[i % resto.length], x]); while (S.adv.length < R) S.adv.push([resto[rnd(resto.length)], ADVERS[rnd(ADVERS.length)]]);
  phase(S, "papel", t, T_PAPEL);
}
function staff(S, d) { return podem(S).filter(p => p.setor === d); }
function novaRodada(S, t) {
  S.round++; S.caso = {}; S.loc = {}; S.op = {}; S.sab = {}; S.bonus = 0; S.malaR = 0; S.avisos = [];
  const n = ativos(S).length, not = NOTICIAS[S.nots[(S.round - 1) % S.nots.length]];
  S.not = not;
  let entra = Math.round(n * .5) + not[3] + (S.nivel.torcida >= 65 ? 1 : 0) - (S.crise.financas ? 1 : 0);
  S.entrou = Math.max(1, entra); S.caixa = Math.min(n * 2, S.caixa + S.entrou);
  S.nivel[not[1]] = clamp(S.nivel[not[1]] + not[2], 0, 100);
  podem(S).forEach(p => {
    let L = CASOS[p.setor].map((_, i) => p.setor + i).filter(k => !S.usados.includes(k)); if (!L.length) { S.usados = S.usados.filter(k => k.indexOf(p.setor) !== 0); L = CASOS[p.setor].map((_, i) => p.setor + i).filter(k => !Object.values(S.caso).some(c => c.k === k)); }
    const k = L[rnd(L.length)]; S.usados.push(k); const i = +k.slice(p.setor.length);
    S.caso[p.pid] = { k, d: p.setor, i, alvo: shuffle(SETORES.filter(x => x !== p.setor))[0] }; S.loc[p.pid] = p.setor;
  });
  phase(S, "trabalho", t, S.settings.tWork * 1000);
}
function fechaTrabalho(S, t) {
  const n = ativos(S).length, antes = Object.assign({}, S.nivel), D = {}, B = {};
  SETORES.forEach(d => { D[d] = -(DECAI + (S.settings.tr === "nenhum" ? 2 : 0)) * (.4 + S.nivel[d] / 100); B[d] = { itens: [], plant: 0, ruim: 0, cadeia: 0 }; });
  SETORES.forEach(d => { if (S.crise[d]) { const x = -4 * Math.min(2, S.crise[d]); D[CHAIN[d]] += x; B[CHAIN[d]].cadeia += x; B[CHAIN[d]].de = d; } });
  const cam = {};
  podem(S).forEach(p => {
    const c = S.caso[p.pid], u = UCASO / Math.max(1, staff(S, p.setor).length), st = S.st[p.pid]; if (!c) return; let op = S.op[p.pid] || "nada", res;
    if (op === "pagar") { D[p.setor] += u; res = "ok"; st.pagou++; }
    else if (op === "gamb") { st.gamb++; if (Math.random() < .55) { D[p.setor] += u * .85; res = "ok"; st.ok++; } else { D[p.setor] -= u * .8; res = "ruim"; } }
    else if (op === "empurrar") { D[c.alvo] -= Math.min(9, u * .7); res = "foi"; st.empurrou++; B[c.alvo].itens.push({ k: c.k, r: "veio", de: p.setor }); }
    else if (op === "sab") { D[p.setor] -= Math.max(9, u); res = "ruim"; st.sab++; }
    else { D[p.setor] -= u * .5; res = "nada"; }
    B[p.setor].itens.push({ k: c.k, r: res }); cam[p.pid] = { op, r: res };
  });
  const salas = {};
  SETORES.forEach(d => {
    const L = podem(S).filter(p => S.loc[p.pid] === d), sb = L.filter(p => S.sab[p.pid]), h = L.length - sb.length;
    let g = UPLANT / n * h; if (g > 13) g = 13 + (g - 13) * .35; L.forEach(p => { if (S.sab[p.pid]) S.st[p.pid].sab++; else S.st[p.pid].plant++; });
    const acid = L.length && Math.random() < .13, ruim = sb.length ? 11 + 4 * (sb.length - 1) : acid ? 9 : 0;
    if (!staff(S, d).length) D[d] -= 6;
    D[d] += g - ruim; B[d].plant = Math.round(g); B[d].ruim = ruim ? 1 : 0;
    salas[d] = { quem: L.map(p => p.pid), foi: sb.length ? "sab" : acid ? "acid" : "" , sabs: sb.map(p => p.pid) };
  });
  SETORES.forEach(d => { S.nivel[d] = Math.round(clamp(S.nivel[d] + D[d], 0, 100)); B[d].de0 = antes[d]; B[d].para = S.nivel[d]; const era = S.crise[d]; S.crise[d] = S.nivel[d] < CRISE ? era + 1 : 0; B[d].nova = !era && S.crise[d] ? 1 : 0; });
  S.bol = B; S.hist.push({ r: S.round, cam, salas, mala: S.malaR ? S.malaPid : null });
  phase(S, "boletim", t, T_BOL);
}
function forca(S) { const v = S.nivel; return v.futebol * .4 + v.saude * .25 + v.torcida * .2 + v.financas * .15; }
function jogo(S, t) {
  const a = S.adv[S.round - 1], f = forca(S) + (S.bonus || 0) - (S.malaR ? 20 : 0), dif = f - (55 + a[1] * .7) + (Math.random() * 18 - 9);
  const r = dif > 4.5 ? "V" : dif > -4.5 ? "E" : "D";
  let gp = r === "V" ? 1 + rnd(3) : r === "E" ? rnd(3) : rnd(2), gc = r === "V" ? rnd(gp) : r === "E" ? gp : gp + 1 + rnd(2);
  const est = S.malaR || Math.random() < .12, v = S.nivel, pior = SETORES.slice().sort((x, y) => v[x] - v[y])[0], melhor = SETORES.slice().sort((x, y) => v[y] - v[x])[0];
  const RUIM = { futebol: ["Zaga bate cabeça e a bola sobra", "Ninguém marcou o segundo pau"], financas: ["Atacante para no meio do lance e pergunta do salário", "Chuteira sem sola, escorregão na área"], saude: ["Lateral sente a coxa e pede para sair", "O time não aguenta mais correr"], torcida: ["Vaia toma conta e o goleiro se assusta", "Silêncio no estádio, só se ouve o rival"] };
  const BOM = { futebol: ["Jogada ensaiada sai igual ao treino", "Tabela linda pela direita"], financas: ["Com o bicho em dia, o volante vira leão", "Chuteira nova, chute no ângulo"], saude: ["Fôlego sobrando, contra-ataque veloz", "O camisa 10 voltou inteiro"], torcida: ["A arquibancada empurra e o time vai junto", "O bumbo acelera e a defesa rival treme"] };
  const L = []; for (let i = 0; i < gp; i++) L.push({ g: 1, t: BOM[i % 2 ? SETORES[rnd(4)] : melhor][rnd(2)] }); for (let i = 0; i < gc; i++) L.push({ g: -1, t: RUIM[i % 2 ? SETORES[rnd(4)] : pior][rnd(2)] });
  if (est) L.push({ g: 0, t: "Lance muito estranho. O juiz mandou seguir" }); shuffle([dif > 0 ? "Bola na trave do adversário" : "Nosso goleiro salva em cima da linha", "O técnico chuta a garrafinha de água", "Cachorro invade o campo e dribla dois", "Escanteio batido direto para fora", "Falta perigosa explode na barreira"]).slice(0, Math.max(0, 5 - L.length)).forEach(x => L.push({ g: 0, t: x }));
  shuffle(L); const mins = L.map(() => 4 + rnd(86)).sort((x, y) => x - y); L.forEach((x, i) => { x.m = mins[i]; });
  S.jogo = { adv: a[0], gp, gc, r, L, ant: { pos: posicao(S), pts: S.pts, tab: S.tab.map(x => ({ nome: x.nome, pts: x.pts })) } }; S.pts += r === "V" ? 3 : r === "E" ? 1 : 0;
  S.tab.forEach(x => { x.pts += x.plano[S.round - 1] || 0; });
  S.nivel.torcida = clamp(S.nivel.torcida + (r === "V" ? 5 : r === "D" ? -4 : 0), 0, 100);
  S.hist[S.hist.length - 1].jogo = { adv: a[0], gp, gc, r }; S.hist[S.hist.length - 1].pos = posicao(S);
  phase(S, "jogo", t, T_JOGO);
}
function posicao(S) { return 13 + S.tab.filter(x => x.pts > S.pts).length; } // empate salva: somos o time da casa
function salvo(S) { return posicao(S) <= 20 - SALVA; }
function depoisJogo(S, t) {
  if (S.round >= S.settings.rounds) return fim(S, t);
  if (S.chamou || (S.round >= 2 && S.round % 2 === 0)) return reuniao(S, t);
  novaRodada(S, t);
}
function reuniao(S, t) { S.voto = {}; S.quemChamou = S.chamou || ""; S.chamou = ""; phase(S, "reuniao", t, S.settings.tMeet * 1000); }
function fechaVoto(S, t) {
  const c = {}; Object.values(S.voto).forEach(v => { c[v || "-"] = (c[v || "-"] || 0) + 1; });
  const top = Object.entries(c).sort((a, b) => b[1] - a[1]); let alvo = "";
  if (top.length && top[0][0] !== "-" && (!top[1] || top[1][1] < top[0][1])) alvo = top[0][0];
  Object.entries(S.voto).forEach(([q, v]) => { if (v && S.role[v]) S.st[q].certo++; });
  if (alvo) { S.susp[alvo] = S.round + 2; S.st[alvo].susp++; }
  S.ver = { alvo, voto: S.voto, c }; S.hist[S.hist.length - 1].susp = alvo;
  phase(S, "veredito", t, T_VER);
}
function fim(S, t) { S.salvo = salvo(S); S.pos = posicao(S); phase(S, "fim", t, 0); }
function votantes(S) { return podem(S); }
function todos(S, L, f) { const on = L.filter(p => isOn(S, p.pid)); return on.length > 0 && on.every(f); }
function gameTick(S, t) {
  const v = S.dl && t >= S.dl, ok = L => todos(S, L, p => S.pronto[p.pid]);
  if (S.phase === "papel" && (v || ok(ativos(S)))) { novaRodada(S, t); return true; }
  if (S.phase === "trabalho" && (v || ok(podem(S)))) { fechaTrabalho(S, t); return true; }
  if (S.phase === "boletim" && (v || ok(ativos(S)))) { jogo(S, t); return true; }
  if (S.phase === "jogo" && v) { depoisJogo(S, t); return true; }
  if (S.phase === "reuniao" && (v || todos(S, votantes(S), p => p.pid in S.voto))) { fechaVoto(S, t); return true; }
  if (S.phase === "veredito" && v) { novaRodada(S, t); return true; }
  return false;
}
function priv(S, pid, o) { (S.priv[pid] = S.priv[pid] || []).push(Object.assign({ r: S.round }, o)); }
function applyAction(S, a, pid, t) {
  const p = P(S, pid); if (!p) return false; const host = S.hostPid === pid, pode = !p.wait && S.role && !susp(S, pid);
  switch (a.t) {
    case "pula": if (!host || !S.dl || t - S.phaseT < 3000) return false; S.dl = t; return true;
    case "caso": if (S.phase !== "trabalho" || !pode || S.pronto[pid] || !S.caso[pid]) return false; {
      const old = S.op[pid], op = a.op; if (!["pagar", "gamb", "empurrar", "sab"].includes(op) || old === op) return false;
      if (op === "sab" && (!S.role[pid] || S.sab[pid])) return false; if (op === "pagar" && S.caixa < 1) return false;
      if (old === "pagar") S.caixa++; if (op === "pagar") S.caixa--; S.op[pid] = op; return true; }
    case "sala": if (S.phase !== "trabalho" || !pode || S.pronto[pid] || !SETORES.includes(a.d)) return false; S.loc[pid] = a.d; return true;
    case "sabsala": if (S.phase !== "trabalho" || !pode || S.pronto[pid] || !S.role[pid] || S.op[pid] === "sab") return false; if (S.sab[pid]) delete S.sab[pid]; else S.sab[pid] = 1; return true;
    case "mala": if (S.phase !== "trabalho" || !pode || !S.role[pid] || S.mala[pid]) return false; S.mala[pid] = S.round; S.malaR = 1; S.malaPid = pid; return true;
    case "pronto": if (S.phase === "trabalho" && (!pode || !S.op[pid])) return false; if (!["papel", "trabalho", "boletim"].includes(S.phase) || p.wait) return false; S.pronto[pid] = 1; return true;
    case "convocar": if (!["boletim", "jogo"].includes(S.phase) || !pode || S.ligou[pid] || S.chamou || S.round >= S.settings.rounds || S.round % 2 === 0) return false; S.ligou[pid] = 1; S.chamou = pid; return true;
    case "voto": if (S.phase !== "reuniao" || !pode || pid in S.voto) return false; if (a.p && (a.p === pid || !podem(S).some(x => x.pid === a.p))) return false; S.voto[pid] = a.p || ""; return true;
    case "carta": {
      if (!["trabalho", "boletim", "reuniao"].includes(S.phase) || !pode || S.usou[pid]) return false; const ult = S.hist[S.hist.length - 1];
      if (p.setor === "futebol") { if (S.phase !== "trabalho") return false; S.bonus += 12; S.avisos.push("Alguém do Futebol fez uma preleção de arrepiar. O time entra mais forte."); }
      else if (p.setor === "saude") { if (S.phase !== "trabalho" || !SETORES.includes(a.d)) return false; S.nivel[a.d] = clamp(S.nivel[a.d] + 16, 0, 100); if (S.nivel[a.d] >= CRISE) S.crise[a.d] = 0; S.avisos.push("Pronto-socorro em " + SNOME[a.d] + ": o setor respirou."); }
      else if (p.setor === "financas") { const c = ult && ult.cam[a.p]; if (!c || a.p === pid) return false; priv(S, pid, { k: "aud", p: a.p, op: c.op, de: ult.r }); }
      else { const s = ult && ult.salas[a.d]; if (!s) return false; priv(S, pid, { k: "radio", d: a.d, foi: s.foi, de: ult.r }); }
      S.usou[pid] = 1; return true; }
  }
  return false;
}
/* ---------- o que cada um pode ver ---------- */
function view(S, pid) {
  const p = P(S, pid), f = S.phase === "fim", V = base(S);
  if (S.phase === "lobby" || !S.role) return V;
  Object.assign(V, { nivel: S.nivel, crise: S.crise, caixa: S.caixa, entrou: S.entrou, susp: S.susp, loc: S.loc, not: S.not, pts: S.pts, pos: posicao(S), tab: S.tab.map(x => ({ nome: x.nome, pts: x.pts })), prox: S.adv[Math.max(0, S.round - 1)], pronto: S.pronto, avisos: S.avisos, chamou: S.chamou, euLiguei: !!S.ligou[pid], euUsei: !!S.usou[pid], euMala: S.mala[pid] || 0, priv: S.priv[pid] || [], traidor: p && !p.wait ? !!S.role[pid] : false, op: (S.op || {})[pid] || "", sab: !!(S.sab || {})[pid], quemChamou: S.quemChamou });
  if (S.caso && p && !p.wait) { V.caso = {}; Object.keys(S.caso).forEach(q => { if (q === pid || S.caso[q].d === p.setor) V.caso[q] = S.caso[q]; }); }
  V.res = S.hist.map(h => ({ r: h.r, jogo: h.jogo, pos: h.pos, susp: h.susp, salas: Object.fromEntries(SETORES.map(d => [d, { quem: h.salas[d].quem, ruim: !!h.salas[d].foi }])) }));
  if (S.phase === "trabalho") V.res = V.res.filter(h => h.r < S.round);
  if (["boletim", "jogo"].includes(S.phase)) V.bol = S.bol; if (S.phase === "jogo") V.jogo = S.jogo;
  if (S.phase === "reuniao") { V.votou = Object.keys(S.voto); V.meuVoto = S.voto[pid]; } if (S.phase === "veredito") V.ver = S.ver;
  if (f) Object.assign(V, { salvo: S.salvo, pos: S.pos, role: S.role, st: S.st, hist: S.hist });
  return V;
}
return { min: 5, comeca: start, applyAction, gameTick, view, posicao, salvo, ativos, podem, susp, forca, P };
})();

/* ===== Traíra FC: a sala =====
   O que os dois modos têm em comum: pessoas, clube, decoração da sede, começar e recomeçar.
   As regras de cada modo ficam em comprado.js e rebaixados.js. O estado S fica só no servidor. */
const CORES = ["#e5342b", "#2f7f93", "#ffb21f", "#5b8c3a", "#8a4fbf", "#ff7a1f", "#2459b8", "#d9488b", "#16a08a", "#8b5a34", "#6d7a86", "#c2b21a", "#a3232f", "#4db3e6", "#3b3f8f", "#f08a74"];
const MAX_PLAYERS = 16, MODOS = { comprado: COMPRADO, rebaixados: REBAIXADOS }, ITENS = 16, POR_PESSOA = 3, PAREDES = 6;
const DEF = { modo: "comprado", clube: 0, nome: "Unidos da Resenha", cor: 0, olh: 1, fun: 1, cpi: 1, man: 1, tPick: 90, meet: 60, rounds: 10, tr: "surpresa", tWork: 75, tMeet: 90 };
const OPC = { modo: ["comprado", "rebaixados"], clube: [-1].concat(CLUBES.map((_, i) => i)), cor: PALETA.map((_, i) => i), olh: [0, 1], fun: [0, 1], cpi: [0, 1], man: [0, 1], tPick: [60, 90, 120], meet: [45, 60, 90], rounds: [6, 8, 10], tr: ["surpresa", "sempre", "nenhum"], tWork: [50, 75, 110], tMeet: [60, 90, 150] };
const limpa = (s, n) => String(s == null ? "" : s).replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
const modo = S => MODOS[S.settings.modo];
function newGame(code, pid, name, look, x) {
  const S = { code, owner: pid, hostPid: pid, phase: "lobby", dl: 0, settings: Object.assign({}, DEF), players: [], round: 0, chat: [], on: {}, rev: 0, seqs: {}, game: 0, deco: {}, par: {} };
  entra(S, pid, name, look); ["modo", "clube"].forEach(k => { if (x && OPC[k].includes(x[k])) S.settings[k] = x[k]; }); return S;
}
function entra(S, pid, name, look) {
  if (S.players.some(p => p.pid === pid) || S.players.length >= MAX_PLAYERS) return false;
  const used = S.players.map(p => p.color);
  S.players.push({ pid, name: limpa(name, 14) || "Sem nome", look: limpa(look, 44), color: CORES.find(c => !used.includes(c)) || CORES[0], wait: S.phase !== "lobby" }); return true;
}
// volta para a sala de espera sem deixar nada da partida anterior
function zera(S) {
  const fica = ["code", "owner", "hostPid", "settings", "players", "chat", "on", "rev", "seqs", "game", "deco", "par", "now"];
  Object.keys(S).forEach(k => { if (!fica.includes(k)) delete S[k]; });
  S.players = S.players.map(p => ({ pid: p.pid, name: p.name, look: p.look, color: p.color, wait: false })); S.phase = "lobby"; S.dl = 0; S.round = 0;
}
function comeca(S, t) { const m = modo(S); if (S.players.length < m.min) return false; S.game++; m.comeca(S, t); return true; }
function applyAction(S, a, pid, t) {
  if (!a || typeof a !== "object") return false;
  if (a.t === "join") return entra(S, pid, a.name, a.look);
  const p = S.players.find(x => x.pid === pid); if (!p) return false; const host = S.hostPid === pid, sala = S.phase === "lobby";
  switch (a.t) {
    case "eu": p.name = limpa(a.name, 14) || p.name; p.look = limpa(a.look, 44); return true;
    case "chat": { const x = limpa(a.txt, 160); if (!x) return false; S.chat.push({ pid, x }); if (S.chat.length > 60) S.chat.shift(); return true; }
    case "cor": if (!sala || !CORES.includes(a.c) || S.players.some(x => x.color === a.c)) return false; p.color = a.c; return true;
    case "kick": if (!host || !sala || a.pid === pid) return false; S.players = S.players.filter(x => x.pid !== a.pid); delete S.deco[a.pid]; return true;
    case "leave": if (!sala) return false; S.players = S.players.filter(x => x.pid !== pid); delete S.deco[pid]; if (host && S.players[0]) S.hostPid = S.players[0].pid; return true;
    case "set": if (!host || !sala) return false; if (a.k === "nome") { S.settings.nome = limpa(a.v, 22) || DEF.nome; S.settings.clube = -1; return true; } if (!Object.prototype.hasOwnProperty.call(OPC, a.k) || !OPC[a.k].includes(a.v)) return false; S.settings[a.k] = a.v; return true;
    // decoração: cada pessoa manda a lista inteira dos próprios objetos [objeto, sala, x, y]
    case "deco": { if (!sala || !Array.isArray(a.L) || a.L.length > POR_PESSOA) return false; const L = a.L.map(i => Array.isArray(i) ? [i[0] | 0, String(i[1]), Math.round(+i[2]), Math.round(+i[3])] : []); if (!L.every(i => i[0] >= 0 && i[0] < ITENS && SETORES.includes(i[1]) && i[2] >= 0 && i[2] <= 400 && i[3] >= 0 && i[3] <= 200)) return false; S.deco[pid] = L; return true; }
    case "parede": if (!sala || !SETORES.includes(a.d) || !(a.v >= 0 && a.v < PAREDES)) return false; S.par[a.d] = a.v | 0; return true;
    case "start": return host && sala ? comeca(S, t) : false;
    case "again": if (!host || S.phase !== "fim") return false; zera(S); return true;
    case "revanche": if (!host || S.phase !== "fim") return false; zera(S); comeca(S, t); return true;
  }
  return sala ? false : modo(S).applyAction(S, a, pid, t);
}
function gameTick(S, t) { return S.phase === "lobby" || S.phase === "fim" ? false : modo(S).gameTick(S, t); }
function base(S) { return { code: S.code, owner: S.owner, hostPid: S.hostPid, phase: S.phase, phaseT: S.phaseT, dl: S.dl, settings: S.settings, players: S.players, round: S.round, on: S.on, chat: S.chat, now: S.now, rev: S.rev, game: S.game, deco: S.deco, par: S.par }; }
function view(S, pid) { return S.phase === "lobby" ? base(S) : modo(S).view(S, pid); }

/* ===== Servidor das salas (Cloudflare Worker + Durable Object) =====
   O jogo roda AQUI. Os jogadores mandam ações e recebem pelo WebSocket só o que podem ver.
   O build.py junta este arquivo com as regras em server/worker.js. */
const AWAY_GRACE = 12000, SILENT_MS = 45000;
export class Room {
  constructor(state, env) {
    this.state = state; this.env = env; this.S = null; this.socks = new Set(); this.last = {}; this.closedAt = {}; this.bye = {};
    this.dirty = false; this.lastS = 0; this.lastSave = 0; this.saveDirty = false; this.loop = null; this.since = Date.now(); this.awayChk = 0;
    state.blockConcurrencyWhile(async () => { try { const j = await state.storage.get("S"); if (j) this.S = JSON.parse(j); if (this.S && !(this.S.settings && this.S.settings.modo)) this.S = null; /* sala do site antigo, de antes da junção */ } catch (e) { } });
  }
  async fetch(req) {
    if (req.headers.get("Upgrade") !== "websocket") return new Response(NOME + ": sala " + (this.S ? this.S.code : "vazia"), { headers: { "content-type": "text/plain; charset=utf-8" } });
    const pair = new WebSocketPair(), [client, ws] = Object.values(pair);
    ws.accept(); ws.pid = null; this.socks.add(ws);
    ws.addEventListener("message", ev => { try { this.onMsg(ws, JSON.parse(ev.data)); } catch (e) { } });
    const gone = () => { if (!this.socks.has(ws)) return; this.socks.delete(ws); if (ws.pid) this.closedAt[ws.pid] = Date.now(); this.awayChk = 0; };
    ws.addEventListener("close", gone); ws.addEventListener("error", gone);
    this.startLoop();
    return new Response(null, { status: 101, webSocket: client });
  }
  async alarm() { if (this.socks.size) { this.startLoop(); await this.save(); await this.state.storage.setAlarm(Date.now() + 30000); } else await this.save(true); }
  send(ws, o) { try { ws.send(JSON.stringify(o)); } catch (e) { } }
  online(pid, t) {
    for (const ws of this.socks) if (ws.pid === pid && t - (this.last[pid] || 0) < SILENT_MS) return true;
    if (this.bye[pid]) return false;
    const c = this.closedAt[pid]; return !!c && t - c < AWAY_GRACE;
  }
  onMsg(ws, m) {
    const t = Date.now(); if (!m || typeof m !== "object") return;
    if (m.t === "hello") {
      const pid = String(m.pid || "").slice(0, 40); if (!pid) return;
      ws.pid = pid; this.last[pid] = t; delete this.bye[pid]; delete this.closedAt[pid];
      if (m.create) {
        if (this.S && this.S.players && this.S.players.length) { if (this.S.owner === pid) return this.welcome(ws); return this.send(ws, { t: "taken" }); }
        if (EM_BREVE.includes(m.create.modo)) m.create.modo = "comprado";
        this.S = newGame(String(m.code || "XXXX").slice(0, 4), pid, m.create.name, m.create.look, m.create); this.commit(); this.save(true);
      }
      if (!this.S) return this.send(ws, { t: "nf" });
      this.welcome(ws); this.awayChk = 0; return;
    }
    const pid = ws.pid; if (!pid || !this.S) return;
    this.last[pid] = t;
    if (m.t === "bye") { this.bye[pid] = true; this.awayChk = 0; return; }
    if (m.t === "in") this.intents(pid, Array.isArray(m.q) ? m.q.slice(0, 40) : [m]);
  }
  welcome(ws) { ws.ok = true; this.sendTo(ws, Date.now()); }
  sendTo(ws, t) { this.S.now = t; const v = view(this.S, ws.pid); v.seq = (this.S.seqs || {})[ws.pid] || 0; this.send(ws, { t: "S", S: v }); }
  sendAll(t) { this.dirty = false; this.lastS = t; this.socks.forEach(ws => { if (ws.ok) this.sendTo(ws, t); }); }
  intents(pid, q) {
    const S = this.S; S.seqs = S.seqs || {}; let ch = false;
    q.slice().sort((x, y) => x.s - y.s).forEach(it => {
      if (!it || typeof it.s !== "number" || it.s <= (S.seqs[pid] || 0)) return;
      S.seqs[pid] = it.s; if (it.a && it.a.t === "set" && it.a.k === "modo" && EM_BREVE.includes(it.a.v)) return; try { if (applyAction(S, it.a || {}, pid, Date.now())) ch = true; } catch (e) { }
    });
    this.commit(); const t = Date.now(); if (ch && t - this.lastS >= 60) this.sendAll(t);
  }
  commit() { this.S.rev = (this.S.rev || 0) + 1; this.dirty = true; this.saveDirty = true; }
  startLoop() { if (this.loop) return; this.loop = setInterval(() => this.tick(), PASSO); this.state.storage.setAlarm(Date.now() + 30000).catch(() => { }); }
  tick() {
    const S = this.S, t = Date.now();
    if (!this.socks.size) { if (t - Math.max(...Object.values(this.closedAt), this.since) > 15000) { clearInterval(this.loop); this.loop = null; this.save(true); } return; }
    if (!S) return;
    try { if (gameTick(S, t)) this.commit(); if (t - this.awayChk > 2000) { this.awayChk = t; this.awayCheck(t); } } catch (e) { }
    if (this.dirty && t - this.lastS >= 100) this.sendAll(t);
    if (this.saveDirty && t - this.lastSave > 10000) this.save();
  }
  async save(now) {
    if (!this.S || (!this.saveDirty && !now)) return;
    this.saveDirty = false; this.lastSave = Date.now();
    try { await this.state.storage.put("S", JSON.stringify(this.S)); } catch (e) { this.saveDirty = true; }
  }
  // quem está online; os controles de anfitrião passam para outro se o criador sair
  awayCheck(t) {
    const S = this.S, on = {}; let ch = false;
    S.players.forEach(p => { on[p.pid] = this.online(p.pid, t) || t - this.since < 12000 ? 1 : 0; });
    if (JSON.stringify(on) !== JSON.stringify(S.on)) { S.on = on; ch = true; }
    const own = S.players.some(p => p.pid === S.owner) ? S.owner : null;
    if (own && S.hostPid !== own && on[own]) { S.hostPid = own; ch = true; }
    else if (!on[S.hostPid]) { const c = S.players.find(p => on[p.pid]); if (c && c.pid !== S.hostPid) { S.hostPid = c.pid; ch = true; } }
    if (ch) this.commit();
  }
}
export default {
  async fetch(req, env) {
    const m = new URL(req.url).pathname.match(/^\/room\/([A-Za-z]{4})$/);
    if (m) return env.ROOMS.get(env.ROOMS.idFromName(m[1].toUpperCase())).fetch(req);
    return new Response(NOME + ": servidor das salas no ar.", { headers: { "content-type": "text/plain; charset=utf-8", "access-control-allow-origin": "*" } });
  }
};
