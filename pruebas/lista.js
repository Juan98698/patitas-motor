const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/ListaEnlazada.js');
const { crearRegistroDeEjemplo, resumirHistorial } = require('../src/reporte.js');

const historial = new ListaEnlazada();
assert.equal(historial.estaVacia(), true);
assert.equal(historial.eliminar('A'), null);
assert.equal(historial.insertarDespuesDe('A', 'X'), null);

historial.agregarAlInicio('B');
assert.equal(historial.cabeza, historial.cola);
assert.equal(historial.obtenerTamanio(), 1);
historial.agregarAlInicio('A');
const ultimo = historial.agregarAlFinal('C');
assert.deepEqual(historial.aArreglo(), ['A', 'B', 'C']);
assert.equal(historial.buscar((dato) => dato === 'B').dato, 'B');
assert.equal(historial.buscar('inexistente'), null);

historial.insertarDespuesDe(ultimo, 'D');
assert.equal(historial.cola.dato, 'D');
assert.equal(historial.cola.siguiente, null);
assert.equal(historial.eliminar('A').siguiente, null);
historial.eliminar('C');
historial.eliminar('D');
assert.equal(historial.cola.dato, 'B');
historial.eliminar('B');
assert.equal(historial.cabeza, null);
assert.equal(historial.cola, null);
assert.equal(historial.obtenerTamanio(), 0);

const ejemplo = crearRegistroDeEjemplo();
assert.equal(resumirHistorial(ejemplo.obtenerHistorial('Lola')).costoTotal, 275000);
assert.equal(resumirHistorial(ejemplo.obtenerHistorial('Toby')).ultimaVacunacion.fecha, '05/04');
assert.equal(resumirHistorial(ejemplo.obtenerHistorial('Mía')).cantidad, 2);
assert.equal(ejemplo.obtenerHistorial('Ausente'), null);
console.log('OK · Lista e historiales');
