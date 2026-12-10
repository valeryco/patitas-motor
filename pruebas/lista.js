const assert = require("node:assert");
const ListaEnlazada = require("../src/ListaEnlazada");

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