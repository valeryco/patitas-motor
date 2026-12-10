const assert = require("node:assert");
const Cola = require("../src/estructuras/cola");

const colaTurnos = new Cola();
assert.strictEqual(colaTurnos.desencolar(), null);
assert.strictEqual(colaTurnos.frente, null);
assert.strictEqual(colaTurnos.final, null);
assert.strictEqual(colaTurnos.estaVacia(), true);

const turnos = [
  { mascota: "Lola", tutor: "Valentina", horaLlegada: "08:00", motivo: "Vacunación" },
  { mascota: "Toby", tutor: "Carlos", horaLlegada: "08:05", motivo: "Control" },
  { mascota: "Mía", tutor: "Sofía", horaLlegada: "08:10", motivo: "Limpieza dental" },
  { mascota: "Simón", tutor: "Andrés", horaLlegada: "08:15", motivo: "Uñas" },
  { mascota: "Nala", tutor: "Laura", horaLlegada: "08:20", motivo: "Desparasitación" },
];

for (const turno of turnos) {
  colaTurnos.encolar(turno);
}

assert.strictEqual(colaTurnos.tamanio(), 5);
assert.strictEqual(colaTurnos.verFrente().mascota, "Lola");

const ordenSalida = [];
while (!colaTurnos.estaVacia()) {
  ordenSalida.push(colaTurnos.desencolar().mascota);
}

assert.deepStrictEqual(ordenSalida, ["Lola", "Toby", "Mía", "Simón", "Nala"]);
assert.strictEqual(colaTurnos.desencolar(), null);
assert.strictEqual(colaTurnos.frente, null);
assert.strictEqual(colaTurnos.final, null);
assert.strictEqual(colaTurnos.tamanio(), 0);

console.log("Pruebas unitarias de Cola pasaron correctamente.");

const N = 100000;

const colaBench = new Cola();
console.time("Cola encolar/desencolar 100k");
for (let i = 0; i < N; i++) {
  colaBench.encolar(i);
}
for (let i = 0; i < N; i++) {
  colaBench.desencolar();
}
console.timeEnd("Cola encolar/desencolar 100k");

const arrBench = [];
console.time("Array push/shift 100k");
for (let i = 0; i < N; i++) {
  arrBench.push(i);
}
for (let i = 0; i < N; i++) {
  arrBench.shift();
}
console.timeEnd("Array push/shift 100k");