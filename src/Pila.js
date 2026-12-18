const Nodo = require('./Nodo.js');

class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }

    apilar(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.tope;
        this.tope = nuevo;
        this.cantidad++;
    }

    desapilar() {
        if (this.tope === null) {
            return null;
        }
        const dato = this.tope.dato;
        this.tope = this.tope.siguiente;
        this.cantidad--;
        return dato;
    }

    verTope() {
        return this.tope === null ? null : this.tope.dato;
    }

    tamanio() {
        return this.cantidad;
    }

    estaVacia() {
        return this.tope === null;
    }

    vaciar() {
        this.tope = null;
        this.cantidad = 0;
    }
}

module.exports = Pila;
