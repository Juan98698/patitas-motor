const assert = require('node:assert/strict');
const {
    catalogo, contarServicios, listarCatalogo, profundidad,
    buscarServicio, rutaDeServicio, serviciosEnRango, sumarPrecios, precioPaquete,
} = require('../src/catalogo.js');

assert.equal(contarServicios(catalogo), 9);
assert.equal(profundidad(catalogo), 3);
assert.equal(buscarServicio(catalogo, 'Consulta general').precio, 60000);
assert.equal(buscarServicio(catalogo, 'Gata').precio, 280000);
assert.equal(buscarServicio(catalogo, 'Peluquería'), null);
assert.deepEqual(rutaDeServicio(catalogo, 'Gata'), ['Patitas', 'Cirugías', 'Esterilización', 'Gata']);
assert.equal(rutaDeServicio(catalogo, 'Peluquería'), null);
assert.deepEqual(serviciosEnRango(catalogo, 80000, 150000).map((item) => item.nombre), [
    'Consulta a domicilio', 'Dermatología', 'Cardiología', 'Con anestesia', 'Triple felina',
]);
assert.deepEqual(serviciosEnRango(catalogo, 85000, 85000).map((item) => item.nombre), ['Triple felina']);

const cirugias = catalogo.subcategorias.find((item) => item.nombre === 'Cirugías');
assert.equal(sumarPrecios(cirugias), 780000);
assert.equal(precioPaquete(cirugias), 702000);
assert.equal(precioPaquete(cirugias, 0), 780000);
assert.throws(() => precioPaquete(cirugias, -1), RangeError);

const hoja = { nombre: 'Vacía', servicios: [], subcategorias: [] };
assert.equal(contarServicios(hoja), 0);
assert.equal(profundidad(hoja), 1);
assert.equal(precioPaquete(hoja), 0);
const ampliado = structuredClone(catalogo);
ampliado.subcategorias[0].subcategorias[0].subcategorias.push({
    nombre: 'Oftalmología',
    servicios: [{ nombre: 'Examen ocular', precio: 100000 }],
    subcategorias: [],
});
assert.equal(contarServicios(ampliado), 10);
assert.equal(profundidad(ampliado), 4);
const lineas = [];
listarCatalogo(ampliado, 0, (linea) => lineas.push(linea));
assert.equal(lineas[0], 'Patitas');
assert.ok(lineas.some((linea) => linea.startsWith('      Oftalmología')));
console.log('OK · Catálogo recursivo');
