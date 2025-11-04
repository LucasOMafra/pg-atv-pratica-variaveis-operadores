//chamando a library
const leia = require('readline-sync')

//variavel
let n1, n2, n3, n4, calc

//entrada de dados
console.log("numero1: ")
 n1 = leia.questionFloat()

console.log("numero2: ")
 n2 = leia.questionFloat()

console.log("numero3: ")
 n3 = leia.questionFloat()
 
console.log("numero4: ")
 n4 = leia.questionFloat()

//processamento
calc = (n1*n2)-(n3*n4)

//saida
console.log("Diferença: " , calc)