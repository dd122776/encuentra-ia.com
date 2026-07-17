// ================================
// FILTROS
// ================================

function iniciarFiltros() {

    const botones = document.querySelectorAll(".filtros button");

    botones.forEach(boton => {

        boton.addEventListener("click", () => {

            botones.forEach(b => b.classList.remove("activo"));

            boton.classList.add("activo");

            const categoria = boton.dataset.categoria;

            if (categoria === "todas") {

                mostrarResultados(herramientas);

                return;

            }

            const resultados = herramientas.filter(herramienta =>
                herramienta.categorias.includes(categoria)
            );

            mostrarResultados(resultados);

        });

    });

}