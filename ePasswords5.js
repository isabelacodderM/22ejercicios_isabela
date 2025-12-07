
function intRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


const minusculas = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
const mayusculas = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];
const numeros = ["0","1","2","3","4","5","6","7","8","9"];
const simbolos = ["!","@","#","$","%","&","*","?","+","=","-","/","%"];

const todas = [minusculas, mayusculas, numeros, simbolos];
let largo = intRandom(8, 15);
let pass = [];

for (let i = 0; i < largo; i++) {
    let lista = todas[intRandom(0, todas.length - 1)]; 
    let letra = lista[intRandom(0, lista.length - 1)]; 
    pass.push(letra);
}

let password = pass.join("");

console.log("Contraseña generada:", password);
