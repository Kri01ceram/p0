const quotes = [
  "Believe in yourself and all that you are.",
  "Success is the sum of small efforts repeated daily.",
  "You are the most important person in your whole life.",
  "Every day is a second chance.",
  "Dream big and dare to fail.",
  "Discipline is the bridge between goals and accomplishment.",
  "Great things never came from comfort zones.",
  "Stay humble, work hard, be kind."
];

const TEST_DURATION = 60;

let currentQuote = "";
let timerId = null;
let timeLeft = TEST_DURATION;
let started = false;

const quoteDisplay = document.getElementById("quote");
const input = document.getElementById("input");
const startBtn = document.getElementById("startBtn");
const doneBtn = document.getElementById("doneBtn");
const resetBtn = document.getElementById("resetBtn");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const timeDisplay = document.getElementById("time");
const mistakesDisplay = document.getElementById("mistakes");
const wpmDisplay = document.getElementById("wpm");
const cpmDisplay = document.getElementById("cpm");
const accuracyDisplay = document.getElementById("accuracy");
const timeFill = document.getElementById("timeFill");

let quoteCharacters = [];

function getRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

function renderQuote(text) {
  quoteDisplay.innerHTML = "";
  text.split("").forEach((char) => {
    const span = document.createElement("span");
    span.textContent = char;
    quoteDisplay.appendChild(span);
  });
  quoteCharacters = quoteDisplay.querySelectorAll("span");
}

function setNewQuote() {
  currentQuote = getRandomQuote();
  renderQuote(currentQuote);
  input.value = "";
  updateCharacterClasses("");
}

function updateTimeUI() {
  timeDisplay.textContent = `${timeLeft}s`;
  const width = (timeLeft / TEST_DURATION) * 100;
  timeFill.style.width = `${Math.max(width, 0)}%`;
}

function startTimer() {
  timerId = setInterval(() => {
    timeLeft -= 1;
    updateTimeUI();
    if (timeLeft <= 0) {
      finishTest();
    }
  }, 1000);
}

function startTest() {
  if (started) {
    return;
  }
  if (timeLeft <= 0) {
    return;
  }
  started = true;
  startTimer();
  input.focus();
}

function finishTest() {
  if (timerId) {
    clearInterval(timerId);
  }
  timerId = null;
  started = false;
  timeLeft = Math.max(timeLeft, 0);
  updateTimeUI();
  input.disabled = true;
  updateMetrics({ force: true, skipCompletionCheck: true });
}

function resetTest() {
  if (timerId) {
    clearInterval(timerId);
  }
  timerId = null;
  started = false;
  timeLeft = TEST_DURATION;
  updateTimeUI();
  input.disabled = false;
  input.value = "";
  mistakesDisplay.textContent = "0";
  wpmDisplay.textContent = "0";
  cpmDisplay.textContent = "0";
  accuracyDisplay.textContent = "100%";
  setNewQuote();
  input.focus();
}

function countMistakes(typed) {
  let total = 0;
  for (let i = 0; i < typed.length; i += 1) {
    if (typed[i] !== currentQuote[i]) {
      total += 1;
    }
  }
  return total;
}

function updateCharacterClasses(typed) {
  quoteCharacters.forEach((charSpan, idx) => {
    charSpan.classList.remove("correct", "incorrect", "active");
    const char = typed[idx];
    if (char == null) {
      if (idx === typed.length) {
        charSpan.classList.add("active");
      }
      return;
    }
    if (char === charSpan.textContent) {
      charSpan.classList.add("correct");
    } else {
      charSpan.classList.add("incorrect");
    }
  });

  if (typed.length === 0 && quoteCharacters[0]) {
    quoteCharacters[0].classList.add("active");
  }
}

function calculateStats(typed, timeSpentSeconds, mistakeCount) {
  const wordsTyped = typed.trim().length > 0 ? typed.trim().split(/\s+/).length : 0;
  const charsTyped = typed.length;
  const safeTime = Math.max(timeSpentSeconds, 1);
  const wpm = Math.round((wordsTyped / safeTime) * 60);
  const cpm = Math.round((charsTyped / safeTime) * 60);
  const accuracy = charsTyped === 0 ? 100 : Math.max(Math.round(((charsTyped - mistakeCount) / charsTyped) * 100), 0);
  return { wpm, cpm, accuracy };
}

function updateMetrics(options = {}) {
  const { force = false, skipCompletionCheck = false } = options;
  const typed = input.value;
  const mistakes = countMistakes(typed);
  mistakesDisplay.textContent = mistakes;
  updateCharacterClasses(typed);

  const timeSpent = TEST_DURATION - timeLeft;
  const stats = calculateStats(typed, timeSpent > 0 ? timeSpent : 1, mistakes);
  accuracyDisplay.textContent = `${stats.accuracy}%`;

  if (timeSpent > 0 || force) {
    wpmDisplay.textContent = stats.wpm;
    cpmDisplay.textContent = stats.cpm;
  }

  if (!skipCompletionCheck && typed === currentQuote && typed.length > 0) {
    finishTest();
  }
}

input.addEventListener("input", () => {
  if (input.disabled) {
    return;
  }
  if (!started && input.value.length > 0) {
    startTest();
  }
  updateMetrics();
});

startBtn.addEventListener("click", () => {
  if (input.disabled) {
    return;
  }
  startTest();
});

doneBtn.addEventListener("click", () => {
  if (input.disabled) {
    return;
  }
  finishTest();
});

resetBtn.addEventListener("click", () => {
  resetTest();
});

newQuoteBtn.addEventListener("click", () => {
  resetTest();
});

window.addEventListener("load", () => {
  resetTest();
});
