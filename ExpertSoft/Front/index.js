import { routes } from "./routers/router.js";


// Ejecuto al cargar la página
window.addEventListener("DOMContentLoaded", render);


// Ejecuto cuando cambia el hash
window.addEventListener("hashchange", render);


// escucho el click en todo el documento
document.addEventListener("click", (event) => {
    // si el click fue en un enlace
    if (event.target.matches("a")) {
        // evito que el enlace haga su comportamiento normal
        event.preventDefault();
        // obtengo el href del enlace
        const href = event.target.getAttribute("href");
        // si el hash es diferente al actual lo cambio
        if (href !== window.location.hash) {
            window.location.hash = href; 
        }
    }
});

function render() {
    const path = window.location.hash;
    const route = routes[path];
    if (route) {
        route(); // Ejecuto la funcion correspondiente
    } 
}
 