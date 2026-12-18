const assert = require('node:assert/strict');
const Editor = require('../src/Editor.js');
const Pila = require('../src/Pila.js');

const pila = new Pila();
assert.equal(pila.desapilar(), null);
assert.equal(pila.verTope(), null);
pila.apilar('A');
pila.apilar('B');
assert.equal(pila.verTope(), 'B');
assert.equal(pila.tamanio(), 2);
assert.equal(pila.desapilar(), 'B');
assert.equal(pila.desapilar(), 'A');
assert.equal(pila.estaVacia(), true);

const editor = new Editor();
assert.equal(editor.deshacer(), null);
assert.equal(editor.rehacer(), null);
assert.equal(editor.eliminar('Lola', 'A'), null);

const traza = [
    [() => editor.agregar('Lola', 'A'), ['A']],
    [() => editor.agregar('Lola', 'B'), ['A', 'B']],
    [() => editor.eliminar('Lola', 'A'), ['B']],
    [() => editor.deshacer(), ['A', 'B']],
    [() => editor.deshacer(), ['A']],
    [() => editor.rehacer(), ['A', 'B']],
    [() => editor.agregar('Lola', 'C'), ['A', 'B', 'C']],
    [() => assert.equal(editor.rehacer(), null), ['A', 'B', 'C']],
];

for (const [paso, esperado] of traza) {
    paso();
    assert.deepEqual(editor.registro.obtenerHistorial('Lola').aArreglo(), esperado);
}
editor.eliminar('Lola', 'B');
editor.deshacer();
assert.deepEqual(editor.registro.obtenerHistorial('Lola').aArreglo(), ['A', 'B', 'C']);
editor.rehacer();
assert.deepEqual(editor.registro.obtenerHistorial('Lola').aArreglo(), ['A', 'C']);
console.log('OK · Pila y edición reversible');
