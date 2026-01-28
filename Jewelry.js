const questions = [
    {
        question: "What are you shopping for?",
        options: ["Engagement", "Gift", "Self Purchase"]
    },
    {
        question: "Which style do you prefer?",
        options: ["Classic", "Modern", "Minimal"]
    },
    {
        question: "Preferred metal?",
        options: ["Gold", "Silver", "Platinum"]
    },
    {
        question: "Your budget range?",
        options: ["Under ₹30,000", "₹30,000 - ₹70,000", "Above ₹70,000"]
    },
    {
        question: "Stone preference?",
        options: ["Diamond", "Gemstone", "No Preference"]
    }
];

let currentQuestion = 0;
let answers = [];

function startQuiz() {
    showScreen("quizScreen");
    loadQuestion();
}

function loadQuestion() {
    document.getElementById("progressText").innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("question").innerText =
        questions[currentQuestion].question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    questions[currentQuestion].options.forEach(option => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.onclick = () => nextQuestion(option);
        optionsDiv.appendChild(btn);
    });
}

function nextQuestion(answer) {
    answers.push(answer);
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showScreen("loadingScreen");
        setTimeout(showResults, 2000);
    }
}

function showResults() {
    showScreen("resultScreen");

    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    const recommendations = [
        {
            name: "Elegant Diamond Ring",
            price: "₹65,000",
            reason: "Matches your classic style and diamond preference"
        },
        {
            name: "Minimal Gold Pendant",
            price: "₹28,000",
            reason: "Perfect for everyday elegance"
        },
        {
            name: "Modern Platinum Band",
            price: "₹72,000",
            reason: "Ideal for a modern and premium look"
        }
    ];

    recommendations.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${item.name}</h3>
            <p><strong>Price:</strong> ${item.price}</p>
            <p>${item.reason}</p>
            <button>View Product</button>
        `;
        resultsDiv.appendChild(card);
    });
}

function restartQuiz() {
    currentQuestion = 0;
    answers = [];
    showScreen("startScreen");
}

function showScreen(id) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}
