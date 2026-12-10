const assert = require("node:assert");
const ListaEnlazada = require("../src/lista-enlazada");

// Caso 1: agregarAlFinal en lista vacía
const l1 = new ListaEnlazada();
l1.agregarAlFinal({ id: "A" });
assert.strictEqual(l1.cabeza, l1.cola);
assert.strictEqual(l1.obtenerTamanio(), 1);
assert.deepStrictEqual(l1.aArreglo(), [{ id: "A" }]);

// Caso 2: agregarAlFinal en lista con 1 nodo
l1.agregarAlFinal({ id: "B" });
assert.strictEqual(l1.cabeza.dato.id, "A");
assert.strictEqual(l1.cola.dato.id, "B");
assert.strictEqual(l1.obtenerTamanio(), 2);

// Caso 3: agregarAlFinal en lista con varios nodos
l1.agregarAlFinal({ id: "C" });
assert.deepStrictEqual(
  l1.aArreglo().map((x) => x.id),
  ["A", "B", "C"]
);
assert.strictEqual(l1.cola.dato.id, "C");

// Caso 4: agregarAlInicio en lista vacía
const l2 = new ListaEnlazada();
assert.strictEqual(l2.estaVacia(), true);
l2.agregarAlInicio({ id: "X" });
assert.strictEqual(l2.cabeza, l2.cola);
assert.strictEqual(l2.obtenerTamanio(), 1);

// Caso 5: agregarAlInicio en lista con 1 nodo
l2.agregarAlInicio({ id: "Y" });
assert.strictEqual(l2.cabeza.dato.id, "Y");
assert.strictEqual(l2.cola.dato.id, "X");
assert.strictEqual(l2.obtenerTamanio(), 2);

// Caso 6: agregarAlInicio en lista con varios nodos
l2.agregarAlInicio({ id: "Z" });
assert.deepStrictEqual(
  l2.aArreglo().map((x) => x.id),
  ["Z", "Y", "X"]
);
assert.strictEqual(l2.cola.dato.id, "X");

console.log("Todos los 6 casos de ListaEnlazada pasaron correctamente.");

// 1. Eliminar en lista vacía
const vacia = new ListaEnlazada();
assert.strictEqual(vacia.eliminar((d) => d.id === "A"), null);
assert.strictEqual(vacia.cabeza, null);
assert.strictEqual(vacia.cola, null);
assert.strictEqual(vacia.obtenerTamanio(), 0);

// 2. Eliminar el único nodo
const uno = new ListaEnlazada();
uno.agregarAlFinal({ id: 1 });
assert.deepStrictEqual(uno.eliminar((d) => d.id === 1), { id: 1 });
assert.strictEqual(uno.cabeza, null);
assert.strictEqual(uno.cola, null);
assert.strictEqual(uno.obtenerTamanio(), 0);

// 3. Eliminar la cabeza (en lista de varios)
const listaBase = new ListaEnlazada();
[10, 20, 30].forEach((id) => listaBase.agregarAlFinal({ id }));
assert.deepStrictEqual(listaBase.eliminar((d) => d.id === 10), { id: 10 });
assert.strictEqual(listaBase.cabeza.dato.id, 20);
assert.strictEqual(listaBase.obtenerTamanio(), 2);

// 4. Eliminar la cola
assert.deepStrictEqual(listaBase.eliminar((d) => d.id === 30), { id: 30 });
assert.strictEqual(listaBase.cola.dato.id, 20);
assert.strictEqual(listaBase.cola.siguiente, null);
assert.strictEqual(listaBase.obtenerTamanio(), 1);

// 5. Eliminar algo que no existe
assert.strictEqual(listaBase.eliminar((d) => d.id === 999), null);
assert.strictEqual(listaBase.obtenerTamanio(), 1);

// 6. Insertar después de la cola
assert.strictEqual(listaBase.insertarDespuesDe((d) => d.id === 20, { id: 40 }), true);
assert.strictEqual(listaBase.cola.dato.id, 40);
assert.strictEqual(listaBase.cola.siguiente, null);
assert.strictEqual(listaBase.obtenerTamanio(), 2);

console.log("Todos los casos borde del MiniReto 3 pasaron.");

