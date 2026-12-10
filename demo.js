const {
  catalogo,
  listarCatalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require("./src/dominio/catalogo");
const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");

function aMinutos(horaStr) {
  const [h, m] = horaStr.split(":").map(Number);
  return h * 60 + m;
}

function aHora(minutos) {
  const h = String(Math.floor(minutos / 60)).padStart(2, "0");
  const m = String(minutos % 60).padStart(2, "0");
  return `${h}:${m}`;
}

console.log("=== 1. CATÁLOGO DE SERVICIOS Y JERARQUÍA ===");
listarCatalogo(catalogo);

console.log("\n=== 2. SIMULACIÓN DE LA MAÑANA CON URGENCIAS ===");
const llegadas = [
  { mascota: "Toby", tipo: "General", motivo: "Control de vacunas", llegada: "08:00", costo: 50000 },
  { mascota: "Max", tipo: "General", motivo: "Revisión de piel", llegada: "08:05", costo: 45000 },
  { mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", llegada: "08:10", costo: 130000 },
  { mascota: "Simón", tipo: "General", motivo: "Corte de uñas", llegada: "08:20", costo: 25000 },
  { mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", llegada: "08:25", costo: 95000 },
  { mascota: "Nala", tipo: "General", motivo: "Desparasitación", llegada: "08:40", costo: 35000 },
  { mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", llegada: "09:00", costo: 150000 },
].map((x) => ({ ...x, minLlegada: aMinutos(x.llegada) }));

const recepcion = new Recepcion();
const editor = new Editor();
const pendientes = [...llegadas];
const atendidos = [];
let tiempo = pendientes[0].minLlegada;
let finActual = null;
let actual = null;

while (pendientes.length > 0 || recepcion.hayPendientes() || actual !== null) {
  while (pendientes.length > 0 && pendientes[0].minLlegada <= tiempo) {
    recepcion.registrarLlegada(pendientes.shift());
  }
  if (actual !== null && finActual <= tiempo) {
    editor.agregar(actual.mascota, {
      fecha: actual.llegada,
      motivo: actual.motivo,
      veterinario: "Dr. Turno",
      costo: actual.costo,
    });
    atendidos.push(actual);
    actual = null;
    finActual = null;
  }
  if (actual === null && recepcion.hayPendientes()) {
    const sig = recepcion.llamarSiguiente();
    actual = {
      ...sig,
      horaAtencion: aHora(tiempo),
      esperaMin: tiempo - sig.minLlegada,
    };
    finActual = tiempo + 20;
  }
  const proxLlegada = pendientes.length > 0 ? pendientes[0].minLlegada : Infinity;
  const proxFin = finActual !== null ? finActual : Infinity;
  if (proxFin === Infinity && proxLlegada === Infinity) break;
  tiempo = Math.min(proxFin, proxLlegada);
}

for (const p of atendidos) {
  console.log(
    `${p.mascota} (${p.tipo}) | Llegada: ${p.llegada} | Inicio: ${p.horaAtencion} | Espera: ${p.esperaMin} min`
  );
}

console.log("\n=== 3. CORRECCIÓN CON DESHACER Y REHACER ===");
const extra = { fecha: "10:20", motivo: "Antibiótico", veterinario: "Dra. Ríos", costo: 40000 };
editor.agregar("Max", extra);
editor.deshacer();
editor.rehacer();
editor.deshacer();
editor.agregar("Luna", extra);
console.log("Error en Max revertido con deshacer() y registrado correctamente en Luna.");

console.log("\n=== 4. HISTORIALES FINALES ===");
for (const mascota of editor.registro.listarMascotas()) {
  const lista = editor.registro.obtenerHistorial(mascota);
  console.log(`- ${mascota}: ${lista.obtenerTamanio()} atenciones`);
}

console.log("\n=== 5. BÚSQUEDA DE SERVICIO, RUTA Y PRECIO DE PAQUETE ===");
const servicioBuscado = buscarServicio(catalogo, "Gata");
const rutaEncontrada = rutaDeServicio(catalogo, "Gata");
const catCirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
console.log("Servicio:", servicioBuscado);
console.log("Ruta:", rutaEncontrada ? rutaEncontrada.join(" > ") : "No encontrado");
console.log(`Precio paquete Cirugías (10% desc.): $${precioPaquete(catCirugias).toLocaleString("es-CO")}`);