const Cola = require("../estructuras/cola");

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  registrarLlegada(turno) {
    if (turno.tipo === "Urgencia") {
      this.urgencias.encolar(turno);
    } else {
      this.generales.encolar(turno);
    }
  }

  llamarSiguiente() {
    if (this.urgencias.tamanio() > 0) {
      return this.urgencias.desencolar();
    }
    return this.generales.desencolar();
  }

  hayPendientes() {
    return this.urgencias.tamanio() > 0 || this.generales.tamanio() > 0;
  }

  totalEnEspera() {
    return this.urgencias.tamanio() + this.generales.tamanio();
  }
}

module.exports = Recepcion;