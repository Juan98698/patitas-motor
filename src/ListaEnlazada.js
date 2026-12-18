const Nodo = require('./Nodo.js');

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

}

module.exports = ListaEnlazada;
