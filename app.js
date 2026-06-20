/* ==========================================================================
   ELEVATE AI LOGIC SYSTEM
   Client-side routing, Web Speech API integrations, and Gemini API fetchers.
   ========================================================================== */

// Offline Mock Interview Data
const OFFLINE_QUESTIONS = {
    "Software Engineer": {
        "Easy": [
            "What is the difference between a stack and a queue?",
            "Explain the concept of Object-Oriented Programming (OOP) and its main pillars.",
            "What is the purpose of version control systems like Git?",
            "What is the time complexity of searching in a sorted array using Binary Search?",
            "Explain the difference between a compiler and an interpreter."
        ],
        "Medium": [
            "Explain the difference between SQL and NoSQL databases. When would you use which?",
            "What are RESTful APIs, and what are the main HTTP methods used in them?",
            "Explain the concept of deadlock in operating systems. How can it be prevented?",
            "What is the difference between process and thread? Explain multithreading.",
            "How does a hash map work, and what is its average and worst-case time complexity?"
        ],
        "Hard": [
            "Design a URL shortening service like Bitly. What database, caching, and hash algorithms would you use?",
            "Explain how the Virtual Memory system works in modern Operating Systems.",
            "How does the TCP 3-way handshake work, and what is the difference between TCP and UDP at the packet level?",
            "What is the Event Loop in JavaScript/Node.js, and how does it handle asynchronous I/O operations?",
            "Explain the working of Paxos or Raft consensus algorithm in distributed systems."
        ]
    },
    "Frontend Developer": {
        "Easy": [
            "What is the DOM (Document Object Model) and how does it work?",
            "Explain the difference between 'let', 'const', and 'var' in JavaScript.",
            "What are semantic HTML tags, and why are they important for SEO and accessibility?",
            "Explain the CSS box model and its components.",
            "What is the difference between client-side rendering (CSR) and server-side rendering (SSR) at a high level?"
        ],
        "Medium": [
            "Explain closures in JavaScript and provide a practical use-case for them.",
            "How does the 'this' keyword behave in JavaScript under different contexts?",
            "What is CSS Grid and Flexbox? When should you choose one over the other?",
            "What is Promise? Explain the difference between Promise.then() and async/await.",
            "How do you optimize a website's performance? Mention 3-4 web performance metrics."
        ],
        "Hard": [
            "Explain how React's reconciliation algorithm and Virtual DOM work under the hood.",
            "What are micro-frontends? Describe an architectural strategy to share state across micro-frontends.",
            "Explain browser security policies: SOP (Same-Origin Policy), CORS, and how to prevent XSS (Cross-Site Scripting).",
            "How does the critical rendering path work in browsers, and how can we optimize reflows and repaints?",
            "Design a state management solution from scratch using standard JavaScript publishers/observers."
        ]
    },
    "Backend Developer": {
        "Easy": [
            "What is an API, and what is the difference between HTTP GET and POST?",
            "What is an index in a database, and why do we use it?",
            "What is middleware in web framework architectures?",
            "Explain the concept of MVC (Model-View-Controller) design pattern.",
            "What is CORS, and why do backend applications configure it?"
        ],
        "Medium": [
            "How do relational databases guarantee ACID properties? Explain each letter.",
            "Explain JWT (JSON Web Tokens). How are they structured, and how are they used for authentication?",
            "What is the difference between horizontal and vertical scaling? How do load balancers help?",
            "Explain database normalization (1NF, 2NF, 3NF) and when you might choose to denormalize.",
            "What is caching? Explain Redis and common cache invalidation strategies like LRU."
        ],
        "Hard": [
            "Design a rate-limiting middleware for an API. What algorithms and data stores would you use to handle high traffic?",
            "How would you handle eventual consistency in a microservices architecture using the Saga Pattern?",
            "What is database partitioning and sharding? Describe the challenges of sharding a database.",
            "Explain message queues (e.g., RabbitMQ, Kafka). When and why would you replace standard HTTP calls with a message queue?",
            "Describe how you would design and secure a backend system that processes payments securely (PCI-DSS compliance topics)."
        ]
    },
    "Data Analyst": {
        "Easy": [
            "What is the difference between inner join, left join, and right join in SQL?",
            "What is data cleaning, and why is it the most crucial part of a data project?",
            "What are the main differences between Excel, SQL, and Python for data analysis?",
            "Define mean, median, and mode. When is median preferred over mean?",
            "What is a primary key and a foreign key in SQL databases?"
        ],
        "Medium": [
            "What is SQL Group By and Having clause? What is the difference between Having and Where?",
            "Explain the difference between descriptive, predictive, and prescriptive analytics.",
            "What is A/B testing? Describe the statistical significance concept behind it.",
            "How do you handle missing values or outliers in a dataset before visualization?",
            "What are SQL window functions? Give an example of ROW_NUMBER() or RANK()."
        ],
        "Hard": [
            "What is Simpson's Paradox? Provide a practical example of how it can mislead analysis.",
            "Design a database schema and pipeline to track daily active user metrics for a mobile application.",
            "Explain the Central Limit Theorem and its importance in hypothesis testing and analytics.",
            "How do you handle data imbalance in predictive analytical models, and what metrics would you track beyond basic accuracy?",
            "Describe the difference between ETL (Extract, Transform, Load) and ELT pipelines. When is ELT preferred?"
        ]
    },
    "Product Manager": {
        "Easy": [
            "What is a Product Roadmap, and what is its primary purpose?",
            "How do you define a Minimum Viable Product (MVP)?",
            "What is the difference between Agile and Waterfall methodologies?",
            "Name 3 key product metrics (KPIs) you would track for a social media app.",
            "How do you differentiate between a User Story and a Product Requirement?"
        ],
        "Medium": [
            "How do you prioritize features for a product backlog? Mention framework concepts like RICE or Kano.",
            "Your product's weekly active users (WAU) dropped by 10% suddenly. How would you investigate the root cause?",
            "Describe the lifecycle of a product. When should a PM consider sunsetting a product?",
            "How do you measure success for a search bar feature on an e-commerce platform?",
            "How do you resolve conflict between engineering estimates and product launch deadlines?"
        ],
        "Hard": [
            "Design a monetization strategy for a popular free navigation tool like Google Maps without ruining the core UX.",
            "Describe a time you launched a feature that failed. What metrics did you evaluate, and how did you pivot?",
            "How do you balance local optimization of a single product feature versus global strategic goals of the organization?",
            "Walk through how you would define the product strategy and MVP specs for a new AI-powered email writing extension.",
            "Explain how you would design pricing tiers for a SaaS collaborative drawing tool based on user value metrics."
        ]
    }
};

// Application State
let state = {
    apiKey: localStorage.getItem("elevate_gemini_key") || "",
    candidateName: "",
    selectedRole: "",
    selectedDifficulty: "Medium",
    isTTSMuted: false,
    ttsEnabled: true,
    
    currentQuestionIndex: 0,
    questions: [],
    answers: [],
    
    sessionTime: 0,
    timerInterval: null,
    
    speechRecognition: null,
    speechSynthesisUtterance: null,
    isListening: false
};

// DOM References
const elements = {
    // Screens
    setupScreen: document.getElementById("setup-screen"),
    interviewScreen: document.getElementById("interview-screen"),
    feedbackScreen: document.getElementById("feedback-screen"),
    
    // Forms & Settings
    setupForm: document.getElementById("setup-form"),
    candidateNameInput: document.getElementById("candidate-name"),
    roleSelect: document.getElementById("interview-role"),
    apiKeyInput: document.getElementById("gemini-key"),
    toggleKeyBtn: document.getElementById("toggle-key-visibility"),
    modeBadge: document.getElementById("mode-badge"),
    prefTts: document.getElementById("pref-tts"),
    
    // Meta Display
    displayCandidate: document.getElementById("display-candidate"),
    displayRole: document.getElementById("display-role"),
    displayDifficulty: document.getElementById("display-difficulty"),
    sessionTimer: document.getElementById("session-timer"),
    questionProgress: document.getElementById("question-progress"),
    
    // Chat & Speech Controls
    interviewerQuestion: document.getElementById("interviewer-question"),
    candidateAnswer: document.getElementById("candidate-answer"),
    waveform: document.getElementById("waveform"),
    ttsIndicator: document.getElementById("tts-playing-indicator"),
    listeningOverlay: document.getElementById("listening-overlay"),
    inputStatusText: document.getElementById("input-status-text"),
    micBtn: document.getElementById("mic-btn"),
    muteTtsBtn: document.getElementById("mute-tts-btn"),
    stopSpeechBtn: document.getElementById("stop-speech-btn"),
    submitBtn: document.getElementById("submit-answer-btn"),
    endBtn: document.getElementById("end-interview-btn"),
    
    // Scoring & Feedback
    overallFeedbackText: document.getElementById("overall-feedback-text"),
    reviewQaList: document.getElementById("review-qa-list"),
    restartBtn: document.getElementById("restart-interview-btn"),
    downloadBtn: document.getElementById("download-report-btn"),
    
    // Score circular graphs
    technicalScoreCircle: document.getElementById("circle-technical"),
    communicationScoreCircle: document.getElementById("circle-communication"),
    problemSolvingScoreCircle: document.getElementById("circle-problemsolving"),
    confidenceScoreCircle: document.getElementById("circle-confidence"),
    
    // Toast
    toast: document.getElementById("toast"),
    toastMsg: document.getElementById("toast-message")
};

/* ==========================================================================
   INITIALIZATION & SETUP SCREEN LOGIC
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // Load stored key
    if (state.apiKey) {
        elements.apiKeyInput.value = state.apiKey;
        updateBadge(true);
    }

    // Toggle Key Visibility
    elements.toggleKeyBtn.addEventListener("click", () => {
        const type = elements.apiKeyInput.type === "password" ? "text" : "password";
        elements.apiKeyInput.type = type;
        const icon = elements.toggleKeyBtn.querySelector("i");
        icon.className = type === "password" ? "fa-regular fa-eye" : "fa-regular fa-eye-slash";
    });

    // Listen to Key Inputs to change badges
    elements.apiKeyInput.addEventListener("input", (e) => {
        const value = e.target.value.trim();
        updateBadge(!!value);
    });

    // Form Submit Event
    elements.setupForm.addEventListener("submit", startSession);

    // Mute/Mute speech buttons
    elements.muteTtsBtn.addEventListener("click", toggleTTSMute);
    elements.micBtn.addEventListener("click", toggleSpeechInput);
    elements.stopSpeechBtn.addEventListener("click", stopSpeechInput);
    elements.submitBtn.addEventListener("click", submitAnswer);
    elements.endBtn.addEventListener("click", endSessionEarly);
    
    elements.restartBtn.addEventListener("click", resetToSetup);
    elements.downloadBtn.addEventListener("click", () => window.print());

    // Speech Recognition Init
    initSpeechRecognition();
});

function updateBadge(hasKey) {
    if (hasKey) {
        elements.modeBadge.className = "badge online";
        elements.modeBadge.textContent = "Gemini Live AI";
    } else {
        elements.modeBadge.className = "badge offline";
        elements.modeBadge.textContent = "Offline Mode";
    }
}

/* ==========================================================================
   INTERVIEW SESSION STATE CONTROL
   ========================================================================== */

async function startSession() {
    state.candidateName = elements.candidateNameInput.value.trim();
    state.selectedRole = elements.roleSelect.value;
    state.selectedDifficulty = document.querySelector('input[name="difficulty"]:checked').value;
    state.apiKey = elements.apiKeyInput.value.trim();
    state.ttsEnabled = elements.prefTts.checked;
    
    // Save API key
    if (state.apiKey) {
        localStorage.setItem("elevate_gemini_key", state.apiKey);
    } else {
        localStorage.removeItem("elevate_gemini_key");
    }

    // Prepare variables
    state.currentQuestionIndex = 0;
    state.questions = [];
    state.answers = [];
    state.sessionTime = 0;
    
    // Switch Screen view
    switchView("interview-screen");
    
    // Render static meta info
    elements.displayCandidate.textContent = state.candidateName;
    elements.displayRole.textContent = state.selectedRole;
    elements.displayDifficulty.textContent = state.selectedDifficulty;
    elements.sessionTimer.textContent = "00:00";
    elements.questionProgress.textContent = `Q 1 / 5`;
    elements.candidateAnswer.value = "";
    
    // Start timer
    startTimer();
    
    // Load Question 1
    elements.interviewerQuestion.textContent = "Setting up interview details. Please wait...";
    
    try {
        if (state.apiKey) {
            const firstQuestion = await fetchGeminiQuestion(1);
            state.questions.push(firstQuestion);
        } else {
            // Load predefined offline question
            const offlineSet = OFFLINE_QUESTIONS[state.selectedRole][state.selectedDifficulty];
            state.questions = [...offlineSet];
        }
        
        presentCurrentQuestion();
    } catch (err) {
        showToast("Error starting API session. Reverting to Offline Mode.");
        updateBadge(false);
        state.apiKey = ""; // fall back
        const offlineSet = OFFLINE_QUESTIONS[state.selectedRole][state.selectedDifficulty];
        state.questions = [...offlineSet];
        presentCurrentQuestion();
    }
}

function startTimer() {
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
        state.sessionTime++;
        const mins = String(Math.floor(state.sessionTime / 60)).padStart(2, "0");
        const secs = String(state.sessionTime % 60).padStart(2, "0");
        elements.sessionTimer.textContent = `${mins}:${secs}`;
    }, 1000);
}

function stopTimer() {
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
    }
}

function presentCurrentQuestion() {
    const questionText = state.questions[state.currentQuestionIndex];
    elements.interviewerQuestion.textContent = questionText;
    elements.questionProgress.textContent = `Q ${state.currentQuestionIndex + 1} / 5`;
    elements.candidateAnswer.value = "";
    elements.candidateAnswer.focus();
    
    // Narrate Question if enabled
    if (state.ttsEnabled && !state.isTTSMuted) {
        speakQuestion(questionText);
    }
}

async function submitAnswer() {
    const answer = elements.candidateAnswer.value.trim();
    
    // Prompt warning if answer is empty
    if (!answer) {
        showToast("Please provide an answer or record your voice before submitting.");
        return;
    }
    
    // Stop speaking & recording just in case
    stopSpeaking();
    stopSpeechInput();
    
    state.answers.push(answer);
    
    // Move forward
    state.currentQuestionIndex++;
    
    if (state.currentQuestionIndex < 5) {
        // Prepare UI loaders
        elements.interviewerQuestion.textContent = "Analyzing answer and composing next question...";
        elements.candidateAnswer.value = "";
        
        try {
            if (state.apiKey) {
                const nextQ = await fetchGeminiQuestion(state.currentQuestionIndex + 1);
                state.questions.push(nextQ);
            }
            presentCurrentQuestion();
        } catch (err) {
            showToast("Failed to fetch next question. Reverting to offline questions.");
            // Offline safety fallback
            const offlineSet = OFFLINE_QUESTIONS[state.selectedRole][state.selectedDifficulty];
            state.questions[state.currentQuestionIndex] = offlineSet[state.currentQuestionIndex];
            presentCurrentQuestion();
        }
    } else {
        // Interview complete!
        finishInterview();
    }
}

function endSessionEarly() {
    if (confirm("Are you sure you want to end the mock interview session? You will receive grading for completed rounds.")) {
        stopSpeaking();
        stopSpeechInput();
        
        // Fill remaining questions and answers with placeholders
        while (state.answers.length < 5) {
            if (!state.questions[state.answers.length]) {
                const offlineSet = OFFLINE_QUESTIONS[state.selectedRole][state.selectedDifficulty];
                state.questions.push(offlineSet[state.answers.length]);
            }
            state.answers.push("No answer provided (candidate terminated session early).");
        }
        finishInterview();
    }
}

async function finishInterview() {
    stopTimer();
    switchView("feedback-screen");
    
    elements.overallFeedbackText.innerHTML = `
        <div class="processing-glow" style="text-align: center; padding: 40px 0;">
            <i class="fa-solid fa-gear fa-spin" style="font-size: 32px; color: var(--accent); margin-bottom: 16px;"></i>
            <p style="font-weight: 500;">Synthesizing placements metrics & processing overall performance metrics. This can take a few moments...</p>
        </div>
    `;
    
    // Reset Circle Values in UI
    updateScoreCircle("circle-technical", 0);
    updateScoreCircle("circle-communication", 0);
    updateScoreCircle("circle-problemsolving", 0);
    updateScoreCircle("circle-confidence", 0);
    
    try {
        let evaluationData = null;
        
        if (state.apiKey) {
            evaluationData = await fetchGeminiEvaluation();
        } else {
            evaluationData = generateOfflineMockEvaluation();
        }
        
        renderEvaluation(evaluationData);
    } catch (err) {
        showToast("Error generating professional review. Loading local mock summary report.");
        const fallbackEvaluation = generateOfflineMockEvaluation();
        renderEvaluation(fallbackEvaluation);
    }
}

/* ==========================================================================
   API FETCHERS (GEMINI Client-side direct connection)
   ========================================================================== */

async function callGeminiAPI(promptText) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${state.apiKey}`;
    
    const requestBody = {
        contents: [{
            parts: [{ text: promptText }]
        }]
    };
    
    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(requestBody)
    });
    
    if (!response.ok) {
        const errorDetails = await response.text();
        throw new Error(`API returned error status ${response.status}: ${errorDetails}`);
    }
    
    const data = await response.json();
    if (!data.candidates || data.candidates.length === 0) {
        throw new Error("No responses received from the AI model.");
    }
    
    return data.candidates[0].content.parts[0].text;
}

async function fetchGeminiQuestion(qNum) {
    let prompt = "";
    
    if (qNum === 1) {
        prompt = `Act as an expert technical placement interviewer for the role of ${state.selectedRole}.
Difficulty level is ${state.selectedDifficulty}.
Ask the first interview question. Keep it concise, professional, and clear.
Provide ONLY the question itself. Do not include any greeting or conversational filler.`;
    } else {
        // Build conversational history
        let historyStr = "";
        for (let i = 0; i < state.answers.length; i++) {
            historyStr += `Interviewer: ${state.questions[i]}\nCandidate: ${state.answers[i]}\n\n`;
        }
        
        prompt = `Act as an expert technical placement interviewer for the role of ${state.selectedRole} (${state.selectedDifficulty} level).
You have conducted the interview as follows:
${historyStr}
Please ask the next question (Question number ${qNum} out of 5).
Build upon their previous answers if relevant, or pivot to a new topic relevant to the job requirements.
Keep it concise and professional. Provide ONLY the question text itself. Do not add introductory filler like "Excellent work, now tell me..." or "For my next question..."`;
    }
    
    const resultText = await callGeminiAPI(prompt);
    return resultText.trim();
}

async function fetchGeminiEvaluation() {
    let historyStr = "";
    for (let i = 0; i < 5; i++) {
        historyStr += `Round ${i+1}:\nQuestion: ${state.questions[i]}\nAnswer: ${state.answers[i]}\n\n`;
    }
    
    const prompt = `Act as an elite corporate recruiter and hiring manager. This is a ${state.selectedDifficulty} level mock placement interview for the role of ${state.selectedRole}.
Evaluate the candidate named ${state.candidateName} based on the following conversation:
${historyStr}

Please evaluate the candidate across 4 key hiring areas:
1. Technical Competency (depth of knowledge, syntax, concepts correctness)
2. Communication (articulation, structure of answers, clarity)
3. Problem Solving (framework mindset, logical progression)
4. Confidence & Pace (speaking assertively, completeness of statements)

Determine an integer score (0 to 100) for each area.
Write an overall evaluation summary (Markdown-friendly paragraphs containing bullet points of strengths and weaknesses).
Also provide constructive feedback/model suggestions for each of the 5 questions.

You MUST format the output as a single, valid JSON object with the exact keys described below. Do not wrap the output in markdown code fence ticks (like \`\`\`json). The format:
{
  "technicalScore": number (0-100),
  "communicationScore": number (0-100),
  "problemSolvingScore": number (0-100),
  "confidenceScore": number (0-100),
  "overallFeedback": "Overall feedback text with paragraphs, strengths and weaknesses in markdown format",
  "review": [
    {
      "qNum": 1,
      "question": "question 1 text",
      "answer": "answer 1 text",
      "evaluation": "constructive advice/model solution"
    },
    ...
  ]
}`;
    
    const resultText = await callGeminiAPI(prompt);
    
    // Sanitize markdown fences if model generates them
    const cleanJson = resultText
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();
        
    return JSON.parse(cleanJson);
}

/* ==========================================================================
   OFFLINE SIMULATION SCORER
   ========================================================================== */

function generateOfflineMockEvaluation() {
    // Generate scores randomly centering around difficulty filters
    let baseScore = 65;
    if (state.selectedDifficulty === "Easy") baseScore = 75;
    if (state.selectedDifficulty === "Hard") baseScore = 55;
    
    // Add variations per category
    const technicalScore = Math.min(100, Math.max(20, baseScore + Math.floor(Math.random() * 20) - 5));
    const communicationScore = Math.min(100, Math.max(20, baseScore + Math.floor(Math.random() * 20) - 5));
    const problemSolvingScore = Math.min(100, Math.max(20, baseScore + Math.floor(Math.random() * 20) - 5));
    const confidenceScore = Math.min(100, Math.max(20, baseScore + Math.floor(Math.random() * 20) - 5));
    
    const overallFeedback = `<p><strong>Dear ${state.candidateName},</strong></p>
    <p>Thank you for completing the mock placement interview for the <strong>${state.selectedRole}</strong> position (Difficulty: <em>${state.selectedDifficulty}</em>). You completed all rounds under offline testing parameters.</p>
    
    <h4 style="margin-top: 15px; margin-bottom: 5px; color: var(--accent);">Key Strengths Identified</h4>
    <ul>
        <li><strong>Steady Coverage:</strong> You attempted all key concepts, presenting answers that follow logical flows.</li>
        <li><strong>Goal Alignment:</strong> Strong willingness to approach complex design queries and structured syntax requests.</li>
    </ul>

    <h4 style="margin-top: 15px; margin-bottom: 5px; color: var(--secondary);">Areas of Improvement</h4>
    <ul>
        <li><strong>Depth of Explanations:</strong> Provide concrete code snippets or structural architectures rather than high-level definitions.</li>
        <li><strong>Structural Flow:</strong> Use frameworks like STAR (Situation, Task, Action, Result) to format your communication systematically.</li>
    </ul>`;

    const review = state.questions.map((q, index) => {
        const ans = state.answers[index] || "No answer provided.";
        return {
            qNum: index + 1,
            question: q,
            answer: ans,
            evaluation: `Ensure you outline exact conceptual definitions and follow up with runtime specifications or algorithmic tradeoffs. Use relevant examples from project work.`
        };
    });

    return {
        technicalScore,
        communicationScore,
        problemSolvingScore,
        confidenceScore,
        overallFeedback,
        review
    };
}

/* ==========================================================================
   FEEDBACK SCREEN RENDERING
   ========================================================================== */

function renderEvaluation(data) {
    // Render Scores Text
    document.querySelector("#score-technical .score-percentage").textContent = `${data.technicalScore}%`;
    document.querySelector("#score-communication .score-percentage").textContent = `${data.communicationScore}%`;
    document.querySelector("#score-problemsolving .score-percentage").textContent = `${data.problemSolvingScore}%`;
    document.querySelector("#score-confidence .score-percentage").textContent = `${data.confidenceScore}%`;
    
    // Animate Progress Circles
    updateScoreCircle("circle-technical", data.technicalScore);
    updateScoreCircle("circle-communication", data.communicationScore);
    updateScoreCircle("circle-problemsolving", data.problemSolvingScore);
    updateScoreCircle("circle-confidence", data.confidenceScore);
    
    // Overall text
    // Convert markdown bullet syntax basic matches to HTML tags just in case
    let formattedFeedback = data.overallFeedback;
    if (!formattedFeedback.startsWith("<")) {
        // Quick MD-to-HTML conversion if plain markdown text is returned
        formattedFeedback = formattedFeedback
            .replace(/\n\n/g, "</p><p>")
            .replace(/\n\* /g, "</li><li>")
            .replace(/\n- /g, "</li><li>");
            
        if (formattedFeedback.includes("<li>")) {
            // wrap active items
            formattedFeedback = formattedFeedback.replace(/<li>/, "<ul><li>") + "</li></ul>";
        }
        formattedFeedback = `<p>${formattedFeedback}</p>`;
    }
    
    elements.overallFeedbackText.innerHTML = formattedFeedback;
    
    // Verdict Text adjustments
    const avgScore = Math.round((data.technicalScore + data.communicationScore + data.problemSolvingScore + data.confidenceScore) / 4);
    let verdict = "";
    if (avgScore >= 80) verdict = "Excellent session! You demonstrate solid placement readiness. Keep polishing advanced problems.";
    else if (avgScore >= 60) verdict = "Good effort. Core concepts are in place, but structural detail and communication need refinement.";
    else verdict = "More preparation is advised. Focus on key fundamental architectures and mock verbal pacing.";
    
    document.getElementById("feedback-verdict").textContent = verdict;
    
    // Q&A List render
    elements.reviewQaList.innerHTML = "";
    data.review.forEach(item => {
        const itemEl = document.createElement("div");
        itemEl.className = "qa-item";
        
        const isAnswerEmpty = !item.answer || item.answer.startsWith("No answer");
        
        itemEl.innerHTML = `
            <div class="qa-header">
                <div class="qa-title">
                    <span class="qa-q-num">Round ${item.qNum}</span>
                    <span>${truncateString(item.question, 60)}</span>
                </div>
                <i class="fa-solid fa-chevron-down qa-toggle-icon"></i>
            </div>
            <div class="qa-body">
                <div class="qa-block">
                    <span class="qa-block-title q-label">Question</span>
                    <p class="qa-block-text">${item.question}</p>
                </div>
                <div class="qa-block">
                    <span class="qa-block-title a-label">Your Response</span>
                    <p class="qa-block-text ${isAnswerEmpty ? 'empty-ans' : ''}">${item.answer}</p>
                </div>
                <div class="qa-block">
                    <span class="qa-block-title e-label">AI Analysis & Suggestions</span>
                    <p class="qa-block-text">${item.evaluation}</p>
                </div>
            </div>
        `;
        
        // Setup accordion toggle
        itemEl.querySelector(".qa-header").addEventListener("click", () => {
            itemEl.classList.toggle("open");
        });
        
        elements.reviewQaList.appendChild(itemEl);
    });
}

function updateScoreCircle(id, score) {
    const circle = document.getElementById(id);
    if (!circle) return;
    
    // Stroke dash offset calculation
    // Circumference is 314 (r=50)
    const offset = 314 - (314 * score) / 100;
    circle.style.strokeDashoffset = offset;
}

/* ==========================================================================
   WEB SPEECH SYSTEM (Speech to Text & Text to Speech)
   ========================================================================== */

// SPEECH RECOGNITION (STT)
function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        elements.micBtn.style.display = "none";
        console.warn("Speech Recognition API is not supported in this browser.");
        return;
    }
    
    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = "en-US";
    
    rec.onstart = () => {
        state.isListening = true;
        elements.listeningOverlay.classList.add("active");
        elements.micBtn.classList.add("active-mic");
        elements.micBtn.querySelector("i").className = "fa-solid fa-microphone-slash";
        elements.inputStatusText.textContent = "Listening to voice input... Click mic to stop.";
    };
    
    rec.onresult = (event) => {
        let finalTranscript = "";
        let interimTranscript = "";
        
        for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
                finalTranscript += event.results[i][0].transcript;
            } else {
                interimTranscript += event.results[i][0].transcript;
            }
        }
        
        // Append transcribed text
        if (finalTranscript) {
            elements.candidateAnswer.value += (elements.candidateAnswer.value ? " " : "") + finalTranscript;
        }
    };
    
    rec.onerror = (e) => {
        console.error("Speech Recognition Error:", e);
        if (e.error !== "no-speech") {
            showToast(`Speech Error: ${e.error}`);
            stopSpeechInput();
        }
    };
    
    rec.onend = () => {
        state.isListening = false;
        elements.listeningOverlay.classList.remove("active");
        elements.micBtn.classList.remove("active-mic");
        elements.micBtn.querySelector("i").className = "fa-solid fa-microphone";
        elements.inputStatusText.textContent = "Type your response or use voice dictation";
    };
    
    state.speechRecognition = rec;
}

function toggleSpeechInput() {
    if (!state.speechRecognition) {
        showToast("Speech recognition is not supported in your browser. Please type your response.");
        return;
    }
    
    if (state.isListening) {
        stopSpeechInput();
    } else {
        stopSpeaking(); // stop AI speech if candidate speaks
        try {
            state.speechRecognition.start();
        } catch (err) {
            console.error("Start error:", err);
        }
    }
}

function stopSpeechInput() {
    if (state.speechRecognition && state.isListening) {
        state.speechRecognition.stop();
    }
}

// SPEECH SYNTHESIS (TTS)
function speakQuestion(text) {
    if (!window.speechSynthesis) return;
    
    stopSpeaking(); // clear active voices
    
    // Remove emojis or special characters if any
    const cleanedText = text.replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]/g, "");
    
    const utterance = new SpeechSynthesisUtterance(cleanedText);
    utterance.lang = "en-US";
    
    // Choose appropriate voice if available (look for a natural-sounding English voice)
    const voices = window.speechSynthesis.getVoices();
    const premiumVoice = voices.find(v => v.lang.startsWith("en") && (v.name.includes("Google") || v.name.includes("Natural")));
    if (premiumVoice) {
        utterance.voice = premiumVoice;
    }
    
    utterance.rate = 1.05;
    
    utterance.onstart = () => {
        elements.waveform.classList.add("active");
        elements.ttsIndicator.style.display = "block";
    };
    
    utterance.onend = () => {
        elements.waveform.classList.remove("active");
        elements.ttsIndicator.style.display = "none";
    };
    
    utterance.onerror = () => {
        elements.waveform.classList.remove("active");
        elements.ttsIndicator.style.display = "none";
    };
    
    state.speechSynthesisUtterance = utterance;
    window.speechSynthesis.speak(utterance);
}

function stopSpeaking() {
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
    elements.waveform.classList.remove("active");
    elements.ttsIndicator.style.display = "none";
}

function toggleTTSMute() {
    state.isTTSMuted = !state.isTTSMuted;
    
    if (state.isTTSMuted) {
        stopSpeaking();
        elements.muteTtsBtn.classList.add("active-muted");
        elements.muteTtsBtn.querySelector("i").className = "fa-solid fa-volume-mute";
        showToast("AI Interviewer voice muted.");
    } else {
        elements.muteTtsBtn.classList.remove("active-muted");
        elements.muteTtsBtn.querySelector("i").className = "fa-solid fa-volume-xmark";
        showToast("AI Interviewer voice unmuted.");
        
        // Speak current question if in progress
        if (elements.interviewScreen.classList.contains("active")) {
            speakQuestion(state.questions[state.currentQuestionIndex]);
        }
    }
}

/* ==========================================================================
   UTILITY HELPER FUNCTIONS
   ========================================================================== */

function switchView(viewId) {
    elements.setupScreen.classList.remove("active");
    elements.interviewScreen.classList.remove("active");
    elements.feedbackScreen.classList.remove("active");
    
    document.getElementById(viewId).classList.add("active");
    
    // Scroll window back to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetToSetup() {
    switchView("setup-screen");
    stopSpeaking();
    stopSpeechInput();
    stopTimer();
}

function showToast(message) {
    elements.toastMsg.textContent = message;
    elements.toast.classList.add("show");
    
    setTimeout(() => {
        elements.toast.classList.remove("show");
    }, 4000);
}

function truncateString(str, num) {
    if (str.length <= num) return str;
    return str.slice(0, num) + "...";
}
