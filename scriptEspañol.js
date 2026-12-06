// ELEMENTOS
const paginas = document.querySelectorAll(".pagina");

const paginasLectura = [
    "pagina1",
    "pagina2",
    "pagina3",
    "pagina4"
];

const botonAbrir = document.getElementById("abrirCarta");
const sobre = document.getElementById("sobre");

let paginaActual = 0;


// MOSTRAR PÁGINA
function mostrarPagina(id) {

    paginas.forEach(pagina => {
        pagina.classList.remove("activa");
    });

    document.getElementById(id).classList.add("activa");

}


// ACTUALIZAR NAVEGACIÓN
function actualizarProgreso() {

    const id = paginasLectura[paginaActual];

    const pagina = document.getElementById(id);

    const numero = paginaActual + 1;

    const porcentaje = (numero / 4) * 100;

    pagina.querySelector(".progreso-texto").textContent =
        `0${numero} / 04`;

    pagina.querySelector(".progreso-barra").style.width =
        `${porcentaje}%`;

    // Botón anterior
    const anterior = pagina.querySelector(".anterior");

    anterior.disabled = paginaActual === 0;

    // Botón siguiente
    const siguiente = pagina.querySelector(".siguiente");

    if (paginaActual === 3) {
        siguiente.textContent = "Finalizar";
    } else {
        siguiente.textContent = "Siguiente";
    }

}


// AVANZAR
function siguientePagina() {

    if (paginaActual < 3) {

        paginaActual++;

        mostrarPagina(paginasLectura[paginaActual]);

        actualizarProgreso();

    } else {

        mostrarPagina("portada");

        sobre.classList.remove("abierto");

        botonAbrir.disabled = false;

    }

}


// REGRESAR
function anteriorPagina() {

    if (paginaActual > 0) {

        paginaActual--;

        mostrarPagina(paginasLectura[paginaActual]);

        actualizarProgreso();

    }

}


// CONECTAR BOTONES
document.querySelectorAll(".siguiente").forEach(boton => {

    boton.addEventListener("click", siguientePagina);

});

document.querySelectorAll(".anterior").forEach(boton => {

    boton.addEventListener("click", anteriorPagina);

});


// ABRIR SOBRE
botonAbrir.addEventListener("click", () => {

    botonAbrir.disabled = true;

    sobre.classList.add("abierto");

    setTimeout(() => {

        paginaActual = 0;

        mostrarPagina("pagina1");

        actualizarProgreso();

    }, 1200);

});