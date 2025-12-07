
const prompt = require('prompt-sync')({sigint: true});

function repetidos(lista) {
    let repes = []; 
    let vistos = {}; 

    for (let i = 0; i < lista.length; i++) {
        let num = lista[i];
        if (vistos[num]) {
            vistos[num]++; 
        } else {
            vistos[num] = 1; 
        }
    }

    for (let key in vistos) {
        if (vistos[key] > 1) {
            repes.push(Number(key));
        }
    }

    return repes;
}

let entrada = prompt("Ingresa números positivos separados por coma: ");
let lista = entrada.split(',').map(Number);

let resultado = repetidos(lista);
console.log("Números repetidos:", resultado);
