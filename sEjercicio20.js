
const prompt = require('prompt-sync')();

function cifrar(frase, clave) {
    let alfabeto = 'abcdefghijklmnopqrstuvwxyz';
    let resultado = '';

    let cifrado = alfabeto.slice(-clave) + alfabeto.slice(0, alfabeto.length - clave);

    for (let i = 0; i < frase.length; i++) {
        let letra = frase[i].toLowerCase();
        if (letra === ' ') {
            resultado += ' ';
        } else {
            let pos = alfabeto.indexOf(letra);
            resultado += cifrado[pos];
        }
    }

    return resultado;
}

function descifrar(frase, clave) {
    let alfabeto = 'abcdefghijklmnopqrstuvwxyz';
    let resultado = '';

    let cifrado = alfabeto.slice(-clave) + alfabeto.slice(0, alfabeto.length - clave);

    for (let i = 0; i < frase.length; i++) {
        let letra = frase[i].toLowerCase();
        if (letra === ' ') {
            resultado += ' ';
        } else {
            let pos = cifrado.indexOf(letra);
            resultado += alfabeto[pos];
        }
    }

    return resultado;
}

while (true) {
    console.log("\nCifrado César ");
    let opcion = prompt("Elige una opción: 1 = cifrar, 2 = descifrar, salir = terminar: ");
    if (opcion.toLowerCase() === 'salir') break;

    let frase = prompt("Ingresa la frase: ");
    let clave = parseInt(prompt("Ingresa la clave (número): "), 10);

    if (isNaN(clave)) {
        console.log("Clave inválida, intenta de nuevo.");
        continue;
    }

    if (opcion === '1') {
        let cifrado = cifrar(frase, clave);
        console.log("Frase cifrada: " + cifrado);
    } else if (opcion === '2') {
        let descifrado = descifrar(frase, clave);
        console.log("Frase descifrada: " + descifrado);
    } else {
        console.log("Opción inválida.");
    }
}

console.log("\n¡Byeeeeeeeeeeee :)!");
