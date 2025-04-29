
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const startQuizBtn = document.querySelector('.start-quiz');

function updateSlide() {
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });

    prevBtn.style.display = currentSlide === 0 ? 'none' : 'block';
    nextBtn.style.display = currentSlide === slides.length - 1 ? 'none' : 'block';
    startQuizBtn.style.display = currentSlide === slides.length - 1 ? 'block' : 'none';
}

function nextSlide() {
    if (currentSlide < slides.length - 1) {
        currentSlide++;
        updateSlide();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlide();
    }
}

function startQuiz() {
    const currentPage = window.location.pathname.split("/").pop();
    const baseName = currentPage.replace(".html", "");
    const quizPage = baseName + "Quiz.html";
    window.location.href = quizPage;
}


updateSlide();
