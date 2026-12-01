const express = require("express");
const triviaQuestions = require("../models/triviaQuestions.js");

const router = express.Router();

// Game state
let currentIndex = 0;
let score = 0;

// GET /quiz - start the quiz and display the first question
router.get("/", (req, res) => {
    currentIndex = 0;
    score = 0;

    res.json({
        message: "Quiz started! Answer with POST /quiz",
        questionNumber: 1,
        question: triviaQuestions[0].question
    });
});

// POST /quiz - submit an answer and move to the next question
router.post("/", (req, res) => {
    const { answer } = req.body;

    if (currentIndex >= triviaQuestions.length) {
        return res.json({ message: "The quiz is over! See your score at GET /quiz/score" });
    }

    if (!answer) {
        return res.status(400).json({ message: "answer is required" });
    }

    const correctAnswer = triviaQuestions[currentIndex].answer;
    const isCorrect = answer.trim().toLowerCase() === correctAnswer.toLowerCase();

    let feedback;
    if (isCorrect) {
        score = score + 1;
        feedback = "Correct!";
    } else {
        feedback = "Wrong! The correct answer was " + correctAnswer;
    }

    currentIndex = currentIndex + 1;

    // No more questions
    if (currentIndex >= triviaQuestions.length) {
        return res.json({
            feedback: feedback,
            message: "Quiz finished! See your score at GET /quiz/score"
        });
    }

    // Next question
    res.json({
        feedback: feedback,
        questionNumber: currentIndex + 1,
        nextQuestion: triviaQuestions[currentIndex].question
    });
});

// GET /quiz/score - display the final score
router.get("/score", (req, res) => {
    res.json({
        message: "Your score: " + score + " out of " + triviaQuestions.length,
        score: score,
        total: triviaQuestions.length
    });
});

module.exports = router;