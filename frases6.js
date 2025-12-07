
const prompt = require('prompt-sync')({sigint: true});

let frase = prompt("Ingresa la frase: ");
let maxLen = Number(prompt("Ingresa la longitud máxima de cada segmento: "));

let palabras = frase.split(' ');
let segmentos = [];
let actual = '';

for (let i = 0; i < palabras.length; i++) {
    let palabra = palabras[i];
    if (palabra.includes('-')) continue;

    if (actual.length === 0) {
        actual = palabra;
    } else if (actual.length + 1 + palabra.length <= maxLen) {
        actual = actual + ' ' + palabra;
    } else {
        segmentos.push(actual);
        actual = palabra;
    }
}

if (actual.length > 0) {
    segmentos.push(actual);
}

console.log("Segmentos:", segmentos);
