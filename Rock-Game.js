
let buttons = document.querySelectorAll(".buttons button");

let resultE3 = document.querySelector(".result");

let userScoreE1 = document.querySelector(".userScore");

let computerScoreE2 = document.querySelector(".computerScore");

let userScore = 0;
let computerScore = 0;

buttons.forEach((button)=>{

button.addEventListener("click", ()=>{

let playerSelection = button.className;

let result = playRound(playerSelection, computerPlay());

resultE3.textContent = result;

});

});

function computerPlay(){

let choices = ["rock","paper","scissors"]

let randomChoice = Math.floor(Math.random()*choices.length);

return choices[randomChoice];

}

function playRound(playerSelection, computerSelection){

if(playerSelection === computerSelection){

return "It is a tie!";
}

else if(
(playerSelection === "rock" && computerSelection === "scissors") ||
(playerSelection === "paper" && computerSelection === "rock") ||
(playerSelection === "scissors" && computerSelection === "paper")
){

userScore++;

userScoreE1.textContent = userScore;

return "You win! " + playerSelection + " beats " + computerSelection;

}

else{

computerScore++;

computerScoreE2.textContent = computerScore;

return "You lose! " + computerSelection + " beats " + playerSelection;

}
}