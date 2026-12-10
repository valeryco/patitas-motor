const Nodo = require("../src/nodo");

const atencion1 = new Nodo({
  fecha: "02/02",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});

const atencion2 = new Nodo({
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});

const atencion3 = new Nodo({
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});

// Enlazamos manualmente en orden cronológico
atencion1.siguiente = atencion2;
atencion2.siguiente = atencion3;

const cabeza = atencion1;

// Recorrido e impresión
let actual = cabeza;
console.log("--- Historial de Lola ---");
while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(`${fecha} | ${motivo} | ${veterinario} | $${costo.toLocaleString("es-CO")}`);
  actual = actual.siguiente;
}

// Segundo recorrido para calcular el costo total
let cursorCosto = cabeza;
let costoTotal = 0;
while (cursorCosto !== null) {
  costoTotal += cursorCosto.dato.costo;
  cursorCosto = cursorCosto.siguiente;
}

console.log(`Costo total: $${costoTotal.toLocaleString("es-CO")}`);