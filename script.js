const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorsBtn = document.getElementById('scissors');
const results = document.getElementById('results');
const compScore = document.getElementById('comp-score');
const yourScore = document.getElementById('your-score');

const options = ["rock" , "paper" , "scissors"]

const getComputerChoice = () => {
    let choice = Math.floor(Math.random() * 3)
    return options[choice]; 
}


let humanScore = 0
let computerScore = 0
compScore.innerText = computerScore;
yourScore.innerText = humanScore;

const announceWinner = () => {
    if(humanScore>computerScore){
    let message = document.createElement('p');
    message.innerText = "Congratulations! You win."
    results.appendChild(message)
    }else if(humanScore<computerScore){
        let message = document.createElement('p');
        message.innerText = "Oh no! You lose"
        results.appendChild(message)
    }else{
    let message = document.createElement('p');
    message.innerText = "The game ended in a tie"
    results.appendChild(message)
}
}

const playRound = (compSelection, humanSelection) => {
    if (compSelection === "scissors" && humanSelection ===  "rock" ){
        let message = document.createElement('p');
        message.innerText = 'You win! Rock beats Scissors'
        results.appendChild(message)
        humanScore += 1
    }else if (compSelection === "paper" && humanSelection === "scissors" ){
        let message = document.createElement('p');
        message.innerText = "You win! Scissors beat paper"
        results.appendChild(message)
        humanScore += 1
    }else if (compSelection ==="rock" && humanSelection ===  "paper" ){
        let message = document.createElement('p');
        message.innerText = 'You win! Paper beats Rock'
        results.appendChild(message)
        humanScore +=1
    }else if (compSelection ==="rock" && humanSelection === "scissors"){
        let message = document.createElement('p');
        message.innerText = "You lose! Rock beats Scissors"
        results.appendChild(message)
        computerScore +=1
    }else if (compSelection ==="scissors" && humanSelection ===  "paper" ){
        let message = document.createElement('p');
        message.innerText = "You lose! Scissors beat Paper"
        results.appendChild(message)
        computerScore +=1
    }else if (compSelection ==="paper" && humanSelection ===  "rock" ){
        let message = document.createElement('p');
        message.innerText = 'You lose! Paper beats Rock'
        results.appendChild(message)
        computerScore +=1
    }else{
        let message = document.createElement('p');
        message.innerText = "It's a tie"
        results.appendChild(message)
    }
    compScore.innerText = computerScore;
    yourScore.innerText = humanScore;
    if (computerScore == 5 || humanScore == 5){
    announceWinner()
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;
    }
  
}

let computerChoice = getComputerChoice();

rockBtn.addEventListener('click',()=> { 
    playRound(computerChoice, "rock");
    computerChoice = getComputerChoice();
});
    
paperBtn.addEventListener('click' ,()=>{
    playRound(computerChoice, "paper");
    computerChoice = getComputerChoice();
});
   
scissorsBtn.addEventListener('click' ,()=> {
    playRound(computerChoice, "scissors");
    computerChoice = getComputerChoice();
});
   
