//chamando a library
const leia = require('readline-sync')

//variavel
let n1, n2, n3, n4, media

//entrada de dados
console.log("Digite sua nota global do 1º semestre: ")
 n1 = leia.questionFloat()

console.log("Digite sua nota global do 2º semestre: ")
 n2 = leia.questionFloat()

console.log("Digite sua nota global do 3º semestre: ")
 n3 = leia.questionFloat()
 
console.log("Digite sua nota global do 4º semestre: ")
 n4 = leia.questionFloat()

//processamento
media = (n1+n2+n3+n4)/4

//saida
console.log("Sua média é: " , media)