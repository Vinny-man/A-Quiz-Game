// DOM Element
const startScreen = document.getElementById("start-screen")
const quizScreen = document.getElementById("quiz-screen")
const resultsScreen = document.getElementById("results-screen")
const startButton = document.getElementById("start-btn")
const questionText = document.getElementById("question-text")
const answersContainer = document.getElementById("answers-container")
const currentQuestionSpan = document.getElementById("current-question")
const totalQuestionSpan = document.getElementById("total-question")
const scoreSpan = document.getElementById("score")
const finalScoreSpan = document.getElementById("final-score")
const maxScoreSpan = document.getElementById("max-score")
const resultMessage = document.getElementById("result-message")
const restartButton = document.getElementById("restart-btn")
const progressBar = document.getElementById("progress")

// Quiz questions
const quizQuestions = [
  {
    question: "What is the capital of South Africa?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Pretoria", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet has good weather",
    answers: [
      { text: "Venus", correct: false },
      { text: "Earth", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "Which country has the best military?",
    answers: [
      { text: "Egypt", correct: false },
      { text: "Brazil", correct: false },
      { text: "USA", correct: true },
      { text: "France", correct: false },
    ],
  },
];

//QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz(){
    console.log(Array.from(answersContainer.children).forEach
        ((el) => console.log(el)));
    //reset vars
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active")

    showQuestion()
}

function showQuestion() {
    //reset state
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent =(currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question;

    //todo: explain this in a second
    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach( answer => {
        const button = document.createElement("button")
        button.textContent = answer.text;
        button.classList.add("answer-btn")

        //what is a dataset? It's a property of the button element that allows you to store custom data 
        button.dataset.correct = answer.correct

        button.addEventListener("click", selectAnswer)

        answersContainer.appendChild(button)
    });

}

function selectAnswer(event) {
    if(answersDisabled) return

    answersDisabled = true

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true"

    Array.from(answersContainer.children).forEach((button) =>{
        if(button.dataset.correct === "true") {
            button.classList.add("correct");
        }else if(button === selectedButton){
            button.classList.add("incorrect");
        }
    });

    if(isCorrect){
        score++;
        scoreSpan.textContent = score
    }


    setTimeout(() => {
        currentQuestionIndex++;

        //check if there are more questions or if the quiz is over
        if(currentQuestionIndex < quizQuestions.length){
            showQuestion()
        }else{
            showResults()
        }
    }, 1000)
}

function showResults() {
    quizScreen.classList.remove("active")
    resultsScreen.classList.add("active")

    finalScoreSpan.textContent = score;

    const percentage = (score/quizQuestions.length) * 100

    if(percentage === 100) {
        resultMessage.textContent = "Perfect! You're a genius!";
    }else if(percentage >= 80){
        resultMessage.textContent = "Great job! You know your stuff!";
    }else if(percentage >= 60){
        resultMessage.textContent = "Good effort! Keep learning!";
    }else if(percentage >= 40){
        resultMessage.textContent = "Not bad! Try again to improve!";
    }else {
        resultMessage.textContent = "Keep studying! You'll get better!";
    }
}

function restartQuiz(){
    resultsScreen.classList.remove("active");

    startQuiz();
}

