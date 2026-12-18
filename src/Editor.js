const Pila = require('./Pila.js');
const RegistroClinico = require('./RegistroClinico.js');

// Los cambios se revierten en orden inverso. La posición basta para volver
// a insertar una atención en su lugar, aunque ya no exista el nodo anterior.
class Editor {
    constructor(registro = new RegistroClinico()) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        const historial = this.registro.obtenerHistorial(mascota);
        const posicion = historial?.obtenerTamanio() ?? 0;
        this.registro.registrarAtencion(mascota, atencion);
        this.#guardar({ tipo: 'agregar', mascota, atencion, posicion });
        return atencion;
    }

    eliminar(mascota, criterio) {
        const historial = this.registro.obtenerHistorial(mascota);
        const nodo = historial?.buscar(criterio);
        if (!nodo) {
            return null;
        }

        let posicion = 0;
        for (let actual = historial.cabeza; actual !== nodo; actual = actual.siguiente) {
            posicion++;
        }
        historial.eliminar(nodo);
        this.#guardar({ tipo: 'eliminar', mascota, atencion: nodo.dato, posicion });
        return nodo.dato;
    }

    #guardar(accion) {
        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer.vaciar();
    }

    #nodoEn(historial, posicion) {
        let nodo = historial.cabeza;
        for (let indice = 0; indice < posicion && nodo !== null; indice++) {
            nodo = nodo.siguiente;
        }
        return nodo;
    }

    #mover(origen, destino, invertir) {
        const accion = origen.verTope();
        if (accion === null) {
            return null;
        }
        const historial = this.registro.obtenerHistorial(accion.mascota);
        const quitar = invertir ? accion.tipo === 'agregar' : accion.tipo === 'eliminar';

        if (quitar) {
            const nodo = this.#nodoEn(historial, accion.posicion);
            if (nodo === null || !Object.is(nodo.dato, accion.atencion)) {
                return null;
            }
            historial.eliminar(nodo);
        } else if (accion.posicion === 0) {
            historial.agregarAlInicio(accion.atencion);
        } else {
            const anterior = this.#nodoEn(historial, accion.posicion - 1);
            if (anterior === null) {
                return null;
            }
            historial.insertarDespuesDe(anterior, accion.atencion);
        }

        origen.desapilar();
        destino.apilar(accion);
        return accion;
    }

    deshacer() {
        return this.#mover(this.pilaDeshacer, this.pilaRehacer, true);
    }

    rehacer() {
        return this.#mover(this.pilaRehacer, this.pilaDeshacer, false);
    }
}

module.exports = Editor;
