//chamando a library
const leia = require('readline-sync')

//variavel
let salariob, adn, he, desc, total

//entrada de dados
console.log("Salário bruto: ")
salariob = leia.questionFloat()

console.log("Adicional noturno: ")
adn = leia.questionFloat()

console.log("Hora extra: ")
he = leia.questionFloat()

console.log("Descontos: ")
desc = leia.questionFloat()

//processamento
total = salariob + adn + (he * 5) - desc

//saida de dados
console.log("Seu salário líquido é : " , total)