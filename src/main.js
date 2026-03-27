document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('startButton');
    const startContainer = document.getElementById('startContainer');
    const quizContainer = document.getElementById('quizContainer');
    const nextButton = document.getElementById('nextButton');
    const restartButton = document.getElementById('restartButton');

    startButton.addEventListener('click', () => {
        startContainer.classList.add('hidden');
        quizContainer.classList.remove('hidden');

        if (typeof startQuiz === "function") {
            startQuiz();
        }
    });

    nextButton.addEventListener('click', () => {
        proximaPergunta();
    });

    restartButton.addEventListener('click', () => {
        reiniciarQuiz();
    });
});