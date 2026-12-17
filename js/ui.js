// ================================
// ENCUENTRA IA
// UI.JS
// ================================

// Herramientas que han cerrado: sus fichas siguen online con un aviso,
// pero no se muestran en el listado de la portada.
const DESCONTINUADAS = ["Sora", "Supermaven", "Phind", "Mutable AI"];
herramientas = herramientas.filter(h => !DESCONTINUADAS.includes(h.nombre));

// Contenedor principal

const contenedorResultados = document.getElementById("resultados");

// ================================
// CREAR TARJETA
// ================================

function crearTarjeta(herramienta){

    let logo = "";

    try{

        logo = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(new URL(herramienta.web).hostname)}&sz=128`;

    }catch(error){

        logo = "";

    }

    const categoriasHTML = herramienta.categorias
        .map(categoria => `<span class="categoria">${categoria}</span>`)
        .join("");

    const ficha = herramienta.nombre
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    return `

    <article class="tarjeta">

        <div class="cabeceraTarjeta">

            <div class="infoPrincipal">

                ${logo ? `<img class="logoHerramienta" src="${logo}" alt="Logo de ${herramienta.nombre}" loading="lazy" width="48" height="48" onerror="this.remove()">` : ""}

                <div>

                <h2>${herramienta.nombre}</h2>

                <p>${herramienta.empresa}</p>

                </div>

            </div>

        </div>

        <p class="descripcion">

            ${herramienta.descripcion}

        </p>

        <div class="categorias">

            ${categoriasHTML}

        </div>

        <p>

            <strong>Precio:</strong> ${herramienta.precio}

        </p>

        <a class="botonFicha" href="herramientas/${ficha}/">

            Entender qué hace esta IA

        </a>

        <a class="botonVisitar"
            href="${herramienta.web}"
            target="_blank"
            rel="noopener noreferrer"
        >

            🌐 Visitar página

        </a>

    </article>

    `;

}

// ================================
// MOSTRAR RESULTADOS
// ================================

function mostrarResultados(lista){

    contenedorResultados.innerHTML = "";

    if(lista.length===0){

        contenedorResultados.innerHTML = `

            <div class="sinResultados">

                <h2>

                    😕 No se encontraron resultados

                </h2>

                <p>

                    Prueba con palabras como
                    <strong>programar</strong>,
                    <strong>imágenes</strong>,
                    <strong>vídeo</strong>,
                    <strong>chat</strong>
                    o
                    <strong>pdf</strong>.

                </p>

            </div>

        `;

        return;

    }

    listaActual = lista;
    mostrados = 0;
    contenedorResultados.innerHTML = "";
    mostrarMas();

}

// ================================
// PAGINACIÓN ("VER MÁS")
// ================================

const POR_PAGINA = 24;
let listaActual = [];
let mostrados = 0;

function mostrarMas(){

    const botonPrevio = document.getElementById("btnVerMas");
    if(botonPrevio) botonPrevio.remove();

    const siguientes = listaActual.slice(mostrados, mostrados + POR_PAGINA);
    contenedorResultados.insertAdjacentHTML("beforeend", siguientes.map(crearTarjeta).join(""));
    mostrados += siguientes.length;

    const restantes = listaActual.length - mostrados;
    if(restantes > 0){
        contenedorResultados.insertAdjacentHTML("beforeend",
            `<button id="btnVerMas" class="btnVerMas" type="button">Ver más herramientas (${restantes} restantes)</button>`);
        document.getElementById("btnVerMas").addEventListener("click", mostrarMas);
    }

}
