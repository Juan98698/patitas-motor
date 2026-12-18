# Patitas Motor

Motor de consola en JavaScript para una veterinaria. Guarda las atenciones de cada mascota, organiza los turnos con prioridad para urgencias, permite corregir un registro y consulta el catálogo de servicios.

## Cómo ejecutarlo

Desde la raíz del repositorio, con Node.js 18 o posterior:

```text
node demo.js
node pruebas/todo.js
```

La demo muestra el catálogo, una mañana de atención, la corrección de un registro, los historiales finales y el precio de un paquete. Las pruebas comprueban también listas vacías, eliminación en los extremos, turnos con la misma prioridad y servicios inexistentes. Solo se usan módulos incluidos en Node.js.

`node src/reporte.js` muestra los historiales de ejemplo. `node src/simulacion.js` corre solo la jornada. `node src/medirColas.js` compara una cola enlazada con un arreglo en una prueba de 100.000 turnos.

## Cómo está organizado

| Pieza | Para qué sirve |
|---|---|
| `Nodo`, `ListaEnlazada` y `RegistroClinico` | Guardan cada atención y el historial de su mascota. |
| `Cola` y `Recepcion` | Atienden primero las urgencias y respetan el orden de llegada dentro de cada grupo. |
| `Pila` y `Editor` | Guardan las acciones para deshacerlas y rehacerlas. |
| `catalogo.js` | Recorre categorías, busca servicios, muestra rutas y calcula paquetes. |
| `pruebas/` | Reúne los ejemplos y las comprobaciones del motor. |

Agregar al inicio o al final de la lista, y poner o sacar un elemento de una cola o pila, cuesta O(1). Buscar en el historial puede recorrer toda la lista y cuesta O(n). El catálogo visita cada categoría y servicio una vez en un recorrido completo. Las llamadas recursivas usan espacio adicional según la profundidad.

[Ver la bitácora](bitacora.md)
