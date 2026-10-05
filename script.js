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


/* START */

function startAssessment() {

    document.getElementById("hero").style.display = "none";

    document.getElementById("assessment").style.display = "block";

    currentQuestion = 0;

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


/* LOAD QUESTION */

function loadQuestion() {

    selectedAnswer = null;

    const questionData = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `QUESTION ${currentQuestion + 1} OF ${questions.length}`;

    document.getElementById("question").textContent =
        questionData.question;

    const progress =
        (currentQuestion / questions.length) * 100;

    document.getElementById("progressBar").style.width =
        progress + "%";

    const optionsContainer =
        document.getElementById("options");

    optionsContainer.innerHTML = "";

    questionData.options.forEach(option => {

        const element = document.createElement("div");

        element.className = "option";

        element.innerHTML = `
            <span class="option-icon">
                ${option[0]}
            </span>

            <div class="option-title">
                ${option[1]}
            </div>

            <div class="option-description">
                ${option[2]}
            </div>
        `;

        element.onclick = function () {

            selectOption(element, option[3]);

        };

        optionsContainer.appendChild(element);

    });

    document.getElementById("nextBtn").disabled = true;

    if (currentQuestion === questions.length - 1) {

        document.getElementById("nextBtn").textContent =
            "See My Results →";

    } else {

        document.getElementById("nextBtn").textContent =
            "Continue →";

    }
}


/* SELECT ANSWER */

function selectOption(element, type) {

    document.querySelectorAll(".option").forEach(option => {

        option.classList.remove("selected");

    });

    element.classList.add("selected");

    selectedAnswer = type;

    document.getElementById("nextBtn").disabled = false;
}


/* NEXT QUESTION */

function nextQuestion() {

    if (!selectedAnswer) return;

    scores[selectedAnswer]++;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResults();

    }
}


/* FIND RESULT */

function calculateResult() {

    let bestType = "creative";

    let highestScore = scores.creative;

    for (let type in scores) {

        if (scores[type] > highestScore) {

            highestScore = scores[type];

            bestType = type;

        }

    }

    return bestType;
}


/* CAREER DATA */

const careerData = {

    creative: {

        icon: "🎨",

        title: "Creative Technologist",

        subtitle:
            "You combine creativity with technology.",

        description:
            "You enjoy creating ideas, designing experiences and experimenting with technology.",

        careers: [
            ["🎨", "UI/UX Designer", "Design beautiful digital experiences.", "92% Match"],
            ["💻", "Frontend Developer", "Turn designs into interactive websites.", "88% Match"],
            ["🎮", "Game Designer", "Create gameplay and digital worlds.", "84% Match"]
        ],

        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "Figma",
            "UI/UX",
            "Creative Thinking"
        ],

        roadmap: [
            ["STEP 01", "HTML & CSS", "Learn website structure and styling."],
            ["STEP 02", "JavaScript", "Add interaction and functionality."],
            ["STEP 03", "UI/UX", "Learn user-friendly design."],
            ["STEP 04", "Build Projects", "Create projects for your portfolio."]
        ]
    },


    logic: {

        icon: "🧠",

        title: "Technology Builder",

        subtitle:
            "You enjoy logic, systems and building things.",

        description:
            "You enjoy understanding how things work and solving technical problems.",

        careers: [
            ["💻", "Software Developer", "Build applications and solve problems.", "94% Match"],
            ["🤖", "AI Engineer", "Build intelligent systems.", "89% Match"],
            ["🔐", "Cybersecurity Analyst", "Protect digital systems.", "83% Match"]
        ],

        skills: [
            "Python",
            "JavaScript",
            "Algorithms",
            "Data Structures",
            "Git",
            "Problem Solving"
        ],

        roadmap: [
            ["STEP 01", "Programming", "Learn Python or JavaScript."],
            ["STEP 02", "Problem Solving", "Practice algorithms."],
            ["STEP 03", "Build Apps", "Create real applications."],
            ["STEP 04", "Specialize", "Explore AI or cybersecurity."]
        ]
    },


    people: {

        icon: "🤝",

        title: "People & Impact Leader",

        subtitle:
            "You understand people and enjoy making an impact.",

        description:
            "You enjoy communication, teamwork and helping others.",

        careers: [
            ["📢", "Digital Marketer", "Connect brands with people.", "91% Match"],
            ["👥", "HR Professional", "Build strong teams.", "87% Match"],
            ["🚀", "Entrepreneur", "Turn ideas into businesses.", "85% Match"]
        ],

        skills: [
            "Communication",
            "Leadership",
            "Marketing",
            "Presentation",
            "Teamwork",
            "Business"
        ],

        roadmap: [
            ["STEP 01", "Communication", "Improve speaking and writing."],
            ["STEP 02", "Business", "Learn business fundamentals."],
            ["STEP 03", "Leadership", "Practice teamwork."],
            ["STEP 04", "Experience", "Join projects and clubs."]
        ]
    },


    data: {

        icon: "📊",

        title: "Data Explorer",

        subtitle:
            "You love patterns, numbers and insights.",

        description:
            "You enjoy finding patterns and turning information into useful conclusions.",

        careers: [
            ["📊", "Data Analyst", "Turn data into useful insights.", "95% Match"],
            ["🤖", "Data Scientist", "Use statistics and machine learning.", "89% Match"],
            ["📈", "Business Analyst", "Use data for business decisions.", "86% Match"]
        ],

        skills: [
            "Excel",
            "SQL",
            "Python",
            "Statistics",
            "Power BI",
            "Data Visualization"
        ],

        roadmap: [
            ["STEP 01", "Excel", "Learn spreadsheet analysis."],
            ["STEP 02", "SQL", "Learn database queries."],
            ["STEP 03", "Python", "Analyze data with Python."],
            ["STEP 04", "Visualization", "Create dashboards."]
        ]
    }

};


/* SHOW RESULTS */

function showResults() {

    document.getElementById("assessment").style.display =
        "none";

    document.getElementById("results").style.display =
        "block";

    const resultType = calculateResult();

    const data = careerData[resultType];

    document.getElementById("profileIcon").textContent =
        data.icon;

    document.getElementById("profileTitle").textContent =
        data.title;

    document.getElementById("profileSubtitle").textContent =
        data.subtitle;

    document.getElementById("profileDescription").textContent =
        data.description;


    /* CAREERS */

    const careerGrid =
        document.getElementById("careerGrid");

    careerGrid.innerHTML = "";

    data.careers.forEach(career => {

        const card = document.createElement("div");

        card.className = "career-card";

        card.innerHTML = `
            <div class="career-icon">
                ${career[0]}
            </div>

            <h4>
                ${career[1]}
            </h4>

            <p>
                ${career[2]}
            </p>

            <div class="match">
                ✓ ${career[3]}
            </div>
        `;

        careerGrid.appendChild(card);

    });


    /* SKILLS */

    const skills =
        document.getElementById("skills");

    skills.innerHTML = "";

    data.skills.forEach(skill => {

        const element = document.createElement("div");

        element.className = "skill";

        element.textContent = skill;

        skills.appendChild(element);

    });


    /* ROADMAP */

    const roadmap =
        document.getElementById("roadmap");

    roadmap.innerHTML = "";

    data.roadmap.forEach(step => {

        const element = document.createElement("div");

        element.className = "roadmap-item";

        element.innerHTML = `
            <div class="roadmap-number">
                ${step[0]}
            </div>

            <h4>
                ${step[1]}
            </h4>

            <p>
                ${step[2]}
            </p>
        `;

        roadmap.appendChild(element);

    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* RESTART */

function restartAssessment() {

    document.getElementById("results").style.display =
        "none";

    document.getElementById("hero").style.display =
        "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}