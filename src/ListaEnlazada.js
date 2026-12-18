const Nodo = require('./Nodo.js');

function coincideCon(criterio) {
    if (criterio instanceof Nodo) {
        return (nodo) => nodo === criterio;
    }
    if (typeof criterio === 'function') {
        return (nodo) => criterio(nodo.dato);
    }
    return (nodo) => nodo.dato === criterio;
}

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    estaVacia() {
        return this.cabeza === null;
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    agregarAlFinal(dato) {
        return this.#insertarDespues(this.cola, dato);
    }

    agregarAlInicio(dato) {
        return this.#insertarDespues(null, dato);
    }

    #insertarDespues(anterior, dato) {
        const nuevo = new Nodo(dato);
        if (anterior === null) {
            nuevo.siguiente = this.cabeza;
            this.cabeza = nuevo;
        } else {
            nuevo.siguiente = anterior.siguiente;
            anterior.siguiente = nuevo;
        }
        if (nuevo.siguiente === null) {
            this.cola = nuevo;
        }
        this.tamanio++;
        return nuevo;
    }

    recorrer(callback) {
        let actual = this.cabeza;
        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        const elementos = [];
        this.recorrer((dato) => elementos.push(dato));
        return elementos;
    }

    buscar(criterio) {
        const coincide = coincideCon(criterio);
        let actual = this.cabeza;
        while (actual !== null && !coincide(actual)) {
            actual = actual.siguiente;
        }
        return actual;
    }

    insertarDespuesDe(criterio, dato) {
        const anterior = this.buscar(criterio);
        return anterior === null ? null : this.#insertarDespues(anterior, dato);
    }

    eliminar(criterio) {
        const coincide = coincideCon(criterio);
        let anterior = null;
        let actual = this.cabeza;
        while (actual !== null && !coincide(actual)) {
            anterior = actual;
            actual = actual.siguiente;
        }
        if (actual === null) {
            return null;
        }
        if (anterior === null) {
            this.cabeza = actual.siguiente;
        } else {
            anterior.siguiente = actual.siguiente;
        }
        if (actual === this.cola) {
            this.cola = anterior;
        }
        actual.siguiente = null;
        this.tamanio--;
        return actual;
    }
}

module.exports = ListaEnlazada;
