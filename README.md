# Motor Patitas (v0.1)

Núcleo del sistema de gestión de historiales clínicos para la clínica veterinaria **Patitas** (Envigado), desarrollado desde cero en JavaScript utilizando estructuras de datos propias.

## Descripción del proyecto

Patitas necesitaba reemplazar su sistema manual en papel por un motor digital capaz de registrar atenciones médicas por mascota en orden cronológico, insertar atenciones antiguas olvidadas sin reorganizar todo el archivo, corregir registros erróneos sin romper la continuidad del historial y consultar datos clínicos clave (como la última vacunación y el costo acumulado).

## Estructuras de datos implementadas

* **`src/Nodo.js` (`Nodo`)**: Unidad mínima del historial. Almacena el objeto de atención médica (`dato`) y una referencia al siguiente registro (`siguiente`).
* **`src/ListaEnlazada.js` (`ListaEnlazada`)**: Lista simplemente enlazada con punteros a `cabeza`, `cola` y contador `tamanio`. Soporta inserciones en $O(1)$ al inicio y al final, recorrido mediante callbacks, búsqueda por predicado, inserción intermedia y eliminación segura manejando todos los casos borde.
* **`src/RegistroClinico.js` (`RegistroClinico`)**: Administrador general de pacientes basado en composición (`Map`), donde cada mascota tiene asociada su propia instancia de `ListaEnlazada`.

## Requisitos

* [Node.js](https://nodejs.org/) (v16 o superior)

## Cómo ejecutar el proyecto

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/TU_USUARIO/patitas-motor.git](https://github.com/TU_USUARIO/patitas-motor.git)
   cd patitas-motor
   ```

2. **Ejecutar el reporte general de historiales (v0.1):**
   ```bash
   node src/reporte.js
   ```

3. **Ejecutar las pruebas:**
   ```bash
   node pruebas/nodos.js
   node pruebas/lista.js
   ```

## Documentación técnica

Consulta [`bitacora.md`](./bitacora.md) para ver los diagramas de nodos y flechas, casos borde, complejidades Big O y la tabla comparativa entre `ListaEnlazada` y `Array`.