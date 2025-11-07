# Quiz Interactif sur la Programmation Android

## 📝 Description

Ce projet est un quiz interactif conçu pour tester les connaissances sur le développement d'applications Android. Il est construit avec des technologies web modernes et met l'accent sur une expérience utilisateur engageante et un design attrayant.

Le quiz est entièrement contenu dans trois fichiers (`index.html`, `script.js` et les styles sont gérés par Tailwind CSS via un CDN), ce qui le rend facile à déployer et à modifier.

## ✨ Fonctionnalités

- **Interface Élégante :** Design moderne et épuré avec prise en charge des modes clair et sombre.
- **Interactivité :** Feedback visuel immédiat pour les bonnes et les mauvaises réponses.
- **Explications Détaillées :** Chaque question est accompagnée d'une explication courte et d'une explication approfondie pour faciliter l'apprentissage.
- **Suivi du Score :** Calcul du score en temps réel et affichage des résultats à la fin du quiz.
- **Animations Attrayantes :** Transitions fluides, animations de boutons et effets de confettis pour les scores élevés.
- **Responsive Design :** L'interface s'adapte parfaitement aux ordinateurs de bureau, tablettes et appareils mobiles.
- **Facile à Personnaliser :** Le contenu du quiz (questions, réponses, etc.) est centralisé dans un seul fichier pour une modification aisée.

## 🚀 Comment Lancer le Quiz

Aucune installation n'est requise. Il vous suffit d'ouvrir le fichier `index.html` dans votre navigateur web préféré (Google Chrome, Firefox, Safari, etc.).

## 🔧 Comment Personnaliser le Quiz

La partie la plus importante pour vous ! Pour remplacer les questions d'exemple par le contenu de vos PDF, suivez ces étapes simples :

1.  **Ouvrez le fichier `script.js`** dans un éditeur de texte (comme VS Code, Sublime Text, ou même le Bloc-notes).

2.  **Trouvez la constante `quizData`** au début du fichier. C'est un tableau qui contient toutes les questions du quiz.

3.  **Modifiez ou ajoutez des questions** en respectant la structure suivante pour chaque question :

```javascript
{
    // La question qui sera affichée à l'utilisateur.
    question: "Votre question ici...",

    // Une liste de réponses possibles.
    answers: [
        // Ajoutez autant de réponses que vous le souhaitez.
        // Assurez-vous qu'une seule réponse a la valeur `correct: true`.
        { text: "Réponse incorrecte 1", correct: false },
        { text: "La bonne réponse", correct: true },
        { text: "Réponse incorrecte 2", correct: false },
        { text: "Réponse incorrecte 3", correct: false }
    ],

    // Une explication courte qui s'affiche juste après la réponse.
    shortExplanation: "Ceci est l'explication courte.",

    // Une explication plus détaillée pour approfondir le sujet.
    longExplanation: "Ceci est l'explication longue et détaillée. Vous pouvez développer les concepts ici pour aider l'utilisateur à mieux comprendre."
}
```

4.  **Pour ajouter une nouvelle question**, copiez-collez la structure ci-dessus à l'intérieur du tableau `quizData` (en n'oubliant pas d'ajouter une virgule `,` après l'accolade fermante `}` de la question précédente).

### Exemple avec deux questions :

```javascript
const quizData = [
    {
        question: "Ceci est ma première question.",
        answers: [
            { text: "Choix A", correct: false },
            { text: "Choix B", correct: true },
        ],
        shortExplanation: "Explication courte de la question 1.",
        longExplanation: "Explication longue de la question 1."
    }, // <-- N'oubliez pas la virgule !
    {
        question: "Ceci est ma deuxième question.",
        answers: [
            { text: "Choix X", correct: true },
            { text: "Choix Y", correct: false },
        ],
        shortExplanation: "Explication courte de la question 2.",
        longExplanation: "Explication longue de la question 2."
    }
];
```

5.  **Enregistrez le fichier `script.js`** et actualisez la page `index.html` dans votre navigateur pour voir vos modifications. C'est tout !

## 📂 Structure des Fichiers

-   `index.html`: Contient la structure HTML de la page du quiz.
-   `script.js`: Gère toute la logique du quiz, y compris l'affichage des questions, le calcul du score et la gestion des événements. **C'est le seul fichier que vous devez modifier.**

Les styles sont gérés par **Tailwind CSS**, qui est inclus via un lien CDN dans `index.html`, donc vous n'avez pas besoin de gérer de fichiers CSS.
