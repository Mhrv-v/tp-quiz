const questions = [
    {
        question: "What year did I start playing volleyball?",
        options: ["2018", "2020", "2017", "2021"],
        correct: "2018"
    },
    {
        question: "What team did I play for in the 2024 Intramurals?",
        options: ["BLACK HAWKS", "GRAY LANCERS", "GREEN TITANS", "WHITE CENTURION"],
        correct: "BLACK HAWKS"
    },
    {
        question: "What position do I play?",
        options: ["SETTER", "MIDDLE BLOCKER", "LIBERO", "OPPOSITE HITTER"],
        correct: "LIBERO"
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

    window.location.href = "vScoreBoard.html"; 
}

document.querySelector(".submit-quiz").addEventListener("click", checkAnswers);

displayQuestions();
