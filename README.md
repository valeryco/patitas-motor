# Motor Patitas (v0.2)

Núcleo de historiales clínicos y recepción para la clínica veterinaria **Patitas** (Envigado), implementado desde cero en JavaScript.

## Funcionalidades v0.2
* **Historiales clínicos (`Nodo`, `ListaEnlazada`, `RegistroClinico`):** registro cronológico por mascota, recorrido, búsqueda, inserción intermedia y eliminación segura.
* **Recepción y prioridades (`Cola`, `Recepcion`):** cola FIFO en $O(1)$ y atención prioritaria de urgencias respetando el orden de llegada.
* **Deshacer y rehacer (`Pila`, `Editor`):** reversión y reaplicación de acciones con limpieza de `rehacer` ante nuevas operaciones.
* **Simulación (`src/simulacion.js`):** simula la mañana del sábado, calcula tiempos de espera y promedios, corrige errores con `deshacer()` y muestra historiales actualizados.

## Cómo ejecutar

```bash
node src/reporte.js
node src/simulacion.js
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/editor.js
```

Revisa [`bitacora.md`](./bitacora.md) para los diagramas, benchmarks, trazas y tablas de complejidad.