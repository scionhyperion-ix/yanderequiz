const categoryTitle = document.body.dataset.categoryTitle || "Trivia";
const categoryQuestions = Array.isArray(window.categoryQuestions) ? window.categoryQuestions : [];
const elements = {
  setupScreen: document.getElementById("setup-screen"),
  quizScreen: document.getElementById("quiz-screen"),
  resultScreen: document.getElementById("result-screen"),
  setupForm: document.getElementById("setup-form"),
  difficultySelect: document.getElementById("difficulty-select"),
  questionCount: document.getElementById("question-count"),
  timerSelect: document.getElementById("timer-select"),
  availabilityText: document.getElementById("availability-text"),
  startButton: document.getElementById("start-button"),
  questionCounter: document.getElementById("question-counter"),
  timerChip: document.getElementById("timer-chip"),
  timerText: document.getElementById("timer-text"),
  progressTrack: document.getElementById("progress-track"),
  progressFill: document.getElementById("progress-fill"),
  questionCategory: document.getElementById("question-category"),
  questionDetails: document.getElementById("question-details"),
  questionText: document.getElementById("question-text"),
  choices: document.getElementById("choices"),
  feedbackBox: document.getElementById("feedback-box"),
  selectionHint: document.getElementById("selection-hint"),
  answerButton: document.getElementById("answer-button"),
  quitButton: document.getElementById("quit-button"),
  resultTitle: document.getElementById("result-title"),
  resultSubtitle: document.getElementById("result-subtitle"),
  scoreDisplay: document.getElementById("score-display"),
  accuracyStat: document.getElementById("accuracy-stat"),
  correctStat: document.getElementById("correct-stat"),
  timeStat: document.getElementById("time-stat"),
  playAgainButton: document.getElementById("play-again-button"),
  reviewButton: document.getElementById("review-button"),
  reviewList: document.getElementById("review-list"),
  homeButton: document.getElementById("home-button")
};

let activeQuestions = [];
let currentQuestionIndex = 0;
let selectedOptionIndex = null;
let questionAnswered = false;
let results = [];
let timerInterval = null;
let secondsRemaining = 0;
let secondsPerQuestion = 15;
let sessionStartedAt = 0;
let sessionFinishedAt = 0;

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function getAvailableQuestions() {
  const difficulty = elements.difficultySelect.value;
  return categoryQuestions.filter((question) => difficulty === "all" || question.difficulty === difficulty);
}

function updateQuestionCountOptions() {
  const available = getAvailableQuestions().length;
  const previousValue = Number(elements.questionCount.value);
  const counts = [5, 10, 15, 20].filter((count) => count < available);
  if (available > 0) counts.push(available);
  elements.questionCount.replaceChildren();
  counts.forEach((count) => {
    const option = document.createElement("option");
    option.value = String(count);
    option.textContent = count === available ? `${count} questions · all available` : `${count} questions`;
    elements.questionCount.appendChild(option);
  });
  const preferred = counts.includes(previousValue) ? previousValue : counts.includes(5) ? 5 : available;
  elements.questionCount.value = String(preferred);
  elements.availabilityText.textContent = `${available} ${available === 1 ? "question" : "questions"} available in ${categoryTitle}`;
  elements.startButton.disabled = available === 0;
  if (available === 0) elements.availabilityText.textContent = `No questions are available for this difficulty yet.`;
}

function showScreen(screen) {
  [elements.setupScreen, elements.quizScreen, elements.resultScreen].forEach((item) => {
    item.classList.toggle("hidden", item !== screen);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function stopTimer() {
  if (timerInterval !== null) {
    window.clearInterval(timerInterval);
    timerInterval = null;
  }
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function updateTimerDisplay() {
  if (secondsPerQuestion === 0) {
    elements.timerText.textContent = "∞";
    elements.timerChip.classList.remove("is-low");
    return;
  }
  elements.timerText.textContent = formatTime(secondsRemaining);
  elements.timerChip.classList.toggle("is-low", secondsRemaining <= 5);
}

function startTimer() {
  stopTimer();
  if (secondsPerQuestion === 0) {
    updateTimerDisplay();
    return;
  }
  secondsRemaining = secondsPerQuestion;
  updateTimerDisplay();
  timerInterval = window.setInterval(() => {
    secondsRemaining -= 1;
    updateTimerDisplay();
    if (secondsRemaining <= 0) {
      stopTimer();
      handleTimeout();
    }
  }, 1000);
}

function prepareQuestionSet() {
  const selectedQuestions = shuffle(getAvailableQuestions()).slice(0, Number(elements.questionCount.value));
  return selectedQuestions.map((question) => {
    const options = shuffle(question.options.map((label, index) => ({ label, correct: index === question.answer })));
    return { ...question, options };
  });
}

function startQuiz() {
  const available = getAvailableQuestions();
  if (available.length === 0) {
    updateQuestionCountOptions();
    return;
  }
  activeQuestions = prepareQuestionSet();
  currentQuestionIndex = 0;
  selectedOptionIndex = null;
  questionAnswered = false;
  results = [];
  secondsPerQuestion = Number(elements.timerSelect.value);
  sessionStartedAt = Date.now();
  sessionFinishedAt = 0;
  showScreen(elements.quizScreen);
  renderQuestion();
}

function renderQuestion() {
  stopTimer();
  const question = activeQuestions[currentQuestionIndex];
  selectedOptionIndex = null;
  questionAnswered = false;
  const progress = (currentQuestionIndex / activeQuestions.length) * 100;
  elements.questionCounter.textContent = `QUESTION ${String(currentQuestionIndex + 1).padStart(2, "0")} / ${String(activeQuestions.length).padStart(2, "0")}`;
  elements.progressFill.style.width = `${progress}%`;
  elements.progressTrack.setAttribute("aria-valuenow", String(Math.round(progress)));
  elements.questionCategory.textContent = categoryTitle.toUpperCase();
  elements.questionDetails.textContent = `${question.difficulty.toUpperCase()} · ${question.type === "truefalse" ? "TRUE / FALSE" : "MULTIPLE CHOICE"}`;
  elements.questionText.textContent = question.question;
  elements.choices.replaceChildren();
  elements.feedbackBox.className = "feedback-box hidden";
  elements.feedbackBox.textContent = "";
  elements.selectionHint.textContent = "Select one answer to continue.";
  elements.answerButton.disabled = true;
  elements.answerButton.textContent = "Lock answer →";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    const marker = document.createElement("span");
    const label = document.createElement("span");
    button.type = "button";
    button.className = "choice-button";
    marker.className = "choice-marker";
    marker.textContent = question.type === "truefalse" ? (option.label === "True" ? "T" : "F") : String.fromCharCode(65 + index);
    label.className = "choice-label";
    label.textContent = option.label;
    button.append(marker, label);
    button.addEventListener("click", () => selectOption(index));
    elements.choices.appendChild(button);
  });

  elements.questionText.focus({ preventScroll: true });
  startTimer();
}

function selectOption(index) {
  if (questionAnswered) return;
  selectedOptionIndex = index;
  [...elements.choices.children].forEach((button, buttonIndex) => {
    button.classList.toggle("is-selected", buttonIndex === index);
  });
  elements.answerButton.disabled = false;
  elements.selectionHint.textContent = "Answer selected. Lock it in when ready.";
}

function showAnswerFeedback({ timedOut = false } = {}) {
  if (questionAnswered) return;
  const question = activeQuestions[currentQuestionIndex];
  const correctIndex = question.options.findIndex((option) => option.correct);
  const correct = !timedOut && selectedOptionIndex === correctIndex;
  questionAnswered = true;
  stopTimer();
  results[currentQuestionIndex] = {
    selectedLabel: timedOut ? null : question.options[selectedOptionIndex].label,
    correctLabel: question.options[correctIndex].label,
    correct,
    timedOut,
    explanation: question.explanation
  };

  [...elements.choices.children].forEach((button, index) => {
    button.disabled = true;
    if (index === correctIndex) button.classList.add("is-correct");
    if (!timedOut && index === selectedOptionIndex && !correct) button.classList.add("is-wrong");
  });

  elements.feedbackBox.className = `feedback-box ${correct ? "good" : "bad"}`;
  const status = timedOut ? "Time expired." : correct ? "Correct." : "Not quite.";
  elements.feedbackBox.textContent = `${status} ${question.explanation}`;
  elements.selectionHint.textContent = timedOut ? "This question was left unanswered." : correct ? "Good work. Ready for the next one?" : "Review the explanation before moving on.";
  elements.answerButton.disabled = false;
  elements.answerButton.textContent = currentQuestionIndex === activeQuestions.length - 1 ? "View results →" : "Next question →";
}

function handleTimeout() {
  if (questionAnswered) return;
  selectedOptionIndex = null;
  showAnswerFeedback({ timedOut: true });
}

function handleAnswerButton() {
  if (!questionAnswered) {
    if (selectedOptionIndex === null) return;
    showAnswerFeedback();
    return;
  }
  currentQuestionIndex += 1;
  if (currentQuestionIndex < activeQuestions.length) renderQuestion();
  else showResults();
}

function showResults() {
  stopTimer();
  sessionFinishedAt = Date.now();
  const correctCount = results.filter((result) => result && result.correct).length;
  const total = activeQuestions.length;
  const accuracy = Math.round((correctCount / total) * 100);
  const elapsed = Math.max(0, Math.round((sessionFinishedAt - sessionStartedAt) / 1000));
  elements.resultTitle.textContent = accuracy === 100 ? "Perfect sequence." : accuracy >= 70 ? "Impressive work." : accuracy >= 40 ? "Progress detected." : "Keep exploring.";
  elements.resultSubtitle.textContent = `${categoryTitle} session complete. Every session is a chance to learn something new.`;
  elements.scoreDisplay.replaceChildren();
  const totalSpan = document.createElement("span");
  totalSpan.textContent = `/${total}`;
  elements.scoreDisplay.append(document.createTextNode(String(correctCount)), totalSpan);
  elements.accuracyStat.textContent = `${accuracy}%`;
  elements.correctStat.textContent = `${correctCount}/${total}`;
  elements.timeStat.textContent = formatTime(elapsed);
  elements.reviewList.classList.add("hidden");
  elements.reviewList.replaceChildren();
  buildReviewList();
  elements.reviewButton.textContent = "Review answers";
  showScreen(elements.resultScreen);
}

function buildReviewList() {
  activeQuestions.forEach((question, index) => {
    const result = results[index];
    const card = document.createElement("article");
    const heading = document.createElement("h4");
    const detail = document.createElement("p");
    card.className = "review-card";
    heading.className = "review-question";
    detail.className = "review-detail";
    heading.textContent = `${String(index + 1).padStart(2, "0")}. ${question.question}`;
    if (result.timedOut) {
      detail.textContent = `Time expired. Correct answer: ${result.correctLabel}. ${result.explanation}`;
    } else if (result.correct) {
      const strong = document.createElement("strong");
      strong.textContent = `Your answer: ${result.selectedLabel}. `;
      detail.append(strong, document.createTextNode(result.explanation));
    } else {
      const wrong = document.createElement("span");
      const correct = document.createElement("strong");
      wrong.className = "wrong-answer";
      wrong.textContent = `Your answer: ${result.selectedLabel}. `;
      correct.textContent = `Correct answer: ${result.correctLabel}. `;
      detail.append(wrong, correct, document.createTextNode(result.explanation));
    }
    card.append(heading, detail);
    elements.reviewList.appendChild(card);
  });
}

function returnToSetup() {
  stopTimer();
  showScreen(elements.setupScreen);
}

elements.difficultySelect.addEventListener("change", updateQuestionCountOptions);
elements.setupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  startQuiz();
});
elements.answerButton.addEventListener("click", handleAnswerButton);
elements.quitButton.addEventListener("click", returnToSetup);
elements.playAgainButton.addEventListener("click", startQuiz);
elements.homeButton.addEventListener("click", returnToSetup);
elements.reviewButton.addEventListener("click", () => {
  const isHidden = elements.reviewList.classList.toggle("hidden");
  elements.reviewButton.textContent = isHidden ? "Review answers" : "Hide review";
});
document.getElementById("current-year").textContent = String(new Date().getFullYear());
updateQuestionCountOptions();