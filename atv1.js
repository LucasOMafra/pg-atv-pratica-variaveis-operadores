//chamando a library
const leia = require('readline-sync')

//variavel
let salario, abono, novosalario

//entrada de dados
salario = leia.questionFloat("Digite seu salário: ")

//console.log("Digite o Abono: ")
abono = leia.questionFloat("Digite o Abono: ")

//processamento
novosalario = salario + abono

//saida de dados
console.log("Seu novo salário é: " , novosalario)



