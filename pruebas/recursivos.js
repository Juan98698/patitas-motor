const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/ListaEnlazada.js');
const { crearRegistroDeEjemplo } = require('../src/reporte.js');

const registro = crearRegistroDeEjemplo();
for (const mascota of registro.listarMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    assert.equal(historial.tamanioRecursivo(), historial.obtenerTamanio());
    assert.equal(historial.costoTotalRecursivo(), historial.costoTotal());
    const vacunacion = (dato) => /vacunaci[oó]n/i.test(dato.motivo);
    assert.equal(historial.buscarRecursivo(vacunacion), historial.buscar(vacunacion));
    const inverso = [];
    historial.imprimirAlReves((dato) => inverso.push(dato));
    assert.deepEqual(inverso, historial.aArreglo().reverse());
}

const vacia = new ListaEnlazada();
assert.equal(vacia.tamanioRecursivo(), 0);
assert.equal(vacia.costoTotalRecursivo(), 0);
assert.equal(vacia.buscarRecursivo('A'), null);
vacia.imprimirAlReves(() => assert.fail('La lista vacía no tiene datos.'));

const larga = new ListaEnlazada();
for (let i = 0; i < 100000; i++) larga.agregarAlFinal({ costo: 1 });
assert.equal(larga.costoTotal(), 100000);
try {
    assert.equal(larga.tamanioRecursivo(), 100000);
    console.log('Este entorno admite las 100.000 llamadas de prueba.');
} catch (error) {
    if (!(error instanceof RangeError)) throw error;
    console.log('La prueba de 100.000 nodos alcanzó el límite de llamadas recursivas.');
}
console.log('OK · Recursión y recorrido iterativo');
