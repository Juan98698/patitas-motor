const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/ListaEnlazada.js');
for (const lado of ['agregarAlInicio', 'agregarAlFinal']) {
    const historial = new ListaEnlazada();
    assert.equal(historial.estaVacia(), true);
    historial[lado]('primera');
    assert.equal(historial.cabeza, historial.cola);
    assert.equal(historial.obtenerTamanio(), 1);
    historial.agregarAlInicio('antes');
    historial.agregarAlFinal('después');
    assert.deepEqual(historial.aArreglo(), ['antes', 'primera', 'después']);
    assert.equal(historial.cola.siguiente, null);
}
console.log('OK · Inserciones en la lista');
