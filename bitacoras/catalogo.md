# v1.0 · El catálogo y el cierre

**9. Categorías dentro de categorías.** El catálogo tiene nueve servicios y tres niveles. Al agregar un examen ocular dentro de una categoría nueva, pasa a diez servicios y cuatro niveles sin cambiar la forma de recorrerlo.

**10. Buscar y cobrar.** La esterilización de una gata se encuentra siguiendo Patitas › Cirugías › Esterilización › Gata. La búsqueda también muestra cuando un servicio está ausente. El paquete de Cirugías suma $780.000 y el 10 % de descuento se aplica una sola vez, para un total de $702.000.

**11. Recorrer en partes.** Para contar las tres atenciones de Lola, cada llamada avanza una atención. Al llegar al final devuelve cero y las llamadas anteriores devuelven uno, dos y tres. La misma idea permite sumar, buscar e imprimir de atrás hacia adelante. La prueba con 100.000 nodos alcanzó el límite de llamadas, así que el reporte habitual recorre la lista con un ciclo.

**12. Unir el motor.** La demo reúne catálogo, recepción, correcciones, historiales y precios. La suite revisa los caminos normales y situaciones como una sala vacía, un historial con una sola atención y una búsqueda sin resultados.

## Trazas de la pila de llamadas

En cada bloque, la sangría marca una llamada que queda pendiente del resultado de la siguiente.

**Sumar el costo del historial de Lola.** Cada llamada espera el subtotal del resto de la lista. Cuando se llega a `null`, la suma vuelve desde la última atención.

```text
costoTotalRecursivo(Vacunación)
  costoTotalRecursivo(Control de peso)
    costoTotalRecursivo(Limpieza dental)
      costoTotalRecursivo(null)        → 0
    Limpieza dental                    → 150000 + 0 = 150000
  Control de peso                      → 40000 + 150000 = 190000
Vacunación                             → 85000 + 190000 = 275000
```

| Operación sobre la lista de Lola | Entrada y regreso de las llamadas |
|---|---|
| `tamanioRecursivo()` | Entra por Vacunación, Control de peso, Limpieza dental y `null`. Devuelve 0, 1, 2 y 3 al regresar. |
| `buscarRecursivo()` para Control de peso | Entra por Vacunación y luego por Control de peso. La coincidencia devuelve ese nodo y la primera llamada lo devuelve también. |
| `imprimirAlReves()` | Llega a `null` sin imprimir. Al regresar muestra Limpieza dental, Control de peso y Vacunación. |

**Buscar Gata en el catálogo.** La búsqueda revisa primero Consultas. Cuando sus llamadas devuelven `null`, sigue con Cirugías y encuentra el servicio en Esterilización.

```text
buscarServicio(Patitas, "Gata")
  buscarServicio(Consultas, "Gata")
    buscarServicio(Especializada, "Gata") → null
  Consultas                             → null
  buscarServicio(Cirugías, "Gata")
    buscarServicio(Esterilización, "Gata") → Gata, $280.000
  Cirugías                               → Gata, $280.000
Patitas                                  → Gata, $280.000
```
