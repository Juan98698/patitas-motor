const assert = require('node:assert/strict');
const Cola = require('../src/Cola.js');
const Recepcion = require('../src/Recepcion.js');
const { simularRecepcion, ejecutarJornadaDeEjemplo } = require('../src/simulacion.js');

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

const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: 'Primera', tipo: 'general' });
recepcion.registrarLlegada({ mascota: 'Urgente', tipo: 'urgencia' });
assert.equal(recepcion.llamarSiguiente().mascota, 'Urgente');
assert.equal(recepcion.llamarSiguiente().mascota, 'Primera');
assert.equal(recepcion.llamarSiguiente(), null);

const ejemplo = ejecutarJornadaDeEjemplo();
assert.deepEqual(ejemplo.atenciones.map((turno) => turno.mascota), ['Toby', 'Luna', 'Kira', 'Rocky', 'Max', 'Simón', 'Nala']);
assert.deepEqual(ejemplo.atenciones.map((turno) => turno.espera), [0, 10, 15, 0, 75, 80, 80]);
assert.equal(ejemplo.promedios.general, 58.75);
assert.equal(ejemplo.promedios.urgencia, 25 / 3);
assert.equal(ejemplo.siguiente, null);
assert.equal(ejemplo.registro.obtenerHistorial('Luna').cabeza.dato.mascota, 'Luna');
assert.equal(ejemplo.registro.obtenerHistorial('Luna').tamanio, 1);
assert.equal(ejemplo.registro.obtenerHistorial('Kira').cabeza.dato.mascota, 'Kira');

assert.deepEqual(simularRecepcion([]).atenciones, []);
const jornadasConPausa = [
    { mascota: 'A', tipo: 'general', llegada: '11:00' },
    { mascota: 'B', tipo: 'urgencia', llegada: '14:00' },
];
assert.deepEqual(simularRecepcion(jornadasConPausa).atenciones.map((turno) => turno.espera), [0, 0]);
console.log('OK · Cola y recepción');
