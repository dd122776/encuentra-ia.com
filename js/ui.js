// ================================
// ENCUENTRA IA
// UI.JS
// ================================

// Contenedor principal

const contenedorResultados = document.getElementById("resultados");

// ================================
// CREAR TARJETA
// ================================

function crearTarjeta(herramienta){

    const categoriasHTML = herramienta.categorias
        .map(categoria => `<span class="categoria">${categoria}</span>`)
        .join("");

    return `

    <article class="tarjeta">

        <div class="cabeceraTarjeta">

            <div>

                <h2>${herramienta.nombre}</h2>

                <p>${herramienta.empresa}</p>

            </div>

            <span class="nota">

                ⭐ ${herramienta.nota}

            </span>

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

        <a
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

    let html = "";

    lista.forEach(herramienta=>{

        html += crearTarjeta(herramienta);

    });

    contenedorResultados.innerHTML = html;

}