function buscar() {

    let texto = document.querySelector("input").value.toLowerCase().trim();

    let resultados = document.getElementById("resultados");

    resultados.innerHTML = "";

    let encontrados = 0;

    for (let herramienta of herramientas) {

        let coincide = false;

        for (let etiqueta of herramienta.etiquetas) {

            if (texto.includes(etiqueta.toLowerCase())) {
                coincide = true;
                break;
            }

        }

        if (coincide) {

            resultados.innerHTML += `
                <div class="tarjeta">
                    <div class="tarjeta">


                    <h2>${herramienta.nombre}</h2>


                    <p>${herramienta.descripcion}</p>


                    <p><strong>Categoría:</strong> ${herramienta.categoria}</p>


                    <p><strong>Precio:</strong> ${herramienta.precio}</p>


                    <p><strong>Nota:</strong> ⭐ ${herramienta.nota}/10</p>


                    <a href="${herramienta.web}" target="_blank">

                    Visitar página

                    </a>

                </div>
            `;

            encontrados++;

        }

    }

    if (encontrados === 0) {

        resultados.innerHTML = `
            <h2>No se han encontrado herramientas.</h2>
        `;

    }

}

// Buscar pulsando ENTER
document.querySelector("input").addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        buscar();

    }

});