const questions = [
    {
        question: "What year did I start playing guitar?",
        options: ["2013", "2020", "2017", "2016"],
        correct: "2013"
    },
    {
        question: "What is the first song that I learned to play in guitar?",
        options: ["LET IT GO", "TITANIC", "TORETE", "STILL"],
        correct: "STILL"
    },
    {
        question: "What type of playstyle that I've mastered?",
        options: ["STRUMMING", "FINGERSTYLE", "ALL OF THEM", "PLUCKING"],
        correct: "ALL OF THEM"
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

    window.location.href = "gScoreBoard.html"; 
}

document.querySelector(".submit-quiz").addEventListener("click", checkAnswers);

displayQuestions();
