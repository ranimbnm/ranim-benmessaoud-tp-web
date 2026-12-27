
const choices = document.querySelectorAll(".choice");
const playerScoreDisplay = document.getElementById("playerScore");
const computerScoreDisplay = document.getElementById("computerScore");
const playerChoiceDisplay = document.getElementById("playerChoice");
const computerChoiceDisplay = document.getElementById("computerChoice");
const resultMessage = document.getElementById("resultMessage");
const roundInfo = document.getElementById("roundInfo");
const resetBtn = document.getElementById("resetBtn");
const historyList = document.getElementById("historyList");

const options = ["rock", "paper", "scissors"];

const names = {
    rock: "✊ Pierre",
    paper: "✋ Feuille",
    scissors: "✌️ Ciseaux"
};

let playerScore = 0;
let computerScore = 0;
let round = 0;
let gameOver = false;

function playGame(playerChoice) {
    if (gameOver) return;

    const computerChoice = options[Math.floor(Math.random() * options.length)];

    round++;

    playerChoiceDisplay.textContent = names[playerChoice];
    computerChoiceDisplay.textContent = names[computerChoice];

    let message;
    let winner;

    if (playerChoice === computerChoice) {
        message = "Égalité !";
        winner = "Égalité";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        playerScore++;
        message = "Bravo ! Vous avez gagné !";
        winner = "Vous avez gagné";
    } else {
        computerScore++;
        message = "L'ordinateur a gagné !";
        winner = "Ordinateur gagnant";
    }

    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
    resultMessage.textContent = message;

    addHistory(playerChoice, computerChoice, winner);

    if (playerScore === 5 || computerScore === 5) {
        gameOver = true;

        resultMessage.textContent = playerScore === 5
            ? "Félicitations ! Vous avez remporté la partie !"
            : "Partie terminée ! L'ordinateur a gagné.";

        roundInfo.textContent = "Partie terminée en " + round + " manches.";

        choices.forEach(button => {
            button.disabled = true;
        });
    } else {
        roundInfo.textContent = "Manche " + round + " — Premier à 5 points";
    }
}

function addHistory(player, computer, winner) {
    if (round === 1) {
        historyList.innerHTML = "";
    }

    const item = document.createElement("div");
    item.className = "history-item";

    const roundText = document.createElement("span");
    roundText.textContent = "Manche " + round;

    const choicesText = document.createElement("span");
    choicesText.textContent = names[player] + " / " + names[computer];

    const winnerText = document.createElement("strong");
    winnerText.textContent = winner;

    item.append(roundText, choicesText, winnerText);

    historyList.prepend(item);
}

choices.forEach(button => {
    button.addEventListener("click", () => {
        playGame(button.dataset.choice);
    });
});

resetBtn.addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;
    round = 0;
    gameOver = false;

    playerScoreDisplay.textContent = "0";
    computerScoreDisplay.textContent = "0";

    playerChoiceDisplay.textContent = "-";
    computerChoiceDisplay.textContent = "-";

    resultMessage.textContent = "À vous de jouer !";
    roundInfo.textContent = "Premier à 5 points";

    choices.forEach(button => {
        button.disabled = false;
    });

    historyList.innerHTML = `
        <p class="empty-history">
            Aucune manche jouée pour le moment.
        </p>
    `;
});
