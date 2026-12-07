const options = ["rock" , "paper" , "scissors"]

const getComputerChoice = () => {
    let choice = Math.floor(Math.random() * 3)
    //console.log(options[choice])
    return options[choice]; 
}

const getHumanChoice = () => {
    let choice = prompt("Enter Rock or Paper or Scissors");
    if(options.includes(choice.toLowerCase())){
        console.log(choice.toLowerCase());
        return choice.toLowerCase();
    }  
}

let humanScore = 0
let computerScore = 0
const playRound = (compSelection, humanSelection) => {
    if (compSelection === "scissors" && humanSelection ===  "rock" ){
        console.log("You win! Rock beats Scissors")
        humanScore += 1
    }else if (compSelection === "paper" && humanSelection === "scissors" ){
        console.log("You win! Scissors beat paper")
        humanScore += 1
    }else if (compSelection ==="rock" && humanSelection ===  "paper" ){
        console.log("You win! Paper beats Rock")
        humanScore +=1
    }else if (compSelection ==="rock" && humanSelection === "scissors"){
        console.log("You lose! Rock beats Scissors")
        computerScore +=1
    }else if (compSelection ==="scissors" && humanSelection ===  "paper" ){
        console.log("You lose! Scissors beat Paper")
        computerScore +=1
    }else if (compSelection ==="paper" && humanSelection ===  "rock" ){
        console.log("You lose! Paper beats Rock")
        computerScore +=1
    }else{
        console.log("It's a tie")
    }
}

const playGame = () => {
    for( let i = 1; i<=5; i++){
        let computerChoice = getComputerChoice()
        let humanChoice = getHumanChoice()
        playRound(computerChoice, humanChoice)
    }
}

playGame()
if(humanScore>computerScore){
    console.log("Congratulations! You win.")
}else if(humanScore<computerScore){
    console.log("Oh no, You lose!")
}else{
    console.log('The game ended in a tie')
}
console.log(computerScore)
console.log(humanScore)