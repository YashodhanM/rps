let humanScore = 0;
let computerScore = 0;
let rounds = 0;

function getComputerChoise(){
    const compChoise = ["Rock", "Paper", "Scissor"];
    return compChoise[Math.floor(Math.random() * 3)];
}

function getHumanChoise(){
    let myChoise = prompt("To play R,P,S enter your choise");
    let correctedChoise = myChoise.charAt(0).toUpperCase() + myChoise.slice(1);

    return correctedChoise;
}

function playRound(humanChoise, computerChoise){
    if(computerChoise === "Paper" && humanChoise === "Scissor"){
        humanScore++;
        console.log("Round: " + rounds + ", You win!! Scissor beats Paper");
    }
    if(computerChoise === "Scissor" && humanChoise === "Paper"){
        computerScore++;
        console.log("Round: " + rounds + ", You loose!! Scissor beats paper.");
    }
    if(computerChoise === "Rock" && humanChoise === "Paper"){
        humanScore++;
        console.log("Round: " + rounds + ", You Win!! Paper beats rock.")
    }
    if(computerChoise === "Paper" && humanChoise === "Rock"){
        computerScore++;
        console.log("Round: " + rounds + ", You Loose!! Paper beats rock")
    }
    if(computerChoise === "Rock" && humanChoise === "Scissor"){
        humanScore++;
        console.log("Round: " + rounds + ", You Win!! Rock beats scissor")
    }
    if(computerChoise === "Scissor" && humanChoise === "Rock"){
        computerScore++;
        console.log("Round: " + rounds + ", You Loose!! Rock beats scissor");
    }
    if(computerChoise === "Scissor" && humanChoise === "Scissor"){
        console.log("Round: " + rounds + ", It's a tie!!")
    }
    if(computerChoise === "Rock" && humanChoise === "Rock"){
        console.log("Round: " + rounds + ", It's a tie!!")
    }
    if(computerChoise === "Paper" && humanChoise === "Paper"){
        console.log("Round: " + rounds + ", It's a tie!!")
    }

    
}

function playGame(playTime){
    for(let i = 1; i <= playTime; i++){
        rounds++;
        const computerSelection = getComputerChoise();
        const humanSelection = getHumanChoise();
        playRound(humanSelection,computerSelection);
    }

    if(humanScore > computerScore){
        console.log("You won the match!!");
    }else if(humanScore === computerScore){
        console.log("Match is tied between you two!!");
    }else{
        console.log("You lost the match!!");
    }

    return "Your Score: " + humanScore + " & Computer's Score: " + computerScore;
}

let choiseOfRounds = parseInt(prompt("How many rounds you wanna play?"));
console.log(playGame(choiseOfRounds));