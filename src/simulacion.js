const Recepcion = require('./Recepcion.js');
const RegistroClinico = require('./RegistroClinico.js');
const Editor = require('./Editor.js');

const agendaEjemplo = [
    { mascota: 'Toby', tipo: 'general', llegada: '08:00', motivo: 'Consulta' },
    { mascota: 'Max', tipo: 'general', llegada: '08:05', motivo: 'Control' },
    { mascota: 'Luna', tipo: 'urgencia', llegada: '08:10', motivo: 'Consulta de urgencia' },
    { mascota: 'Simón', tipo: 'general', llegada: '08:20', motivo: 'Vacunación' },
    { mascota: 'Kira', tipo: 'urgencia', llegada: '08:25', motivo: 'Atención de urgencia' },
    { mascota: 'Nala', tipo: 'general', llegada: '08:40', motivo: 'Control' },
    { mascota: 'Rocky', tipo: 'urgencia', llegada: '09:00', motivo: 'Atención de urgencia' },
];

function aMinutos(hora) {
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(hora)) {
        throw new RangeError('Usa una hora HH:mm válida.');
    }
    const [horas, minutos] = hora.split(':').map(Number);
    return horas * 60 + minutos;
}

function formatearHora(total) {
    return String(Math.floor(total / 60)).padStart(2, '0')
        + ':' + String(total % 60).padStart(2, '0');
}

function simularRecepcion(agenda, duracion = 20) {
    if (!Number.isInteger(duracion) || duracion < 1) {
        throw new RangeError('La duración debe ser un entero positivo en minutos.');
    }

    const entradas = agenda
        .map((turno) => ({ ...turno, minuto: aMinutos(turno.llegada) }))
        .sort((a, b) => a.minuto - b.minuto);
    const recepcion = new Recepcion();
    const atenciones = [];
    const esperas = {
        general: { total: 0, cantidad: 0 },
        urgencia: { total: 0, cantidad: 0 },
    };

    let indice = 0;
    let reloj = 0;
    while (indice < entradas.length || !recepcion.estaVacia()) {
        if (recepcion.estaVacia()) {
            reloj = Math.max(reloj, entradas[indice].minuto);
        }
        while (indice < entradas.length && entradas[indice].minuto <= reloj) {
            recepcion.registrarLlegada(entradas[indice++]);
        }
        const { minuto, ...turno } = recepcion.llamarSiguiente();
        const espera = reloj - minuto;
        atenciones.push({ ...turno, inicio: formatearHora(reloj), espera });
        esperas[turno.tipo].total += espera;
        esperas[turno.tipo].cantidad++;
        reloj += duracion;
    }

    const promedio = (grupo) => grupo.cantidad ? grupo.total / grupo.cantidad : 0;
    return {
        atenciones,
        promedios: { general: promedio(esperas.general), urgencia: promedio(esperas.urgencia) },
        siguiente: recepcion.llamarSiguiente(),
    };
}

function ejecutarJornadaDeEjemplo(registro = new RegistroClinico()) {
    const resultado = simularRecepcion(agendaEjemplo);
    const editor = new Editor(registro);

    for (const atencion of resultado.atenciones) {
        if (atencion.mascota === 'Kira') {
            editor.agregar('Luna', atencion);
            editor.deshacer();
        }
        editor.agregar(atencion.mascota, atencion);
    }
    return { ...resultado, registro };
}

function imprimirJornada(resultado) {
    console.table(resultado.atenciones.map(({ mascota, tipo, llegada, inicio, espera }) => ({
        mascota, tipo, llegada, inicio, espera,
    })));
    console.log('Espera promedio de urgencias: ' + resultado.promedios.urgencia.toFixed(2) + ' min');
    console.log('Espera promedio general: ' + resultado.promedios.general.toFixed(2) + ' min');
    if (resultado.siguiente === null) console.log('Sala de espera vacía.');
}

if (require.main === module) {
    imprimirJornada(ejecutarJornadaDeEjemplo());
}

module.exports = { agendaEjemplo, simularRecepcion, ejecutarJornadaDeEjemplo, imprimirJornada };
