let currentEmoji = "";

const emojiDiv = document.getElementById("emoji");
const optionsDiv = document.getElementById("options");
const form = document.getElementById("guessForm");
const feedback = document.getElementById("feedback");
const scoreSpan = document.getElementById("score");
const leaderboardList = document.getElementById("leaderboard");
const playerInput = document.getElementById("player");

// Get a new emoji and options from the server
async function loadQuestion() {
    const response = await fetch("/api/question");
    const data = await response.json();

    currentEmoji = data.emoji;
    emojiDiv.textContent = data.emoji;
    optionsDiv.innerHTML = "";

    data.options.forEach((option) => {
        const label = document.createElement("label");
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "guess";
        radio.value = option;

        label.appendChild(radio);
        label.append(" " + option);
        optionsDiv.appendChild(label);
    });
}

// Get the top scores from the server
async function loadLeaderboard() {
    const response = await fetch("/api/leaderboard");
    const data = await response.json();

    leaderboardList.innerHTML = "";
    data.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item.player + ": " + item.score;
        leaderboardList.appendChild(li);
    });
}

// Send the guess to the server with POST
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const player = playerInput.value.trim();
    const selected = document.querySelector("input[name='guess']:checked");

    if (!player) {
        feedback.textContent = "Please enter your name first";
        feedback.className = "wrong";
        return;
    }
    if (!selected) {
        feedback.textContent = "Please choose an answer";
        feedback.className = "wrong";
        return;
    }

    const response = await fetch("/api/guess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ player: player, emoji: currentEmoji, guess: selected.value })
    });
    const result = await response.json();

    if (result.correct) {
        feedback.textContent = "Correct! 🎉";
        feedback.className = "correct";
    } else {
        feedback.textContent = "Wrong! It was " + result.correctName;
        feedback.className = "wrong";
    }

    scoreSpan.textContent = result.score;
    loadLeaderboard();
    loadQuestion();
});

// Start the game
loadQuestion();
loadLeaderboard();