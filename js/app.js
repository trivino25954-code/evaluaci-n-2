/*
 * app.js - JavaScript que construye la interfaz de Haciendas del Café
 *
 * Las funciones de los issues #3 y #4 (crearCard, generarHTML, filtrar,
 * buscar, ordenar, aplicarFiltros) NO tocan el DOM: reciben datos y
 * devuelven datos o texto. Solo actualizarVista() e iniciar() usan document.
 */

// Estado de la interfaz: lo que la persona eligió en los controles.
const estado = {
  categoria: 'todas',
  texto: '',
  orden: 'nombre-asc'
};

/* ---------------------------------------------------------------
 * Issue #3 - Datos a tarjetas
 * --------------------------------------------------------------- */

// Devuelve el HTML de UNA tarjeta. El article lleva las clases del manual
// (border-0 shadow) y va dentro de una columna "col" porque #catalogo usa row-cols.
function crearCard(item) {
  const precio = '$ ' + item[configuracion.campoOrden].toLocaleString('es-CO');
  return `
    <div class="col">
      <article class="card h-100 border-0 shadow">
        <img src="${item.imagen}" class="card-img-top"
             alt="Imagen de ${item.nombre} en ${item.municipio}" loading="lazy">
        <div class="card-body d-flex flex-column">
          <span class="badge badge-categoria align-self-start mb-2">${item.categoria}</span>
          <h3 class="card-title">${item.nombre}</h3>
          <p class="card-text">${item.descripcion}</p>
          <p class="precio mt-auto mb-2">${configuracion.etiquetaValor}: <strong>${precio}</strong></p>
          <ul class="list-unstyled small mb-0">
            <li>Municipio: ${item.municipio}</li>
            <li>Capacidad: ${item.capacidad} personas</li>
          </ul>
        </div>
      </article>
    </div>`;
}

// Devuelve el HTML de TODAS las tarjetas (map + join) o un mensaje si no hay.
function generarHTML(lista) {
  if (lista.length === 0) {
    return '<div class="col-12"><p class="text-center py-5">No hay resultados para tu búsqueda. Prueba con otra palabra o con otro tipo de alojamiento.</p></div>';
  }
  return lista.map(crearCard).join('');
}

/* ---------------------------------------------------------------
 * Issue #4 - Filtrar, buscar y ordenar
 * Ninguna de estas funciones modifica la lista que recibe.
 * --------------------------------------------------------------- */

// Quita tildes, espacios de los extremos y mayúsculas: "  Café " -> "cafe"
function normalizar(texto) {
  return String(texto)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

// Solo los elementos de esa categoría. Con 'todas' devuelve todos (una copia).
function filtrarPorCategoria(lista, categoria) {
  if (categoria === 'todas') {
    return [...lista];
  }
  return lista.filter((item) => item.categoria === categoria);
}

// Los que tienen el texto en nombre o descripcion. Texto vacío: todos.
function buscarPorTexto(lista, texto) {
  const buscado = normalizar(texto);
  if (buscado === '') {
    return [...lista];
  }
  return lista.filter((item) =>
    normalizar(item.nombre).includes(buscado) ||
    normalizar(item.descripcion).includes(buscado)
  );
}

// Devuelve una COPIA ordenada (sort modifica el arreglo, por eso se copia antes).
function ordenarItems(lista, criterio) {
  const copia = [...lista];
  const campo = configuracion.campoOrden;
  if (criterio === 'valor-asc') {
    return copia.sort((a, b) => a[campo] - b[campo]);
  }
  if (criterio === 'valor-desc') {
    return copia.sort((a, b) => b[campo] - a[campo]);
  }
  return copia.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
}

// Las tres funciones anteriores en cadena: categoría -> texto -> orden.
function aplicarFiltros(lista, estadoActual) {
  const porCategoria = filtrarPorCategoria(lista, estadoActual.categoria);
  const porTexto = buscarPorTexto(porCategoria, estadoActual.texto);
  return ordenarItems(porTexto, estadoActual.orden);
}

/* ---------------------------------------------------------------
 * Eventos e interfaz (estas funciones sí usan el DOM)
 * --------------------------------------------------------------- */

// Calcula la lista, la pinta en #catalogo y actualiza el #contador.
function actualizarVista() {
  const catalogo = document.getElementById('catalogo');
  const contador = document.getElementById('contador');
  const resultado = aplicarFiltros(items, estado);
  catalogo.innerHTML = generarHTML(resultado);
  contador.textContent = `Mostrando ${resultado.length} de ${items.length} resultados`;
}

// Conecta los eventos y pinta por primera vez.
function iniciar() {
  const botones = document.querySelectorAll('[data-categoria]');
  const buscador = document.getElementById('buscador');
  const orden = document.getElementById('orden');

  // click en un filtro: guarda la categoría y marca aria-pressed
  botones.forEach((boton) => {
    boton.addEventListener('click', () => {
      estado.categoria = boton.dataset.categoria;
      botones.forEach((otro) => {
        otro.setAttribute('aria-pressed', String(otro === boton));
      });
      actualizarVista();
    });
  });

  // input en el buscador: filtra mientras se escribe
  buscador.addEventListener('input', () => {
    estado.texto = buscador.value;
    actualizarVista();
  });

  // change en el select: cambia el orden
  orden.addEventListener('change', () => {
    estado.orden = orden.value;
    actualizarVista();
  });

  actualizarVista();
}

// No cambies estas líneas: así el archivo también carga en el verificador,
// donde no existe document.
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', iniciar);
}
