// Lista de imágenes: añade aquí las tuyas (deben estar en la carpeta img)
const imagenes = ["img/foto1.svg", "img/foto2.svg", "img/foto3.svg"];

const foto = document.getElementById("foto");
const botonPausa = document.getElementById("pausa");
let actual = 0;
let temporizador = null;

// Muestra la imagen indicada (al pasar del final vuelve al principio)
function mostrar(n) {
  actual = (n + imagenes.length) % imagenes.length;
  foto.src = imagenes[actual];
  foto.alt = "Imagen " + (actual + 1);
}

// Cambia de imagen cada 3 segundos
function iniciar() {
  temporizador = setInterval(() => mostrar(actual + 1), 3000);
  botonPausa.textContent = "Pausar";
}

function parar() {
  clearInterval(temporizador);
  temporizador = null;
  botonPausa.textContent = "Reanudar";
}

document.getElementById("anterior").addEventListener("click", () => mostrar(actual - 1));
document.getElementById("siguiente").addEventListener("click", () => mostrar(actual + 1));
botonPausa.addEventListener("click", () => temporizador ? parar() : iniciar());

iniciar();
