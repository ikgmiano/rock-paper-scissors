let humanScore = 0;
let computerScore = 0;
let gameFinished = false;

const rockButton = document.querySelector(".button-rock");
const paperButton = document.querySelector(".button-paper");
const scissorsButton = document.querySelector(".button-scissors");

const score = document.querySelector(".score");
const result = document.querySelector(".results");
const humanImg = document.querySelector(".choice-display .human");
const computerImg = document.querySelector(".choice-display .computer");

function getComputerChoice() {
  return choice = Math.floor(Math.random() * 3);
}

function getChoiceFromValue(value) {
  let choice;

  switch (value) {
    case 0:
      choice = "Rock";
      break;
    case 1:
      choice = "Paper";
      break;
    case 2:
      choice = "Scissors";
      break;
  }

  return choice;
}

function getImgSrc(choice) {
  let src;

  switch (choice) {
    case 0:
      src = "https://static.thenounproject.com/png/rock-icon-7439634-512.png";
      break;
    case 1:
      src = "https://static.thenounproject.com/png/paper-icon-7439635-512.png";
      break;
    case 2:
      src = "https://static.thenounproject.com/png/scissor-icon-7439620-512.png";
      break;
  }

  return src;
}

function playRound(humanChoice, computerChoice) {
  let humanChoiceStr = getChoiceFromValue(humanChoice);
  let computerChoiceStr = getChoiceFromValue(computerChoice);

  humanImg.classList.remove("winner", "loser");
  computerImg.classList.remove("winner", "loser");

  humanImg.src = getImgSrc(humanChoice);
  computerImg.src = getImgSrc(computerChoice);
  let humanImgBg;
  let computerImgBg;

  // If humanChoice is above computerChoice
  if (((humanChoice - 1 + 3) % 3) === computerChoice) {
    result.textContent = `HUMAN WINS`;
    humanImgBg = "winner";
    computerImgBg = "loser";
    humanScore++;

  // If humanChoice is below computerChoice
  } else if (((humanChoice + 1) % 3) === computerChoice) {
    result.textContent = `COMPUTER WINS`;
    humanImgBg = "loser";
    computerImgBg = "winner";
    computerScore++;

  } else {
    result.textContent = `TIE`;
  }

  humanImg.classList.add(humanImgBg);
  computerImg.classList.add(computerImgBg);
  score.textContent = `${humanScore} - ${computerScore}`;

  if (humanScore >= 5 || computerScore >= 5) {
    gameFinished = true;
    result.textContent = (humanScore > computerScore) ? "YOU WON THE GAME!" : "YOU LOST THE GAME!";

    const body = document.querySelector("body");
    const resetContainer = document.createElement("div");
    const resetButton = document.createElement("button");

    resetContainer.classList.add("reset-container");

    resetButton.textContent = "RESET";
    resetButton.classList.add("reset-button");
    resetButton.addEventListener("click", e => {
      if (!gameFinished) return;
      humanScore = 0;
      computerScore = 0;

      score.textContent = `${humanScore} - ${computerScore}`;
      humanImg.src = getImgSrc(0);
      computerImg.src = getImgSrc(0);
      humanImg.classList.remove("winner", "loser");
      computerImg.classList.remove("winner", "loser");

      result.textContent = "NEW GAME STARTED!";
      body.removeChild(resetContainer);
      gameFinished = false;
    });
    
    resetContainer.appendChild(resetButton);
    body.appendChild(resetContainer);
  }
}

rockButton.addEventListener("click", e => {
  if (gameFinished) return;
  playRound(0, getComputerChoice());
});
paperButton.addEventListener("click", e => {
  if (gameFinished) return;
  playRound(1, getComputerChoice());
});
scissorsButton.addEventListener("click", e => {
  if (gameFinished) return;
  playRound(2, getComputerChoice());
});
