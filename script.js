
// MENÚ PARA CELULARES

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// CERRAR MENÚ AL SELECCIONAR UNA SECCIÓN

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// MENSAJES ALEATORIOS

const messages = [
    "Take your time. There's no rush.",
    "Some moments deserve their own soundtrack.",
    "Let the little things become beautiful memories.",
    "Somewhere, a song is waiting for you.",
    "The world feels softer with music.",
    "It's okay to slow down and breathe."
];

const quoteButton = document.getElementById("quoteButton");
const quoteResult = document.getElementById("quoteResult");

quoteButton.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * messages.length);

    quoteResult.style.opacity = "0";

    setTimeout(() => {
        quoteResult.textContent = messages[randomIndex];
        quoteResult.style.opacity = "1";
    }, 200);
});

// TRANSICIÓN DE LOS MENSAJES

quoteResult.style.transition = "opacity 0.3s ease";

// TARJETAS DE ÁLBUMES

const musicCards = document.querySelectorAll(".music-card");

musicCards.forEach(card => {
    card.addEventListener("click", () => {
        const albumName = card.querySelector("h3").textContent;

        alert("Has seleccionado: " + albumName +
              "\nPróximamente añadiremos más información sobre este álbum.");
    });
});

console.log("Welcome to A little universe of wave to earth!");
