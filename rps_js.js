let humanScore = 0;
let computerScore = 0;

function getComputerChoise(){
    const compChoise = ["Rock", "Paper", "Scissor"];
    return compChoise[Math.floor(Math.random() * 3)];
}

function getHumanChoise(){
    let myChoise = prompt("To play R,P,S enter your choise", "Rock");
    let correctedChoise = myChoise.charAt(0).toUpperCase() + myChoise.slice(1);

    return correctedChoise;
}

function playRound(humanChoise, computerChoise){
    if(computerChoise === "Paper" && humanChoise === "Scissor"){
        humanScore++;
        console.log("You win!! Scissor beats Paper");
    }else if(computerChoise === "Scissor" && humanChoise === "Paper"){
        computerScore++;
        console.log("You loose!! Scissor beats paper.");
    }else if(computerChoise === "Rock" && humanChoise === "Paper"){
        humanChoise++;
        console.log("You Win!! Paper beats rock.")
    }else if(computerChoise === "Paper" && humanChoise === "Rock"){
        computerScore++;
        console.log("You Loose!! Paper beats rock")
    }else if(computerChoise === "Rock" && humanChoise === "Scissor"){
        humanScore++;
        console.log("You Win!! Rock beats scissor")
    }else if(computerChoise === "Scissor" && humanChoise === "Rock"){
        computerScore++;
        console.log("You Loose!! Rock beats scissor");
    }

    
}

function playGame(playTime){
    for(let i = 1; i <= playTime; i++){
        const computerSelection = getComputerChoise();
        const humanSelection = getHumanChoise();
        playRound(humanSelection,computerSelection);
    }
    return "Your Score: " + humanScore + "Computer's Score: " + computerScore;
}

console.log(playGame(6));