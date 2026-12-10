# Motor Patitas (v1.0)

Sistema núcleo de gestión de historiales clínicos, recepción prioritaria, edición reversible y catálogo jerárquico para la clínica veterinaria **Patitas** (Envigado), construido desde cero en JavaScript.

## Estructura del proyecto

* **`src/estructuras/`**:
  * `Nodo.js`: unidad básica con `dato` y `siguiente`.
  * `ListaEnlazada.js`: lista simplemente enlazada (`cabeza`, `cola`, `tamanio`) con operaciones iterativas y recursivas.
  * `Cola.js`: cola FIFO (`frente`, `final`, `cantidad`) en tiempo constante.
  * `Pila.js`: pila LIFO (`apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio`).
* **`src/dominio/`**:
  * `RegistroClinico.js`: asocia a cada mascota su `ListaEnlazada` mediante `Map`.
  * `Recepcion.js`: gestiona colas de `urgencias` y `generales` con prioridad para urgencias.
  * `Editor.js`: envuelve `RegistroClinico` con `pilaDeshacer` y `pilaRehacer`.
  * `catalogo.js`: catálogo anidado de servicios con funciones recursivas de recorrido, búsqueda, rutas, paquetes y rangos.
* **`demo.js`**: demostración integral de 5 secciones del motor v1.0.
* **`pruebas/todo.js`**: suite de pruebas con verificación de casos normales y bordes (`OK` / `FALLA`).

## Cómo ejecutar

```bash
node demo.js
node pruebas/todo.js
```

## Complejidad de las estructuras principales

| Estructura | Operaciones principales | Complejidad temporal |
| :--- | :--- | :--- |
| `ListaEnlazada` | `agregarAlInicio`, `agregarAlFinal`, `obtenerTamanio` | $O(1)$ |
| `ListaEnlazada` | `buscar`, `insertarDespuesDe`, `eliminar`, `recorrer`, métodos recursivos | $O(n)$ |
| `Cola` | `encolar`, `desencolar`, `verFrente`, `estaVacia`, `tamanio` | $O(1)$ |
| `Pila` | `apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio` | $O(1)$ |