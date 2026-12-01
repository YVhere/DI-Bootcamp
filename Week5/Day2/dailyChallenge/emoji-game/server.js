const express = require("express");

const app = express();
const PORT = 5001;

app.use(express.json());
// Serve the files from the "public" folder (index.html, script.js)
app.use(express.static("public"));

// Array of emoji objects
const emojis = [
    { emoji: "😀", name: "Smile" },
    { emoji: "🐶", name: "Dog" },
    { emoji: "🌮", name: "Taco" },
    { emoji: "🐱", name: "Cat" },
    { emoji: "🍕", name: "Pizza" },
    { emoji: "🚗", name: "Car" },
    { emoji: "⚽", name: "Football" },
    { emoji: "🌞", name: "Sun" },
    { emoji: "🎸", name: "Guitar" },
    { emoji: "🍎", name: "Apple" }
];

// Scores of the players: { "Yakov": 3, "Anna": 5 }
const scores = {};

// Shuffle an array (random order)
function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// GET /api/question - a random emoji + options (1 correct + 3 distractors)
app.get("/api/question", (req, res) => {
    const correct = emojis[Math.floor(Math.random() * emojis.length)];

    const distractors = shuffle(emojis.filter((e) => e.name !== correct.name))
        .slice(0, 3)
        .map((e) => e.name);

    const options = shuffle([correct.name, ...distractors]);

    res.json({ emoji: correct.emoji, options: options });
});

// POST /api/guess - check the guess and update the score
app.post("/api/guess", (req, res) => {
    const { player, emoji, guess } = req.body;

    if (!player || !emoji || !guess) {
        return res.status(400).json({ message: "player, emoji and guess are required" });
    }

    const found = emojis.find((e) => e.emoji === emoji);
    if (!found) {
        return res.status(404).json({ message: "Emoji not found" });
    }

    if (scores[player] === undefined) {
        scores[player] = 0;
    }

    const isCorrect = found.name === guess;
    if (isCorrect) {
        scores[player] = scores[player] + 1;
    }

    res.json({
        correct: isCorrect,
        correctName: found.name,
        score: scores[player]
    });
});

// GET /api/leaderboard - top 5 scores
app.get("/api/leaderboard", (req, res) => {
    const leaderboard = Object.entries(scores)
        .map(([player, score]) => ({ player: player, score: score }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);

    res.json(leaderboard);
});

app.listen(PORT, () => {
    console.log("Emoji game is running on http://localhost:" + PORT);
});