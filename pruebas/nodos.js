const assert = require('node:assert/strict');
const Nodo = require('../src/Nodo.js');

const atencion1 = new Nodo({ fecha: '02/02', motivo: 'Vacunación', veterinario: 'Dra. Ríos', costo: 85000 });
const atencion2 = new Nodo({ fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 });
const atencion3 = new Nodo({ fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 });
atencion1.siguiente = atencion2;
atencion2.siguiente = atencion3;
const cabeza = atencion1;

function recorrerCadena() {
    let total = 0;
    let actual = cabeza;
    while (actual !== null) {
        console.log(actual.dato.fecha + ' · ' + actual.dato.motivo);
        total += actual.dato.costo;
        actual = actual.siguiente;
    }
    return total;
}

const completo = recorrerCadena();
assert.equal(completo, 275000);
console.log('Costo completo: $275.000');

atencion1.siguiente = null;
const truncado = recorrerCadena();
assert.equal(truncado, 85000);
assert.equal(atencion2.siguiente, atencion3);
console.log('Costo al perder el enlace: $85.000');
