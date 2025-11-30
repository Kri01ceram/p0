const quotes = [
  "Believe in yourself and all that you are.",
  "Success is the sum of small efforts repeated daily.",
  "You are the most important person in your whole life.",
  "Every day is a second chance.",
  "Dream big and dare to fail."
];

let currentQuote = "";
const quoteDisplay = document.getElementById("quote");
const input = document.getElementById("input");
const timeDisplay = document.getElementById("time");
const mistakesDisplay = document.getElementById("mistakes");
const wpmDisplay = document.getElementById("wpm");
const cpmDisplay = document.getElementById("cpm");

let timer;
let timeLeft = 60;
let mistakes = 0;
let started = false;

function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

function setNewQuote() {
  currentQuote = getRandomQuote();
  quoteDisplay.textContent = currentQuote;
  input.value = "";
}

function startTimer() {
  timer = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      timeDisplay.textContent = `${timeLeft}s`;
    } else {
      clearInterval(timer);
      input.disabled = true;
    }
  }, 1000);
}

input.addEventListener("keydown", (e) => {
  // Prevent backspace, delete, and arrow keys
  const blockedKeys = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];
  if (blockedKeys.includes(e.key)) {
    e.preventDefault();
  }
});

input.addEventListener("input", () => {
  if (!started) {
    startTimer();
    started = true;
  }

  const typed = input.value;
  mistakes = 0;

  for (let i = 0; i < typed.length; i++) {
    if (typed[i] !== currentQuote[i]) {
      mistakes++;
    }
  }

  mistakesDisplay.textContent = mistakes;

  const wordsTyped = typed.trim().split(/\s+/).length;
  const charactersTyped = typed.length;
  const timeSpent = 60 - timeLeft;

  if (timeSpent > 0) {
    const wpm = Math.round((wordsTyped / timeSpent) * 60);
    const cpm = Math.round((charactersTyped / timeSpent) * 60);
    wpmDisplay.textContent = wpm;
    cpmDisplay.textContent = cpm;
  }

  if (typed === currentQuote) {
    clearInterval(timer);
    input.disabled = true;
  }
});

function resetTest() {
  clearInterval(timer);
  started = false;
  timeLeft = 60;
  mistakes = 0;
  timeDisplay.textContent = "60s";
  mistakesDisplay.textContent = "0";
  wpmDisplay.textContent = "0";
  cpmDisplay.textContent = "0";
  input.disabled = false;
  setNewQuote();
}

window.onload = setNewQuote;
document.getElementById("doneBtn").addEventListener("click", () => {
  clearInterval(timer);
  input.disabled = true;

  const typed = input.value;
  let typedWords = typed.trim().split(/\s+/).length;
  let typedChars = typed.length;
  mistakes = 0;

  for (let i = 0; i < typed.length; i++) {
    if (typed[i] !== currentQuote[i]) {
      mistakes++;
    }
  }

  const timeSpent = 60 - timeLeft || 1;
  const wpm = Math.round((typedWords / timeSpent) * 60);
  const cpm = Math.round((typedChars / timeSpent) * 60);

  mistakesDisplay.textContent = mistakes;
  wpmDisplay.textContent = wpm;
  cpmDisplay.textContent = cpm;
});
