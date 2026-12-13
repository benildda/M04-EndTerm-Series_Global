# Series Global

Aplicación web para el EndTerm de M04. Permite consultar un catálogo de series y filtrar los resultados por nombre, género e idioma.

## Planificación

Diseño de la estructura HTML, estilos CSS, conexión a la API, filtros y publicación.

## Tecnologías

HTML, CSS, JavaScript Vanilla, Git y GitHub.

## Funcionamiento

Al abrir la página se consulta la API de TVmaze mediante `fetch`. Se muestra la primera página del catálogo, con hasta 250 series ordenadas por valoración. Los filtros se aplican sobre los datos recibidos. La web permite cambiar el tema y mostrar u ocultar información sobre la fuente.

## Fuente de datos

- API: https://api.tvmaze.com/shows
- TVmaze: https://www.tvmaze.com/
- Licencia de los datos: CC BY-SA.

## Estructura

- `index.html`: contenido de la página.
- `css/styles.css`: estilos y diseño adaptable.
- `js/main.js`: consulta, filtros e interacción.
- `assets/`: logo y favicon.

## Ejecución

Abrir la página desde un servidor local con conexión a internet.

## Herramientas de apoyo

ChatGPT como apoyo en el aprendizaje, generación y revisión del código y documentación.
