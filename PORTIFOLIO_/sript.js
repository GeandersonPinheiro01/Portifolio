const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.padding = '0.8rem 0';
        navbar.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.padding = '1.2rem 0';
        navbar.style.boxShadow = 'none';
    }
});

const form = document.getElementById('contact-form');
const btn = document.getElementById('submit-btn');

form.addEventListener('submit', () => {
    btn.textContent = 'Enviando...';
    btn.style.opacity = '0.6';
    btn.style.pointerEvents = 'none';
    
});

console.log("Portfólio de Geanderson Nobre carregado.")