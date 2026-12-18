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

Un arreglo sirve para ir directo a una posición. En este historial es común recorrer las atenciones en orden y añadirlas al final, así que una lista enlazada encaja con esa forma de trabajar.
