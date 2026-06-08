//DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const questionText = document.getElementById("question-text");
const currentQuestion = document.getElementById("current-question");
const totalQuestions = document.getElementById("total-questions");
const scoreDisplay = document.getElementById("score");
const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const answersContainer = document.getElementById("answers-container");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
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
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestions.textContent = quizQuestions.length;

// EVENT LISTENERS
startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz);

// FUNCTIONS
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreDisplay.textContent = score;
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
}

function showQuestion() {
  answersDisabled = false;
  const currentQuestionData = quizQuestions[currentQuestionIndex];
  questionText.textContent = currentQuestionData.question;
  currentQuestion.textContent = currentQuestionIndex + 1;
  totalQuestions.textContent = quizQuestions.length;
  progressBar.style.width = `${(currentQuestionIndex / quizQuestions.length) * 100}%`;
  answersContainer.innerHTML = "";
  currentQuestionData.answers.forEach((answer, index) => {
    const answerBtn = document.createElement("button");
    answerBtn.textContent = answer.text;
    answerBtn.classList.add("answer-btn");
    // dataset is used to store custom data on an element, in this case we store whether the answer is correct or not
    answerBtn.dataset.correct = answer.correct;
    answerBtn.addEventListener("click", selectAnswer);
    answersContainer.appendChild(answerBtn);
  });
}

function selectAnswer(e) {
  if (answersDisabled) return;
  answersDisabled = true;
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  // Array.from converts the NodeList returned by children into an actual array so we can use forEach on it
  Array.from(answersContainer.children).forEach((btn) => {
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct");
    } else if (btn === selectedBtn) {
      btn.classList.add("incorrect");
    }
  });
  if (isCorrect) {
    score++;
    scoreDisplay.textContent = score;
  }
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  finalScore.textContent = `Your Score: ${score} / ${quizQuestions.length}`;
  const percentage = (score / quizQuestions.length) * 100;
  if (percentage == 100) {
    resultMessage.textContent = "Perfect score! You're a genius!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else {
    resultMessage.textContent = "Keep studying! You'll do better next time!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
}
