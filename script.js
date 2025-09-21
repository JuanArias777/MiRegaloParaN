// Función combinada para iniciar la página y la música
function startPageAndMusic() {
    const music = document.getElementById('background-music');
    music.play().catch(error => {
        console.log("La reproducción automática fue bloqueada:", error);
    });
    
    // Luego, llama a la función para mostrar el contenido de la página
    scrollToMain();
}

// La función que activa el botón "Entrar" y muestra el contenido principal
function scrollToMain() {
    const introSection = document.getElementById("intro");
    const mainSection = document.getElementById("principal");
    const leftBanner = document.querySelector(".left-banner");
    const rightBanner = document.querySelector(".right-banner");
    
    introSection.style.display = 'none';
    mainSection.style.display = 'block';

    document.body.classList.add('can-scroll');

    leftBanner.classList.add('visible');
    rightBanner.classList.add('visible');
}

// Lógica para el regalo
function openGift() {
    const modal = document.getElementById('giftModal');
    modal.style.display = 'flex';
}
function closeGift() {
    const modal = document.getElementById('giftModal');
    modal.style.display = 'none';
}

// Carrusel de poemas
let index = 0;
const poemas = document.querySelectorAll(".poema");
function showPoema() {
    poemas.forEach((p, i) => p.classList.toggle("active", i === index));
    index = (index + 1) % poemas.length;
}
setInterval(showPoema, 4000);
showPoema();

// Flores cayendo
document.addEventListener('DOMContentLoaded', () => {
    const flowerBg = document.querySelector(".flower-background");

    function createFlower() {
        const flower = document.createElement("div");
        flower.classList.add("flower");
        
        flower.style.left = Math.random() * 100 + "vw";
        flower.style.animation = `fall ${5 + Math.random() * 5}s linear forwards`;
        flower.style.width = 20 + Math.random() * 20 + "px";
        flower.style.height = 20 + Math.random() * 20 + "px";
        flower.style.top = "-50px";
        flowerBg.appendChild(flower);
        
        setTimeout(() => flower.remove(), 10000);
    }
    
    setInterval(createFlower, 1000);
});

// Lógica para los slides del quiz y los mensajes de retroalimentación
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const answerButtons = document.querySelectorAll('.answer-button');

    answerButtons.forEach(button => {
        button.addEventListener('click', () => {
            const feedbackMessage = button.closest('.slide').querySelector('.feedback-message');
            
            if (button.dataset.correct === 'true') {
                feedbackMessage.textContent = '¡Uyyy!';
                feedbackMessage.style.display = 'block';
                feedbackMessage.classList.add('correct');

                setTimeout(() => {
                    const currentSlideId = button.closest('.slide').id;
                    const nextSlideId = button.dataset.nextSlide;
                    
                    if (nextSlideId) {
                        document.getElementById(currentSlideId).style.display = 'none';
                        document.getElementById(nextSlideId).style.display = 'block';
                    }
                    feedbackMessage.style.display = 'none';
                    feedbackMessage.classList.remove('correct');
                }, 1500);
            } else {
                feedbackMessage.textContent = 'Noooop';
                feedbackMessage.style.display = 'block';
                feedbackMessage.classList.add('incorrect');
                
                setTimeout(() => {
                    feedbackMessage.style.display = 'none';
                    feedbackMessage.classList.remove('incorrect');
                }, 1500);
            }
        });
    });
});