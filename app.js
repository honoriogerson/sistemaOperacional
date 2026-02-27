// DOM Elements
const homeScreen = document.getElementById('home-screen');
const tutorialScreen = document.getElementById('tutorial-screen');
const quizScreen = document.getElementById('quiz-screen');
const tutorialList = document.getElementById('tutorial-list');

// Tutorial Elements
const btnBackHome = document.getElementById('btn-back-home');
const progressBar = document.getElementById('progress-bar');
const cardIndicator = document.getElementById('card-indicator');
const flashcard = document.getElementById('flashcard');
const cardTitle = document.getElementById('card-title');
const cardContent = document.getElementById('card-content');
const cardTips = document.getElementById('card-tips');
const tipText = document.getElementById('tip-text');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnRestart = document.getElementById('btn-restart');

// Quiz Elements
const quizContainer = document.getElementById('quiz-container');
const quizResult = document.getElementById('quiz-result');
const scoreText = document.getElementById('score-text');
const btnRedoQuiz = document.getElementById('btn-redo-quiz');
const btnHomeFinal = document.getElementById('btn-home-final');

// State
let currentTutorial = null;
let currentCardIndex = 0;
let quizScore = 0;

// Initialization
function init() {
    renderTutorialList();
    addEventListeners();
}

function renderTutorialList() {
    tutorialList.innerHTML = '';
    tutorials.forEach(tutorial => {
        const card = document.createElement('div');
        card.classList.add('tutorial-card');
        card.innerHTML = `
            <h3>${tutorial.title}</h3>
            <p>${tutorial.subtitle}</p>
        `;
        card.addEventListener('click', () => startTutorial(tutorial));
        tutorialList.appendChild(card);
    });
}

function addEventListeners() {
    btnBackHome.addEventListener('click', showHome);
    btnHomeFinal.addEventListener('click', showHome);
    btnRestart.addEventListener('click', () => startTutorial(currentTutorial));
    btnRedoQuiz.addEventListener('click', startQuiz);

    btnNext.addEventListener('click', nextCard);
    btnPrev.addEventListener('click', prevCard);

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (!tutorialScreen.classList.contains('hidden')) {
            if (e.key === 'ArrowRight') nextCard();
            if (e.key === 'ArrowLeft') prevCard();
        }
    });
}

// Navigation Functions
function showScreen(screen) {
    [homeScreen, tutorialScreen, quizScreen].forEach(s => s.classList.add('hidden'));
    [homeScreen, tutorialScreen, quizScreen].forEach(s => s.classList.remove('active'));

    screen.classList.remove('hidden');
    screen.classList.add('active');
}

function showHome() {
    currentTutorial = null;
    showScreen(homeScreen);
}

// Tutorial Logic
function startTutorial(tutorial) {
    currentTutorial = tutorial;
    currentCardIndex = 0;
    showScreen(tutorialScreen);
    updateCard();
}

function updateCard() {
    if (!currentTutorial) return;

    const card = currentTutorial.cards[currentCardIndex];
    const totalCards = currentTutorial.cards.length;

    // Update Content with Animation Reset
    flashcard.classList.remove('slide-in-right', 'slide-in-left');
    void flashcard.offsetWidth; // Trigger reflow
    // We add the animation class in nextCard/prevCard or default here?
    // Let's just set content for now.

    cardTitle.textContent = card.title;
    cardContent.innerHTML = card.content;

    // Tips
    if (card.tips && card.tips.length > 0) {
        cardTips.classList.remove('hidden');
        tipText.innerHTML = card.tips.join('<br>');
    } else {
        cardTips.classList.add('hidden');
    }

    // Progress
    const progress = ((currentCardIndex + 1) / totalCards) * 100;
    progressBar.style.width = `${progress}%`;
    cardIndicator.textContent = `Card ${currentCardIndex + 1} de ${totalCards}`;

    // Buttons
    btnPrev.disabled = currentCardIndex === 0;
    btnNext.textContent = currentCardIndex === totalCards - 1 ? 'Iniciar Quiz' : 'Próximo';
}

function nextCard() {
    if (!currentTutorial) return;

    if (currentCardIndex < currentTutorial.cards.length - 1) {
        currentCardIndex++;
        flashcard.classList.add('slide-in-right');
        updateCard();
    } else {
        startQuiz();
    }
}

function prevCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        flashcard.classList.add('slide-in-left');
        updateCard();
    }
}

// Quiz Logic
function startQuiz() {
    showScreen(quizScreen);
    quizScore = 0;
    quizResult.classList.add('hidden');
    renderQuiz();
}

function renderQuiz() {
    quizContainer.innerHTML = '';

    currentTutorial.quiz.forEach((q, index) => {
        const qEl = document.createElement('div');
        qEl.classList.add('quiz-question');

        // Header
        const h4 = document.createElement('h4');
        h4.textContent = `${index + 1}. ${q.question}`;
        qEl.appendChild(h4);

        // Options Container
        const optionsDiv = document.createElement('div');
        optionsDiv.classList.add('options-container');

        q.options.forEach((opt, optIndex) => {
            const btn = document.createElement('button');
            btn.classList.add('option-btn');
            btn.textContent = opt;
            btn.onclick = () => handleAnswer(btn, optIndex, q, qEl);
            optionsDiv.appendChild(btn);
        });

        qEl.appendChild(optionsDiv);

        // Explanation (Hidden initially)
        const explDiv = document.createElement('div');
        explDiv.classList.add('explanation');
        explDiv.textContent = q.explanation;
        qEl.appendChild(explDiv);

        quizContainer.appendChild(qEl);
    });
}

function handleAnswer(selectedBtn, selectedIndex, questionObj, questionEl) {
    // Disable all buttons in this question
    const buttons = questionEl.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.disabled = true);

    const isCorrect = selectedIndex === questionObj.answerIndex;

    if (isCorrect) {
        selectedBtn.classList.add('correct');
        quizScore++;
    } else {
        selectedBtn.classList.add('incorrect');
        // Highlight correct answer
        buttons[questionObj.answerIndex].classList.add('correct');
    }

    // Show explanation
    const expl = questionEl.querySelector('.explanation');
    if (expl) expl.classList.add('visible');

    checkQuizCompletion();
}

function checkQuizCompletion() {
    // Check if all questions have been answered
    const totalQuestions = currentTutorial.quiz.length;
    const answeredCount = quizContainer.querySelectorAll('.option-btn:disabled').length / 4; // Assuming 4 options per question

    // Actually, a safer way is to count disabled groups or similar. 
    // Let's just track answered questions via state if needed, or count how many question blocks have a disabled button.
    const questions = quizContainer.querySelectorAll('.quiz-question');
    let answered = 0;
    questions.forEach(q => {
        if (q.querySelector('button[disabled]')) answered++;
    });

    if (answered === totalQuestions) {
        showResult();
    }
}

function showResult() {
    quizResult.classList.remove('hidden');
    scoreText.textContent = `Você acertou ${quizScore} de ${currentTutorial.quiz.length}`;

    // Scroll to result
    setTimeout(() => {
        quizResult.scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

// Start
init();
