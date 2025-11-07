// Attend que le contenu du DOM soit entièrement chargé avant d'exécuter le script
document.addEventListener('DOMContentLoaded', () => {
    // Données du quiz - un tableau d'objets, où chaque objet représente une question
    const quizData = [
        {
            question: "Android a été officiellement lancé en :",
            answers: [
                { text: "2005", correct: false },
                { text: "2007", correct: false },
                { text: "2008", correct: true },
                { text: "2009", correct: false }
            ],
            shortExplanation: "La première version commerciale d'Android (1.0) a été lancée en septembre 2008.",
            longExplanation: "Bien que Google ait racheté Android Inc. en 2005 et que l'Open Handset Alliance ait été annoncée en 2007, la première version commerciale et publique du système d'exploitation, Android 1.0, a été lancée avec le téléphone HTC Dream en septembre 2008."
        },
        {
            question: "Parmi les affirmations suivantes sur les vues de projet dans Android Studio, laquelle est la plus juste ?",
            answers: [
                { text: "La Vue Projet présente une organisation logique des fichiers.", correct: false },
                { text: "La Vue Android présente une organisation logique des fichiers.", correct: true },
                { text: "La Vue Projet présente l'organisation réelle des fichiers sur le disque.", correct: false },
                { text: "La Vue Android présente l'organisation réelle des fichiers sur le disque.", correct: false }
            ],
            shortExplanation: "La vue 'Android' est la vue par défaut qui simplifie la navigation en groupant les fichiers par fonction.",
            longExplanation: "Android Studio propose plusieurs vues de projet. La vue 'Android' offre une organisation logique qui regroupe les fichiers par type (manifests, java, res) pour faciliter le développement. La vue 'Projet', quant à elle, montre l'organisation réelle et complète des fichiers sur le disque. Bien que plusieurs affirmations soient partiellement vraies, la vue Android est spécifiquement conçue pour cette organisation logique."
        },
        {
            question: "Le répertoire 'res' contient :",
            answers: [
                { text: "Le code source compilé + les ressources", correct: false },
                { text: "Uniquement les ressources", correct: true },
                { text: "Uniquement le code source compilé", correct: false },
                { text: "Le code source compilé + les ressources + le fichier manifeste", correct: false }
            ],
            shortExplanation: "Le dossier `res` contient toutes les ressources non liées au code, comme les images, les mises en page et les chaînes de texte.",
            longExplanation: "Le répertoire `res` (pour 'resources') est un dossier crucial dans un projet Android. Il contient tous les éléments qui ne sont pas du code source : les mises en page XML (`layout`), les images et icônes (`drawable`), les chaînes de texte (`values/strings.xml`), les styles (`values/styles.xml`), etc. Le code source se trouve dans le dossier `java` et le manifeste dans le fichier `AndroidManifest.xml` à la racine du module."
        }
    ];

    // Références aux éléments du DOM
    const startScreen = document.getElementById('start-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultScreen = document.getElementById('result-screen');

    const startBtn = document.getElementById('start-btn');
    const nextBtn = document.getElementById('next-btn');
    const restartBtn = document.getElementById('restart-btn');

    const questionText = document.getElementById('question-text');
    const answerButtons = document.getElementById('answer-buttons');
    const explanationDiv = document.getElementById('explanation');
    const shortExplanationText = document.getElementById('short-explanation');
    const longExplanationText = document.getElementById('long-explanation');

    const progressBar = document.getElementById('progress');
    const scoreText = document.getElementById('score-text');
    const resultMessage = document.getElementById('result-message');
    const confettiCanvas = document.getElementById('confetti-canvas');


    // Variables d'état du quiz
    let currentQuestionIndex = 0;
    let score = 0;
    let myConfetti;

    // Ajout des écouteurs d'événements
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            showQuestion();
        } else {
            showResults();
        }
    });
    restartBtn.addEventListener('click', () => {
        resultScreen.classList.add('fade-out');
        setTimeout(() => {
            resultScreen.classList.add('hidden');
            resultScreen.classList.remove('fade-out');
            startScreen.classList.remove('hidden');
            startScreen.classList.add('fade-in');
        }, 500);
    });

    /**
     * Commence le quiz, réinitialise l'état et affiche la première question.
     */
    function startQuiz() {
        startScreen.classList.add('fade-out');
        setTimeout(() => {
            startScreen.classList.add('hidden');
            startScreen.classList.remove('fade-out');
            quizScreen.classList.remove('hidden');
            quizScreen.classList.add('fade-in');
        }, 500);

        currentQuestionIndex = 0;
        score = 0;
        nextBtn.classList.add('hidden');
        showQuestion();
    }

    /**
     * Affiche la question actuelle et ses options de réponse.
     */
    function showQuestion() {
        resetState();
        const currentQuestion = quizData[currentQuestionIndex];
        questionText.innerText = currentQuestion.question;

        currentQuestion.answers.forEach(answer => {
            const button = document.createElement('button');
            button.innerText = answer.text;
            button.classList.add('bg-gray-200', 'dark:bg-gray-700', 'hover:bg-blue-400', 'dark:hover:bg-blue-600', 'text-gray-800', 'dark:text-gray-200', 'font-semibold', 'py-2', 'px-4', 'rounded-lg', 'transition', 'duration-300', 'transform', 'hover:scale-105');
            if (answer.correct) {
                button.dataset.correct = answer.correct;
            }
            button.addEventListener('click', selectAnswer);
            answerButtons.appendChild(button);
        });

        updateProgressBar();
    }

    /**
     * Gère la sélection d'une réponse par l'utilisateur.
     * @param {Event} e - L'événement de clic.
     */
    function selectAnswer(e) {
        const selectedBtn = e.target;
        const isCorrect = selectedBtn.dataset.correct === 'true';

        if (isCorrect) {
            score++;
            selectedBtn.classList.add('bg-green-500', 'hover:bg-green-600', 'text-white');
            selectedBtn.classList.remove('bg-gray-200', 'dark:bg-gray-700');
        } else {
            selectedBtn.classList.add('bg-red-500', 'hover:bg-red-600', 'text-white');
            selectedBtn.classList.remove('bg-gray-200', 'dark:bg-gray-700');
        }

        // Affiche la bonne réponse
        Array.from(answerButtons.children).forEach(button => {
            if (button.dataset.correct === 'true' && !isCorrect) {
                button.classList.add('bg-green-500', 'text-white');
                button.classList.remove('bg-gray-200', 'dark:bg-gray-700');
            }
            button.disabled = true; // Désactive tous les boutons
        });

        // Affiche l'explication
        const currentQuestion = quizData[currentQuestionIndex];
        shortExplanationText.innerText = currentQuestion.shortExplanation;
        longExplanationText.innerText = currentQuestion.longExplanation;
        explanationDiv.classList.remove('hidden');
        explanationDiv.classList.add('fade-in');

        // Affiche le bouton "Suivant"
        nextBtn.classList.remove('hidden');
        nextBtn.classList.add('slide-in');
    }

    /**
     * Affiche l'écran des résultats finaux.
     */
    function showResults() {
        quizScreen.classList.add('fade-out');
        setTimeout(() => {
            quizScreen.classList.add('hidden');
            quizScreen.classList.remove('fade-out');
            resultScreen.classList.remove('hidden');
            resultScreen.classList.add('fade-in');
        }, 500);


        const scorePercentage = Math.round((score / quizData.length) * 100);
        scoreText.innerText = `Votre score : ${score} / ${quizData.length} (${scorePercentage}%)`;

        let message = '';
        let emojis = '';
        if (scorePercentage === 100) {
            message = "Félicitations ! Vous êtes un expert Android !";
            emojis = '🎉🏆🚀';
            triggerConfetti();
        } else if (scorePercentage >= 75) {
            message = "Excellent travail ! Vous maîtrisez bien le sujet.";
            emojis = '👍😄';
            triggerConfetti();
        } else if (scorePercentage >= 50) {
            message = "Pas mal ! Continuez à apprendre.";
            emojis = '🙂';
        } else {
            message = "Ne vous découragez pas. Révisez un peu plus et réessayez !";
            emojis = '🤔';
        }
        resultMessage.innerHTML = `${message} <span class="text-2xl">${emojis}</span>`;
    }

    /**
     * Réinitialise l'état de la question (efface les anciens boutons de réponse, cache les explications).
     */
    function resetState() {
        while (answerButtons.firstChild) {
            answerButtons.removeChild(answerButtons.firstChild);
        }
        explanationDiv.classList.add('hidden');
        explanationDiv.classList.remove('fade-in');
        nextBtn.classList.add('hidden');
        nextBtn.classList.remove('slide-in');
    }

    /**
     * Met à jour la barre de progression.
     */
    function updateProgressBar() {
        const progressPercentage = ((currentQuestionIndex) / quizData.length) * 100;
        progressBar.style.width = `${progressPercentage}%`;
    }

    /**
      * Déclenche une animation de confettis.
      */
    function triggerConfetti() {
        if (!myConfetti) {
            myConfetti = confetti.create(confettiCanvas, {
                resize: true,
                useWorker: true
            });
        }
        myConfetti({
            particleCount: 150,
            spread: 90,
            origin: { y: 0.6 }
        });
    }
});
