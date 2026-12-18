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

function buscarServicio(rama, nombre) {
    const directo = rama.servicios.find((item) => item.nombre === nombre);
    if (directo) return directo;

    for (const hija of rama.subcategorias) {
        const encontrado = buscarServicio(hija, nombre);
        if (encontrado) return encontrado;
    }
    return null;
}

function rutaDeServicio(rama, nombre) {
    const camino = [];

    function hallar(actual) {
        camino.push(actual.nombre);
        if (actual.servicios.some((item) => item.nombre === nombre)) {
            camino.push(nombre);
            return true;
        }
        for (const hija of actual.subcategorias) {
            if (hallar(hija)) return true;
        }
        camino.pop();
        return false;
    }

    return hallar(rama) ? camino : null;
}

function serviciosEnRango(rama, minimo, maximo) {
    const resultado = [];

    function agregarCoincidencias(actual) {
        for (const item of actual.servicios) {
            if (item.precio >= minimo && item.precio <= maximo) resultado.push(item);
        }
        for (const hija of actual.subcategorias) {
            agregarCoincidencias(hija);
        }
    }

    agregarCoincidencias(rama);
    return resultado;
}

function sumarPrecios(rama) {
    let suma = rama.servicios.reduce((total, item) => total + item.precio, 0);
    for (const hija of rama.subcategorias) {
        suma += sumarPrecios(hija);
    }
    return suma;
}

function precioPaquete(rama, descuento = 10) {
    if (!Number.isFinite(descuento) || descuento < 0 || descuento > 100) {
        throw new RangeError('El descuento debe estar entre 0 y 100.');
    }
    return Math.round(sumarPrecios(rama) * (1 - descuento / 100));
}

module.exports = {
    catalogo, contarServicios, listarCatalogo, profundidad,
    buscarServicio, rutaDeServicio, serviciosEnRango, sumarPrecios, precioPaquete,
};
