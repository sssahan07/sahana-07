/**
 * CareerAI - Career Discovery Engine
 * Logic and assessment flow
 */

const questions = [
    {
        question: "What kind of problems do you enjoy solving?",
        options: [
            ["🎨", "Creative problems", "Design, visuals and ideas", "creative"],
            ["🧠", "Logical problems", "Algorithms, puzzles and systems", "logic"],
            ["🤝", "People problems", "Helping and understanding people", "people"],
            ["📊", "Data problems", "Numbers, trends and information", "data"]
        ]
    },

    {
        question: "Which activity sounds most interesting?",
        options: [
            ["🎨", "Design an app", "Create how an app looks and feels", "creative"],
            ["💻", "Build an app", "Write code and make it work", "logic"],
            ["🎤", "Lead a team", "Guide people towards a goal", "people"],
            ["📈", "Analyze information", "Find patterns in data", "data"]
        ]
    },

    {
        question: "How do you prefer to work?",
        options: [
            ["💡", "Create my own ideas", "Freedom and experimentation", "creative"],
            ["⚙️", "Build systems", "Structured technical work", "logic"],
            ["👥", "Work with people", "Communication and teamwork", "people"],
            ["🔬", "Research and analyze", "Finding useful insights", "data"]
        ]
    },

    {
        question: "Which subject interests you the most?",
        options: [
            ["🖌️", "Arts / Design", "Visual creativity", "creative"],
            ["💻", "Computer Science", "Technology and programming", "logic"],
            ["🗣️", "Communication", "People and expression", "people"],
            ["📐", "Math / Statistics", "Numbers and analysis", "data"]
        ]
    },

    {
        question: "What would make you proud after completing a project?",
        options: [
            ["✨", "It looks amazing", "People love the experience", "creative"],
            ["🚀", "It actually works", "I built something functional", "logic"],
            ["❤️", "It helped someone", "My work made someone's life better", "people"],
            ["📊", "It produced great results", "The numbers prove it worked", "data"]
        ]
    },

    {
        question: "Which future sounds most exciting?",
        options: [
            ["🎨", "Creating digital experiences", "Design and technology", "creative"],
            ["🤖", "Building new technology", "Software, AI and engineering", "logic"],
            ["🌍", "Making an impact", "People, business and society", "people"],
            ["📈", "Discovering insights", "Data, business and research", "data"]
        ]
    }
];

let currentQuestion = 0;

let scores = {
    creative: 0,
    logic: 0,
    people: 0,
    data: 0
};

let selectedAnswer = null;
let answerHistory = [];

/* CAREER DATA - PRESERVED EXACT CONTENT */
const careerData = {
    creative: {
        icon: "🎨",
        title: "Creative Technologist",
        subtitle: "You combine creativity with technology.",
        description: "Your profile indicates a strong synthesis of visual imagination, design methodology, and technical execution. You thrive when turning creative concepts into tangible, human-centered digital experiences.",
        strengths: [
            { label: "Visual & UI Design", value: 92 },
            { label: "Creative Problem Framing", value: 88 },
            { label: "Prototyping & Technology", value: 85 }
        ],
        careers: [
            ["🎨", "UI/UX Designer", "Design intuitive, beautiful digital interfaces and interaction flows.", "94% Match"],
            ["💻", "Frontend Developer", "Transform interactive designs into clean, responsive web applications.", "89% Match"],
            ["🎮", "Product Experience Designer", "Architect end-to-end digital experiences that delight users.", "85% Match"]
        ],
        skills: [
            "User Interface (UI)",
            "User Experience (UX)",
            "Figma",
            "HTML & CSS",
            "JavaScript",
            "Design Systems",
            "Design Thinking"
        ],
        roadmap: [
            ["STEP 01", "Design Foundations", "Master typography, color theory, spacing, and layout principles."],
            ["STEP 02", "Interactive Tooling", "Build interactive components and high-fidelity prototypes in Figma."],
            ["STEP 03", "Frontend Basics", "Learn HTML, CSS, and basic JavaScript to bridge design and code."],
            ["STEP 04", "Portfolio Execution", "Ship 3 comprehensive case studies solving real-world user problems."]
        ]
    },

    logic: {
        icon: "🧠",
        title: "Technology Builder",
        subtitle: "You enjoy logic, systems and building functional products.",
        description: "Your profile shows a natural aptitude for logical reasoning, architectural thinking, and systems engineering. You excel when decomposing complex challenges into robust, scalable solutions.",
        strengths: [
            { label: "Logical Reasoning", value: 95 },
            { label: "System Architecture", value: 90 },
            { label: "Technical Execution", value: 87 }
        ],
        careers: [
            ["💻", "Software Engineer", "Architect and implement reliable application systems and APIs.", "95% Match"],
            ["🤖", "AI & Machine Learning Engineer", "Build predictive models and integrate intelligent AI capabilities.", "89% Match"],
            ["🔐", "Systems & Security Engineer", "Design resilient architectures and safeguard digital infrastructures.", "84% Match"]
        ],
        skills: [
            "Python",
            "JavaScript / TypeScript",
            "Algorithms & Data Structures",
            "System Architecture",
            "Git & CI/CD",
            "Problem Decomposition"
        ],
        roadmap: [
            ["STEP 01", "Core Programming", "Establish strong proficiency in Python or modern JavaScript."],
            ["STEP 02", "Computer Science Essentials", "Study core algorithms, data structures, and algorithmic complexity."],
            ["STEP 03", "Full-Stack Development", "Build full-featured applications with databases and API integrations."],
            ["STEP 04", "Production Engineering", "Deploy scalable services, write automated tests, and optimize performance."]
        ]
    },

    people: {
        icon: "🤝",
        title: "People & Impact Leader",
        subtitle: "You understand people and excel at driving collective outcomes.",
        description: "Your profile reflects strong emotional intelligence, strategic communication, and community leadership. You thrive when aligning stakeholders, inspiring teams, and building meaningful partnerships.",
        strengths: [
            { label: "Stakeholder Alignment", value: 93 },
            { label: "Strategic Communication", value: 90 },
            { label: "Team Leadership", value: 86 }
        ],
        careers: [
            ["🚀", "Product Manager", "Lead cross-functional teams to define and deliver high-impact products.", "93% Match"],
            ["📢", "Growth & Brand Strategist", "Connect innovative ideas with targeted audiences through compelling narratives.", "88% Match"],
            ["👥", "People Operations & Culture", "Foster organizational health, leadership development, and talent growth.", "85% Match"]
        ],
        skills: [
            "Cross-Functional Leadership",
            "Strategic Communication",
            "Product Strategy",
            "User Research & Empathy",
            "Public Speaking",
            "Team Facilitation"
        ],
        roadmap: [
            ["STEP 01", "Communication Mastery", "Refine business writing, active listening, and presentation skills."],
            ["STEP 02", "Business & Product Models", "Understand product lifecycles, user funnels, and unit economics."],
            ["STEP 03", "Agile Facilitation", "Practice sprint planning, stakeholder alignment, and team retrospectives."],
            ["STEP 04", "Strategic Leadership", "Lead cross-functional initiatives and measure tangible team outcomes."]
        ]
    },

    data: {
        icon: "📊",
        title: "Data Explorer & Strategist",
        subtitle: "You uncover patterns, extract insights and inform strategic decisions.",
        description: "Your profile reveals sharp analytical rigor, quantitative curiosity, and evidence-based decision-making. You excel at translating ambiguous datasets into actionable strategic intelligence.",
        strengths: [
            { label: "Quantitative Analysis", value: 94 },
            { label: "Pattern Recognition", value: 91 },
            { label: "Insight Synthesis", value: 88 }
        ],
        careers: [
            ["📊", "Data Analyst", "Transform raw metrics into executive dashboards and strategic recommendations.", "95% Match"],
            ["🤖", "Applied Data Scientist", "Develop statistical models and machine learning pipelines to solve business needs.", "90% Match"],
            ["📈", "Business Intelligence Lead", "Design data architectures that empower evidence-based company strategy.", "86% Match"]
        ],
        skills: [
            "SQL & Database Design",
            "Python (Pandas, NumPy)",
            "Statistical Modeling",
            "Tableau / Power BI",
            "Data Storytelling",
            "Experimental Design"
        ],
        roadmap: [
            ["STEP 01", "Data Querying (SQL)", "Master relational databases, complex joins, and window functions."],
            ["STEP 02", "Exploratory Analysis (Python)", "Clean, manipulate, and analyze datasets using Python libraries."],
            ["STEP 03", "Data Visualization", "Design dashboards and visual narratives that convey insights clearly."],
            ["STEP 04", "Statistical Modeling", "Apply hypothesis testing and regression models to real-world data."]
        ]
    }
};

/* ASSESSMENT INITIALIZATION */
function startAssessment() {
    const heroEl = document.getElementById("hero") || document.getElementById("home");
    const assessmentEl = document.getElementById("assessment") || document.getElementById("explorer");
    const resultsEl = document.getElementById("results") || document.getElementById("resultSection");
    const pathsEl = document.getElementById("career-paths");
    const howEl = document.getElementById("how-it-works") || document.getElementById("about");

    if (heroEl) heroEl.style.display = "none";
    if (resultsEl) resultsEl.style.display = "none";
    if (pathsEl) pathsEl.style.display = "none";
    if (howEl) howEl.style.display = "none";

    if (assessmentEl) {
        assessmentEl.style.display = "block";
    }

    currentQuestion = 0;
    answerHistory = [];
    scores = {
        creative: 0,
        logic: 0,
        people: 0,
        data: 0
    };

    loadQuestion();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Aliases for compatibility
function startExplorer() {
    startAssessment();
}

function scrollToAbout() {
    const el = document.getElementById("how-it-works") || document.getElementById("about");
    if (el) {
        el.scrollIntoView({ behavior: "smooth" });
    }
}

function scrollToSection(id) {
    // If we're currently in quiz or results mode and user clicks home/paths/how it works, restore standard view
    const heroEl = document.getElementById("hero") || document.getElementById("home");
    const assessmentEl = document.getElementById("assessment") || document.getElementById("explorer");
    const resultsEl = document.getElementById("results") || document.getElementById("resultSection");
    const pathsEl = document.getElementById("career-paths");
    const howEl = document.getElementById("how-it-works") || document.getElementById("about");

    if (id === "assessment" || id === "explorer") {
        startAssessment();
        return;
    }

    if (assessmentEl && assessmentEl.style.display === "block") {
        assessmentEl.style.display = "none";
    }
    if (resultsEl && resultsEl.style.display === "block") {
        resultsEl.style.display = "none";
    }
    if (heroEl) heroEl.style.display = "flex";
    if (pathsEl) pathsEl.style.display = "block";
    if (howEl) howEl.style.display = "block";

    const target = document.getElementById(id);
    if (target) {
        target.scrollIntoView({ behavior: "smooth" });
    }
}

/* LOAD QUESTION */
function loadQuestion() {
    selectedAnswer = null;
    const questionData = questions[currentQuestion];
    const totalQuestions = questions.length;

    // Counter badge: "Question X of Y"
    const counterEl = document.getElementById("questionNumber") || document.getElementById("questionCounter");
    if (counterEl) {
        counterEl.textContent = `Question ${currentQuestion + 1} of ${totalQuestions}`;
    }

    // Remaining indicator helper text
    const remainingEl = document.getElementById("questionRemaining");
    if (remainingEl) {
        const remaining = totalQuestions - (currentQuestion + 1);
        remainingEl.textContent = remaining === 0 ? "Final question" : `${remaining} remaining`;
    }

    // Percentage
    const percent = Math.round(((currentQuestion + 1) / totalQuestions) * 100);
    const percentEl = document.getElementById("progressPercentage");
    if (percentEl) {
        percentEl.textContent = `${percent}%`;
    }

    // Question title
    const questionEl = document.getElementById("question");
    if (questionEl) {
        questionEl.textContent = questionData.question;
    }

    // Progress bar fill
    const progressBar = document.getElementById("progressBar") || document.getElementById("progressFill");
    if (progressBar) {
        progressBar.style.width = `${percent}%`;
    }

    // Options rendering
    const optionsContainer = document.getElementById("options") || document.getElementById("quizContainer");
    if (optionsContainer) {
        optionsContainer.innerHTML = "";

        questionData.options.forEach((option, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "option-card";
            button.setAttribute("role", "radio");
            button.setAttribute("aria-checked", "false");
            button.id = `option-${index}`;

            button.innerHTML = `
                <div class="option-icon-box" aria-hidden="true">
                    <span>${option[0]}</span>
                </div>
                <div class="option-content">
                    <div class="option-title">${option[1]}</div>
                    <div class="option-description">${option[2]}</div>
                </div>
                <div class="option-check" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" class="check-icon">
                        <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
            `;

            button.onclick = function () {
                selectOption(button, option[3]);
            };

            // Keyboard accessibility
            button.onkeydown = function (e) {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectOption(button, option[3]);
                }
            };

            optionsContainer.appendChild(button);
        });
    }

    // Back button state
    const backBtn = document.getElementById("backBtn");
    if (backBtn) {
        if (currentQuestion === 0) {
            backBtn.style.display = "none";
        } else {
            backBtn.style.display = "inline-flex";
        }
    }

    // Next button state & text
    const nextBtn = document.getElementById("nextBtn");
    if (nextBtn) {
        nextBtn.disabled = true;
        if (currentQuestion === totalQuestions - 1) {
            nextBtn.innerHTML = `See My Results <span>→</span>`;
        } else {
            nextBtn.innerHTML = `Continue <span>→</span>`;
        }
    }
}

/* SELECT OPTION */
function selectOption(element, type) {
    document.querySelectorAll(".option-card, .option").forEach(card => {
        card.classList.remove("selected");
        card.setAttribute("aria-checked", "false");
    });

    element.classList.add("selected");
    element.setAttribute("aria-checked", "true");
    selectedAnswer = type;

    const nextBtn = document.getElementById("nextBtn");
    if (nextBtn) {
        nextBtn.disabled = false;
    }
}

/* NAVIGATION BETWEEN QUESTIONS */
function nextQuestion() {
    if (!selectedAnswer) return;

    scores[selectedAnswer]++;
    answerHistory.push(selectedAnswer);

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function previousQuestion() {
    if (currentQuestion <= 0) return;

    const prevAnswer = answerHistory.pop();
    if (prevAnswer && scores[prevAnswer] > 0) {
        scores[prevAnswer]--;
    }

    currentQuestion--;
    loadQuestion();
}

/* CALCULATE RESULT */
function calculateResult() {
    let bestType = "creative";
    let highestScore = -1;

    for (let type in scores) {
        if (scores[type] > highestScore) {
            highestScore = scores[type];
            bestType = type;
        }
    }

    return bestType;
}

/* SHOW RESULTS */
function showResults() {
    const assessmentEl = document.getElementById("assessment") || document.getElementById("explorer");
    const resultsEl = document.getElementById("results") || document.getElementById("resultSection");
    const heroEl = document.getElementById("hero") || document.getElementById("home");

    if (assessmentEl) assessmentEl.style.display = "none";
    if (heroEl) heroEl.style.display = "none";
    if (resultsEl) resultsEl.style.display = "block";

    const resultType = calculateResult();
    const data = careerData[resultType];

    // Compute dynamic match score (grounded in choices, minimum 86%, max 96%)
    const rawRatio = scores[resultType] / questions.length;
    const computedScore = Math.min(96, Math.max(86, Math.round(84 + (rawRatio * 12))));

    // Primary score elements
    const matchScoreEl = document.getElementById("matchScore");
    if (matchScoreEl) {
        matchScoreEl.textContent = computedScore;
    }

    const matchBadgeEl = document.getElementById("matchBadge");
    if (matchBadgeEl) {
        matchBadgeEl.textContent = `${computedScore}% Match`;
    }

    // Title & icons
    const profileIconEl = document.getElementById("profileIcon");
    if (profileIconEl) profileIconEl.textContent = data.icon;

    const profileTitleEl = document.getElementById("profileTitle") || document.getElementById("resultArea");
    if (profileTitleEl) profileTitleEl.textContent = data.title;

    const profileSubtitleEl = document.getElementById("profileSubtitle");
    if (profileSubtitleEl) profileSubtitleEl.textContent = data.subtitle;

    const profileDescEl = document.getElementById("profileDescription") || document.getElementById("resultDescription");
    if (profileDescEl) profileDescEl.textContent = data.description;

    // Strengths breakdown
    const strengthsContainer = document.getElementById("resultStrengths");
    if (strengthsContainer && data.strengths) {
        strengthsContainer.innerHTML = "";
        data.strengths.forEach(strength => {
            const item = document.createElement("div");
            item.className = "strength-item";
            item.innerHTML = `
                <div class="strength-header">
                    <span class="strength-label">${strength.label}</span>
                    <span class="strength-value">${strength.value}%</span>
                </div>
                <div class="strength-bar-track">
                    <div class="strength-bar-fill" style="width: ${strength.value}%;"></div>
                </div>
            `;
            strengthsContainer.appendChild(item);
        });
    }

    // Suggested Careers
    const careerGrid = document.getElementById("careerGrid") || document.getElementById("careerList");
    if (careerGrid) {
        careerGrid.innerHTML = "";
        data.careers.forEach(career => {
            const card = document.createElement("div");
            card.className = "career-card";
            card.innerHTML = `
                <div class="career-card-top">
                    <span class="career-icon">${career[0]}</span>
                    <span class="career-match-badge">${career[3]}</span>
                </div>
                <h4 class="career-title">${career[1]}</h4>
                <p class="career-desc">${career[2]}</p>
            `;
            careerGrid.appendChild(card);
        });
    }

    // Skills List
    const skillsContainer = document.getElementById("skills");
    if (skillsContainer) {
        skillsContainer.innerHTML = "";
        data.skills.forEach(skill => {
            const pill = document.createElement("span");
            pill.className = "skill-pill";
            pill.textContent = skill;
            skillsContainer.appendChild(pill);
        });
    }

    // Learning Roadmap
    const roadmapContainer = document.getElementById("roadmap") || document.getElementById("skillRoad");
    if (roadmapContainer) {
        roadmapContainer.innerHTML = "";
        data.roadmap.forEach((step, idx) => {
            const item = document.createElement("div");
            item.className = "roadmap-card";
            item.innerHTML = `
                <div class="roadmap-step-header">
                    <span class="roadmap-badge">${step[0]}</span>
                    <span class="roadmap-dot"></span>
                </div>
                <h4 class="roadmap-title">${step[1]}</h4>
                <p class="roadmap-desc">${step[2]}</p>
            `;
            roadmapContainer.appendChild(item);
        });
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* RESTART ASSESSMENT */
function restartAssessment() {
    const resultsEl = document.getElementById("results") || document.getElementById("resultSection");
    const assessmentEl = document.getElementById("assessment") || document.getElementById("explorer");
    const heroEl = document.getElementById("hero") || document.getElementById("home");
    const pathsEl = document.getElementById("career-paths");
    const howEl = document.getElementById("how-it-works") || document.getElementById("about");

    if (resultsEl) resultsEl.style.display = "none";
    if (assessmentEl) assessmentEl.style.display = "block";
    if (heroEl) heroEl.style.display = "none";
    if (pathsEl) pathsEl.style.display = "none";
    if (howEl) howEl.style.display = "none";

    currentQuestion = 0;
    answerHistory = [];
    scores = {
        creative: 0,
        logic: 0,
        people: 0,
        data: 0
    };

    loadQuestion();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function restartQuiz() {
    restartAssessment();
}

function returnToHome() {
    const resultsEl = document.getElementById("results") || document.getElementById("resultSection");
    const assessmentEl = document.getElementById("assessment") || document.getElementById("explorer");
    const heroEl = document.getElementById("hero") || document.getElementById("home");
    const pathsEl = document.getElementById("career-paths");
    const howEl = document.getElementById("how-it-works") || document.getElementById("about");

    if (resultsEl) resultsEl.style.display = "none";
    if (assessmentEl) assessmentEl.style.display = "none";
    if (heroEl) heroEl.style.display = "flex";
    if (pathsEl) pathsEl.style.display = "block";
    if (howEl) howEl.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* MOBILE NAVIGATION DRAWER */
function toggleMobileMenu() {
    const menu = document.getElementById("mobileNav");
    const toggleBtn = document.getElementById("mobileNavToggle");
    if (!menu) return;

    const isOpen = menu.classList.contains("open");
    if (isOpen) {
        menu.classList.remove("open");
        if (toggleBtn) {
            toggleBtn.setAttribute("aria-expanded", "false");
            toggleBtn.innerHTML = `
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
            `;
        }
    } else {
        menu.classList.add("open");
        if (toggleBtn) {
            toggleBtn.setAttribute("aria-expanded", "true");
            toggleBtn.innerHTML = `
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            `;
        }
    }
}

function closeMobileMenu() {
    const menu = document.getElementById("mobileNav");
    const toggleBtn = document.getElementById("mobileNavToggle");
    if (menu) menu.classList.remove("open");
    if (toggleBtn) {
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.innerHTML = `
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
        `;
    }
}

// Global click outside to close mobile nav
document.addEventListener("click", function (event) {
    const menu = document.getElementById("mobileNav");
    const toggleBtn = document.getElementById("mobileNavToggle");
    if (menu && menu.classList.contains("open")) {
        if (!menu.contains(event.target) && (!toggleBtn || !toggleBtn.contains(event.target))) {
            closeMobileMenu();
        }
    }
});