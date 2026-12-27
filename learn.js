
/* ==========================================
   HOSTEL HEALTHY HUB
   LEARN & EARN QUIZ SYSTEM
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ---------- ELEMENTS ----------
    const setupPanel = document.getElementById("setupPanel");
    const quizPanel = document.getElementById("quizPanel");
    const startButton = document.getElementById("startQuiz");
    const subjectSelect = document.getElementById("subjectSelect");

    const questionNumber = document.getElementById("questionNumber");
    const quizLabel = document.getElementById("quizLabel");
    const livePoints = document.getElementById("livePoints");

    // Dashboard elements (if present)
    const dashboardPoints = document.getElementById("totalPoints");
    const dashboardCompleted = document.getElementById("quizzesCompleted");
    const dashboardBest = document.getElementById("bestScore");

    if (!startButton || !setupPanel || !quizPanel) {
        console.error("Quiz setup elements are missing. Check learn.html IDs.");
        return;
    }

    // ---------- QUESTION BANK ----------
    const questionBank = {

        Computer: [
            {
                level: "Beginner",
                question: "Which component is known as the brain of a computer?",
                options: ["RAM", "CPU", "Hard Disk", "Monitor"],
                answer: "CPU",
                explanation: "The CPU processes instructions and controls computer operations."
            },
            {
                level: "Beginner",
                question: "Which of these is an example of an operating system?",
                options: ["Google Chrome", "Windows", "MS Word", "HTML"],
                answer: "Windows",
                explanation: "Windows is system software that manages computer hardware and applications."
            },
            {
                level: "Intermediate",
                question: "What happens to data stored in RAM when the computer is switched off?",
                options: [
                    "It is permanently saved",
                    "It is transferred to ROM",
                    "It is lost",
                    "It becomes read-only"
                ],
                answer: "It is lost",
                explanation: "RAM is volatile memory, so its contents disappear when power is removed."
            },
            {
                level: "Intermediate",
                question: "Which number system does a computer primarily use?",
                options: ["Decimal", "Binary", "Octal", "Roman"],
                answer: "Binary",
                explanation: "Computers represent information using binary digits: 0 and 1."
            },
            {
                level: "Advanced",
                question: "Which data structure follows the LIFO principle?",
                options: ["Queue", "Stack", "Tree", "Graph"],
                answer: "Stack",
                explanation: "LIFO means Last In, First Out. A stack removes the most recently added item first."
            },
            {
                level: "Intermediate",
                question: "What is the main purpose of a compiler?",
                options: [
                    "To browse websites",
                    "To translate source code",
                    "To store files",
                    "To manage memory only"
                ],
                answer: "To translate source code",
                explanation: "A compiler translates source code into another form, commonly machine code or intermediate code."
            },
            {
                level: "Advanced",
                question: "Which algorithmic technique divides a problem into smaller subproblems?",
                options: [
                    "Linear search",
                    "Divide and conquer",
                    "Brute force only",
                    "Sequential access"
                ],
                answer: "Divide and conquer",
                explanation: "Divide and conquer breaks a problem into smaller parts, solves them and combines their results."
            },
            {
                level: "Intermediate",
                question: "Which SQL command retrieves records from a database?",
                options: ["INSERT", "DELETE", "SELECT", "UPDATE"],
                answer: "SELECT",
                explanation: "SELECT is used to retrieve data from database tables."
            },
            {
                level: "Advanced",
                question: "What is the time complexity of binary search on a sorted array?",
                options: ["O(n)", "O(n²)", "O(log n)", "O(1) always"],
                answer: "O(log n)",
                explanation: "Binary search repeatedly halves the search space, giving logarithmic time complexity."
            },
            {
                level: "Intermediate",
                question: "Which protocol is commonly used for secure web communication?",
                options: ["HTTP", "HTTPS", "FTP", "SMTP"],
                answer: "HTTPS",
                explanation: "HTTPS uses encryption through TLS to protect communication between browsers and websites."
            }
        ],

        Web: [
            {
                level: "Beginner",
                question: "What does HTML stand for?",
                options: [
                    "HyperText Markup Language",
                    "HighText Machine Language",
                    "HyperTool Multi Language",
                    "Home Text Markup Language"
                ],
                answer: "HyperText Markup Language",
                explanation: "HTML defines the structure and content of web pages."
            },
            {
                level: "Beginner",
                question: "Which language is used to style a web page?",
                options: ["HTML", "CSS", "SQL", "Java"],
                answer: "CSS",
                explanation: "CSS controls colours, spacing, layouts, fonts and visual appearance."
            },
            {
                level: "Intermediate",
                question: "Which HTML element is used to create a hyperlink?",
                options: ["<link>", "<a>", "<href>", "<url>"],
                answer: "<a>",
                explanation: "The anchor element <a> creates clickable links."
            },
            {
                level: "Intermediate",
                question: "Which JavaScript method selects an element by its ID?",
                options: [
                    "getElementById()",
                    "getElementsByClass()",
                    "queryById()",
                    "selectElement()"
                ],
                answer: "getElementById()",
                explanation: "document.getElementById() finds an element using its unique ID."
            },
            {
                level: "Advanced",
                question: "What does responsive web design aim to achieve?",
                options: [
                    "Only faster internet",
                    "Layouts that adapt to different screen sizes",
                    "More database storage",
                    "Automatic password protection"
                ],
                answer: "Layouts that adapt to different screen sizes",
                explanation: "Responsive design makes websites usable across phones, tablets and desktops."
            },
            {
                level: "Intermediate",
                question: "Which CSS property controls the space inside an element's border?",
                options: ["margin", "padding", "outline", "gap"],
                answer: "padding",
                explanation: "Padding creates space between an element's content and its border."
            },
            {
                level: "Advanced",
                question: "What does JSON.stringify() do?",
                options: [
                    "Converts an object into a JSON string",
                    "Deletes an object",
                    "Creates a database",
                    "Changes CSS styles"
                ],
                answer: "Converts an object into a JSON string",
                explanation: "JSON.stringify() serializes a JavaScript value into a JSON string."
            },
            {
                level: "Advanced",
                question: "Which browser API can observe when an element enters the viewport?",
                options: [
                    "LocalStorage",
                    "IntersectionObserver",
                    "JSON.parse",
                    "Fetch"
                ],
                answer: "IntersectionObserver",
                explanation: "IntersectionObserver detects when elements intersect with a viewport or another element."
            }
        ]
    };

    // ---------- QUIZ SETTINGS ----------
    const QUESTIONS_PER_QUIZ = 5;
    const POINTS_PER_QUESTION = 10;

    let questions = [];
    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    // ---------- STORAGE ----------
    function readNumber(key) {
        return Number(localStorage.getItem(key)) || 0;
    }

    function getHistory(subject) {
        try {
            return JSON.parse(
                localStorage.getItem("hhhQuizHistory_" + subject)
            ) || [];
        } catch {
            return [];
        }
    }

    function saveHistory(subject, history) {
        localStorage.setItem(
            "hhhQuizHistory_" + subject,
            JSON.stringify(history)
        );
    }

    function updateDashboard() {
        if (dashboardPoints) {
            dashboardPoints.textContent = readNumber("hhhTotalPoints");
        }

        if (dashboardCompleted) {
            dashboardCompleted.textContent = readNumber("hhhQuizCompleted");
        }

        if (dashboardBest) {
            dashboardBest.textContent = readNumber("hhhBestScore") + "%";
        }
    }

    updateDashboard();

    // ---------- QUIZ DISPLAY ----------
    function createQuizArea() {
        let area = document.getElementById("quizContent");

        if (!area) {
            area = document.createElement("div");
            area.id = "quizContent";
            area.className = "quiz-content";

            quizPanel.appendChild(area);
        }

        return area;
    }

    function shuffle(array) {
        const copy = [...array];

        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }

        return copy;
    }

    // ---------- START QUIZ ----------
    startButton.addEventListener("click", () => {

        const subject = subjectSelect
            ? subjectSelect.value
            : "Computer";

        const bank = questionBank[subject] || questionBank.Computer;

        const history = getHistory(subject);

        // Prefer questions not answered in previous quizzes.
        let unusedQuestions = bank.filter(
            question => !history.includes(question.question)
        );

        // Start a fresh cycle only after all questions have been used.
        if (unusedQuestions.length < QUESTIONS_PER_QUIZ) {
            if (unusedQuestions.length === 0) {
                unusedQuestions = [...bank];
                saveHistory(subject, []);
            } else {
                // Do not repeat questions within this quiz.
                unusedQuestions = [
                    ...unusedQuestions,
                    ...bank.filter(q => history.includes(q.question))
                ];
            }
        }

        questions = shuffle(unusedQuestions)
            .slice(0, QUESTIONS_PER_QUIZ);

        currentQuestion = 0;
        score = 0;
        answered = false;

        setupPanel.classList.add("hidden");
        quizPanel.classList.remove("hidden");

        if (quizLabel) {
            quizLabel.textContent = subject + " Challenge";
        }

        showQuestion();
    });

    // ---------- SHOW QUESTION ----------
    function showQuestion() {

        const area = createQuizArea();

        if (currentQuestion >= questions.length) {
            finishQuiz();
            return;
        }

        answered = false;

        const q = questions[currentQuestion];

        if (questionNumber) {
            questionNumber.textContent =
                `Question ${currentQuestion + 1} of ${questions.length}`;
        }

        if (livePoints) {
            livePoints.textContent = score;
        }

        area.innerHTML = `
            <div class="question-card">
                <div class="question-meta">
                    <span class="difficulty">${q.level}</span>
                    <span>${currentQuestion + 1} / ${questions.length}</span>
                </div>

                <div class="progress-track">
                    <div class="progress-fill"
                         style="width:${(currentQuestion / questions.length) * 100}%">
                    </div>
                </div>

                <h2 class="question-text">${escapeHTML(q.question)}</h2>

                <div class="answer-options">
                    ${q.options.map((option, index) => `
                        <button type="button"
                                class="answer-option"
                                data-answer="${index}">
                            <span class="option-letter">
                                ${String.fromCharCode(65 + index)}
                            </span>
                            <span>${escapeHTML(option)}</span>
                        </button>
                    `).join("")}
                </div>

                <div id="answerFeedback" class="answer-feedback"
                     aria-live="polite"></div>

                <button type="button" id="nextQuestion"
                        class="primary-button" disabled>
                    ${currentQuestion === questions.length - 1
                        ? "Finish Quiz →"
                        : "Next Question →"}
                </button>
            </div>
        `;

        area.querySelectorAll(".answer-option").forEach(button => {
            button.addEventListener("click", () => {
                checkAnswer(Number(button.dataset.answer));
            });
        });

        document.getElementById("nextQuestion")
            .addEventListener("click", () => {
                currentQuestion++;
                showQuestion();
            });
    }

    // ---------- CHECK ANSWER ----------
    function checkAnswer(selectedIndex) {

        if (answered) return;

        answered = true;

        const q = questions[currentQuestion];
        const selected = q.options[selectedIndex];
        const correct = selected === q.answer;

        const feedback = document.getElementById("answerFeedback");
        const buttons = document.querySelectorAll(".answer-option");

        buttons.forEach((button, index) => {
            button.disabled = true;

            if (q.options[index] === q.answer) {
                button.classList.add("correct");
            }

            if (index === selectedIndex && !correct) {
                button.classList.add("incorrect");
            }
        });

        if (correct) {
            score += POINTS_PER_QUESTION;

            feedback.innerHTML = `
                <strong>🎉 Correct answer! +10 points</strong>
                <p>${escapeHTML(q.explanation)}</p>
            `;
        } else {
            feedback.innerHTML = `
                <strong>Not quite! The correct answer is ${escapeHTML(q.answer)}.</strong>
                <p>${escapeHTML(q.explanation)}</p>
            `;
        }

        if (livePoints) {
            livePoints.textContent = score;
        }

        document.getElementById("nextQuestion").disabled = false;
    }

    // ---------- FINISH QUIZ ----------
    function finishQuiz() {

        const subject = subjectSelect
            ? subjectSelect.value
            : "Computer";

        const history = getHistory(subject);

        questions.forEach(q => {
            if (!history.includes(q.question)) {
                history.push(q.question);
            }
        });

        saveHistory(subject, history);

        const percentage = Math.round(
            (score / (QUESTIONS_PER_QUIZ * POINTS_PER_QUESTION)) * 100
        );

        const totalPoints = readNumber("hhhTotalPoints") + score;
        const completed = readNumber("hhhQuizCompleted") + 1;
        const best = Math.max(readNumber("hhhBestScore"), percentage);

        localStorage.setItem("hhhTotalPoints", totalPoints);
        localStorage.setItem("hhhQuizCompleted", completed);
        localStorage.setItem("hhhBestScore", best);

        updateDashboard();

        const area = createQuizArea();

        area.innerHTML = `
            <div class="result-card">
                <div class="result-icon">🏆</div>
                <h2>Quiz Completed!</h2>
                <p>You have completed your learning challenge.</p>

                <div class="result-score">${percentage}%</div>

                <div class="result-stats">
                    <div>
                        <strong>${score}</strong>
                        <span>Points earned</span>
                    </div>
                    <div>
                        <strong>${QUESTIONS_PER_QUIZ}</strong>
                        <span>Questions</span>
                    </div>
                </div>

                <h3>${getMessage(percentage)}</h3>

                <button type="button" id="playAgain"
                        class="primary-button">
                    Try Another Quiz ↻
                </button>

                <button type="button" id="backToLearn"
                        class="secondary-button">
                    Back to Learn & Earn
                </button>
            </div>
        `;

        document.getElementById("playAgain")
            .addEventListener("click", () => {
                setupPanel.classList.remove("hidden");
                quizPanel.classList.add("hidden");
            });

        document.getElementById("backToLearn")
            .addEventListener("click", () => {
                window.location.href = "rewards.html";
            });
    }

    // ---------- HELPER FUNCTIONS ----------
    function getMessage(percentage) {
        if (percentage === 100) return "Outstanding! Perfect score!";
        if (percentage >= 80) return "Excellent work! Keep growing!";
        if (percentage >= 60) return "Good effort! Keep practising!";
        return "Every attempt makes you better. Try again!";
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

});
