const {
    catalogo, listarCatalogo, contarServicios, profundidad, buscarServicio,
    rutaDeServicio, precioPaquete,
} = require('./src/catalogo.js');
const { ejecutarJornadaDeEjemplo, imprimirJornada } = require('./src/simulacion.js');
const { crearRegistroDeEjemplo, imprimirReporte } = require('./src/reporte.js');
const Editor = require('./src/Editor.js');

console.log('1. Catálogo de servicios');
listarCatalogo(catalogo);
console.log(contarServicios(catalogo) + ' servicios · ' + profundidad(catalogo) + ' niveles');

console.log('\n2. Recepción y tiempos de espera');
const jornada = ejecutarJornadaDeEjemplo(crearRegistroDeEjemplo());
imprimirJornada(jornada);

console.log('\n3. Corrección de un historial');
const editor = new Editor(jornada.registro);
editor.agregar('Luna', { fecha: 'sábado', motivo: 'Registro de prueba' });
const cantidadLuna = () => jornada.registro.obtenerHistorial('Luna').tamanio;
console.log('Después de registrar: ' + cantidadLuna());
editor.deshacer();
console.log('Después de deshacer: ' + cantidadLuna());
editor.rehacer();
console.log('Después de rehacer: ' + cantidadLuna());
editor.deshacer();

console.log('\n4. Historiales de la clínica');
imprimirReporte(jornada.registro);

console.log('\n5. Precio y ruta de servicios');
const servicio = buscarServicio(catalogo, 'Gata');
console.log(rutaDeServicio(catalogo, servicio.nombre).join(' › ') + ' · $' + servicio.precio.toLocaleString('es-CO'));
const cirugias = catalogo.subcategorias.find((rama) => rama.nombre === 'Cirugías');
console.log('Paquete Cirugías con 10 % de descuento: $' + precioPaquete(cirugias).toLocaleString('es-CO'));
