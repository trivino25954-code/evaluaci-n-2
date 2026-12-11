# Haciendas del Café - Catálogo web

Evaluación 2 - Maquetación dinámica (Bootstrap + CSS + JS)
Ficha 3349882 - Tecnólogo en Análisis y Desarrollo de Software - SENA CDITI.
Tema número 8: fincas y hoteles cafeteros.

## Qué es

Catálogo web de **Haciendas del Café**, una empresa ficticia que reúne fincas,
hoteles, glampings y hostales del Paisaje Cultural Cafetero. La apariencia y los
textos siguen su Manual de marca (colores, fuentes y estructura).

## Qué hace

- JavaScript construye las 12 tarjetas a partir del arreglo de `js/datos.js`.
- Filtra por tipo de alojamiento (finca, hotel, glamping, hostal).
- Busca por texto en el nombre y la descripción mientras se escribe.
- Ordena por nombre o por precio por noche.
- Muestra un contador de resultados (`aria-live`) y se puede usar con teclado.
- Se adapta a celular (1 columna), tableta (2) y escritorio (3).

## Archivos

| Archivo | Qué contiene |
|---------|--------------|
| `index.html` | Estructura semántica, navbar, controles, catálogo, acerca de y footer |
| `css/estilos.css` | Variables de la marca y personalización de Bootstrap |
| `js/datos.js` | Configuración y los 12 elementos del catálogo |
| `js/app.js` | Tarjetas, filtros, búsqueda, orden y eventos |

## Cómo verlo

Abre `index.html` en el navegador (o usa Live Server en VS Code) o entra al
sitio publicado en GitHub Pages (el enlace está en `ENTREGA.md`).

Para revisar las pautas: `node verificar-evaluacion.js --sin-api`
