const Cola = require('./Cola.js');

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        if (turno.tipo === 'urgencia') {
            this.urgencias.encolar(turno);
        } else if (turno.tipo === 'general') {
            this.generales.encolar(turno);
        } else {
            throw new Error('El turno debe ser de tipo general o urgencia.');
        }
    }

    llamarSiguiente() {
        return this.urgencias.estaVacia()
            ? this.generales.desencolar()
            : this.urgencias.desencolar();
    }

    estaVacia() {
        return this.urgencias.estaVacia() && this.generales.estaVacia();
    }
}

module.exports = Recepcion;
