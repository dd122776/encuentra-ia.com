// ================================
// ENCUENTRA IA
// BUSCADOR.JS
// ================================

function normalizarTexto(texto) {

    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

}

function buscar(textoBusqueda) {

    const texto = normalizarTexto(textoBusqueda.trim());

    if (texto === "") {

        mostrarResultados(herramientas);
        return;

    }

    const palabras = texto.split(/\s+/);

    const resultados = [];

    herramientas.forEach(herramienta => {

        let puntuacion = 0;

        const nombre = normalizarTexto(herramienta.nombre);
        const empresa = normalizarTexto(herramienta.empresa);
        const descripcion = normalizarTexto(herramienta.descripcion);

        // Nombre
        if (nombre.includes(texto)) {
            puntuacion += 100;
        }

        // Empresa
        if (empresa.includes(texto)) {
            puntuacion += 70;
        }

        // Categorías
        herramienta.categorias.forEach(categoria => {

            const categoriaNormalizada = normalizarTexto(categoria);

            palabras.forEach(palabra => {

                if (categoriaNormalizada.includes(palabra)) {
                    puntuacion += 40;
                }

            });

        });

        // Etiquetas
       (herramienta.etiquetas || []).forEach(etiqueta => {

            const etiquetaNormalizada = normalizarTexto(etiqueta);

            palabras.forEach(palabra => {

                if (etiquetaNormalizada.includes(palabra)) {
                    puntuacion += 30;
                }

            });

        });

        // Descripción
        palabras.forEach(palabra => {

            if (descripcion.includes(palabra)) {
                puntuacion += 15;
            }

        });

        // Casos de uso
        if (herramienta.casosDeUso) {

            herramienta.casosDeUso.forEach(caso => {

                const casoNormalizado = normalizarTexto(caso);

                palabras.forEach(palabra => {

                    if (casoNormalizado.includes(palabra)) {
                        puntuacion += 25;
                    }

                });

            });

        }

        // Sinónimos
        Object.keys(sinonimos).forEach(grupo => {

            sinonimos[grupo].forEach(sinonimo => {

                if (palabras.includes(normalizarTexto(sinonimo))) {

                    if (herramienta.categorias.includes(grupo)) {
                        puntuacion += 50;
                    }

                }

            });

        });

        if (puntuacion > 0) {

            resultados.push({
                ...herramienta,
                puntuacion
            });

        }

    });

    resultados.sort((a, b) => {

        if (b.puntuacion !== a.puntuacion) {
            return b.puntuacion - a.puntuacion;
        }

        return b.nota - a.nota;

    });

    mostrarResultados(resultados);

}