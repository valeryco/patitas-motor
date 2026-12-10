const Recepcion = require("./Recepcion");
const Editor = require("./Editor");

function aMinutos(horaStr) {
  const [h, m] = horaStr.split(":").map(Number);
  return h * 60 + m;
}

function aHora(minutos) {
  const h = String(Math.floor(minutos / 60)).padStart(2, "0");
  const m = String(minutos % 60).padStart(2, "0");
  return `${h}:${m}`;
}

const llegadasSabado = [
  { mascota: "Toby", tipo: "General", motivo: "Control de vacunas", llegada: "08:00", costo: 50000 },
  { mascota: "Max", tipo: "General", motivo: "Revisión de piel", llegada: "08:05", costo: 45000 },
  { mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", llegada: "08:10", costo: 130000 },
  { mascota: "Simón", tipo: "General", motivo: "Corte de uñas", llegada: "08:20", costo: 25000 },
  { mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", llegada: "08:25", costo: 95000 },
  { mascota: "Nala", tipo: "General", motivo: "Desparasitación", llegada: "08:40", costo: 35000 },
  { mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", llegada: "09:00", costo: 150000 },
].map((item) => ({
  ...item,
  minLlegada: aMinutos(item.llegada),
}));

const DURACION = 20;
const recepcion = new Recepcion();
const editor = new Editor();
const pendientesPorLlegar = [...llegadasSabado];
const atendidos = [];

if (!recepcion.llamarSiguiente()) {
  console.log("[Aviso] La sala de espera está vacía; no hay pacientes esperando.");
}

let tiempoActual = pendientesPorLlegar[0].minLlegada;
let finAtencionActual = null;
let pacienteActual = null;

while (
  pendientesPorLlegar.length > 0 ||
  recepcion.hayPendientes() ||
  pacienteActual !== null
) {
  while (
    pendientesPorLlegar.length > 0 &&
    pendientesPorLlegar[0].minLlegada <= tiempoActual
  ) {
    recepcion.registrarLlegada(pendientesPorLlegar.shift());
  }

  if (pacienteActual !== null && finAtencionActual <= tiempoActual) {
    editor.agregar(pacienteActual.mascota, {
      fecha: pacienteActual.llegada,
      motivo: pacienteActual.motivo,
      veterinario: "Dr. Turno",
      costo: pacienteActual.costo,
    });
    atendidos.push(pacienteActual);
    pacienteActual = null;
    finAtencionActual = null;
  }

  if (pacienteActual === null && recepcion.hayPendientes()) {
    const siguiente = recepcion.llamarSiguiente();
    const inicioAtencion = tiempoActual;
    const esperaMin = inicioAtencion - siguiente.minLlegada;
    pacienteActual = {
      ...siguiente,
      inicioAtencion,
      horaAtencion: aHora(inicioAtencion),
      esperaMin,
    };
    finAtencionActual = inicioAtencion + DURACION;
  }

  const siguienteLlegada =
    pendientesPorLlegar.length > 0 ? pendientesPorLlegar[0].minLlegada : Infinity;
  const siguienteFin = finAtencionActual !== null ? finAtencionActual : Infinity;

  if (siguienteFin === Infinity && siguienteLlegada === Infinity) {
    break;
  }

  tiempoActual = Math.min(siguienteFin, siguienteLlegada);
}

console.log("\n--- Corrección de error con Editor ---");
const atencionCorregida = {
  fecha: "10:20",
  motivo: "Aplicación de antibiótico",
  veterinario: "Dra. Ríos",
  costo: 40000,
};
editor.agregar("Max", atencionCorregida);
editor.deshacer();
editor.agregar("Luna", atencionCorregida);
console.log("Error corregido: atención asignada a Luna.");

console.log("\n=== REPORTE DE ATENCIÓN · SÁBADO PATITAS v0.2 ===");
for (const p of atendidos) {
  console.log(
    `${p.mascota.padEnd(7)} | [${p.tipo.padEnd(8)}] | Llegada: ${p.llegada} | Inicio: ${p.horaAtencion} | Espera: ${p.esperaMin} min`
  );
}

const urgenciasAtendidas = atendidos.filter((p) => p.tipo === "Urgencia");
const generalesAtendidos = atendidos.filter((p) => p.tipo === "General");
const promUrgencias =
  urgenciasAtendidas.reduce((acc, p) => acc + p.esperaMin, 0) / urgenciasAtendidas.length;
const promGenerales =
  generalesAtendidos.reduce((acc, p) => acc + p.esperaMin, 0) / generalesAtendidos.length;

console.log(`\nPromedio espera Urgencias: ${promUrgencias.toFixed(2)} min`);
console.log(`Promedio espera Generales: ${promGenerales.toFixed(2)} min`);

console.log("\n=== HISTORIALES ACTUALIZADOS ===");
for (const mascota of editor.registro.listarMascotas()) {
  const lista = editor.registro.obtenerHistorial(mascota);
  console.log(`\nMascota: ${mascota} (${lista.obtenerTamanio()} atenciones)`);
  lista.recorrer((att) => {
    console.log(
      `  - [${att.fecha}] ${att.motivo} (${att.veterinario}) - $${att.costo.toLocaleString("es-CO")}`
    );
  });
}