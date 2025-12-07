
const prompt = require('prompt-sync')({sigint: true});
let numero = Number(prompt("Ingresa un número: "));
let contenido = prompt("Ingresa un texto: ");
let resultado = numero * 2; 

console.log("El doble de tu número es:", resultado);
console.log("Tu texto es:", contenido);
