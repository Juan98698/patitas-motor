# v0.1 · El historial de cada mascota

**1. Primer recorrido.** Se conectaron las tres atenciones de Lola en orden. El costo completo fue $275.000. Al quitar la conexión después de la primera atención, el recorrido desde la cabeza se detuvo y sumó $85.000. Las otras dos atenciones seguían en sus variables.

```mermaid
flowchart TD
    A["Inicio del historial"] --> B["Vacunación"]
    B --> C["Control de peso"]
    C --> D["Limpieza dental"]
```

**2. Añadir atenciones.** La lista recuerda dónde empieza y dónde termina. Cuando entra la primera atención, esos dos puntos quedan en el mismo lugar. Las siguientes se pueden agregar en cualquiera de los extremos.

**3. Corregir el historial.** Se probó buscar una atención, insertar una después de otra y eliminar la primera, la última o la única. Cuando se elimina la única, ambos extremos vuelven a quedar vacíos.

**4. Separar los historiales.** Lola, Toby y Mía tienen su propio historial. El reporte muestra cuántas atenciones hubo, cuánto sumaron y cuál fue la última vacunación registrada.

| Mascota | Atenciones | Total | Última vacunación |
|---|---:|---:|---|
| Lola | 3 | $275.000 | 02/02 |
| Toby | 3 | $265.000 | 05/04 |
| Mía | 2 | $280.000 | Sin registro |

## Lista enlazada vs. arreglo

| Operación | Lista enlazada de Patitas | Arreglo de JavaScript |
|---|---|---|
| Agregar al inicio | O(1), se cambia la cabeza. | O(n) con `unshift()`, se desplazan los elementos. |
| Agregar al final | O(1), se usa la referencia a la cola. | O(1) amortizado con `push()` en un arreglo denso. |
| Acceder por posición | O(n), se avanza desde la cabeza. | O(1) mediante el índice. |
| Buscar por valor | O(n) en el peor caso. | O(n) en el peor caso. |
| Insertar o eliminar en medio | O(n) si toca localizar el nodo anterior. Cambiar los enlaces cuesta O(1). | O(n) con `splice()` por el desplazamiento de elementos. |
| Recorrer el historial | O(n), se sigue cada enlace. | O(n), se visitan los elementos en orden. |

En ambos casos, `n` es la cantidad de atenciones. Para el historial de Patitas casi siempre se agrega al final y se recorre en orden. La lista sirve para ese flujo y cada nodo necesita guardar una referencia a la atención siguiente.
