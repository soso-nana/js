// Exercício 1 - Salário com Bônus
let nome = prompt("Digite o nome do vendedor:");
let salarioFixo = Number(prompt("Digite o salário fixo:"));
let vendas = Number(prompt("Digite o total de vendas:"));

let total = salarioFixo + (vendas * 0.15);

alert("TOTAL = R$ " + total.toFixed(2));



// Exercício 2 - Cálculo Simples
let numero1 = Number(prompt("Digite o primeiro número"))
let numero2 = Number(prompt("Digite o segundo número"))

let Resultado = numero1 + numero2

alert(`Resultado = ${Resultado}`)


// Exercício 3

let distancia = Number(prompt("Digite a distância percorrida(Km)"))
let combustivel = Number (prompt("Digite o total de combustível gasto(litros)"))

let consumo = distancia / combustivel

alert (`${consumo.toFixed(3)} Km/l`)


// Exercício 4 - Fórmula de Bhaskara
let a = Number(prompt("Digite o valor de A"))
let b = Number(prompt("Digite o valor de B"))
let c = Number(prompt("Digite o valor de C"))

let delta = (b * b) - (4 * a) * b

if (a == 0 || delta < 0) {
  alert(`"Impossivel calcular"`)
} else {
  let r1 = (-b + Math.sqrt(delta)) / (2 * a)
  let r2 = (-b - Math.sqrt(delta)) / (2 * a)

  alert(`R1 = ${r1.toFixed(5)}\nR2 = ${r2.toFixed(5)}`)
}