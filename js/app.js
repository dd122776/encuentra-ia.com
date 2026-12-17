// ================================
// ENCUENTRA IA
// APP.JS
// ================================

// Elementos del DOM

const inputBusqueda = document.getElementById("busqueda");
const contenedorSugerencias = document.getElementById("sugerencias");

// ================================
// INICIAR APLICACIÓN
// ================================

function iniciarAplicacion(){

    crearSugerencias();

    conectarEventos();

    iniciarFiltros();

    actualizarEstadisticas();

    mostrarResultados(herramientas);

}

document.addEventListener("DOMContentLoaded", iniciarAplicacion);

// ================================
// CREAR SUGERENCIAS
// ================================

// ================================
// CREAR SUGERENCIAS
// ================================

function crearSugerencias() {

    contenedorSugerencias.innerHTML = "";

    sugerencias.forEach(sugerencia => {

        const tarjeta = document.createElement("div");

        tarjeta.className = "sugerencia";

        tarjeta.innerHTML = `
            <span>${sugerencia.icono}</span>
            <span>${sugerencia.texto}</span>
        `;

        tarjeta.addEventListener("click", () => {

            inputBusqueda.value = sugerencia.busqueda;

            buscar(sugerencia.busqueda);

            inputBusqueda.focus();

        });

        contenedorSugerencias.appendChild(tarjeta);

    });

}
// ================================
// ESTADÍSTICAS
// ================================

function actualizarEstadisticas() {

    // Total herramientas
    document.getElementById("totalIA").textContent = herramientas.length;

    // Categorías únicas
    const categorias = new Set();

    herramientas.forEach(herramienta => {

        herramienta.categorias.forEach(categoria => {

            categorias.add(categoria);

        });

    });

    document.getElementById("totalCategorias").textContent = categorias.size;

    // Herramientas gratuitas
    const gratis = herramientas.filter(h =>
        h.precio.toLowerCase().includes("gratis")
    );

    document.getElementById("gratis").textContent = gratis.length;

    // Herramientas premium
    const premium = herramientas.filter(h =>
        !h.precio.toLowerCase().includes("gratis")
    );

    document.getElementById("premium").textContent = premium.length;

}
// ================================
// EVENTOS
// ================================

function conectarEventos() {

    // Buscar mientras escribe
    inputBusqueda.addEventListener("input", () => {

        buscar(inputBusqueda.value);

    });

    // Buscar al pulsar Enter
    inputBusqueda.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {

          buscar(inputBusqueda.value);


          setTimeout(() => {
   
            document.getElementById("resultados").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}, 50);

        }

    });

    // Buscar al pulsar el botón
    document.getElementById("btnBuscar").addEventListener("click", () => {

        buscar(inputBusqueda.value);


        setTimeout(() => {
    
            document.getElementById("resultados").scrollIntoView({
        behavior: "smooth",
        block: "start"
    
    });
}, 50);

    });

}

// ================================
// TEMA CLARO / OSCURO
// ================================

(function iniciarTema(){

    const boton = document.getElementById("btnTema");

    if(!boton) return;

    const aplicar = (claro) => {

        document.body.classList.toggle("light", claro);
        boton.textContent = claro ? "☀️" : "🌙";
        boton.setAttribute("aria-pressed", String(claro));

    };

    let guardado = null;
    try { guardado = localStorage.getItem("tema"); } catch(e) {}

    aplicar(guardado === "claro");

    boton.addEventListener("click", () => {

        const claro = !document.body.classList.contains("light");
        aplicar(claro);
        try { localStorage.setItem("tema", claro ? "claro" : "oscuro"); } catch(e) {}

    });

})();
