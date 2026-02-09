document.addEventListener('DOMContentLoaded', () => {
    /* DOM Elements */
    const startScreen = document.getElementById('start-screen');
    const questionScreen = document.getElementById('question-screen');
    const loadingScreen = document.getElementById('loading-screen');
    const resultScreen = document.getElementById('result-screen');

    const startBtn = document.getElementById('start-btn');
    const retryBtn = document.getElementById('retry-btn');

    const questionText = document.getElementById('question-text');
    const answersContainer = document.getElementById('answers-container');

    const resultTitle = document.getElementById('result-title');
    const resultDescription = document.getElementById('result-description');
    const resultImage = document.getElementById('result-image');

    /* State */
    let currentQuestionId = 1;

    /* Event Listeners */
    startBtn.addEventListener('click', startGame);
    retryBtn.addEventListener('click', resetGame);

    /* Functions */

    function startGame() {
        showScreen(questionScreen);
        loadQuestion(1);
    }

    function resetGame() {
        currentQuestionId = 1;
        showScreen(startScreen);
    }

    function loadQuestion(id) {
        const question = questions.find(q => q.id === id);
        if (!question) {
            console.error("Question not found:", id);
            return;
        }

        // Update text with fade effect
        questionText.style.opacity = 0;
        setTimeout(() => {
            questionText.textContent = question.text;
            questionText.style.opacity = 1;
        }, 300);

        // Clear previous answers
        answersContainer.innerHTML = '';

        // Create answer buttons
        question.answers.forEach(answer => {
            const btn = document.createElement('button');
            btn.className = 'answer-btn';
            btn.textContent = answer.text;
            btn.addEventListener('click', () => handleAnswer(answer));
            answersContainer.appendChild(btn);
        });
    }

    function handleAnswer(answer) {
        if (answer.next) {
            // Next question
            loadQuestion(answer.next);
        } else if (answer.result) {
            // Show result
            showLoadingAndResult(answer.result);
        }
    }

    function showLoadingAndResult(resultId) {
        showScreen(loadingScreen);

        // Simulate thinking time
        setTimeout(() => {
            showResult(resultId);
        }, 2000);
    }

    function showResult(resultId) {
        const result = results[resultId];
        if (!result) {
            console.error("Result not found:", resultId);
            return;
        }

        resultTitle.textContent = result.title;
        resultDescription.textContent = result.description;
        resultImage.textContent = result.image; // Emoji or image URL

        showScreen(resultScreen);
    }

    function showScreen(screen) {
        // Hide all screens
        [startScreen, questionScreen, loadingScreen, resultScreen].forEach(s => {
            s.classList.remove('active');
            s.classList.add('hidden');
        });

        // Show target screen
        setTimeout(() => {
            screen.classList.remove('hidden');
            // Trigger reflow to enable transition
            void screen.offsetWidth;
            screen.classList.add('active');
        }, 300); // Wait for fade out
    }
});
