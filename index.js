// script.js

// Obtener referencias a los elementos de audio y botón
var miMusica = document.getElementById('miMusica');
var botonMusica = document.getElementById('botonMusica');

// Cargar el estado de reproducción desde localStorage
var estaReproduciendo = localStorage.getItem('estaReproduciendo') === 'true';

// Establecer el estado inicial del botón y la música
if (estaReproduciendo) {
    miMusica.play();
    botonMusica.textContent = 'Pausar Música';
} else {
    miMusica.pause();
    botonMusica.textContent = 'Reproducir Música';
}

// Agregar un event listener al botón para reproducir o pausar la música
botonMusica.addEventListener('click', function() {
    if (miMusica.paused) {
        miMusica.play();
        botonMusica.textContent = 'Pausar Música';
        estaReproduciendo = true;
    } else {
        miMusica.pause();
        botonMusica.textContent = 'Reproducir Música';
        estaReproduciendo = false;
    }

    // Guardar el estado de reproducción en localStorage
    localStorage.setItem('estaReproduciendo', estaReproduciendo);
});

// Escuchar el evento de cambio de página
window.addEventListener('beforeunload', function() {
    // Guardar el estado de reproducción en localStorage antes de cambiar de página
    localStorage.setItem('estaReproduciendo', estaReproduciendo);
});