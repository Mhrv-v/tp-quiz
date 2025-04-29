function goToPage(page, key) {
    const completed = localStorage.getItem(key);

    if (completed === "true") {
        alert("You already completed this quiz perfectly!");
        return;
    }

    window.location.href = page;
}

function checkCompletion() {
    const completed = [
        { id: "vball", key: "volleyballCompleted" },
        { id: "guitar", key: "guitarCompleted" },
        { id: "reading", key: "readingCompleted" }
    ];

    let allCompleted = true;

    completed.forEach(item => {
        const isCompleted = localStorage.getItem(item.key) === "true";
        if (!isCompleted) allCompleted = false;

        const box = document.getElementById(item.id);
        if (box && isCompleted) {
            const badge = document.createElement("div");
            badge.textContent = "✔ Completed";
            badge.className = "completed-badge";
            box.appendChild(badge);
            box.classList.add("completed");

            box.style.pointerEvents = "none";
            box.style.opacity = "0.6";
            box.title = "You have already completed this quiz!";
        }
    });

    if (allCompleted) {
        $('#completionModal').modal('show');
        document.getElementById("completion-buttons").style.display = "block";
    }
}

function restartQuiz() {
    localStorage.clear();
    location.reload();
}

function exitPage() {
    window.open('', '_self', '');
    window.close();
}

document.addEventListener("DOMContentLoaded", checkCompletion);
