const quizQuestions = [
    {
        question: "What is the full form of CPU?",
        answer: "central processing unit"
    },
    {
        question: "Which language is used to create webpages?",
        answer: "html"
    },
    {
        question: "What is 15 + 10?",
        answer: "25"
    },
    {
        question: "What is the capital of Japan?",
        answer: "tokyo"
    },
    {
        question: "Which method converts a string into lowercase?",
        answer: "tolowercase()"
    },
    {
        question: "Which memory is temporary, RAM or ROM?",
        answer: "ram"
    },
    {
        question: "Which is the largest planet?",
        answer: "jupiter"
    }
];

function runQuiz() {

    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(quizQuestions[i].question);

        userAnswer = (userAnswer || "").toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {

            score++;
            alert("Correct answer!");

        } else {

            alert("Wrong answer! Correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz completed! Your score is " + score + " out of " + quizQuestions.length);
}

runQuiz();