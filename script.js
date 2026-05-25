const questions = [
    {
        question: "Which language is used for web styling?",
        answers: ["HTML", "Python", "CSS", "Java"],
        correct: "CSS"
    },
    {
        question: "Which language adds interactivity to websites?",
        answers: ["JavaScript", "HTML", "C++", "SQL"],
        correct: "JavaScript"
    },
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Tech Machine Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        correct: "Hyper Text Markup Language"
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    let q = questions[currentQuestion];
    document.getElementById("question").innerText = q.question;

    let buttons = document.getElementsByClassName("btn");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].innerText = q.answers[i];
        buttons[i].disabled = false;
        buttons[i].style.background = "rgba(255,255,255,0.2)";
    }

    document.getElementById("next-btn").style.display = "none";
}

function selectAnswer(button) {
    let selected = button.innerText;
    let correct = questions[currentQuestion].correct;
    let buttons = document.getElementsByClassName("btn");

    for (let btn of buttons) {
        btn.disabled = true;

        if (btn.innerText === correct) {
            btn.style.background = "#22c55e";
        } else {
            btn.style.background = "#ef4444";
        }
    }

    if (selected === correct) {
        score++;
    }

    document.getElementById("next-btn").style.display = "inline-block";
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        document.querySelector(".quiz-container").innerHTML =
            `<h1>🎉 Quiz Completed!</h1><h2>Your Score: ${score}/${questions.length}</h2>`;
    }
}

loadQuestion();