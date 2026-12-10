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

---

## MiniReto 6: Urgencias primero · Simulación sábado

### Cálculo manual previo (1 consultorio · 20 min por atención)

* **08:00** — Llega **Toby** (General). Inicia **08:00** (espera **0 min**), termina **08:20**.
* **08:20** — Esperan Max (08:05, G), Luna (08:10, U), Simón (08:20, G). Urgencia: **Luna**. Inicia **08:20** (espera **10 min**), termina **08:40**.
* **08:40** — Esperan Max (G), Simón (G), Kira (08:25, U), Nala (08:40, G). Urgencia: **Kira**. Inicia **08:40** (espera **15 min**), termina **09:00**.
* **09:00** — Esperan Max (G), Simón (G), Nala (G) y llega **Rocky** (09:00, U). Urgencia: **Rocky**. Inicia **09:00** (espera **0 min**), termina **09:20**.
* **09:20** — Sin urgencias; quedan Max (08:05), Simón (08:20), Nala (08:40). Sale **Max**. Inicia **09:20** (espera **75 min**), termina **09:40**.
* **09:40** — Quedan Simón (08:20) y Nala (08:40). Sale **Simón**. Inicia **09:40** (espera **80 min**), termina **10:00**.
* **10:00** — Queda **Nala** (08:40). Inicia **10:00** (espera **80 min**), termina **10:20**.

* **Promedio Urgencias:** $(10 + 15 + 0) / 3 = \mathbf{8.33\text{ min}}$.
* **Promedio Generales:** $(0 + 75 + 80 + 80) / 4 = \mathbf{58.75\text{ min}}$.
* **Comparación:** Coincide exactamente con el resultado de `src/simulacion.js`.

---

## MiniReto 7: Deshacer y rehacer (`Pila` LIFO y `Editor`)

* **Decisión de estructura:** Se implementa `Pila` con arreglo usando `push` y `pop` sobre el tope para obtener $O(1)$ en `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio` sin crear nodos adicionales por operación.

| Paso | Operación | Historial (`Luna`) | Pila `deshacer` (base → tope) | Pila `rehacer` (base → tope) |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `agregar A` | `[A]` | `[AGREGAR(A)]` | `[]` |
| **2** | `agregar B` | `[A, B]` | `[AGREGAR(A), AGREGAR(B)]` | `[]` |
| **3** | `eliminar A` | `[B]` | `[AGREGAR(A), AGREGAR(B), ELIMINAR(A)]` | `[]` |
| **4** | `deshacer` | `[B, A]` | `[AGREGAR(A), AGREGAR(B)]` | `[ELIMINAR(A)]` |
| **5** | `deshacer` | `[A]` | `[AGREGAR(A)]` | `[ELIMINAR(A), AGREGAR(B)]` |
| **6** | `rehacer` | `[A, B]` | `[AGREGAR(A), AGREGAR(B)]` | `[ELIMINAR(A)]` |
| **7** | `agregar C` | `[A, B, C]` | `[AGREGAR(A), AGREGAR(B), AGREGAR(C)]` | `[]` *(vaciada por nueva acción)* |
| **8** | `rehacer` | `[A, B, C]` | `[AGREGAR(A), AGREGAR(B), AGREGAR(C)]` | `[]` |

---

## MiniReto 8: Patitas v0.2 · Tabla de estructuras del motor

| Estructura | Principio | Uso en Patitas | Operaciones principales y complejidad |
| :--- | :---: | :--- | :--- |
| `ListaEnlazada` | Secuencial (enlazada) | Historial clínico por mascota y búsquedas sobre atenciones. | `agregarAlInicio`/`agregarAlFinal`: $O(1)$; `buscar`/`insertarDespuesDe`/`eliminar`/`recorrer`: $O(n)$. |
| `Cola` | FIFO | Colas de `urgencias` y `generales` dentro de `Recepcion`. | `encolar`: $O(1)$; `desencolar`: $O(1)$; `verFrente`/`estaVacia`/`tamanio`: $O(1)$. |
| `Pila` | LIFO | Pilas `pilaDeshacer` y `pilaRehacer` dentro de `Editor`. | `apilar`: $O(1)$; `desapilar`: $O(1)$; `verTope`/`estaVacia`/`tamanio`: $O(1)$. |

---

## MiniReto 9: El catálogo de servicios anidado

### 1. Diseño recursivo (caso base, reducción y combinación)

* **`contarServicios(categoria)`:**
  * **Caso base:** `categoria.subcategorias` está vacía (`[]`); no hay subcategorías hijas y retorna `categoria.servicios.length`.
  * **Reducción:** cada llamada recursiva baja a una subcategoría `sub` de `categoria.subcategorias` (un subárbol más pequeño).
  * **Combinación:** suma `categoria.servicios.length` más el resultado de `contarServicios(sub)` para cada subcategoría.
* **`listarCatalogo(categoria, nivel)`:**
  * **Caso base:** cuando `categoria.subcategorias` está vacía y termina de imprimir sus `servicios`, el `for...of` de subcategorías no realiza más llamadas.
  * **Reducción:** avanza a cada subcategoría incrementando `nivel + 1`.
  * **Combinación:** imprime la categoría/servicios con sangría proporcional a `nivel` (`"  ".repeat(nivel)`) y luego delega en cada subcategoría.
* **`profundidad(categoria)`:**
  * **Caso base:** `categoria.subcategorias.length === 0` (una hoja), retorna `1`.
  * **Reducción:** evalúa `profundidad(sub)` en cada subcategoría hija.
  * **Combinación:** retorna `1 + Math.max(...)` entre las profundidades de las subcategorías.

### 2. Traza de la pila de llamadas: `contarServicios(Cirugías)`

```text
1. entra contarServicios("Cirugías")      [servicios.length = 0] -> llama a "Esterilización"
2.   entra contarServicios("Esterilización") [servicios.length = 2] -> llama a subcategorías ([])
3.     retorna 2 desde "Esterilización"
4.   suma 2 en "Cirugías" (acumulado = 2) -> llama a "Limpieza dental"
5.     entra contarServicios("Limpieza dental") [servicios.length = 1] -> subcategorías ([])
6.     retorna 1 desde "Limpieza dental"
7.   suma 1 en "Cirugías" (acumulado = 3)
8. retorna 3 desde "Cirugías"
```

---

## MiniReto 10: Buscar en profundidad, rutas y paquetes

### Error común: aplicar el descuento del 10 % en cada llamada recursiva

* **Cómo funciona el paquete real:** En `"Cirugías"`, los servicios suman `$280.000 + $350.000 + $150.000 = $780.000`. Aplicando el `10 %` de descuento **una sola vez al final**, el precio es `$780.000 * 0.9 = $702.000`.
* **Por qué es incorrecto descontar en cada llamada:** Si cada nivel o subcategoría aplicara `* 0.9` al retornar, un servicio en un nivel más profundo se multiplicaría por `0.9` varias veces de forma acumulativa (por ejemplo, `0.9 * 0.9 = 0.81`, un 19 % de descuento en vez del 10 %), alterando el total del paquete. Por eso se separa `sumaServicios(categoria)` de `precioPaquete(categoria)`.

---

## MiniReto 11: El historial, de forma recursiva

### 1. ¿Por qué `imprimirAlReves()` invierte el orden sin estructuras auxiliares?
Al hacer primero `this.imprimirAlReves(nodo.siguiente)` antes del `console.log(nodo.dato)`, cada llamada queda suspendida en la **pila de llamadas (*call stack*)** esperando que terminen los nodos siguientes. Cuando se alcanza `nodo === null`, las funciones van desapilándose de la última a la primera (LIFO), imprimiendo primero el último nodo y al final la `cabeza`.

### 2. Prueba con 100.000 atenciones (`tamanioRecursivo()`) y memoria de pila
Cada llamada recursiva crea un nuevo *stack frame* en la pila de llamadas. En listas muy largas (como 100.000 nodos), la profundidad de recursión puede superar el tamaño máximo permitido de la pila de llamadas y lanzar `RangeError: Maximum call stack size exceeded`, mientras que la versión iterativa usa memoria espacial $O(1)$.

### 3. Comparación iterativa vs. recursiva

| Operación | Iterativa (Tiempo / Espacio) | Recursiva (Tiempo / Espacio) | Decisión oficial para el motor |
| :--- | :---: | :---: | :--- |
| `obtenerTamanio` / `tamanioRecursivo` | $O(1)$ tiempo / $O(1)$ espacio | $O(n)$ tiempo / $O(n)$ pila | **Iterativa (`obtenerTamanio`)**: $O(1)$ real sin riesgo de desbordar pila. |
| Costo total (`recorrer` vs `costoTotalRecursivo`) | $O(n)$ tiempo / $O(1)$ espacio | $O(n)$ tiempo / $O(n)$ pila | **Iterativa con `recorrer`**: evita $O(n)$ de espacio en pila en historiales largos. |
| `buscar` / `buscarRecursivo` | $O(n)$ tiempo / $O(1)$ espacio | $O(n)$ tiempo / $O(n)$ pila | **Iterativa (`buscar`)**: mismo tiempo $O(n)$ con menor consumo de pila. |
| `imprimirAlReves` | $O(n)$ tiempo / $O(n)$ (pila/arreglo auxiliar) | $O(n)$ tiempo / $O(n)$ pila | **Recursiva (`imprimirAlReves`)**: expresa el orden inverso de forma natural y limpia. |

---

## MiniReto 12: Cierre de la semana · Resumen de los 12 MiniRetos y decisiones de diseño

* **MiniReto 1 (`Nodo`):** pieza base con `dato` y `siguiente`; demostró cómo perder un enlace corta el recorrido.
* **MiniReto 2 (`ListaEnlazada` inserciones):** referencias `cabeza` y `cola` con inserción $O(1)$ al inicio y al final.
* **MiniReto 3 (`ListaEnlazada` búsqueda/inserción/eliminación):** manejo de cabeza, intermedios, cola y lista vacía sin romper enlaces.
* **MiniReto 4 (`RegistroClinico` y `reporte.js` · v0.1):** composición con `Map` por mascota e historiales cronológicos.
* **MiniReto 5 (`Cola` FIFO):** estructura con nodos en $O(1)$, mucho más rápida que `Array.shift()` ($O(n)$).
* **MiniReto 6 (`Recepcion` y simulación):** dos colas (`urgencias` y `generales`) y simulación por eventos en minutos.
* **MiniReto 7 (`Pila` y `Editor`):** pilas LIFO para `deshacer` y `rehacer`, limpiando `rehacer` al registrar una nueva acción.
* **MiniReto 8 (`simulacion.js` · v0.2):** integración de recepción, editor, validación de sala vacía y corrección de errores.
* **MiniReto 9 (`catalogo.js` recorrido recursivo):** contar, listar con jerarquía y calcular profundidad en árboles/catálogos anidados.
* **MiniReto 10 (`catalogo.js` búsquedas, rutas y paquetes):** retorno temprano, rutas completas, filtro por rango y paquete con descuento único del 10 %.
* **MiniReto 11 (`ListaEnlazada` recursiva):** comparación iterativa vs. recursiva, impresión inversa con la pila de llamadas y análisis de desbordamiento.
* **MiniReto 12 (`v1.0`):** organización en `src/estructuras/` y `src/dominio/`, `demo.js`, `pruebas/todo.js`, `README.md` y bitácora completa.

**Elección de estructuras por problema:** `ListaEnlazada` para historiales cronológicos y correcciones puntuales sin desplazar arreglos; `Cola` para turnos FIFO y prioridades en recepción; `Pila` para historial de acciones reversibles (`deshacer`/`rehacer`); `Map` para indexar historiales por mascota; y recursión para estructuras jerárquicas anidadas como el catálogo.