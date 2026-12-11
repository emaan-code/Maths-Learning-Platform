const questionSets = {
  arithmetic: [
    {
      question: "What is 18 + 27?",
      options: ["35", "45", "46", "55"],
      answer: 1,
      explanation: "Add the tens and ones: 18 + 20 = 38, then 38 + 7 = 45."
    },
    {
      question: "What is 7 × 8?",
      options: ["48", "54", "56", "64"],
      answer: 2,
      explanation: "Seven groups of eight make 56. You can also remember this from the 7 times table."
    },
    {
      question: "What is 72 ÷ 9?",
      options: ["7", "8", "9", "11"],
      answer: 1,
      explanation: "Since 9 × 8 = 72, dividing 72 by 9 gives 8."
    },
    {
      question: "What is three-quarters of 20?",
      options: ["10", "12", "15", "18"],
      answer: 2,
      explanation: "First divide 20 by 4 to get 5. Then multiply 5 by 3, which gives 15."
    },
    {
      question: "A notebook costs 120 rupees. It has a 25% discount. What is the sale price?",
      options: ["Rs. 80", "Rs. 90", "Rs. 95", "Rs. 100"],
      answer: 1,
      explanation: "25% of 120 is 30. Subtract the discount from the original price: 120 − 30 = 90 rupees."
    }
  ],
  algebra: [
    {
      question: "Solve for x: x + 7 = 19",
      options: ["10", "11", "12", "13"],
      answer: 2,
      explanation: "Subtract 7 from both sides: x = 19 − 7, so x = 12."
    },
    {
      question: "If 3x = 27, what is x?",
      options: ["6", "8", "9", "12"],
      answer: 2,
      explanation: "Divide both sides by 3: x = 27 ÷ 3 = 9."
    },
    {
      question: "Solve: 2x + 5 = 17",
      options: ["5", "6", "7", "8"],
      answer: 1,
      explanation: "Subtract 5 from both sides to get 2x = 12. Divide by 2, so x = 6."
    },
    {
      question: "If x ÷ 4 = 3, what is x?",
      options: ["7", "9", "12", "16"],
      answer: 2,
      explanation: "Multiply both sides by 4: x = 3 × 4 = 12."
    },
    {
      question: "If y = 2x + 1 and x = 4, what is y?",
      options: ["7", "8", "9", "10"],
      answer: 2,
      explanation: "Replace x with 4: y = 2(4) + 1 = 8 + 1 = 9."
    }
  ],
  geometry: [
    {
      question: "What is the sum of the interior angles of a triangle?",
      options: ["90°", "180°", "270°", "360°"],
      answer: 1,
      explanation: "The three interior angles of every triangle add up to 180 degrees."
    },
    {
      question: "What is the measure of a right angle?",
      options: ["45°", "60°", "90°", "180°"],
      answer: 2,
      explanation: "A right angle measures exactly 90 degrees."
    },
    {
      question: "A square has sides of 6 cm. What is its perimeter?",
      options: ["12 cm", "18 cm", "24 cm", "36 cm"],
      answer: 2,
      explanation: "A square has four equal sides. Its perimeter is 4 × 6 = 24 cm."
    },
    {
      question: "A rectangle is 8 cm long and 3 cm wide. What is its area?",
      options: ["11 cm²", "22 cm²", "24 cm²", "48 cm²"],
      answer: 2,
      explanation: "Area of a rectangle = length × width. So 8 × 3 = 24 cm²."
    },
    {
      question: "A circle has a diameter of 10 cm. What is its radius?",
      options: ["2 cm", "5 cm", "10 cm", "20 cm"],
      answer: 1,
      explanation: "The radius is half the diameter. Divide 10 by 2 to get 5 cm."
    }
  ]
};

const topicButtons = document.querySelectorAll(".topic-button");
const quizContent = document.querySelector("#quiz-content");
const answeredCount = document.querySelector("#answered-count");
const correctCount = document.querySelector("#correct-count");
const accuracyCount = document.querySelector("#accuracy-count");
const sessionLabel = document.querySelector("#session-label");
const progressFill = document.querySelector("#progress-fill");
const progressPercent = document.querySelector("#progress-percent");
const progressText = document.querySelector("#progress-text");
const progressBar = document.querySelector("#progress-bar");

let currentTopic = "arithmetic";
let currentQuestionIndex = 0;
let score = 0;
let answered = 0;
let hasAnswered = false;

function startTopic(topic) {
  currentTopic = topic;
  currentQuestionIndex = 0;
  score = 0;
  answered = 0;
  hasAnswered = false;

  topicButtons.forEach(button => {
    const isActive = button.dataset.topic === topic;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", isActive);
  });

  updateProgress();
  showQuestion();
}

function showQuestion() {
  const questions = questionSets[currentTopic];
  const question = questions[currentQuestionIndex];

  quizContent.innerHTML = `
    <div class="quiz-topline">
      <span class="question-topic">${currentTopic}</span>
      <span class="question-count">Question ${currentQuestionIndex + 1} of ${questions.length}</span>
    </div>
    <h3 class="question-text">${question.question}</h3>
    <div class="answer-options" id="answer-options" role="group" aria-label="Answer choices"></div>
    <div class="feedback-box" id="feedback-box" hidden aria-live="polite">
      <p class="feedback-title" id="feedback-title"></p>
      <p class="feedback-explanation" id="feedback-explanation"></p>
    </div>
    <div class="quiz-actions">
      <button class="button button-primary" id="next-button" type="button" disabled>Choose an answer</button>
      <button class="button button-secondary" id="restart-button" type="button">Restart topic</button>
    </div>
  `;

  const answerOptions = document.querySelector("#answer-options");

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(index));
    answerOptions.appendChild(button);
  });

  document.querySelector("#next-button").addEventListener("click", nextQuestion);
  document.querySelector("#restart-button").addEventListener("click", () => startTopic(currentTopic));
  hasAnswered = false;
}

function checkAnswer(selectedIndex) {
  if (hasAnswered) {
    return;
  }

  hasAnswered = true;
  const question = questionSets[currentTopic][currentQuestionIndex];
  const answerButtons = document.querySelectorAll(".answer-option");
  const isCorrect = selectedIndex === question.answer;

  answerButtons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && !isCorrect) {
      button.classList.add("incorrect");
    }
  });

  answered += 1;

  if (isCorrect) {
    score += 1;
  }

  const feedbackBox = document.querySelector("#feedback-box");
  const feedbackTitle = document.querySelector("#feedback-title");
  const feedbackExplanation = document.querySelector("#feedback-explanation");
  const nextButton = document.querySelector("#next-button");

  feedbackBox.hidden = false;
  feedbackBox.classList.add(isCorrect ? "is-correct" : "is-incorrect");
  feedbackTitle.textContent = isCorrect ? "That's correct!" : "Not quite. Here's how to solve it:";
  feedbackExplanation.textContent = question.explanation;
  nextButton.disabled = false;
  nextButton.textContent = currentQuestionIndex === questionSets[currentTopic].length - 1 ? "View results" : "Next question";

  updateProgress();
}

function nextQuestion() {
  if (!hasAnswered) {
    return;
  }

  if (currentQuestionIndex < questionSets[currentTopic].length - 1) {
    currentQuestionIndex += 1;
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  const total = questionSets[currentTopic].length;
  const percentage = Math.round((score / total) * 100);
  let message = "Every question you try gives you another chance to learn. Review the explanations and give it another go.";

  if (percentage === 100) {
    message = "Excellent work. You answered every question correctly. Keep practising to make the ideas stick.";
  } else if (percentage >= 60) {
    message = "Good effort. You have a solid start on this topic. Review any questions you missed and try again.";
  }

  quizContent.innerHTML = `
    <div class="results-view">
      <div class="results-icon">✓</div>
      <p class="eyebrow">Topic completed</p>
      <h3>Well done for practising.</h3>
      <div class="results-score">${score}<span> / ${total}</span></div>
      <p class="results-message">${message}</p>
      <div class="results-actions">
        <button class="button button-primary" id="retry-button" type="button">Practise this topic again</button>
        <button class="button button-secondary" id="choose-topic-button" type="button">Choose another topic</button>
      </div>
    </div>
  `;

  sessionLabel.textContent = "Completed";
  progressText.textContent = `${total} of ${total} questions answered`;
  progressFill.style.width = "100%";
  progressPercent.textContent = "100%";
  progressBar.setAttribute("aria-valuenow", "100");

  document.querySelector("#retry-button").addEventListener("click", () => startTopic(currentTopic));
  document.querySelector("#choose-topic-button").addEventListener("click", () => {
    document.querySelector(".topic-grid").scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

function updateProgress() {
  const total = questionSets[currentTopic].length;
  const percentage = Math.round((answered / total) * 100);
  const accuracy = answered === 0 ? "—" : `${Math.round((score / answered) * 100)}%`;

  answeredCount.textContent = answered;
  correctCount.textContent = score;
  accuracyCount.textContent = accuracy;
  sessionLabel.textContent = answered === 0 ? "Not started" : "In progress";
  progressFill.style.width = `${percentage}%`;
  progressPercent.textContent = `${percentage}%`;
  progressText.textContent = `${answered} of ${total} questions answered`;
  progressBar.setAttribute("aria-valuenow", percentage);
}

topicButtons.forEach(button => {
  button.addEventListener("click", () => startTopic(button.dataset.topic));
});

startTopic(currentTopic);