const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 },
          ],
          subcategorias: [
            {
              nombre: "Oftalmología",
              servicios: [{ nombre: "Examen ocular", precio: 95000 }],
              subcategorias: [],
            },
          ],
        },
      ],
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [{ nombre: "Con anestesia", precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }
  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  const sangria = "  ".repeat(nivel);
  console.log(`\${sangria}[${categoria.nombre}]`); for (const srv of categoria.servicios) { console.log(`${sangria}  - ${srv.nombre}:$\${srv.precio.toLocaleString("es-CO")}`);
  }
  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

function profundidad(categoria) {
  if (!categoria.subcategorias || categoria.subcategorias.length === 0) {
    return 1;
  }
  return 1 + Math.max(...categoria.subcategorias.map((sub) => profundidad(sub)));
}

function buscarServicio(categoria, nombre) {
  const encontradoAqui = categoria.servicios.find((srv) => srv.nombre === nombre);
  if (encontradoAqui) {
    return encontradoAqui;
  }
  for (const sub of categoria.subcategorias) {
    const encontradoEnSub = buscarServicio(sub, nombre);
    if (encontradoEnSub) {
      return encontradoEnSub;
    }
  }
  return null;
}

function rutaDeServicio(categoria, nombre) {
  const estaAqui = categoria.servicios.some((srv) => srv.nombre === nombre);
  if (estaAqui) {
    return [categoria.nombre, nombre];
  }
  for (const sub of categoria.subcategorias) {
    const rutaHija = rutaDeServicio(sub, nombre);
    if (rutaHija) {
      return [categoria.nombre, ...rutaHija];
    }
  }
  return null;
}

function sumaServicios(categoria) {
  let total = categoria.servicios.reduce((acc, srv) => acc + srv.precio, 0);
  for (const sub of categoria.subcategorias) {
    total += sumaServicios(sub);
  }
  return total;
}

function precioPaquete(categoria) {
  return sumaServicios(categoria) * 0.9;
}

function serviciosEnRango(categoria, min, max) {
  const filtrados = categoria.servicios.filter(
    (srv) => srv.precio >= min && srv.precio <= max
  );
  const resultados = [...filtrados];
  for (const sub of categoria.subcategorias) {
    resultados.push(...serviciosEnRango(sub, min, max));
  }
  return resultados;
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  sumaServicios,
  precioPaquete,
  serviciosEnRango,
};