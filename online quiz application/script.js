const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Management Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },

    {
        question: "Which language is used to style web pages?",
        options: [
            "Python",
            "CSS",
            "Java",
            "SQL"
        ],
        answer: 1
    },

    {
        question: "Which language is mainly used to make web pages interactive?",
        options: [
            "JavaScript",
            "HTML",
            "CSS",
            "XML"
        ],
        answer: 0
    },

    {
        question: "Which symbol is used for an ID selector in CSS?",
        options: [
            ".",
            "#",
            "*",
            "@"
        ],
        answer: 1
    },

    {
        question: "Which keyword declares a variable in JavaScript?",
        options: [
            "variable",
            "int",
            "let",
            "define"
        ],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let username = "";

function startQuiz() {

    username = document.getElementById("username").value.trim();

    if (username === "") {
        alert("Please enter your name.");
        return;
    }

    currentQuestion = 0;
    score = 0;

    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");

    showQuestion();
}

function showQuestion() {

    selectedAnswer = null;

    const questionData = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

    document.getElementById("score-display").textContent =
        "Score: " + score;

    document.getElementById("question").textContent =
        questionData.question;

    const optionsContainer = document.getElementById("options");

    optionsContainer.innerHTML = "";

    questionData.options.forEach((option, index) => {

        const optionElement = document.createElement("div");

        optionElement.classList.add("option");

        optionElement.textContent =
            String.fromCharCode(65 + index) + ". " + option;

        optionElement.onclick = function () {
            selectOption(index, optionElement);
        };

        optionsContainer.appendChild(optionElement);
    });

    document.getElementById("next-button").textContent =
        currentQuestion === questions.length - 1
            ? "Finish Quiz"
            : "Next";
}

function selectOption(index, element) {

    selectedAnswer = index;

    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach(option => {
        option.classList.remove("selected");
    });

    element.classList.add("selected");
}

function nextQuestion() {

    if (selectedAnswer === null) {
        alert("Please select an answer.");
        return;
    }

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {

    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");

    const percentage =
        (score / questions.length) * 100;

    document.getElementById("result-name").textContent =
        "Name: " + username;

    document.getElementById("result-score").textContent =
        "Score: " + score + " / " + questions.length;

    document.getElementById("result-percentage").textContent =
        "Percentage: " + percentage + "%";

    const status = document.getElementById("result-status");

    if (percentage >= 50) {
        status.textContent = "Status: PASS";
        status.className = "pass";
    } else {
        status.textContent = "Status: FAIL";
        status.className = "fail";
    }
}

function restartQuiz() {

    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("start-screen").classList.remove("hidden");

    document.getElementById("username").value = "";
}

