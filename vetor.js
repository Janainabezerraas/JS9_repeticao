const leia = require("readline-sync");
let vetor = [2, 5, 1, 3, 4, 9, 7, 8, 10, 9];
let escolha;
let verificacao = false;
let posicao ;
escolha = leia.questionFloat("Digite o numero que voce deseja encontrar: ")

for (let x = 0; x < vetor.length; x++){
    if (vetor[x] === escolha){
        verificacao = true;
        posicao = x;
        break;
    }
}

if (verificacao) {
    console.log("O numero", escolha, "esta localizado na posicao:", posicao)
}else{
    console.log("O numero",  escolha, "nao foi encontrado!")
}