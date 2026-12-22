"use strict";

// SECTION NAVIGATION
function showSection(id) {
    document.querySelectorAll(".section").forEach(section => {
        section.classList.add("hidden");
        section.classList.remove("active");
    });

    const selectedSection = document.getElementById(id);

    if (selectedSection) {
        selectedSection.classList.remove("hidden");
        selectedSection.classList.add("active");
    }

    document.querySelectorAll(".nav").forEach(button => {
        button.classList.remove("active");
    });

    const sectionNames = ["home", "chat", "notes", "quiz", "planner"];
    const index = sectionNames.indexOf(id);

    if (index !== -1) {
        const navButtons = document.querySelectorAll(".nav");
        if (navButtons[index]) {
            navButtons[index].classList.add("active");
        }
    }
}


// STUDY ASSISTANT
const knowledge = [
    {
        words: ["hello", "hi", "hey"],
        answer: "Hello! Welcome to StudyMate! How can I help you?"
    },
    {
        words: ["ai", "artificial intelligence"],
        answer: "Artificial Intelligence is a branch of computer science that enables machines to perform tasks that normally require human intelligence."
    },
    {
        words: ["python"],
        answer: "Python is a high-level programming language known for its simple syntax. It is used in web development, AI, automation and data science."
    },
    {
        words: ["html"],
        answer: "HTML stands for HyperText Markup Language. It is used to create the structure of web pages."
    },
    {
        words: ["css"],
        answer: "CSS stands for Cascading Style Sheets. It is used to style websites with colours, fonts and layouts."
    },
    {
        words: ["dbms", "database"],
        answer: "DBMS is software used to store, organise, manage and retrieve data."
    },
    {
        words: ["internet"],
        answer: "The Internet is a worldwide network connecting computers and devices."
    },
    {
        words: ["capital of india"],
        answer: "The capital of India is New Delhi."
    }
];

function getAnswer(question) {
    const text = question.toLowerCase();

    let bestMatch = null;
    let bestScore = 0;

    knowledge.forEach(item => {
        let score = 0;

        item.words.forEach(word => {
            if (text.includes(word)) score += 2;
        });

        if (score > bestScore) {
            bestScore = score;
            bestMatch = item;
        }
    });

    return bestMatch
        ? bestMatch.answer
        : "Sorry! I don't know that answer yet. Try asking about Python, AI, HTML, CSS or DBMS.";
}

function sendMessage() {
    const input = document.getElementById("userInput");
    const question = input.value.trim();

    if (!question) return;

    const box = document.getElementById("chatBox");

    const user = document.createElement("div");
    user.className = "user-message";
    user.textContent = question;

    const bot = document.createElement("div");
    bot.className = "bot-message";
    bot.textContent = getAnswer(question);

    box.appendChild(user);
    box.appendChild(bot);

    input.value = "";
    box.scrollTop = box.scrollHeight;
}


// STUDY NOTES
const notes = {
    python: `
        <h3>Python Basics</h3>
        <p>Python is a high-level, interpreted programming language created by Guido van Rossum.</p>
        <h4>Features of Python</h4>
        <ul>
            <li>Easy to learn and understand.</li>
            <li>Simple and readable syntax.</li>
            <li>Supports object-oriented programming.</li>
            <li>Open-source and portable.</li>
            <li>Large collection of libraries.</li>
        </ul>
        <h4>Applications</h4>
        <ul>
            <li>Artificial Intelligence</li>
            <li>Machine Learning</li>
            <li>Web Development</li>
            <li>Data Science</li>
            <li>Automation</li>
        </ul>
        <h4>Basic Example</h4>
        <pre>print("Hello World")</pre>
        <p>The print() function displays output on the screen.</p>
    `,

    ai: `
        <h3>Artificial Intelligence</h3>
        <p>AI is a branch of computer science that enables machines to perform tasks that normally require human intelligence.</p>
        <h4>Features of AI</h4>
        <ul>
            <li>Learning from data.</li>
            <li>Problem-solving.</li>
            <li>Decision-making.</li>
            <li>Understanding language.</li>
        </ul>
        <h4>Types of AI</h4>
        <ul>
            <li>Narrow AI: Performs specific tasks.</li>
            <li>General AI: A theoretical AI capable of performing various intellectual tasks.</li>
            <li>Super AI: A theoretical form of AI exceeding human intelligence.</li>
        </ul>
        <h4>Applications</h4>
        <ul>
            <li>Voice assistants.</li>
            <li>Chatbots.</li>
            <li>Self-driving vehicles.</li>
            <li>Healthcare.</li>
            <li>Recommendation systems.</li>
        </ul>
    `,

    html: `
        <h3>HTML and CSS</h3>
        <h4>HTML</h4>
        <p>HTML stands for HyperText Markup Language. It creates the structure of web pages.</p>
        <h4>Common HTML Tags</h4>
        <ul>
            <li>&lt;h1&gt; - Heading.</li>
            <li>&lt;p&gt; - Paragraph.</li>
            <li>&lt;a&gt; - Hyperlink.</li>
            <li>&lt;img&gt; - Image.</li>
            <li>&lt;div&gt; - Container.</li>
        </ul>
        <h4>CSS</h4>
        <p>CSS stands for Cascading Style Sheets. It controls the appearance and layout of web pages.</p>
        <h4>CSS Properties</h4>
        <ul>
            <li>color - Changes text colour.</li>
            <li>background - Sets background.</li>
            <li>font-size - Changes text size.</li>
            <li>margin - Adds outer spacing.</li>
            <li>padding - Adds inner spacing.</li>
        </ul>
    `,

    dbms: `
        <h3>Database Management System</h3>
        <p>DBMS is software used to create, store, organise and manage data in a database.</p>
        <h4>Features</h4>
        <ul>
            <li>Data security.</li>
            <li>Data organisation.</li>
            <li>Data backup and recovery.</li>
            <li>Reduced data duplication.</li>
            <li>Easy data retrieval.</li>
        </ul>
        <h4>Types of DBMS</h4>
        <ul>
            <li>Hierarchical DBMS.</li>
            <li>Network DBMS.</li>
            <li>Relational DBMS.</li>
            <li>Object-oriented DBMS.</li>
        </ul>
        <h4>Examples</h4>
        <ul>
            <li>MySQL</li>
            <li>Oracle</li>
            <li>Microsoft SQL Server</li>
            <li>PostgreSQL</li>
        </ul>
        <h4>SQL</h4>
        <p>SQL stands for Structured Query Language. It is used to communicate with relational databases.</p>
    `
};

function showNote(subject) {
    document.getElementById("noteContent").innerHTML =
        notes[subject] || "Notes not found.";
}


// QUIZ QUESTIONS
const quizData = {
    python: [
        {
            q: "Who created Python?",
            options: ["James Gosling", "Guido van Rossum", "Dennis Ritchie", "Bjarne Stroustrup"],
            correct: 1
        },
        {
            q: "Which function displays output in Python?",
            options: ["input()", "show()", "print()", "display()"],
            correct: 2
        },
        {
            q: "Python is which type of language?",
            options: ["High-level", "Machine-level", "Assembly", "Hardware"],
            correct: 0
        },
        {
            q: "Which symbol is used for comments in Python?",
            options: ["//", "#", "/*", "<!--"],
            correct: 1
        },
        {
            q: "Which extension is used for Python files?",
            options: [".html", ".css", ".py", ".java"],
            correct: 2
        }
    ],

    ai: [
        {
            q: "What does AI stand for?",
            options: ["Automatic Internet", "Artificial Intelligence", "Advanced Information", "Applied Internet"],
            correct: 1
        },
        {
            q: "Which is an application of AI?",
            options: ["Chatbots", "Keyboard", "Printer", "Mouse"],
            correct: 0
        },
        {
            q: "AI systems learn from what?",
            options: ["Cables", "Batteries", "Data", "Screens"],
            correct: 2
        },
        {
            q: "Which is a voice assistant?",
            options: ["MS Paint", "Siri", "Notepad", "Calculator"],
            correct: 1
        },
        {
            q: "Machine Learning is a branch of:",
            options: ["HTML", "DBMS", "CSS", "Artificial Intelligence"],
            correct: 3
        }
    ],

    html: [
        {
            q: "What does HTML stand for?",
            options: ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language", "Hyper Transfer Main Language"],
            correct: 0
        },
        {
            q: "Which tag creates a paragraph?",
            options: ["<h1>", "<p>", "<br>", "<img>"],
            correct: 1
        },
        {
            q: "What does CSS stand for?",
            options: ["Computer Style Sheet", "Creative Style System", "Cascading Style Sheets", "Colourful Style Sheet"],
            correct: 2
        },
        {
            q: "Which tag is used to insert an image?",
            options: ["<a>", "<p>", "<div>", "<img>"],
            correct: 3
        },
        {
            q: "Which CSS property changes text colour?",
            options: ["color", "margin", "padding", "width"],
            correct: 0
        }
    ],

    dbms: [
        {
            q: "What does DBMS stand for?",
            options: ["Data Backup Management System", "Database Management System", "Digital Base Management Software", "Data Binary Management System"],
            correct: 1
        },
        {
            q: "Which is an example of DBMS?",
            options: ["HTML", "CSS", "MySQL", "Python"],
            correct: 2
        },
        {
            q: "What is the main purpose of DBMS?",
            options: ["Managing data", "Editing pictures", "Playing music", "Creating animations"],
            correct: 0
        },
        {
            q: "What does SQL stand for?",
            options: ["Simple Query Language", "System Question Language", "Structured Quick Language", "Structured Query Language"],
            correct: 3
        },
        {
            q: "Which key uniquely identifies a record?",
            options: ["Foreign key", "Primary key", "Duplicate key", "Common key"],
            correct: 1
        }
    ]
};


// QUIZ MENU AND QUIZ FUNCTIONS
let currentQuiz = [];
let currentSubject = "";

function showQuizMenu() {
    const menu = document.getElementById("quizMenu");
    const area = document.getElementById("quizArea");

    if (menu) {
        menu.style.display = "block";
    }

    area.innerHTML = "";
}

function selectQuiz(subject) {
    currentSubject = subject;
    currentQuiz = quizData[subject];

    if (!currentQuiz) {
        alert("Quiz not found!");
        return;
    }

    const menu = document.getElementById("quizMenu");
    if (menu) {
        menu.style.display = "none";
    }

    const area = document.getElementById("quizArea");
    area.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = subject.toUpperCase() + " Quiz";
    area.appendChild(heading);

    currentQuiz.forEach((question, index) => {
        const card = document.createElement("div");
        card.className = "quiz-question";

        const questionText = document.createElement("b");
        questionText.textContent = (index + 1) + ". " + question.q;
        card.appendChild(questionText);

        question.options.forEach((option, optionIndex) => {
            const label = document.createElement("label");
            const radio = document.createElement("input");

            radio.type = "radio";
            radio.name = "q" + index;
            radio.value = optionIndex;

            label.appendChild(radio);
            label.appendChild(document.createTextNode(" " + option));

            card.appendChild(label);
        });

        area.appendChild(card);
    });

    const submitButton = document.createElement("button");
    submitButton.textContent = "Submit Answers";
    submitButton.onclick = checkQuiz;
    area.appendChild(submitButton);

    const backButton = document.createElement("button");
    backButton.textContent = "Back to Quizzes";
    backButton.onclick = showQuizMenu;
    area.appendChild(backButton);

    const result = document.createElement("h3");
    result.id = "quizResult";
    area.appendChild(result);
}


// CHECK QUIZ
function checkQuiz() {
    let score = 0;
    let unanswered = 0;

    currentQuiz.forEach((question, index) => {
        const selected = document.querySelector(
            `#quizArea input[name="q${index}"]:checked`
        );

        if (!selected) {
            unanswered++;
        } else if (Number(selected.value) === question.correct) {
            score++;
        }
    });

    if (unanswered > 0) {
        alert("Please answer all questions before submitting!");
        return;
    }

    document.getElementById("quizResult").textContent =
        "🎉 Quiz Completed! Your Score: " +
        score + " / " + currentQuiz.length;

    document.querySelectorAll(
        '#quizArea input[type="radio"]'
    ).forEach(input => {
        input.disabled = true;
    });

    const submitButton = document.querySelector(
        "#quizArea button"
    );

    if (submitButton) {
        submitButton.disabled = true;
    }

    const retakeButton = document.createElement("button");
    retakeButton.textContent = "Retake Quiz";
    retakeButton.onclick = () => selectQuiz(currentSubject);

    document.getElementById("quizArea").appendChild(retakeButton);
}


// STUDY PLANNER
function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (!task) {
        alert("Please enter a study task.");
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.onclick = () => li.remove();

    li.appendChild(span);
    li.appendChild(removeButton);

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}


// INITIALISE PAGE
document.addEventListener("DOMContentLoaded", function () {
    showQuizMenu();
});
