
/* ==========================================
   HOSTEL HEALTHY HUB
   LEARN & EARN - QUIZ SYSTEM
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    const setupPanel = document.getElementById("setupPanel");
    const quizPanel = document.getElementById("quizPanel");
    const startButton = document.getElementById("startQuiz");
    const subjectSelect = document.getElementById("subjectSelect");

    const questionNumber = document.getElementById("questionNumber");
    const quizLabel = document.getElementById("quizLabel");
    const livePoints = document.getElementById("livePoints");

    const QUESTIONS_PER_QUIZ = 5;
    const POINTS_PER_QUESTION = 10;

    let questions = [];
    let currentQuestion = 0;
    let score = 0;
    let answered = false;
    let currentSubject = "Computer";

    // --------------------------------------
    // QUESTION BANK
    // --------------------------------------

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
                question: "Which of these is an operating system?",
                options: ["Google Chrome", "Windows", "MS Word", "HTML"],
                answer: "Windows",
                explanation: "Windows is system software that manages hardware and applications."
            },
            {
                level: "Intermediate",
                question: "What happens to data stored in RAM when power is switched off?",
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
                explanation: "Computers represent information using binary digits 0 and 1."
            },
            {
                level: "Advanced",
                question: "Which data structure follows the LIFO principle?",
                options: ["Queue", "Stack", "Tree", "Graph"],
                answer: "Stack",
                explanation: "A stack follows Last In, First Out."
            },
            {
                level: "Intermediate",
                question: "What is the main purpose of a compiler?",
                options: [
                    "Browse websites",
                    "Translate source code",
                    "Store files",
                    "Manage memory only"
                ],
                answer: "Translate source code",
                explanation: "A compiler translates source code into another form, such as machine code."
            },
            {
                level: "Advanced",
                question: "Which algorithmic technique divides a problem into smaller subproblems?",
                options: [
                    "Linear search",
                    "Divide and conquer",
                    "Sequential access",
                    "Random selection"
                ],
                answer: "Divide and conquer",
                explanation: "Divide and conquer breaks a problem into smaller parts and combines their solutions."
            },
            {
                level: "Intermediate",
                question: "Which SQL command retrieves records from a database?",
                options: ["INSERT", "DELETE", "SELECT", "UPDATE"],
                answer: "SELECT",
                explanation: "SELECT retrieves information from database tables."
            },
            {
                level: "Advanced",
                question: "What is the time complexity of binary search on a sorted array?",
                options: ["O(n)", "O(n²)", "O(log n)", "O(1) always"],
                answer: "O(log n)",
                explanation: "Binary search repeatedly halves the search space."
            },
            {
                level: "Intermediate",
                question: "Which protocol is commonly used for secure web communication?",
                options: ["HTTP", "HTTPS", "FTP", "SMTP"],
                answer: "HTTPS",
                explanation: "HTTPS uses encryption to protect communication between browsers and websites."
            },
            {
                level: "Advanced",
                question: "Which normal form eliminates partial dependency in a relational database?",
                options: ["1NF", "2NF", "3NF", "BCNF only"],
                answer: "2NF",
                explanation: "Second Normal Form removes partial dependencies on a composite candidate key."
            },
            {
                level: "Intermediate",
                question: "Which memory is generally faster than main memory?",
                options: ["Optical disk", "Cache memory", "Hard disk", "DVD"],
                answer: "Cache memory",
                explanation: "Cache stores frequently used data close to the CPU for faster access."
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
                explanation: "CSS controls colours, spacing, layouts and visual appearance."
            },
            {
                level: "Intermediate",
                question: "Which HTML element creates a hyperlink?",
                options: ["<link>", "<a>", "<href>", "<url>"],
                answer: "<a>",
                explanation: "The anchor element creates clickable links."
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
                question: "What does responsive web design achieve?",
                options: [
                    "Only faster internet",
                    "Layouts that adapt to different screen sizes",
                    "More database storage",
                    "Automatic password protection"
                ],
                answer: "Layouts that adapt to different screen sizes",
                explanation: "Responsive design makes websites usable on phones, tablets and desktops."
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
                question: "Which browser API observes when an element enters the viewport?",
                options: [
                    "LocalStorage",
                    "IntersectionObserver",
                    "JSON.parse",
                    "Fetch"
                ],
                answer: "IntersectionObserver",
                explanation: "IntersectionObserver detects when elements enter or leave a viewport."
            },
            {
                level: "Intermediate",
                question: "Which JavaScript keyword declares a block-scoped variable that can be reassigned?",
                options: ["const", "let", "static", "final"],
                answer: "let",
                explanation: "let declares a block-scoped variable whose value can be reassigned."
            },
            {
                level: "Advanced",
                question: "What does an HTTP status code in the 404 range indicate?",
                options: [
                    "Successful request",
                    "Server unavailable",
                    "Client-side error",
                    "Permanent redirect"
                ],
                answer: "Client-side error",
                explanation: "The 4xx status code range represents client errors. 404 means the requested resource was not found."
            }
        ]
    };

    // --------------------------------------
    // STORAGE FUNCTIONS
    // --------------------------------------

    function readNumber(key) {
        return Number(localStorage.getItem(key)) || 0;
    }

    function readHistory(subject) {
        try {
            return JSON.parse(
                localStorage.getItem("hhhQuizHistory_" + subject)
            ) || [];
        } catch (error) {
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
        const totalPoints = document.getElementById("totalPoints");
        const completed = document.getElementById("quizzesCompleted");
        const bestScore = document.getElementById("bestScore");

        if (totalPoints) {
            totalPoints.textContent = readNumber("hhhTotalPoints");
        }

        if (completed) {
            completed.textContent = readNumber("hhhQuizCompleted");
        }

        if (bestScore) {
            bestScore.textContent = readNumber("hhhBestScore") + "%";
        }
    }

    // --------------------------------------
    // HELPERS
    // --------------------------------------

    function shuffle(array) {
        const copy = [...array];

        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }

        return copy;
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

    function getQuizArea() {
        let area = document.getElementById("quizContent");

        if (!area) {
            area = document.createElement("div");
            area.id = "quizContent";
            area.className = "quiz-content";
            quizPanel.appendChild(area);
        }

        return area;
    }

    // --------------------------------------
    // START QUIZ
    // --------------------------------------

    function startQuiz(event) {
        if (event) event.preventDefault();

        currentSubject = subjectSelect
            ? subjectSelect.value
            : "Computer";

        const bank = questionBank[currentSubject];

        if (!bank || bank.length < QUESTIONS_PER_QUIZ) {
            alert("Not enough questions available for this subject.");
            return;
        }

        let history = readHistory(currentSubject);

        let unusedQuestions = bank.filter(
            q => !history.includes(q.question)
        );

        // Begin a new cycle only when fewer than five
        // unused questions remain.
        if (unusedQuestions.length < QUESTIONS_PER_QUIZ) {
            history = [];
            saveHistory(currentSubject, []);
            unusedQuestions = [...bank];
        }

        questions = shuffle(unusedQuestions)
            .slice(0, QUESTIONS_PER_QUIZ)
            .map(q => ({
                ...q,
                options: shuffle(q.options)
            }));

        currentQuestion = 0;
        score = 0;
        answered = false;

        setupPanel.classList.add("hidden");
        quizPanel.classList.remove("hidden");

        if (quizLabel) {
            quizLabel.textContent = currentSubject + " Challenge";
        }

        showQuestion();
    }

    // --------------------------------------
    // DISPLAY QUESTION
    // --------------------------------------

    function showQuestion() {
        if (currentQuestion >= questions.length) {
            finishQuiz();
            return;
        }

        answered = false;

        const q = questions[currentQuestion];
        const area = getQuizArea();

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
                    <span class="difficulty">${escapeHTML(q.level)}</span>
                    <span>${currentQuestion + 1} / ${questions.length}</span>
                </div>

                <div class="progress-track">
                    <div class="progress-fill"
                         style="width:${(currentQuestion / questions.length) * 100}%">
                    </div>
                </div>

                <h2 class="question-text">
                    ${escapeHTML(q.question)}
                </h2>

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

                <div id="answerFeedback"
                     class="answer-feedback"
                     aria-live="polite">
                </div>

                <button type="button"
                        id="nextQuestion"
                        class="primary-button"
                        disabled>
                    ${currentQuestion === questions.length - 1
                        ? "Finish Quiz →"
                        : "Next Question →"}
                </button>

            </div>
        `;

        console.log(
            "Question displayed:",
            currentQuestion + 1,
            "of",
            questions.length
        );
    }

    // --------------------------------------
    // ANSWER CHECKING
    // --------------------------------------

    function checkAnswer(selectedIndex) {
        if (answered) return;

        const q = questions[currentQuestion];

        if (!q || !q.options[selectedIndex]) return;

        answered = true;

        const selectedAnswer = q.options[selectedIndex];
        const correct = selectedAnswer === q.answer;

        const area = getQuizArea();
        const buttons = area.querySelectorAll(".answer-option");
        const feedback = area.querySelector("#answerFeedback");
        const nextButton = area.querySelector("#nextQuestion");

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
                <strong>Not quite! Correct answer: ${escapeHTML(q.answer)}</strong>
                <p>${escapeHTML(q.explanation)}</p>
            `;
        }

        if (livePoints) {
            livePoints.textContent = score;
        }

        if (nextButton) {
            nextButton.disabled = false;
        }
    }

    // --------------------------------------
    // FINISH QUIZ
    // --------------------------------------

    function finishQuiz() {
        const history = readHistory(currentSubject);

        questions.forEach(q => {
            if (!history.includes(q.question)) {
                history.push(q.question);
            }
        });

        saveHistory(currentSubject, history);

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

        const area = getQuizArea();

        area.innerHTML = `
            <div class="result-card">

                <div class="result-icon">🏆</div>

                <h2>Quiz Completed!</h2>

                <p>You have completed your learning challenge.</p>

                <div class="result-score">
                    ${score} / ${QUESTIONS_PER_QUIZ * POINTS_PER_QUESTION}
                </div>

                <div class="result-stats">
                    <div>
                        <strong>${score}</strong>
                        <span>Points earned</span>
                    </div>

                    <div>
                        <strong>${percentage}%</strong>
                        <span>Your score</span>
                    </div>
                </div>

                <h3>${getMessage(percentage)}</h3>

                <button type="button"
                        id="playAgain"
                        class="primary-button">
                    Try Another Quiz ↻
                </button>

                <a href="profile.html" class="secondary-button">
                    View My Profile →
                </a>

            </div>
        `;
    }

    function getMessage(percentage) {
        if (percentage === 100) return "Outstanding! Perfect score!";
        if (percentage >= 80) return "Excellent work! Keep growing!";
        if (percentage >= 60) return "Good effort! Keep practising!";
        return "Every attempt makes you better. Try again!";
    }

    // --------------------------------------
    // IMPORTANT: EVENT DELEGATION
    // This handles dynamically created buttons.
    // --------------------------------------

    quizPanel.addEventListener("click", event => {
        const answerButton = event.target.closest(".answer-option");

        if (answerButton && quizPanel.contains(answerButton)) {
            checkAnswer(Number(answerButton.dataset.answer));
            return;
        }

        const nextButton = event.target.closest("#nextQuestion");

        if (nextButton && quizPanel.contains(nextButton)) {
            if (!answered) return;

            console.log("Next Question clicked");

            currentQuestion++;
            showQuestion();
            return;
        }

        const retryButton = event.target.closest("#playAgain");

        if (retryButton && quizPanel.contains(retryButton)) {
            quizPanel.classList.add("hidden");
            setupPanel.classList.remove("hidden");
            return;
        }
    });

    // --------------------------------------
    // START BUTTON
    // --------------------------------------

    if (startButton && setupPanel && quizPanel) {
        startButton.addEventListener("click", startQuiz);
    } else {
        console.error("Missing quiz elements. Check learn.html IDs.");
    }

    updateDashboard();

});
