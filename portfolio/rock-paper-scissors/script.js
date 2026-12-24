

const rockButton = document.getElementById("rock");
const paperButton = document.getElementById("paper");
const scissorsButton = document.getElementById("scissors");
const result = document.getElementById("result");
const score = document.getElementById("score");
const computerScore = document.getElementById("computer-score");


rockButton.addEventListener("click", function() {
    result.textContent = "You chose Rock!";

    const computerChoice = Math.floor(Math.random() * 3);

    if (computerChoice === 0) {
    result.textContent += " Computer chose Rock! It's a tie!";
} else if (computerChoice === 1) {
    result.textContent += " Computer chose Paper! You lose!";
    computerScore.textContent = Number(computerScore.textContent) + 1;
} else {
    result.textContent += " Computer chose Scissors! You win!";
    score.textContent = Number(score.textContent) + 1;
}
});

paperButton.addEventListener("click", function() {
    result.textContent = "You chose Paper!";

    const computerChoice = Math.floor(Math.random() * 3);

    if (computerChoice === 0) {
        result.textContent += " Computer chose Rock! You win!";
        score.textContent = Number(score.textContent) + 1;
    } else if (computerChoice === 1) {
        result.textContent += " Computer chose Paper! It's a tie!";
    } else {
        result.textContent += " Computer chose Scissors! You lose!";
        computerScore.textContent = Number(computerScore.textContent) + 1;
    }
});

scissorsButton.addEventListener("click", function() {
    result.textContent = "You chose Scissors!";

    const computerChoice = Math.floor(Math.random() * 3);

    if (computerChoice === 0) {
        result.textContent += " Computer chose Rock! You lose!";
        computerScore.textContent = Number(computerScore.textContent) + 1;
    } else if (computerChoice === 1) {
        result.textContent += " Computer chose Paper! You win!";
        score.textContent = Number(score.textContent) + 1;
    } else {
        result.textContent += " Computer chose Scissors! It's a tie!";
    }
});

