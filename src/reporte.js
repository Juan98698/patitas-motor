const RegistroClinico = require('./RegistroClinico.js');

const moneda = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
});

function resumirHistorial(historial) {
    let costoTotal = 0;
    let ultimaVacunacion = null;

    historial.recorrer((atencion) => {
        if (Number.isFinite(atencion.costo)) {
            costoTotal += atencion.costo;
        }
        if (/vacunaci[oó]n/i.test(atencion.motivo ?? '')) {
            ultimaVacunacion = atencion;
        }
    });

    return { cantidad: historial.obtenerTamanio(), costoTotal, ultimaVacunacion };
}

function crearRegistroDeEjemplo() {
    const registro = new RegistroClinico();
    const atenciones = [
        ['Lola', '02/02', 'Vacunación anual', 'Dra. Ríos', 85000],
        ['Lola', '15/03', 'Control de peso', 'Dr. Gómez', 40000],
        ['Lola', '20/05', 'Limpieza dental', 'Dra. Ríos', 150000],
        ['Toby', '10/01', 'Consulta', 'Dr. Gómez', 50000],
        ['Toby', '12/01', 'Radiografía', 'Dr. Gómez', 130000],
        ['Toby', '05/04', 'Vacunación anual', 'Dra. Ríos', 85000],
        ['Mía', '18/02', 'Esterilización', 'Dra. Ríos', 280000],
        ['Mía', '25/02', 'Control posquirúrgico', 'Dra. Ríos', 0],
    ];
    for (const [mascota, fecha, motivo, veterinario, costo] of atenciones) {
        registro.registrarAtencion(mascota, { fecha, motivo, veterinario, costo });
    }
    return registro;
}

function imprimirReporte(registro) {
    for (const mascota of registro.listarMascotas()) {
        const historial = registro.obtenerHistorial(mascota);
        const { cantidad, costoTotal, ultimaVacunacion } = resumirHistorial(historial);
        console.log('\n' + mascota + ' · ' + cantidad + ' atenciones · ' + moneda.format(costoTotal));
        historial.recorrer(({ fecha, inicio, motivo, veterinario, costo }) => {
            const valor = Number.isFinite(costo) ? moneda.format(costo) : 'Sin costo registrado';
            console.log('  ' + (fecha ?? inicio ?? 'Sin fecha') + ' | ' + motivo + ' | ' + (veterinario ?? 'Sin registro') + ' | ' + valor);
        });
        console.log('  Última vacunación: ' + (ultimaVacunacion?.fecha ?? ultimaVacunacion?.inicio ?? 'Sin registro'));
    }
}

if (require.main === module) {
    imprimirReporte(crearRegistroDeEjemplo());
}

module.exports = { crearRegistroDeEjemplo, imprimirReporte, resumirHistorial };
