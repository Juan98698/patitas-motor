const assert = require('node:assert/strict');
const Cola = require('../src/Cola.js');

const cola = new Cola();
assert.equal(cola.verFrente(), null);
assert.equal(cola.desencolar(), null);
for (const nombre of ['Toby', 'Max', 'Luna', 'Kira', 'Mía']) cola.encolar(nombre);
assert.equal(cola.tamanio(), 5);
assert.equal(cola.verFrente(), 'Toby');
assert.deepEqual(Array.from({ length: 5 }, () => cola.desencolar()), ['Toby', 'Max', 'Luna', 'Kira', 'Mía']);
assert.equal(cola.final, null);
assert.equal(cola.frente, null);
cola.encolar('Lola');
assert.equal(cola.desencolar(), 'Lola');

console.log('OK · Cola de turnos');
