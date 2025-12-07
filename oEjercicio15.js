
const prompt = require("prompt-sync")({ sigint: true });

class Nodo {
    constructor(valor) {
        this.valor = valor;
        this.next = null;
        this.prev = null;
    }
}

class Lista {
    constructor() {
        this.init = null;
        this.last = null;
    }

    agregar(valor) {
        if (this.existe(valor)) return;
        const nuevo = new Nodo(valor);
        if (!this.init) {
            this.init = nuevo;
            this.last = nuevo;
        } else {
            this.last.next = nuevo;
            nuevo.prev = this.last;
            this.last = nuevo;
        }
    }

    borrarValor(valor) {
        let nodo = this.init;
        while (nodo && nodo.valor !== valor) {
            nodo = nodo.next;
        }
        if (!nodo) return; 

        const previo = nodo.prev;
        const sigte = nodo.next;

        if (previo) previo.next = sigte;
        if (sigte) sigte.prev = previo;

        if (nodo === this.init) this.init = sigte;
        if (nodo === this.last) this.last = previo;
    }

    borrar() {
        if (!this.last) return;
        if (this.init === this.last) {
            this.init = null;
            this.last = null;
        } else {
            this.last = this.last.prev;
            this.last.next = null;
        }
    }

    existe(valor) {
        let nodo = this.init;
        while (nodo) {
            if (nodo.valor === valor) return true;
            nodo = nodo.next;
        }
        return false;
    }

    iterarDir() {
        let nodo = this.init;
        const salida = [];
        while (nodo) {
            salida.push(nodo.valor);
            nodo = nodo.next;
        }
        console.log(salida.join(" -> "));
    }

    iterarRev() {
        let nodo = this.last;
        const salida = [];
        while (nodo) {
            salida.push(nodo.valor);
            nodo = nodo.prev;
        }
        console.log(salida.join(" <- "));
    }
}

const lista = new Lista();

while (true) {
    console.log("\n lista enlazada");
    console.log("1. Agregar valor");
    console.log("2. Eliminar valor");
    console.log("3. Eliminar último nodo");
    console.log("4. Mostrar lista del primero al último");
    console.log("5. Mostrar lista del último al primero");
    console.log("6. Salir");

    const opcion = prompt("Elige una opción:)");

    switch (opcion) {
        case "1":
            const valorAgregar = parseInt(prompt("Agregar Valor: "));
            lista.agregar(valorAgregar);
            break;
        case "2":
            const valorBorrar = parseInt(prompt("Ingresa valor a eliminar: "));
            lista.borrarValor(valorBorrar);
            break;
        case "3":
            lista.borrar();
            break;
        case "4":
            lista.iterarDir();
            break;
        case "5":
            lista.iterarRev();
            break;
        case "6":
            console.log("¡Byeeeeeeeeeeeeeeeeee:)!");
            process.exit();
        default:
            console.log("No válida.");
    }
}
