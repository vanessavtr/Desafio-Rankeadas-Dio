let vitorias = 100;
let derrotas = 20;
let nivel= "";
let saldovitorias=0;
 
saldovitorias= vitorias - derrotas;

 switch (true) {
    case (saldovitorias < 10):
        nivel = "Ferro";
        break;

    case (saldovitorias <= 11):
        nivel = "Bronze";
        break;

    case (saldovitorias <= 21):
        nivel = "Prata";
        break;

    case (saldovitorias <= 51):
        nivel = "Ouro";
        break;

    case (saldovitorias <= 81):
        nivel = "Diamante";
        break;

    case (saldovitorias <= 91):
        nivel = "Lendário";
        break;

    case (saldovitorias <= 101):
        nivel = "Imortal";
        break;

  }


console.log("O Herói tem o saldo de vitórias de " + saldovitorias + " está no nível de " + nivel);