# Bitácora Técnica · Motor Patitas (v0.1)
**Sesión 7 · Listas enlazadas — Clínica Veterinaria Patitas (Envigado)**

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

* **¿Qué ocurre con el recorrido?** El ciclo `while (actual !== null)` imprime solo el primer nodo (`02/02 · Vacunación`) y termina de inmediato. El costo total calculado queda en `$85.000` en lugar de `$275.000`.
* **¿Por qué ocurre?** En una lista simplemente enlazada, cada nodo solo guarda la referencia al siguiente nodo. Al hacer `nodo1.siguiente = null`, se corta la única conexión desde `cabeza` hacia `nodo2` y `nodo3`. Esos nodos siguen existiendo en memoria pero quedan inalcanzables (y elegibles para recolección de basura si no hay otra referencia a ellos).

---

## MiniReto 2: El historial clínico como Lista Enlazada

### 1. Diagramas de cambios de referencias antes de programar

#### A. Agregar al final (`agregarAlFinal(dato)`)

* **Caso 1: Lista vacía (`cabeza = null, cola = null, tamanio = 0`)**
  ```text
  Antes:  cabeza ──▶ null    cola ──▶ null

  Después:
          cabeza ──┐
                   ▼
                [ Nuevo ] ──▶ null
                   ▲
          cola ────┘
  ```
* **Caso 2: Lista con un nodo (`cabeza === cola, tamanio = 1`)**
  ```text
  Antes:  cabeza/cola ──▶ [ A ] ──▶ null

  Después:
          cabeza ──▶ [ A ] ──▶ [ Nuevo ] ──▶ null
                                  ▲
                         cola ────┘
  ```
* **Caso 3: Lista con varios nodos (`tamanio >= 2`)**
  ```text
  Antes:  cabeza ──▶ [ A ] ──▶ [ B ] ──▶ null
                                ▲
                       cola ────┘

  Después:
          cabeza ──▶ [ A ] ──▶ [ B ] ──▶ [ Nuevo ] ──▶ null
                                            ▲
                                   cola ────┘
  ```

#### B. Agregar al inicio (`agregarAlInicio(dato)`)

* **Caso 4: Lista vacía (`cabeza = null, cola = null, tamanio = 0`)**
  ```text
  Antes:  cabeza ──▶ null    cola ──▶ null

  Después:
          cabeza ──┐
                   ▼
                [ Nuevo ] ──▶ null
                   ▲
          cola ────┘
  ```
* **Caso 5: Lista con un nodo (`cabeza === cola, tamanio = 1`)**
  ```text
  Antes:  cabeza/cola ──▶ [ A ] ──▶ null

  Después:
          cabeza ──▶ [ Nuevo ] ──▶ [ A ] ──▶ null
                                    ▲
                           cola ────┘
  ```
* **Caso 6: Lista con varios nodos (`tamanio >= 2`)**
  ```text
  Antes:  cabeza ──▶ [ A ] ──▶ [ B ] ──▶ null
                                ▲
                       cola ────┘

  Después:
          cabeza ──▶ [ Nuevo ] ──▶ [ A ] ──▶ [ B ] ──▶ null
                                              ▲
                                     cola ────┘
  ```

### 2. Complejidad temporal de los métodos (MiniReto 2)

| Método | Complejidad | Explicación |
| :--- | :---: | :--- |
| `estaVacia()` | $O(1)$ | Compara `this.tamanio === 0` en tiempo constante. |
| `obtenerTamanio()` | $O(1)$ | Retorna directamente el contador `this.tamanio`. |
| `agregarAlFinal(dato)` | $O(1)$ | Enlaza `this.cola.siguiente = nuevoNodo` y actualiza `this.cola` sin recorrer la lista. |
| `agregarAlInicio(dato)` | $O(1)$ | Apunta `nuevoNodo.siguiente = this.cabeza` y actualiza `this.cabeza` sin recorrer la lista. |
| `recorrer(callback)` | $O(n)$ | Avanza nodo por nodo desde `cabeza` hasta `null`, ejecutando `callback` en cada uno. |
| `aArreglo()` | $O(n)$ | Recorre los $n$ nodos para construir y devolver el arreglo resultante. |

---

## MiniReto 3: Corregir el historial sin romper la cadena

### 1. Diagramas de los tres casos de eliminación

#### Caso 1: Eliminar la cabeza
```text
Antes:
  cabeza ──▶ [ N1 ] ──▶ [ N2 ] ──▶ [ N3 ] ──▶ null
  (anterior = null, actual = N1)

Después (cabeza = actual.siguiente):
  cabeza ────────────▶ [ N2 ] ──▶ [ N3 ] ──▶ null
```
*(Si `N1` era el único nodo, `cabeza` queda en `null` y también se asigna `cola = null`).*

#### Caso 2: Eliminar un nodo intermedio
```text
Antes:
  cabeza ──▶ [ N1 ] ──▶ [ N2 ] ──▶ [ N3 ] ──▶ null
             anterior   actual

Después (anterior.siguiente = actual.siguiente):
  cabeza ──▶ [ N1 ] ─────────────▶ [ N3 ] ──▶ null
```

#### Caso 3: Eliminar la cola
```text
Antes:
  cabeza ──▶ [ N1 ] ──▶ [ N2 ] ──▶ [ N3 ] ──▶ null
                        anterior    actual (cola)

Después (anterior.siguiente = null, cola = anterior):
  cabeza ──▶ [ N1 ] ──▶ [ N2 ] ──▶ null
                         ▲
                cola ────┘
```

### 2. Complejidad temporal de las operaciones (MiniReto 3)

| Método | Complejidad | Explicación |
| :--- | :---: | :--- |
| `buscar(condicion)` | $O(n)$ | Recorre desde `cabeza` hasta encontrar la primera coincidencia o llegar a `null`. |
| `insertarDespuesDe(condicion, dato)` | $O(n)$ | Busca el nodo objetivo en $O(n)$ y luego reenlaza referencias en $O(1)$ (actualizando `cola` si aplica). |
| `eliminar(condicion)` | $O(n)$ | Recorre manteniendo `anterior` y `actual` para desconectar el nodo sin perder enlaces. |

### 3. ¿Por qué eliminar la cola en una lista simplemente enlazada requiere recorrerla?

Para eliminar el último nodo (`cola`) y dejar la lista válida, no basta con mover `this.cola` hacia atrás: también debemos hacer que el **nodo anterior** a la cola apunte a `null` (`anterior.siguiente = null`) y pase a ser la nueva `cola`. En una lista simplemente enlazada, cada nodo solo guarda la referencia `siguiente` (hacia adelante) y no tiene puntero `anterior` (hacia atrás). Por ello, para ubicar el penúltimo nodo es necesario recorrer desde `this.cabeza` hasta detenerse justo antes de `this.cola`, lo que implica un costo de $O(n)$.

---

## MiniReto 4: Tabla comparativa (`ListaEnlazada` vs. `Array`)

| Operación | `ListaEnlazada` | `Array` | Justificación |
| :--- | :---: | :---: | :--- |
| **Agregar al final** | $O(1)$ | $O(1)$ amortizado | `ListaEnlazada` usa `this.cola` directamente; `Array` (`push`) es $O(1)$ amortizado salvo cuando requiere redimensionar capacidad. |
| **Agregar al inicio** | $O(1)$ | $O(n)$ | `ListaEnlazada` solo actualiza `cabeza`; `Array` (`unshift`) debe desplazar todos los elementos existentes una posición a la derecha. |
| **Acceder a la atención número $k$** | $O(n)$ | $O(1)$ | `Array` accede directamente por índice en memoria; `ListaEnlazada` debe recorrer $k$ nodos desde `cabeza`. |
| **Buscar** | $O(n)$ | $O(n)$ | Sin ordenamiento previo por el criterio buscado, ambas estructuras deben revisar elementos secuencialmente en el peor caso. |
| **Eliminar la primera** | $O(1)$ | $O(n)$ | `ListaEnlazada` reasigna `cabeza = cabeza.siguiente`; `Array` (`shift`) debe desplazar los elementos restantes una posición a la izquierda. |