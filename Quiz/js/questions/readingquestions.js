const questions = [
    {
        question: "What is my favorite genre to read?",
        options: ["FANTASY", "ACTION", "ROM-COM", "SCI-FI"],
        correct: "ACTION"
    },
    {
        question: "What do I read the most?",
        options: ["MANGA", "LIGHT NOVELS", "MANHWA", "BOOKS"],
        correct: "MANHWA"
    },
    {
        question: "What is my favorite manhwa?",
        options: ["MERCENARY ENROLLMENT", "SOLO LEVELING", "ELECEED", "NANO MACHINE"],
        correct: "MERCENARY ENROLLMENT"
    }
];

function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
}

function displayQuestions() {
    const shuffledQuestions = shuffleArray(questions);
    shuffledQuestions.forEach(q => q.options = shuffleArray(q.options)); 

    document.querySelectorAll(".quest-label p").forEach((element, index) => {
        element.textContent = shuffledQuestions[index].question;
    });

    document.querySelectorAll(".radio_group, .radio_group1, .radio_group2").forEach((group, groupIndex) => {
        const options = shuffledQuestions[groupIndex].options;
        group.querySelectorAll("label").forEach((label, optionIndex) => {
            const option = options[optionIndex];
            label.textContent = option;
        
            const input = group.querySelector(`input[id="${label.htmlFor}"]`);
            if (input) input.value = option;
        });
        
        group.dataset.correctAnswer = shuffledQuestions[groupIndex].correct;
    });
}

function checkAnswers() {
    let score = 0;

    document.querySelectorAll(".radio_group, .radio_group1, .radio_group2").forEach(group => {
        const selectedRadio = group.querySelector("input:checked");
        if (selectedRadio && selectedRadio.value === group.dataset.correctAnswer) {
            score++;
        }
    });

    localStorage.setItem("quizScore", score);
    localStorage.setItem("totalQuestions", questions.length);

    window.location.href = "rScoreBoard.html"; 
}

document.querySelector(".submit-quiz").addEventListener("click", checkAnswers);

displayQuestions();
