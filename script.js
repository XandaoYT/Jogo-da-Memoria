const grid = document.querySelector(".grid");
const movesEl = document.getElementById("moves");
const timerEl = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");

let emojis = ["🍎","🍌","🍒","🍇","🍓","🍍","🥝","🍉"];
let cardsArray = [...emojis, ...emojis];
let moves = 0;
let timer = 0;
let firstCard, secondCard;
let lockBoard = false;
let matchedPairs = 0;
let interval;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
  grid.innerHTML = "";
  shuffle(cardsArray).forEach(emoji => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">❓</div>
        <div class="card-back">${emoji}</div>
      </div>`;
    grid.appendChild(card);

    card.addEventListener("click", () => flipCard(card, emoji));
  });
}

function flipCard(card, emoji) {
  if (lockBoard || card.classList.contains("flip")) return;

  card.classList.add("flip");

  if (!firstCard) {
    firstCard = {card, emoji};
    return;
  }

  secondCard = {card, emoji};
  moves++;
  movesEl.textContent = moves;

  if (firstCard.emoji === secondCard.emoji) {
    matchedPairs++;
    resetBoard();
    if (matchedPairs === emojis.length) {
      clearInterval(interval);
      setTimeout(() => alert(`🎉 Você venceu em ${moves} movimentos e ${timer} segundos!`), 500);
    }
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.card.classList.remove("flip");
      secondCard.card.classList.remove("flip");
      resetBoard();
    }, 1000);
  }
}

function resetBoard() {
  [firstCard, secondCard, lockBoard] = [null, null, false];
}

function startGame() {
  clearInterval(interval);
  timer = 0;
  moves = 0;
  matchedPairs = 0;
  movesEl.textContent = 0;
  timerEl.textContent = 0;
  createBoard();

  // Mostrar todas as cartas por 2 segundos
  document.querySelectorAll(".card").forEach(card => card.classList.add("flip"));
  setTimeout(() => {
    document.querySelectorAll(".card").forEach(card => card.classList.remove("flip"));
    startTimer();
  }, 1000);
}

function startTimer() {
  interval = setInterval(() => {
    timer++;
    timerEl.textContent = timer;
  }, 1000);
}

startBtn.addEventListener("click", startGame);
