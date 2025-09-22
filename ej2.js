// Cambiar el href de un enlace usando getElementsByTagName
const enlaces = document.getElementsByTagName("a");
if (enlaces.length > 0) {
  enlaces[0].href = "https://www.google.com";
  enlaces[0].textContent = "Ir a Google";
}

// Cambiar contenido de la clase titulo
const titulo = document.querySelector(".titulo");
titulo.textContent = "Título Modificado";

// Cambiar color de fondo del body
document.body.style.background = "#B5E1FFFF";
