const leia = require("readline-sync");
let contador21, contador50;
idade = leia.questionInt("Digite uma idade: ");
ontador50 = contador50 + 1;
contador21 = 0;
contador50 = 0;
if (idade < 21){
    contador21 = contador21 + 1;
} else if (idade > 50){
    contador50 = contador50 + 1;
}

while (idade > 0){
    idade = leia.questionInt("Digite uma idade: ");
    if (idade > 0 && idade < 21){
        contador21 = contador21 + 1;
    } else if (idade > 50){
        contador50 = contador50 + 1;
    }
    }
console.log("Total de pessoas menores de 21 anos de idade:", contador21);
console.log("Total de pessoas maiores de 50:", contador50);