// Création des éléments flottants
function createFloatingElements() {
    const heartsContainer = document.createElement('div');
    heartsContainer.className = 'hearts';
    document.body.appendChild(heartsContainer);

    const flowersContainer = document.createElement('div');
    flowersContainer.className = 'flowers';
    document.body.appendChild(flowersContainer);

    // Symboles variés
    const heartSymbols = ['❤', '🧡', '💛', '💚', '💙', '💜', '💖', '💗', '💘'];
    const flowerSymbols = ['🌸', '🌹', '🌺', '🌻', '🌼', '🌷', '💐'];

    // Créer 20 cœurs
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (20 + Math.random() * 20) + 'px';
        heart.style.animationDuration = (10 + Math.random() * 15) + 's';
        heart.style.animationDelay = Math.random() * 10 + 's';
        heart.style.opacity = 0.5 + Math.random() * 0.5;
        heartsContainer.appendChild(heart);
    }

    // Créer 15 fleurs
    for (let i = 0; i < 15; i++) {
        const flower = document.createElement('div');
        flower.className = 'flower';
        flower.innerHTML = flowerSymbols[Math.floor(Math.random() * flowerSymbols.length)];
        flower.style.left = Math.random() * 100 + 'vw';
        flower.style.fontSize = (20 + Math.random() * 25) + 'px';
        flower.style.animationDuration = (15 + Math.random() * 20) + 's';
        flower.style.animationDelay = Math.random() * 10 + 's';
        flower.style.opacity = 0.5 + Math.random() * 0.5;
        flowersContainer.appendChild(flower);
    }
}

// Transition entre les pages
function setupPageTransitions() {
    const links = document.querySelectorAll('a[href$=".html"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.href && !this.hash) {
                e.preventDefault();
                document.body.style.opacity = 0;
                setTimeout(() => {
                    window.location.href = this.href;
                }, 500);
            }
        });
    });
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    createFloatingElements();
    setupPageTransitions();
    document.body.style.opacity = 1;
    
    // Auto-play de la vidéo sur la dernière page
    if (document.querySelector('.video-container video')) {
        document.querySelector('.video-container video').play();
    }
});