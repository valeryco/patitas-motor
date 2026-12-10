const ListaEnlazada = require("../estructuras/lista-enlazada");

class RegistroClinico {
  constructor() {
    this.historiales = new Map();
  }

  registrarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    const lista = this.historiales.get(mascota);
    lista.agregarAlFinal(atencion);
  }

  obtenerHistorial(mascota) {
    return this.historiales.get(mascota) || null;
  }

  listarMascotas() {
    return Array.from(this.historiales.keys());
  }
}

module.exports = RegistroClinico;