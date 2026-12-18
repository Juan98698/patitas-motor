function categoria(nombre, servicios = [], subcategorias = []) {
    return { nombre, servicios, subcategorias };
}

function servicio(nombre, precio) {
    return { nombre, precio };
}

const catalogo = categoria('Patitas', [], [
    categoria('Consultas', [
        servicio('Consulta general', 60000),
        servicio('Consulta a domicilio', 90000),
    ], [
        categoria('Especializada', [
            servicio('Dermatología', 110000),
            servicio('Cardiología', 130000),
        ]),
    ]),
    categoria('Cirugías', [], [
        categoria('Esterilización', [servicio('Gata', 280000), servicio('Perra', 350000)]),
        categoria('Limpieza dental', [servicio('Con anestesia', 150000)]),
    ]),
    categoria('Vacunas', [servicio('Rabia', 45000), servicio('Triple felina', 85000)]),
]);

function contarServicios(rama) {
    let cantidad = rama.servicios.length;
    for (const hija of rama.subcategorias) {
        cantidad += contarServicios(hija);
    }
    return cantidad;
}

function listarCatalogo(rama, nivel = 0, imprimir = console.log) {
    const sangria = '  '.repeat(nivel);
    imprimir(sangria + rama.nombre);
    for (const item of rama.servicios) {
        imprimir(sangria + '  ' + item.nombre + ' · $' + item.precio.toLocaleString('es-CO'));
    }
    for (const hija of rama.subcategorias) {
        listarCatalogo(hija, nivel + 1, imprimir);
    }
}

function profundidad(rama) {
    let mayor = 0;
    for (const hija of rama.subcategorias) {
        mayor = Math.max(mayor, profundidad(hija));
    }
    return mayor + 1;
}

module.exports = { catalogo, contarServicios, listarCatalogo, profundidad };
