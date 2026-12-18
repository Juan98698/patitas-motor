# v0.2 · La sala de espera y el editor

**5. Turnos por llegada.** La primera mascota en llegar sale primero de su fila. La cola guarda una referencia al inicio y otra al final. En una corrida con 100.000 turnos, la cola demoró cerca de 12 ms y el arreglo con `shift()` cerca de 163 ms. El tiempo varía por equipo y ejecución.

**6. Urgencias.** Hay una fila de urgencias y otra general. Cuando el consultorio queda libre, pasa primero una urgencia que ya haya llegado. Dentro de cada fila se respeta el orden de llegada.

| Mascota | Llegada | Inicio | Espera |
|---|---|---|---:|
| Toby | 08:00 | 08:00 | 0 min |
| Luna | 08:10 | 08:20 | 10 min |
| Kira | 08:25 | 08:40 | 15 min |
| Rocky | 09:00 | 09:00 | 0 min |
| Max | 08:05 | 09:20 | 75 min |
| Simón | 08:20 | 09:40 | 80 min |
| Nala | 08:40 | 10:00 | 80 min |

El promedio fue de 8,33 minutos para urgencias y 58,75 minutos para los turnos generales.

**7. Deshacer y rehacer.** El editor guarda lo que se cambió y en qué lugar. Deshacer trae de vuelta una atención eliminada en su posición original. Una acción nueva borra la opción de rehacer los cambios anteriores.

| Paso | Historial esperado |
|---|---|
| Agregar A | A |
| Agregar B | A, B |
| Quitar A | B |
| Deshacer | A, B |
| Deshacer | A |
| Rehacer | A, B |
| Agregar C | A, B, C |
| Intentar rehacer | A, B, C |

**8. La jornada completa.** En la simulación se registra por error una atención de Kira en el historial de Luna, se deshace la acción y se guarda en el historial correcto. Al terminar, llamar otro turno indica que la sala está vacía.
