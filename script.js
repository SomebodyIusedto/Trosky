document.addEventListener("DOMContentLoaded", () => {
    
    // 1. EFEKT POSTUPNÉHO ZOBRAZOVÁNÍ (Fade-in)
    // Vybereme všechny informační boxy a sekce
    const elementsToAnimate = document.querySelectorAll('.info-box, .content-section h2, p');

    // Nastavíme 'Observer', který sleduje, zda je prvek vidět na obrazovce
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Pokud je prvek vidět, přidáme třídu 'visible'
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1 // Spustí se, když je vidět 10 % prvku
    });

    // Aplikujeme observer na všechny vybrané prvky
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in'); // Přidáme výchozí třídu (skryto)
        observer.observe(el);
    });

    // 2. PLYNULÉ ROLOVÁNÍ (Smooth Scroll)
    // Pokud bys někdy změnil odkazy v menu na kotvy (např. href="#mapa"), toto zajistí plynulý posun
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});