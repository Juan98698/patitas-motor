const Cola = require('./Cola.js');

function medir(operacion) {
    const inicio = performance.now();
    operacion();
    return performance.now() - inicio;
}

function medirColas(cantidad = 100000) {
    if (!Number.isInteger(cantidad) || cantidad < 1) {
        throw new RangeError('La cantidad debe ser un entero positivo.');
    }

    const colaEnlazada = medir(() => {
        const cola = new Cola();
        for (let turno = 0; turno < cantidad; turno++) cola.encolar(turno);
        for (let turno = 0; turno < cantidad; turno++) cola.desencolar();
    });

    const arreglo = medir(() => {
        const turnos = [];
        for (let turno = 0; turno < cantidad; turno++) turnos.push(turno);
        for (let turno = 0; turno < cantidad; turno++) turnos.shift();
    });

    return { cantidad, colaEnlazada, arreglo };
}

if (require.main === module) {
    const resultado = medirColas();
    console.log(resultado.cantidad + ' turnos');
    console.log('Cola enlazada: ' + resultado.colaEnlazada.toFixed(2) + ' ms');
    console.log('Arreglo con push y shift: ' + resultado.arreglo.toFixed(2) + ' ms');
}

module.exports = medirColas;
