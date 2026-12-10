const RegistroClinico = require("./registro-clinico");

const datosIniciales = [
  { mascota: "Lola (gata)", fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  { mascota: "Lola (gata)", fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
  { mascota: "Lola (gata)", fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },
  { mascota: "Toby (perro)", fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 },
  { mascota: "Toby (perro)", fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 },
  { mascota: "Toby (perro)", fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  { mascota: "Mía (gata)", fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 },
  { mascota: "Mía (gata)", fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 },
];

const registro = new RegistroClinico();

for (const item of datosIniciales) {
  const { mascota, ...atencion } = item;
  registro.registrarAtencion(mascota, atencion);
}

for (const mascota of registro.listarMascotas()) {
  const lista = registro.obtenerHistorial(mascota);
  let total = 0;

  console.log(`\n=== Historial de \${mascota} ===`);
  lista.recorrer((atencion) => {
    total += atencion.costo;
    console.log(
      `  - ${atencion.fecha}:${atencion.motivo} (${atencion.veterinario}) -$\${atencion.costo.toLocaleString("es-CO")}`
    );
  });

  // Buscar vacunación usando el método buscar de ListaEnlazada
  let ultimaVacunacion = null;
  lista.buscar((atencion) => {
    if (atencion.motivo.toLowerCase().includes("vacun")) {
      ultimaVacunacion = atencion;
    }
    return false;
  });

  console.log(`Total de atenciones: ${lista.obtenerTamanio()}`); console.log(`Costo total: $\${total.toLocaleString("es-CO")}`);
  if (ultimaVacunacion) {
    console.log(
      `Última vacunación: \${ultimaVacunacion.fecha} (${ultimaVacunacion.motivo} -${ultimaVacunacion.veterinario})`
    );
  } else {
    console.log("Última vacunación: sin registro");
  }
}