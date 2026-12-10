const RegistroClinico = require("../dominio/registro-clinico");
const Pila = require("../estructuras/pila");

class Editor {
  constructor(registro = new RegistroClinico()) {
    this.registro = registro;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  _limpiarRehacer() {
    while (!this.pilaRehacer.estaVacia()) {
      this.pilaRehacer.desapilar();
    }
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({
      tipo: "AGREGAR",
      mascota,
      atencion,
    });
    this._limpiarRehacer();
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (!historial) {
      return null;
    }
    const eliminada = historial.eliminar(condicion);
    if (eliminada !== null) {
      this.pilaDeshacer.apilar({
        tipo: "ELIMINAR",
        mascota,
        atencion: eliminada,
      });
      this._limpiarRehacer();
    }
    return eliminada;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return false;
    }
    const accion = this.pilaDeshacer.desapilar();
    const historial = this.registro.obtenerHistorial(accion.mascota);

    if (accion.tipo === "AGREGAR" && historial) {
      historial.eliminar((item) => item === accion.atencion);
    } else if (accion.tipo === "ELIMINAR") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    }

    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return false;
    }
    const accion = this.pilaRehacer.desapilar();

    if (accion.tipo === "AGREGAR") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else if (accion.tipo === "ELIMINAR") {
      const historial = this.registro.obtenerHistorial(accion.mascota);
      if (historial) {
        historial.eliminar((item) => item === accion.atencion);
      }
    }

    this.pilaDeshacer.apilar(accion);
    return true;
  }
}

module.exports = Editor;