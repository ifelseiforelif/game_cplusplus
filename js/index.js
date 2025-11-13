"use strict";
const questions = [
  { expr: "true + true", correct: "2" },
  { expr: "false + true", correct: "1" },
  { expr: "true && false", correct: "false" },
  { expr: "true || false", correct: "true" },
  { expr: "5 / 2", correct: "2" },
  { expr: "5 / 2.0", correct: "2.5" },
  { expr: "5.0 / 2", correct: "2.5" },
  { expr: "5 % 2", correct: "1" },
  { expr: "10 % 3", correct: "1" },
  { expr: "3 + 4 * 2", correct: "11" },
  { expr: "(3 + 4) * 2", correct: "14" },
  { expr: "'A' + 1", correct: "66" },
  { expr: "'A' + 'B'", correct: "131" },
  { expr: "'0' + 5", correct: "53" },
  { expr: "10 / 4", correct: "2" },
  { expr: "10 / 4.0", correct: "2.5" },
  { expr: "10 * 0.5", correct: "5" },
  { expr: "2 * 3 + 4", correct: "10" },
  { expr: "2 + 3 * 4", correct: "14" },
  { expr: "8 / 3", correct: "2" },
  { expr: "10 - 4 * 2", correct: "2" },
  { expr: "(10 - 4) * 2", correct: "12" },
  { expr: "5 > 3", correct: "true" },
  { expr: "5 < 3", correct: "false" },
  { expr: "5 >= 5", correct: "true" },
  { expr: "7 == 7", correct: "true" },
  { expr: "7 != 8", correct: "true" },
  { expr: "true + false", correct: "1" },
  { expr: "false * 5", correct: "0" },
  { expr: "!true", correct: "false" },
  { expr: "!false", correct: "true" },
  { expr: "3 > 2 && 2 > 1", correct: "true" },
  { expr: "3 > 2 && 2 < 1", correct: "false" },
  { expr: "3 > 2 || 2 < 1", correct: "true" },
  { expr: "(3 > 2) + (2 < 1)", correct: "1" },
  { expr: "5 + 0.5", correct: "5.5" },
  { expr: "5 + (int)2.8", correct: "7" },
  { expr: "(int)3.9 + (int)2.1", correct: "5" },
  { expr: "(double)5 / 2", correct: "2.5" },
  { expr: "(int)(5 / 2.0)", correct: "2" },
  { expr: "sizeof(char)", correct: "1" },
  { expr: "sizeof(long long)", correct: "8" },
  { expr: "sizeof(double)", correct: "8" },
  { expr: "5 + 2 * 3 - 4", correct: "7" },
  { expr: "(5 + 2) * (3 - 4)", correct: "-7" },
  { expr: "10 / (2 + 3)", correct: "2" },
  { expr: "10 % (3 + 2)", correct: "0" },
  { expr: "(1 + 2 + 3 + 4) / 4", correct: "2" },
];

let current = 0;
let correctCount = 0;
let wrongCount = 0;
let timeLeft = 60;
let timerId;

function startTimer() {
  timerId = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerId);
      endGame();
    }
  }, 1000);
}

function showQuestion() {
  if (current >= questions.length) {
    endGame();
    return;
  }
  const q = questions[current];
  document.getElementById("expr").textContent = `Вираз: ${q.expr}`;
  document.getElementById("answer").value = "";
  document.getElementById("result").textContent = "";
}

function checkAnswer() {
  const user = document.getElementById("answer").value.trim();
  const correct = questions[current].correct;

  if (user === correct) {
    correctCount++;
    document.getElementById("result").textContent = "✅ Правильно!";
  } else {
    wrongCount++;
    document.getElementById(
      "result"
    ).textContent = `❌ Неправильно! Правильна: ${correct}`;
  }

  document.getElementById("correctCount").textContent = correctCount;
  document.getElementById("wrongCount").textContent = wrongCount;

  current++;
  if (current < questions.length) {
    setTimeout(showQuestion, 1200);
  } else {
    endGame();
  }
}

function endGame() {
  clearInterval(timerId);
  document.getElementById("expr").textContent = "Гру завершено!";
  document.getElementById(
    "result"
  ).innerHTML = `🏁 Результат:<br>✅ Правильних: ${correctCount}<br>❌ Помилок: ${wrongCount}`;
  document.querySelector("input").style.display = "none";
  document.querySelector("button").style.display = "none";
}

// Старт гри
showQuestion();
startTimer();
