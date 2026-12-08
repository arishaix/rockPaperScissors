const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");
const results = document.getElementById("results");
const compScore = document.getElementById("comp-score");
const yourScore = document.getElementById("your-score");

const options = ["rock", "paper", "scissors"];
const buttons = [rockBtn, paperBtn, scissorsBtn];

const getComputerChoice = () => {
  let choice = Math.floor(Math.random() * 3);
  return options[choice];
};

let humanScore = 0;
let computerScore = 0;
compScore.innerText = computerScore;
yourScore.innerText = humanScore;

const displayMessage = (msg) => {
  let message = document.createElement("p");
  message.innerText = msg;
  results.appendChild(message);
};

const announceWinner = () => {
  if (humanScore > computerScore) {
    displayMessage("Congratulations! You win this game!");
  } else {
    displayMessage("Oh no! You lost this game!");
  }
};

const playRound = (compSelection, humanSelection) => {
  if (
    (compSelection === "scissors" && humanSelection === "rock") ||
    (compSelection === "paper" && humanSelection === "scissors") ||
    (compSelection === "rock" && humanSelection === "paper")
  ) {
    displayMessage("You win this round!");
    humanScore += 1;
  } else if (
    (compSelection === "rock" && humanSelection === "scissors") ||
    (compSelection === "scissors" && humanSelection === "paper") ||
    (compSelection === "paper" && humanSelection === "rock")
  ) {
    displayMessage("You lose this round");
    computerScore += 1;
  } else {
    displayMessage("This round ended in a tie!");
  }

  compScore.innerText = computerScore;
  yourScore.innerText = humanScore;

  if (computerScore === 5 || humanScore === 5) {
    announceWinner();
    buttons.forEach((btn) => {
      btn.disabled = true;
    });
  }
};

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    playRound(getComputerChoice(), btn.id);
  });
});
