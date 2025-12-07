
const prompt = require("prompt-sync")({ sigint: true });

function contar(valores) {
    const conteo = {};
    const unicos = [...new Set(valores)]; 

    for (let i = 0; i < unicos.length; i++) {
        conteo[unicos[i]] = 0;
        for (let j = 0; j < valores.length; j++) {
            if (valores[j] === unicos[i]) {
                conteo[unicos[i]]++;
            }
        }
    }

    return conteo;
}

function ordenarPorFrecuencia(objetoConteo) {
    const listaTemporal = [];

    for (const clave in objetoConteo) {
        if (objetoConteo.hasOwnProperty(clave)) {
            listaTemporal.push({ nombre: clave, valor: objetoConteo[clave] });
        }
    }

    listaTemporal.sort((a, b) => b.valor - a.valor);

    const resultado = listaTemporal.map(item => ({ [item.nombre]: item.valor }));
    return resultado;
}


while (true) {
    console.log("\n CONTADOR DE COLORES  ");
    console.log("1. Agregar color");
    console.log("2. Mostrar objeto de recuento");
    console.log("3. Mostrar lista ordenada por frecuencia");
    console.log("4. Salir");

    const opcion = prompt("Elige una opción: ");

    switch (opcion) {
        case "1":
            const color = prompt("Ingresa un color: ").trim();
            if (color) {
                colores.push(color);
                console.log(`Color '${color}' agregado.`);
            }
            break;
        case "2":
            const recuento = contar(colores);
            console.log("Objeto de recuento:");
            console.log(recuento);
            break;
        case "3":
            const recuento2 = contar(colores);
            const listaOrdenada = ordenarPorFrecuencia(recuento2);
            console.log("Lista ordenada por frecuencia:");
            console.log(listaOrdenada);
            break;
        case "4":
            console.log("¡Byeeeeeeeee :)!");
            process.exit();
        default:
            console.log("No válida.");
    }
}
