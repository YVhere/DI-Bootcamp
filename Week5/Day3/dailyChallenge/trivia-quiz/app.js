const express = require("express");
const quizRouter = require("./routes/quiz.js");

const app = express();
const PORT = 3000;

app.use(express.json());

// Mount the router under /quiz
app.use("/quiz", quizRouter);

app.listen(PORT, () => {
    console.log("Trivia quiz is running on http://localhost:" + PORT);
});