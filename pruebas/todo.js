const Nodo = require("../src/estructuras/nodo");
const ListaEnlazada = require("../src/estructuras/lista-enlazada");
const Cola = require("../src/estructuras/cola");
const Pila = require("../src/estructuras/pila");
const RegistroClinico = require("../src/dominio/registro-clinico");
const Recepcion = require("../src/dominio/recepcion");
const Editor = require("../src/dominio/editor");
const {
  catalogo,
  contarServicios,
  profundidad,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("../src/dominio/catalogo");

let fallas = 0;

function verificar(nombrePrueba, condicion) {
  if (condicion) {
    console.log(`OK - ${nombrePrueba}`);
  } else {
    fallas++;
    console.log(`FALLA - ${nombrePrueba}`);
  }
}

// Nodo
const n = new Nodo("dato");
verificar("Nodo inicializa dato y siguiente null", n.dato === "dato" && n.siguiente === null);

// ListaEnlazada (normal y borde)
const lista = new ListaEnlazada();
lista.agregarAlFinal(1);
lista.agregarAlFinal(2);
lista.agregarAlInicio(0);
verificar("ListaEnlazada inserta al inicio/final y calcula tamaño", lista.obtenerTamanio() === 3 && lista.tamanioRecursivo() === 3);
verificar("ListaEnlazada eliminar inexistente retorna null", lista.eliminar((x) => x === 99) === null);

// Cola (normal y borde)
const cola = new Cola();
verificar("Cola vacía desencola null", cola.desencolar() === null && cola.frente === null && cola.final === null);
cola.encolar("primero");
cola.encolar("segundo");
verificar("Cola respeta FIFO", cola.desencolar() === "primero" && cola.verFrente() === "segundo");

// Pila (normal y borde)
const pila = new Pila();
verificar("Pila vacía desapila null", pila.desapilar() === null && pila.verTope() === null);
pila.apilar("a");
pila.apilar("b");
verificar("Pila respeta LIFO", pila.desapilar() === "b" && pila.verTope() === "a");

// Recepcion (urgencias antes que generales)
const rec = new Recepcion();
rec.registrarLlegada({ mascota: "General1", tipo: "General" });
rec.registrarLlegada({ mascota: "Urg1", tipo: "Urgencia" });
verificar("Recepcion atiende urgencias primero", rec.llamarSiguiente().mascota === "Urg1");

// RegistroClinico y Editor (deshacer/rehacer)
const ed = new Editor(new RegistroClinico());
ed.agregar("Lola", { motivo: "Chequeo", costo: 50000 });
ed.deshacer();
verificar("Editor deshacer revierte agregar", ed.registro.obtenerHistorial("Lola").obtenerTamanio() === 0);
ed.rehacer();
verificar("Editor rehacer reaplica agregar", ed.registro.obtenerHistorial("Lola").obtenerTamanio() === 1);

// Catalogo recursivo
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
verificar("Ruta de Gata es completa", JSON.stringify(rutaDeServicio(catalogo, "Gata")) === JSON.stringify(["Patitas", "Cirugías", "Esterilización", "Gata"]));
verificar("Precio paquete Cirugías es 702000", precioPaquete(cirugias) === 702000);
verificar("Servicios en rango 80000..150000 son 5", serviciosEnRango(catalogo, 80000, 150000).length === 5);
verificar("Profundidad de catálogo es al menos 3", profundidad(catalogo) >= 3 && contarServicios(catalogo) >= 9);

if (fallas > 0) {
  process.exitCode = 1;
}