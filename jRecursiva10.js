
const prompt = require('prompt-sync')({sigint: true});

function objetoAArray(obj) {
    let resultado = [];
    for (let clave in obj) {
        resultado.push([clave, obj[clave]]);
    }
    return resultado;
}

let texto = prompt("Ingresa pares clave:valor separados por coma (ej: pan:23,vino:10,aceite:12): ");
let elementos = texto.split(',');
let miObjeto = {};

for (let i = 0; i < elementos.length; i++) {
    let partes = elementos[i].split(':');
    let clave = partes[0].trim();
    let valor = Number(partes[1].trim());
    miObjeto[clave] = valor;
}

let arrayFinal = objetoAArray(miObjeto);
console.log("Array bidimensional:", arrayFinal);
