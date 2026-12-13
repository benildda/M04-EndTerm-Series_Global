const urlApi = "https://api.tvmaze.com/shows";
const botonTema = document.getElementById("boton-tema");
const estadoConsulta = document.getElementById("estado-consulta");
const selectorGenero = document.getElementById("selector-genero");
const selectorIdioma = document.getElementById("selector-idioma");
const formulario = document.getElementById("formulario-filtros");
const botonFiltrar = document.getElementById("aplicar-filtros");
let series = [];

// cambio de tema
botonTema.addEventListener("click", () => {
    const oscuro = document.documentElement.getAttribute("data-tema") === "oscuro";
    document.documentElement.setAttribute("data-tema", oscuro ? "claro" : "oscuro");
    botonTema.textContent = oscuro ? "Modo oscuro" : "Modo claro";
    botonTema.setAttribute("aria-pressed", String(!oscuro));
});

// mostrar y ocultar información
const botonInfo = document.getElementById("boton-info");
const informacion = document.getElementById("informacion");
botonInfo.addEventListener("click", () => {
    informacion.hidden = !informacion.hidden;
    botonInfo.textContent = informacion.hidden ? "Mostrar información" : "Ocultar información";
    botonInfo.setAttribute("aria-expanded", String(!informacion.hidden));
});

const enlaces = document.querySelectorAll("nav a");
enlaces.forEach((enlace) => {
    enlace.addEventListener("click", () => {
        enlaces.forEach((elemento) => {
            elemento.classList.remove("activo");
            elemento.removeAttribute("aria-current");
        });
        enlace.classList.add("activo");
        enlace.setAttribute("aria-current", "location");
    });
});

// consulta de series
async function consultarSeries() {
    const respuesta = await fetch(urlApi);
    if (respuesta.ok === false) {
        throw new Error("Error en la consulta: " + respuesta.status);
    }
    const datos = await respuesta.json();
    return datos;
}

function rellenarSelector(selector, valores) {
    valores.forEach((valor) => {
        const opcion = document.createElement("option");
        opcion.value = valor;
        opcion.textContent = valor;
        selector.appendChild(opcion);
    });
}

// mostrar resultados
function mostrarResultados(resultados) {
    const cuerpoTabla = document.getElementById("cuerpo-resultados");
    cuerpoTabla.innerHTML = "";
    estadoConsulta.textContent = `Series encontradas: ${resultados.length}`;
    if (resultados.length === 0) {
        estadoConsulta.textContent = "No hay series para esta búsqueda.";
    }
    resultados.forEach((serie) => {
        const fila = cuerpoTabla.insertRow();
        const celdaImagen = fila.insertCell();
        if (serie.image) {
            const imagen = document.createElement("img");
            imagen.src = serie.image.medium;
            imagen.alt = "Portada de " + serie.name;
            imagen.loading = "lazy";
            celdaImagen.appendChild(imagen);
        } else {
            celdaImagen.textContent = "Sin imagen";
        }
        const enlace = document.createElement("a");
        enlace.href = serie.url;
        enlace.textContent = serie.name;
        fila.insertCell().appendChild(enlace);
        fila.insertCell().textContent = serie.genres.join(", ") || "Sin género";
        fila.insertCell().textContent = serie.language || "Sin idioma";
        fila.insertCell().textContent = serie.premiered || "Sin fecha";
        fila.insertCell().textContent = serie.rating.average ?? "Sin valoración";
    });
}

// filtrar y ordenar
function filtrarSeries() {
    const nombre = document.getElementById("busqueda").value.trim().toLowerCase();
    const genero = selectorGenero.value;
    const idioma = selectorIdioma.value;
    const resultados = series.filter((serie) => {
        return serie.name.toLowerCase().includes(nombre)
            && (genero === "Todos" || serie.genres.includes(genero))
            && (idioma === "Todos" || serie.language === idioma);
    });
    resultados.sort((a, b) => (b.rating.average ?? -1) - (a.rating.average ?? -1));
    mostrarResultados(resultados);
}

async function iniciarAplicacion() {
    estadoConsulta.textContent = "Cargando series...";
    try {
        series = await consultarSeries();
        const generos = new Set();
        const idiomas = new Set();
        series.forEach((serie) => {
            serie.genres.forEach((genero) => generos.add(genero));
            if (serie.language) {
                idiomas.add(serie.language);
            }
        });
        rellenarSelector(selectorGenero, Array.from(generos).sort());
        rellenarSelector(selectorIdioma, Array.from(idiomas).sort());
        filtrarSeries();
        botonFiltrar.disabled = false;
    } catch (error) {
        estadoConsulta.textContent = "Error al cargar las series. Recarga la página.";
        estadoConsulta.classList.add("error");
        console.error(error);
    }
}

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    filtrarSeries();
});

iniciarAplicacion();
