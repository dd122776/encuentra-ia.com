const seccionesBlog = document.querySelectorAll("[data-blog-section]");

function actualizarSeccionesBlog(){
    const abrir = window.matchMedia("(min-width: 701px)").matches;
    seccionesBlog.forEach(seccion => {
        seccion.open = abrir;
    });
}

actualizarSeccionesBlog();
window.addEventListener("resize", actualizarSeccionesBlog);
