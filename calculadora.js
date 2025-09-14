const readline = require("readline");

// Interface para ler do terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Função que calcula o saldo e nível
function calcularNivel(vitorias, derrotas) {
  let saldo = vitorias - derrotas;
  let nivel = "";

  if (vitorias < 10) {
    nivel = "Ferro";
  } else if (vitorias >= 11 && vitorias <= 20) {
    nivel = "Bronze";
  } else if (vitorias >= 21 && vitorias <= 50) {
    nivel = "Prata";
  } else if (vitorias >= 51 && vitorias <= 80) {
    nivel = "Ouro";
  } else if (vitorias >= 81 && vitorias <= 90) {
    nivel = "Diamante";
  } else if (vitorias >= 91 && vitorias <= 100) {
    nivel = "Lendário";
  } else {
    nivel = "Imortal";
  }

  return { saldo, nivel };
}

// Função recursiva para repetir até o utilizador parar
function perguntar() {
  rl.question("Digite o número de vitórias (ou -1 para sair): ", (v) => {
    let vitorias = parseInt(v);

    if (vitorias < 0) {
      console.log("Programa encerrado.");
      rl.close();
      return;
    }

    rl.question("Digite o número de derrotas: ", (d) => {
      let derrotas = parseInt(d);

      let resultado = calcularNivel(vitorias, derrotas);

      console.log(`O Herói tem de saldo de ${resultado.saldo} está no nível de ${resultado.nivel}`);

      // Repete o processo
      perguntar();
    });
  });
}

// Inicia o programa
perguntar();
