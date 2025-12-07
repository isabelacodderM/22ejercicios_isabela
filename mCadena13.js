

function existe(muestra, subcadena) {
    let tempSubcadena = subcadena;
    let indiceEncontrado;
    let i = 0;

    do {
        let charRequerido = muestra[i];
        indiceEncontrado = tempSubcadena.indexOf(charRequerido);

        if (indiceEncontrado >= 0) {
            tempSubcadena = tempSubcadena.substring(0, indiceEncontrado) + 
                            tempSubcadena.substring(indiceEncontrado + 1);
        }
        
        i++;
    } while (indiceEncontrado >= 0 && i < muestra.length);
    return indiceEncontrado >= 0;
}
function cadMinima(muestra, palabra) {
   
    if (muestra.length > palabra.length || !existe(muestra, palabra)) {
        return "No existe";
    }

    let subcadenaMinima = ''; 
    let longitudMuestra = muestra.length;
    let longitudPalabra = palabra.length;

    for (let inicio = 0; inicio <= longitudPalabra - longitudMuestra; inicio++) {
        
        for (let largo = longitudMuestra; inicio + largo <= longitudPalabra; largo++) {
            
            let grupoActual = palabra.substring(inicio, inicio + largo);
            
            if (existe(muestra, grupoActual)) {

                if (subcadenaMinima === '' || grupoActual.length < subcadenaMinima.length) {
                    subcadenaMinima = grupoActual;
                }

                break; 
            }
        }

        if (subcadenaMinima !== '' && subcadenaMinima.length === longitudMuestra) {
             break;
        }

    }

    return subcadenaMinima !== '' ? subcadenaMinima : "No existe";
}


console.log(`cadMinima('nasa', 'antesala') -> '${cadMinima('nasa', 'antesala')}'`); 
console.log(`cadMinima('nesa', 'antesala') -> '${cadMinima('nesa', 'antesala')}'`); 
console.log(`cadMinima('taza', 'antessalamanzana') -> '${cadMinima('taza', 'antessalamanzana')}'`);
console.log(`cadMinima('xyz', 'abc') -> '${cadMinima('xyz', 'abc')}'`);
