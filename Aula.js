const prompt = require("prompt-sync")();
//Exercicio 1

let Nota1 = parseFloat(prompt("Qual Foi a Primeira Nota: "));
let Nota2 = parseFloat(prompt("Qual Foi a Segunda Nota: "));
let Nota3 = parseFloat(prompt("Qual Foi a Terceira Nota: "));

let Soma = Nota1 + Nota2 + Nota3;
let Media = Soma / 3;

console.log("A Media Foi " + Media);

if (Media < 5) {
  console.log("Reprovado!");
} else if (Media >= 5 && Media < 7) {
  console.log("Recuperação!");
} else if (Media >= 7 && Media <= 10) {
  console.log("Aprovado!");
}

//Exercicio 2

let Peso = parseFloat(prompt("Qual o seu peso: "));
let Altura = parseFloat(prompt("Qual o sua altura: "));

IMC = Peso / (Altura * Altura);
console.log("Seu IMC é: " + IMC);

if (IMC < 18.5) {
  console.log("Abaixo do peso!");
} else if (IMC >= 18.5 && IMC < 25) {
  console.log("Peso Normal!");
} else if (IMC >= 25 && IMC < 30) {
  console.log("Acima do Peso!");
} else if (IMC >= 30 && IMC < 40) {
  console.log("Obeso!");
} else if (IMC > 40) {
  console.log("Obesidade Grave!");
}

//Exercicio 3

let TotalCompra = parseFloat(prompt("Qual foi o Total da Compra: "));
console.log("1 - Debito à vista");
console.log("2 - Dinheiro à Vista");
console.log("3 - 2x Sem Juros");
console.log("4 - Acima de 2x ");
let FormaPagamento = parseFloat(prompt("Qual A Forma de pagamento: "));
switch (FormaPagamento) {
  case 1:
    Desconto = (TotalCompra * 10) / 100;
    ValorPago = TotalCompra - Desconto;
    console.Log("o Valor Com o Desconto de 10% Ficou: " + ValorPago.tofixed(2) + " Reais");
    break;

  case 2:
    Desconto = (TotalCompra * 15) / 100;
    ValorPago = TotalCompra - Desconto;
    console.Log("o Valor Com o Desconto de 15% Ficou: " + ValorPago.tofixed(2) + " Reais");
    break;

  case 3:
    ValorPago = TotalCompra / 2;
    console.log("O Pagamento ficou em 2 parcelas de " + ValorPago.tofixed(2) + " Reais");
    break;

  case 4:
    let QuantParcelas = parseFloat(prompt("Em Quantas parcelas pretende pagar: "));
    ValorPago = TotalCompra / QuantParcelas;
    console.log("O Pagamento ficou em "+ QuantParcelas +" parcelas de " + ValorPago.tofixed(2) + " Reais");
    break;

  default:
    console.log("Digite Uma Opção Valida!")
    break;
}
