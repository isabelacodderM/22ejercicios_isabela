
const prompt = require('prompt-sync')({sigint: true});

function calculadora(num1, num2, operador) {
    if (isNaN(num1) || isNaN(num2)) return null;

    let resultado = null;

    switch (operador) {
        case '+':
            resultado = num1 + num2;
            break;
        case '-':
            resultado = num1 - num2;
            break;
        case '*':
            resultado = num1 * num2;
            break;
        case '/':
            resultado = num2 !== 0 ? num1 / num2 : null;
            break;
        case '%':
            resultado = num2 !== 0 ? num1 % num2 : null;
            break;
        default:
            resultado = null;
    }

    return resultado;
}

let a = Number(prompt("Ingresa el primer número: "));
let b = Number(prompt("Ingresa el segundo número: "));
let op = prompt("Ingresa el operador (+, -, *, /, %): ");

let res = calculadora(a, b, op);
console.log("Resultado:", res);
