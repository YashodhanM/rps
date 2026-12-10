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
    const computerChoise = getComputerChoise();
    const humanChoise = getHumanChoise();

    if(computerChoise === "Paper" && humanChoise === "Scissor"){
        humanScore++;
        console.log("You win!! Scissor beats Paper");
    }else if(computerChoise === "Scissor" && humanChoise === "Paper"){
        computerScore++;
        console.log("You loose.");
    }else if(computerChoise === "Rock" && humanChoise === "Paper"){
        humanChoise++;
        console.log("You Win!!")
    }else if(computerChoise === "Paper" && humanChoise === "Rock"){
        computerScore++;
        console.log("You Loose.")
    }else if(computerChoise === "Rock" && humanChoise === "Scissor"){
        humanScore++;
        console.log("You Win!!!")
    }else if(computerChoise === "Scissor" && humanChoise === "Rock"){
        computerScore++;
        console.log("You Loose");
    }
}


