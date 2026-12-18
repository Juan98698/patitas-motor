const pruebas = [
    './nodos.js', './lista.js', './cola.js', './editor.js', './catalogo.js', './recursivos.js',
];
let fallas = 0;
for (const prueba of pruebas) {
    try {
        require(prueba);
    } catch (error) {
        console.error('FALLA en ' + prueba + ': ' + error.message);
        fallas++;
    }
}
console.log((pruebas.length - fallas) + '/' + pruebas.length + ' grupos pasaron.');
if (fallas > 0) process.exitCode = 1;
