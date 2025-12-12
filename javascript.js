const getComputerChoice = () => {
    let num = Math.floor(Math.random() * 3);
    if (num === 0) return "Rock";
    if (num === 1) return "Paper";
    return "Scissors";
};

const getHumanChoice = () => {
    let num = parseInt(prompt("Enter 0 for Rock, 1 for Paper, 2 for Scissors:"));

    if (num === 0) return "Rock";
    if (num === 1) return "Paper";
    if (num === 2) return "Scissors";

    return null;
};

let humanScore = 0;
let computerScore = 0;

const playRound = () => {
    let human = getHumanChoice();
    if (human === null) {
        alert("Invalid choice! Try again.");
        return "Invalid";
    }

    let computer = getComputerChoice();

    if (human === computer) {
        return `Tie! Both chose ${human}`;
    }

    const humanWins =
        (human === "Rock" && computer === "Scissors") ||
        (human === "Paper" && computer === "Rock") ||
        (human === "Scissors" && computer === "Paper");

    if (humanWins) {
        humanScore++;
        return `You win! ${human} beats ${computer}`;
    } else {
        computerScore++;
        return `You lose! ${computer} beats ${human}`;
    }
};

const playGame = () => {
    alert("Welcome to the Janken Game!");
    let rounds = Number(prompt("Enter number of rounds to play:"));

    for (let i = 0; i < rounds; i++) {
        let result = playRound();
        console.log(result);
        alert(result);
    }

    if (humanScore > computerScore)
        return `You win the match! ${humanScore} to ${computerScore}`;

    if (computerScore > humanScore)
        return `Computer wins the match! ${computerScore} to ${humanScore}`;

    return `Match is a tie! ${humanScore} to ${computerScore}`;
};

console.log(playGame());