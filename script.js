let displayCpu = document.querySelector("#displayCpu");
let displayPlayer = document.querySelector("#displayPlayer");
let resultModal = document.querySelector("#resultModal");
let choice = document.querySelectorAll(".choice-btn");
let result = document.querySelector("#resultTitle");
let resultMessage = document.querySelector("#resultMessage");
let playAgainBtn = document.querySelector("#playAgainBtn");
let playerScore = document.querySelector("#playerScore");
let cpuScore = document.querySelector("#cpuScore");
let cpuCount = localStorage.getItem("ComputerScore") || 0;
let playerCount = localStorage.getItem("PlayerScore") || 0;
cpuScore.textContent = cpuCount;
playerScore.textContent = playerCount;
playAgainBtn.addEventListener("click", function () {
  resultModal.classList.remove("show");
});
choice.forEach(function (move) {
  move.addEventListener("click", function () {
    let computerMove = Math.floor(Math.random() * 10);
    let userMove = move.id;
    resultModal.classList.add("show");
    if (userMove === "btn-rock") {
      displayPlayer.textContent = "✊ Rock";
    } else if (userMove === "btn-paper") {
      displayPlayer.textContent = "✋ Paper";
    } else if (userMove === "btn-scissors") {
      displayPlayer.textContent = "✌️ Scissors";
    }

    if (computerMove >= 0 && computerMove < 3) {
      displayCpu.textContent = "✊ Rock";
    } else if (computerMove >= 3 && computerMove < 6) {
      displayCpu.textContent = "✋ Paper";
    } else if (computerMove >= 6 && computerMove < 10) {
      displayCpu.textContent = "✌️ Scissors";
    }

    if (
      (displayPlayer.textContent === "✊ Rock" &&
        displayCpu.textContent === "✋ Paper") ||
      (displayPlayer.textContent === "✋ Paper" &&
        displayCpu.textContent === "✌️ Scissors") ||
      (displayPlayer.textContent === "✌️ Scissors" &&
        displayCpu.textContent === "✊ Rock")
    ) {
      result.textContent = "Computer Won";
      resultMessage.textContent = `${displayCpu.textContent} beats ${displayPlayer.textContent}`;
      ++cpuCount;
      cpuScore.textContent = cpuCount;
      localStorage.setItem("ComputerScore", cpuCount);
    } else if (displayPlayer.textContent === displayCpu.textContent) {
      result.textContent = "Tie";
      resultMessage.textContent = `${displayCpu.textContent} and ${displayPlayer.textContent} are same.`;
    } else {
      result.textContent = "You Won";
      resultMessage.textContent = `${displayPlayer.textContent} beats ${displayCpu.textContent}`;
      ++playerCount;
      playerScore.textContent = playerCount;
      localStorage.setItem("PlayerScore", playerCount);
    }
  });
});
