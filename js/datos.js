/*
 * datos.js - Datos de Haciendas del Café (empresa 8)
 * Los datos viven aquí; app.js los recorre y construye las tarjetas.
 * Todos los textos y valores son los de la página de Contenido del Manual de marca.
 */

const configuracion = {
  titulo: 'Haciendas del Café',
  campoOrden: 'precioNoche',
  etiquetaValor: 'Precio por noche'
};

const items = [
  {
    id: 1,
    nombre: 'Finca La Esperanza',
    categoria: 'finca',
    descripcion: 'Casa de campo con piscina y recorrido cafetero.',
    imagen: 'img/placeholder.svg',
    precioNoche: 450000,
    municipio: 'Montenegro',
    capacidad: 10
  },
  {
    id: 2,
    nombre: 'Finca El Roble',
    categoria: 'finca',
    descripcion: 'Finca tradicional rodeada de guaduales.',
    imagen: 'img/placeholder.svg',
    precioNoche: 380000,
    municipio: 'Chinchiná',
    capacidad: 8
  },
  {
    id: 3,
    nombre: 'Finca Villa Café',
    categoria: 'finca',
    descripcion: 'Vista al valle y cata de café incluida.',
    imagen: 'img/placeholder.svg',
    precioNoche: 520000,
    municipio: 'Santa Rosa de Cabal',
    capacidad: 12
  },
  {
    id: 4,
    nombre: 'Hotel Plaza Mayor',
    categoria: 'hotel',
    descripcion: 'Hotel boutique en el parque principal.',
    imagen: 'img/placeholder.svg',
    precioNoche: 280000,
    municipio: 'Salento',
    capacidad: 2
  },
  {
    id: 5,
    nombre: 'Hotel Termales',
    categoria: 'hotel',
    descripcion: 'A cinco minutos de las aguas termales.',
    imagen: 'img/placeholder.svg',
    precioNoche: 350000,
    municipio: 'Santa Rosa de Cabal',
    capacidad: 3
  },
  {
    id: 6,
    nombre: 'Hotel Colonial',
    categoria: 'hotel',
    descripcion: 'Casona restaurada de 1920.',
    imagen: 'img/placeholder.svg',
    precioNoche: 240000,
    municipio: 'Filandia',
    capacidad: 2
  },
  {
    id: 7,
    nombre: 'Glamping Las Nubes',
    categoria: 'glamping',
    descripcion: 'Domo con jacuzzi y vista a la cordillera.',
    imagen: 'img/placeholder.svg',
    precioNoche: 420000,
    municipio: 'Filandia',
    capacidad: 2
  },
  {
    id: 8,
    nombre: 'Glamping Bosque',
    categoria: 'glamping',
    descripcion: 'Tienda de lujo en medio del bosque.',
    imagen: 'img/placeholder.svg',
    precioNoche: 360000,
    municipio: 'Salento',
    capacidad: 2
  },
  {
    id: 9,
    nombre: 'Glamping Mirador',
    categoria: 'glamping',
    descripcion: 'Cabaña de vidrio frente a los cafetales.',
    imagen: 'img/placeholder.svg',
    precioNoche: 480000,
    municipio: 'Marsella',
    capacidad: 4
  },
  {
    id: 10,
    nombre: 'Hostal Mochilero',
    categoria: 'hostal',
    descripcion: 'Habitaciones compartidas y cocina común.',
    imagen: 'img/placeholder.svg',
    precioNoche: 70000,
    municipio: 'Salento',
    capacidad: 6
  },
  {
    id: 11,
    nombre: 'Hostal Casa Azul',
    categoria: 'hostal',
    descripcion: 'Hostal familiar con desayuno típico.',
    imagen: 'img/placeholder.svg',
    precioNoche: 90000,
    municipio: 'Pereira',
    capacidad: 4
  },
  {
    id: 12,
    nombre: 'Hostal del Parque',
    categoria: 'hostal',
    descripcion: 'Cerca de los restaurantes y la plaza.',
    imagen: 'img/placeholder.svg',
    precioNoche: 85000,
    municipio: 'Filandia',
    capacidad: 3
  }
];
