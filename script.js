let currentSlide = 1;
const totalSlides = 12;

function loadSlide(slideNumber) {
    const slideContent = document.getElementById('slideContent');
    const progress = document.getElementById('progress');
    
    fetch(`slides/slide-${String(slideNumber).padStart(2, '0')}.html`)
        .then(response => response.text())
        .then(data => {
            slideContent.innerHTML = data;
            progress.textContent = `Слайд ${slideNumber} из ${totalSlides}`;
            updateNavigationButtons();
            window.scrollTo(0, 0);
        })
        .catch(error => {
            console.error('Ошибка загрузки слайда:', error);
            slideContent.innerHTML = '<p>Ошибка загрузки слайда</p>';
        });
}

function updateNavigationButtons() {
    const prevButtons = document.querySelectorAll('.prev');
    const nextButtons = document.querySelectorAll('.next');
    
    prevButtons.forEach(btn => {
        btn.disabled = currentSlide === 1;
    });
    
    nextButtons.forEach(btn => {
        btn.disabled = currentSlide === totalSlides;
    });
}

function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        loadSlide(currentSlide);
    }
}

function prevSlide() {
    if (currentSlide > 1) {
        currentSlide--;
        loadSlide(currentSlide);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    loadSlide(currentSlide);
    
    document.querySelectorAll('.next').forEach(btn => {
        btn.addEventListener('click', nextSlide);
    });
    
    document.querySelectorAll('.prev').forEach(btn => {
        btn.addEventListener('click', prevSlide);
    });
    
    const menuBtn = document.getElementById('menuBtn');
    const menuPanel = document.getElementById('menuPanel');
    
    menuBtn.addEventListener('click', function() {
        menuPanel.classList.toggle('active');
    });
    
    document.querySelectorAll('.menu-panel a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const slideNum = parseInt(this.getAttribute('data-slide'));
            currentSlide = slideNum;
            loadSlide(currentSlide);
            menuPanel.classList.remove('active');
        });
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
    });
});
