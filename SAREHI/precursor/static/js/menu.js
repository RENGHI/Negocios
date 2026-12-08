
const botonMenu = document.getElementById("botonMenu");
const menuPanel = document.getElementById("menuPanel");
const fondoMenu = document.getElementById("fondoMenu");

function abrirMenu() {
    menuPanel.hidden = false;
    fondoMenu.hidden = false;

    botonMenu.setAttribute("aria-expanded", "true");
    botonMenu.setAttribute("aria-label", "Cerrar menú");

    document.body.style.overflow = "hidden";
}

function cerrarMenu() {
    menuPanel.hidden = true;
    fondoMenu.hidden = true;

    botonMenu.setAttribute("aria-expanded", "false");
    botonMenu.setAttribute("aria-label", "Abrir menú");

    document.body.style.overflow = "";

    document.querySelectorAll(".grupo-menu").forEach(grupo => {
        grupo.classList.remove("abierto");
        grupo.querySelector(".boton-submenu")
            .setAttribute("aria-expanded", "false");
    });
}

botonMenu.addEventListener("click", () => {
    if (menuPanel.hidden) {
        abrirMenu();
    } else {
        cerrarMenu();
    }
});

fondoMenu.addEventListener("click", cerrarMenu);

document.querySelectorAll(".boton-submenu").forEach(boton => {
    boton.addEventListener("click", () => {
        const grupo = boton.closest(".grupo-menu");
        const abierto = grupo.classList.toggle("abierto");

        boton.setAttribute("aria-expanded", abierto);
    });
});

document.querySelectorAll(".menu-panel a").forEach(enlace => {
    enlace.addEventListener("click", cerrarMenu);
});

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape" && !menuPanel.hidden) {
        cerrarMenu();
    }
});
