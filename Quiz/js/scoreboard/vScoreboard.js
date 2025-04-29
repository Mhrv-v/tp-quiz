document.addEventListener("DOMContentLoaded", function() {
    const score = localStorage.getItem("quizScore");
    const totalQuestions = localStorage.getItem("totalQuestions");
    const scoreDisplay = document.getElementById("score-display");
    const actionButton = document.getElementById("action-button");

    scoreDisplay.textContent = `${score} / ${totalQuestions}`;

    if (score == totalQuestions) {
        localStorage.setItem("volleyballCompleted", "true");

        actionButton.textContent = "Go to next Hobby";
        actionButton.onclick = () => window.location.href = "index.html";
    } else {
        actionButton.textContent = "Try Again";
        actionButton.onclick = () => window.location.href = "volleyball.html";
    }
});
