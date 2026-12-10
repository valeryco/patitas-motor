const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (!this.cabeza) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }
    this.tamanio++;
  }

  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.cabeza;
    this.cabeza = nuevo;
    if (!this.cola) {
      this.cola = nuevo;
    }
    this.tamanio++;
  }

  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => resultado.push(dato));
    return resultado;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;
        if (actual === this.cola) {
          this.cola = nuevo;
        }
        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  eliminar(condicion) {
    if (!this.cabeza) {
      return null;
    }

    // Caso 1: eliminar la cabeza
    if (condicion(this.cabeza.dato)) {
      const eliminado = this.cabeza.dato;
      this.cabeza = this.cabeza.siguiente;
      if (!this.cabeza) {
        this.cola = null;
      }
      this.tamanio--;
      return eliminado;
    }

    // Caso 2 y 3: eliminar intermedio o cola
    let anterior = this.cabeza;
    while (anterior.siguiente !== null) {
      if (condicion(anterior.siguiente.dato)) {
        const eliminado = anterior.siguiente.dato;
        const objetivoEsCola = anterior.siguiente === this.cola;
        anterior.siguiente = anterior.siguiente.siguiente;
        if (objetivoEsCola) {
          this.cola = anterior;
          this.cola.siguiente = null;
        }
        this.tamanio--;
        return eliminado;
      }
      anterior = anterior.siguiente;
    }

    return null;
  }
  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;
        if (actual === this.cola) {
          this.cola = nuevo;
        }
        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  eliminar(condicion) {
    if (!this.cabeza) {
      return null;
    }

    // Caso 1: eliminar la cabeza
    if (condicion(this.cabeza.dato)) {
      const eliminado = this.cabeza.dato;
      this.cabeza = this.cabeza.siguiente;
      if (!this.cabeza) {
        this.cola = null;
      }
      this.tamanio--;
      return eliminado;
    }

    // Caso 2 y 3: eliminar intermedio o cola
    let anterior = this.cabeza;
    while (anterior.siguiente !== null) {
      if (condicion(anterior.siguiente.dato)) {
        const eliminado = anterior.siguiente.dato;
        const objetivoEsCola = anterior.siguiente === this.cola;
        anterior.siguiente = anterior.siguiente.siguiente;
        if (objetivoEsCola) {
          this.cola = anterior;
          this.cola.siguiente = null;
        }
        this.tamanio--;
        return eliminado;
      }
      anterior = anterior.siguiente;
    }

    return null;
  }
}

module.exports = ListaEnlazada;