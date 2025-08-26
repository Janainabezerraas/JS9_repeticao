const leia = require("readline-sync");
let primeiroNumeroDoIntervalo, ultimoNumeroDoIntervalo;
primeiroNumeroDoIntervalo = leia.questionInt("Digite o primeiro numero do intervalo: ");
ultimoNumeroDoIntervalo = leia.questionInt("Digite o ultimo numero do intervalo: ");


if (primeiroNumeroDoIntervalo < ultimoNumeroDoIntervalo){
    console.log("No intervalor entre", primeiroNumeroDoIntervalo, "e", ultimoNumeroDoIntervalo,":");
    for (primeiroNumeroDoIntervalo; primeiroNumeroDoIntervalo < ultimoNumeroDoIntervalo; primeiroNumeroDoIntervalo = primeiroNumeroDoIntervalo + 1){
    if (primeiroNumeroDoIntervalo %  3 === 0 && primeiroNumeroDoIntervalo % 5 === 0){
        console.log("O numero", primeiroNumeroDoIntervalo, "e multiplo de 3 e 5");
    }
}
}else{
    console.log("Intervalo invalido!");
}