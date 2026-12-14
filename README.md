# Series Global

Aplicación web para el EndTerm de M04 - Lenguajes de marcas y sistemas de gestión de información.

## Planificación

| Requisito | Descripción |
|---|---|
| Temática | Catálogo de series de televisión. |
| Objetivo | Consultar, buscar y filtrar series por nombre, género e idioma. |
| Target | Aficionados a las series de televisión. |
| Alcance | Mundial. |
| Nombre | Series Global. |
| Logo | assets/logo.svg |
| Paleta de colores | Azul #285580, blanco #FFFFFF, gris #F2F4F7 y azul oscuro #202B3D. |
| API externa | https://api.tvmaze.com/shows |
| Tipografía principal | Arial, sans-serif. |
| Tipografía secundaria | Arial, sans-serif. |
| GitHub | https://github.com/benildda/M04-EndTerm-Series_Global |
| Vercel | https://m04-endterm-series-global.vercel.app/ |

## Tecnologías

- HTML5
- CSS3
- JavaScript Vanilla
- Git y GitHub
- Vercel

## Diseño

La web se adapta a diferentes tamaños de pantalla mediante CSS Grid,
Flexbox y media queries.

### Diseño móvil

![Boceto móvil](assets/boceto-mobile.png)

### Diseño escritorio

![Boceto escritorio](assets/boceto-escritorio.png)

### Video Demostrativo

[Ver video demostrativo](https://drive.google.com/file/d/181tIbvpJTpo0LgU5vOudX0SFh7CXapXW/view?usp=drive_link)

## Funcionamiento

Al abrir la página se realiza una consulta a la API de TVmaze
mediante fetch, async/await y try/catch.

La aplicación permite:

- Consultar un catálogo de hasta 250 series.
- Buscar series por nombre.
- Filtrar por género e idioma.
- Mostrar los resultados ordenados por valoración.
- Cambiar entre modo claro y oscuro.
- Mostrar y ocultar la información de la fuente de datos.

## Fuente de datos

- API: https://api.tvmaze.com/shows
- TVmaze: https://www.tvmaze.com/
- Licencia de los datos: CC BY-SA.

## Estructura

- index.html: contenido de la página.
- css/styles.css: estilos y diseño responsive.
- js/main.js: consulta de datos, filtros e interacción.
- assets/: logo, favicon y bocetos.

## Ejecución

La aplicación se puede consultar desde Vercel:

https://m04-endterm-series-global.vercel.app/

## Declaración transparente de IA

He utilizado ChatGPT como apoyo para comprender conceptos,
seleccionar la API, generar y revisar código, corregir errores
y preparar la documentación y los bocetos.

## Autoría

Montserrat Villanueva Gallardo