import {
  elMathPloblem,
  elBox,
  elContinueGame,
  elLoader,
  elCorrect,
  elWrong,
  elTimer,
  elWin,
  elCorrectSong,
  elWrongSong,
  elGameOver,
  elStart,
} from "./html-elements.js";

let correct = 0;
let wrong = 0;
let time = 10;
let timerInterval;

// random
function random(point = 1) {
  return Math.trunc(Math.random() * point);
}

function results(result) {
  const array = [];

  while (true) {
    if (array.length === 16) {
      break;
    } else {
      array.push(random(100));
    }
  }

  const randomIndex = random(array.length);
  array[randomIndex] = result;

  return array;
}

function changeAction() {
  const mathSign = ["+", "-", "*", "/"];
  let randomIndex = random(mathSign.length);

  let a = random(10);
  let b = random(10);
  const sign = mathSign[randomIndex];

  if (sign === "/") {
    while (a < b || a % b !== 0) {
      a = random(100);
      b = random(20);
    }
  }

  const display = `${a} ${mathSign[randomIndex]} ${b}`;
  const result = eval(display);

  return { display, result };
}

function ui(results, display) {
  elMathPloblem.innerText = display;
  elBox.innerHTML = null;
  results.forEach((element) => {
    const span = document.createElement("span");
    span.innerText = element;
    span.classList.add("span");

    elBox.appendChild(span);
  });

  setTimeout(() => {
    elLoader.classList.add("hide");

    setTimeout(() => {
      elLoader.style.display = "none";
    }, 600);
  }, 1200);

  // Start game
  const parent = elContinueGame.parentElement;

  elContinueGame.addEventListener("click", () => {
    parent.style.transform = "translateY(-100%)";
    elStart.play();

    setTimeout(() => {
      parent.style.display = "none";
    }, 500);
  });
}

let display;
let result;

function newQuestion() {
  const data = changeAction();
  display = data.display;
  result = data.result;

  ui(results(result), display);
  startTimer();
}

newQuestion();

elBox.addEventListener("click", (evt) => {
  if (!evt.target.classList.contains("span")) return;

  clearInterval(timerInterval);

  if (evt.target.innerText == result) {
    evt.target.innerText = "✅";

    correct++;
    elCorrect.innerText = `✅ 👌: ${correct}`;

    elCorrectSong.play();

    setTimeout(newQuestion, 500);
  } else {
    elWrongSong.play();
    setTimeout(() => {
      evt.target.innerText = random(100);
    }, 1000);
    evt.target.innerText = "❌";

    wrong++;
    elWrong.innerText = `❌ 😔: ${wrong}`;
  }
});

// Timer

function startTimer() {
  clearInterval(timerInterval);
  time = 10;
  elTimer.innerText = `⏱ ${time}`;

  timerInterval = setInterval(() => {
    time--;
    elTimer.innerText = `⏱ ${time}`;

    if (time === 0) {
      clearInterval(timerInterval);
      wrong++;
      elWrong.innerText = `❌ 😔: ${wrong}`;
      newQuestion();
    }
  }, 1000);
}
