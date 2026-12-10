# Bitácora Técnica · Motor Patitas (v0.2)
**Sesiones 7 y 8 · Listas enlazadas, Pilas y Colas — Clínica Veterinaria Patitas (Envigado)**

---

## MiniReto 1: La consulta cero (El Nodo y enlace manual)

### 1. Diagrama de nodos y flechas (Historial de Lola)

```text
cabeza
  │
  ▼
┌───────────────────────────────┐     ┌───────────────────────────────┐     ┌───────────────────────────────┐
│ 02/02 · Vacunación            │     │ 15/03 · Control de peso       │     │ 20/05 · Limpieza dental       │
│ Dra. Ríos · $85.000           │────▶│ Dr. Gómez · $40.000           │────▶│ Dra. Ríos · $150.000          │────▶ null
└───────────────────────────────┘     └───────────────────────────────┘     └───────────────────────────────┘
             nodo1                                 nodo2                                 nodo3
```

### 2. ¿Qué ocurre al perder un enlace (`nodo1.siguiente = null`)?

Si asignamos `nodo1.siguiente = null`, el diagrama queda así:

```text
cabeza
  │
  ▼
┌───────────────────────────────┐           ┌───────────────────────────────┐     ┌───────────────────────────────┐
│ 02/02 · Vacunación            │────▶ null │ 15/03 · Control de peso       │────▶│ 20/05 · Limpieza dental       │────▶ null
│ Dra. Ríos · $85.000           │           │ Dr. Gómez · $40.000           │     │ Dra. Ríos · $150.000          │
└───────────────────────────────┘           └───────────────────────────────┘     └───────────────────────────────┘
             nodo1                                       nodo2                                 nodo3
                                                     (Inalcanzables)
```

* **¿Qué ocurre con el recorrido?** El ciclo `while (actual !== null)` imprime solo el primer nodo (`02/02 · Vacunación`) y termina de inmediato. El costo total calculado queda en `\$85.000` en lugar de `\$275.000`.
* **¿Por qué ocurre?** En una lista simplemente enlazada, cada nodo solo guarda la referencia al siguiente nodo. Al hacer `nodo1.siguiente = null`, se corta la única conexión desde `cabeza` hacia `nodo2` y `nodo3`.

---

## MiniReto 2: El historial clínico como Lista Enlazada

### 1. Diagramas de cambios de referencias al insertar

* **Agregar al final en vacía:** `cabeza` y `cola` apuntan al nuevo nodo (`nuevo.siguiente = null`).
* **Agregar al final en 1 nodo:** `cabeza.siguiente = nuevo`, `cola = nuevo`.
* **Agregar al final en varios nodos:** `cola.siguiente = nuevo`, `cola = nuevo`.
* **Agregar al inicio en vacía:** `cabeza` y `cola` apuntan al nuevo nodo.
* **Agregar al inicio en 1 nodo:** `nuevo.siguiente = cabeza`, `cabeza = nuevo` (`cola` sigue en el nodo inicial).
* **Agregar al inicio en varios nodos:** `nuevo.siguiente = cabeza`, `cabeza = nuevo`.

### 2. Complejidad temporal (MiniReto 2)

| Método | Complejidad | Justificación |
| :--- | :---: | :--- |
| `estaVacia()` | $O(1)$ | Comparación directa `this.tamanio === 0`. |
| `obtenerTamanio()` | $O(1)$ | Retorna `this.tamanio`. |
| `agregarAlFinal(dato)` | $O(1)$ | Enlaza mediante `this.cola` sin recorrer. |
| `agregarAlInicio(dato)` | $O(1)$ | Enlaza mediante `this.cabeza` sin recorrer. |
| `recorrer(callback)` | $O(n)$ | Visita cada uno de los $n$ nodos. |
| `aArreglo()` | $O(n)$ | Recorre los $n$ nodos para construir el arreglo. |

---

## MiniReto 3: Corregir el historial sin romper la cadena

### 1. Diagramas de eliminación

* **Eliminar cabeza:** `cabeza = cabeza.siguiente` (si queda `null`, también `cola = null`).
* **Eliminar intermedio:** `anterior.siguiente = actual.siguiente`.
* **Eliminar cola:** se recorre hasta el penúltimo nodo (`anterior`), se hace `anterior.siguiente = null` y `cola = anterior`.

### 2. Complejidad y por qué eliminar la cola requiere recorrer la lista

`buscar`, `insertarDespuesDe` y `eliminar` tienen complejidad temporal $O(n)$ en el peor caso. Eliminar la cola en una lista simplemente enlazada requiere recorrer desde `cabeza` porque los nodos solo tienen puntero `siguiente` y no `anterior`; para desconectar el último nodo y actualizar `cola` es necesario ubicar el penúltimo nodo.

---

## MiniReto 4: Tabla comparativa (`ListaEnlazada` vs. `Array`)

| Operación | `ListaEnlazada` | `Array` | Justificación |
| :--- | :---: | :---: | :--- |
| **Agregar al final** | $O(1)$ | $O(1)$ amortizado | `ListaEnlazada` usa `cola`; `Array.push` es amortizado. |
| **Agregar al inicio** | $O(1)$ | $O(n)$ | `ListaEnlazada` mueve `cabeza`; `Array.unshift` desplaza $n$ elementos. |
| **Acceder a la atención número $k$** | $O(n)$ | $O(1)$ | `Array` indexa directo; `ListaEnlazada` avanza $k$ nodos. |
| **Buscar** | $O(n)$ | $O(n)$ | Búsqueda secuencial en datos no ordenados. |
| **Eliminar la primera** | $O(1)$ | $O(n)$ | `ListaEnlazada` avanza `cabeza`; `Array.shift` desplaza elementos. |

---

## MiniReto 5: La sala de espera (`Cola` FIFO)

### 1. Trazas de `Cola` (`frente` y `final`)

1. **Encolar Lola:** `frente ──▶ [Lola] ◀── final` (`cantidad = 1`)
2. **Encolar Toby:** `frente ──▶ [Lola] ──▶ [Toby] ◀── final` (`cantidad = 2`)
3. **Encolar Mía:** `frente ──▶ [Lola] ──▶ [Toby] ──▶ [Mía] ◀── final` (`cantidad = 3`)
4. **Desencolar una vez (sale Lola):** `frente ──▶ [Toby] ──▶ [Mía] ◀── final` (`cantidad = 2`)

### 2. Medición de 100.000 turnos (`Cola` con nodos vs. `Array` con `push`/`shift`)

* **Cola encolar/desencolar 100k (`Cola` con nodos):** `11.252ms` ($O(1)$ por operación, moviendo solo referencias `frente` y `final`).
* **Array push/shift 100k (`Array` con `push` y `shift`):** `523.824ms` (`shift()` es $O(n)$ por cada extracción porque desplaza los elementos restantes en memoria).

### 3. Complejidad de operaciones

| Operación | `Cola` (nodos) | `Array` (`push` / `shift`) | Diferencia |
| :--- | :---: | :---: | :--- |
| **Encolar al final** | $O(1)$ | $O(1)$ amortizado | Ambos insertan al final sin recorrer toda la estructura. |
| **Desencolar al frente** | $O(1)$ | $O(n)$ | `Cola` solo mueve `frente = frente.siguiente`; `Array.shift()` desplaza elementos. |
| **Ver frente (`verFrente`)** | $O(1)$ | $O(1)$ | Acceso directo al primer elemento. |
| **Tamaño / Vacía** | $O(1)$ | $O(1)$ | Lectura directa de contador o longitud. |