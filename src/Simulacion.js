const Recepcion = require("./Recepcion");

function aMinutos(horaStr) {
  const [h, m] = horaStr.split(":").map(Number);
  return h * 60 + m;
}

function aHora(minutos) {
  const h = String(Math.floor(minutos / 60)).padStart(2, "0");
  const m = String(minutos % 60).padStart(2, "0");
  return `${h}:${m}`; }  const llegadasSabado = [ { mascota: "Toby", tipo: "General", motivo: "Control de vacunas", llegada: "08:00" }, { mascota: "Max", tipo: "General", motivo: "Revisión de piel", llegada: "08:05" }, { mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", llegada: "08:10" }, { mascota: "Simón", tipo: "General", motivo: "Corte de uñas", llegada: "08:20" }, { mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", llegada: "08:25" }, { mascota: "Nala", tipo: "General", motivo: "Desparasitación", llegada: "08:40" }, { mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", llegada: "09:00" }, ].map((item) => ({ ...item, minLlegada: aMinutos(item.llegada), }));  const DURACION = 20; const recepcion = new Recepcion(); const pendientesPorLlegar = [...llegadasSabado]; const atendidos = [];  let tiempoActual = pendientesPorLlegar[0].minLlegada; let finAtencionActual = null; let pacienteActual = null;  while ( pendientesPorLlegar.length > 0 || recepcion.hayPendientes() || pacienteActual !== null ) { while ( pendientesPorLlegar.length > 0 && pendientesPorLlegar[0].minLlegada <= tiempoActual ) { recepcion.registrarLlegada(pendientesPorLlegar.shift()); }  if (pacienteActual !== null && finAtencionActual <= tiempoActual) { atendidos.push(pacienteActual); pacienteActual = null; finAtencionActual = null; }  if (pacienteActual === null && recepcion.hayPendientes()) { const siguiente = recepcion.llamarSiguiente(); const inicioAtencion = tiempoActual; const esperaMin = inicioAtencion - siguiente.minLlegada; pacienteActual = { ...siguiente, inicioAtencion, horaAtencion: aHora(inicioAtencion), esperaMin, }; finAtencionActual = inicioAtencion + DURACION; }  const siguienteLlegada = pendientesPorLlegar.length > 0 ? pendientesPorLlegar[0].minLlegada : Infinity; const siguienteFin = finAtencionActual !== null ? finAtencionActual : Infinity;  if (siguienteFin === Infinity && siguienteLlegada === Infinity) { break; }  tiempoActual = Math.min(siguienteFin, siguienteLlegada); }  console.log("=== Simulación de la mañana del sábado (MiniReto 6) ==="); for (const p of atendidos) { console.log( `${p.mascota.padEnd(7)} | [${p.tipo.padEnd(8)}] | Llegada:${p.llegada} | Inicio: ${p.horaAtencion} | Espera:${p.esperaMin} min`
  );
}

const urgenciasAtendidas = atendidos.filter((p) => p.tipo === "Urgencia");
const generalesAtendidos = atendidos.filter((p) => p.tipo === "General");

const promUrgencias =
  urgenciasAtendidas.reduce((acc, p) => acc + p.esperaMin, 0) / urgenciasAtendidas.length;
const promGenerales =
  generalesAtendidos.reduce((acc, p) => acc + p.esperaMin, 0) / generalesAtendidos.length;

console.log(`\nPromedio espera Urgencias: ${promUrgencias.toFixed(2)} min`);
console.log(`\nPromedio espera Generales: ${promGenerales.toFixed(2)} min`);