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
    costoTotal() {
        let total = 0;
        this.recorrer((dato) => {
            if (Number.isFinite(dato?.costo)) total += dato.costo;
        });
        return total;
    }

    tamanioRecursivo(nodo = this.cabeza) {
        return nodo === null ? 0 : 1 + this.tamanioRecursivo(nodo.siguiente);
    }

    costoTotalRecursivo(nodo = this.cabeza) {
        if (nodo === null) return 0;
        const costo = nodo.dato?.costo;
        return (Number.isFinite(costo) ? costo : 0) + this.costoTotalRecursivo(nodo.siguiente);
    }

    buscarRecursivo(criterio) {
        const coincide = coincideCon(criterio);
        function buscarDesde(nodo) {
            if (nodo === null || coincide(nodo)) return nodo;
            return buscarDesde(nodo.siguiente);
        }
        return buscarDesde(this.cabeza);
    }

    imprimirAlReves(imprimir = console.log, nodo = this.cabeza) {
        if (nodo === null) return;
        this.imprimirAlReves(imprimir, nodo.siguiente);
        imprimir(nodo.dato);
    }

}

module.exports = ListaEnlazada;
