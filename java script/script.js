const questions = [
{
    question: "What does CSS stand for?",
    options: [
        "Computer Style Sheets",
        "Cascading Style Sheets",
        "Creative Style System",
        "Colorful Style Sheets"
    ],
    answer: "Cascading Style Sheets"
},
{
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>"
},
{
    question: "Which property is used to change text color in CSS?",
    options: ["font-color", "text-color", "color", "background-color"],
    answer: "color"
},
{
    question: "Inside which HTML tag do we put JavaScript?",
    options: ["<js>", "<script>", "<javascript>", "<code>"],
    answer: "<script>"
},
{
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "IBM"],
    answer: "Netscape"
},
{
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "<!-- -->", "##", "**"],
    answer: "//"
},
{
    question: "Which method is used to display output in console?",
    options: ["print()", "console.log()", "echo()", "write()"],
    answer: "console.log()"
},
{
    question: "Which HTML attribute is used to define inline styles?",
    options: ["class", "font", "style", "styles"],
    answer: "style"
},
{
    question: "Which CSS property controls text size?",
    options: ["text-style", "font-size", "text-size", "font-style"],
    answer: "font-size"
},
{
    question: "Which HTML tag is used to insert an image?",
    options: ["<img>", "<image>", "<src>", "<picture>"],
    answer: "<img>"
}
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("quizScreen").classList.remove("hidden");
    loadQuestion();
}

function loadQuestion() {
    resetState();
    let q = questions[currentQuestion];

    document.getElementById("questionCount").innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("questionText").innerText = q.question;

    const optionsDiv = document.getElementById("options");

    q.options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.classList.add("option");
        btn.addEventListener("click", () => selectOption(index));
        optionsDiv.appendChild(btn);
    });

    startTimer();
}

function startTimer() {
    timeLeft = 15;
    document.getElementById("time").innerText = timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("time").innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            showAnswer();
        }
    }, 1000);
}

function selectOption(selectedIndex) {
    clearInterval(timer);
    const correctIndex = questions[currentQuestion].answer;
    const buttons = document.querySelectorAll(".option");

    buttons.forEach((btn, index) => {
        btn.disabled = true;

        if (index === correctIndex) {
            btn.classList.add("correct");
        }

        if (index === selectedIndex && selectedIndex !== correctIndex) {
            btn.classList.add("wrong");
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
    }

    nextBtn.classList.remove("hidden");
}

function showAnswer() {
    const correctIndex = questions[currentQuestion].answer;
    const buttons = document.querySelectorAll(".option");

    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === correctIndex) {
            btn.classList.add("correct");
        }
    });

    nextBtn.classList.remove("hidden");
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quizScreen").classList.add("hidden");
    document.getElementById("resultScreen").classList.remove("hidden");

    document.getElementById("scoreText").innerText =
        `You scored ${score} out of ${questions.length}`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("resultScreen").classList.add("hidden");
    document.getElementById("startScreen").classList.remove("hidden");
}

function resetState() {
    clearInterval(timer);
    document.getElementById("options").innerHTML = "";
    nextBtn.classList.add("hidden");
}