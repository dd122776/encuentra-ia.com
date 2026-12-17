// Enlace "Gestionar cookies": reabre el aviso de consentimiento de Google (CMP de AdSense).
// No crea window.googlefc: eso lo hace el propio script de Google al cargar el aviso.
(function () {
    function abrirPreferencias(evento) {
        evento.preventDefault();
        var fc = window.googlefc;
        if (fc && typeof fc.showRevocationMessage === "function") {
            fc.showRevocationMessage();
            return;
        }
        if (fc && Array.isArray(fc.callbackQueue)) {
            fc.callbackQueue.push(function () {
                if (typeof window.googlefc.showRevocationMessage === "function") {
                    window.googlefc.showRevocationMessage();
                }
            });
            return;
        }
        if (location.pathname.indexOf("/politica-de-cookies") !== 0) {
            location.href = "/politica-de-cookies/";
        }
    }

    function iniciar() {
        var footer = document.querySelector("footer");
        if (footer && !footer.querySelector(".js-gestionar-cookies")) {
            var enlace = document.createElement("a");
            enlace.href = "#";
            enlace.className = "js-gestionar-cookies";
            enlace.textContent = "Gestionar cookies";
            var legales = footer.querySelector(".legal-links");
            if (legales) {
                legales.appendChild(document.createTextNode(" · "));
                legales.appendChild(enlace);
            } else {
                var span = document.createElement("span");
                span.className = "legal-links";
                span.innerHTML = '<a href="/politica-de-privacidad/">Privacidad</a> · <a href="/politica-de-cookies/">Cookies</a> · ';
                span.appendChild(enlace);
                footer.appendChild(span);
            }
        }
        document.addEventListener("click", function (e) {
            var objetivo = e.target.closest ? e.target.closest(".js-gestionar-cookies") : null;
            if (objetivo) abrirPreferencias(e);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciar);
    } else {
        iniciar();
    }
})();
