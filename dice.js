let Button = document.getElementById("diceButton");
let userDiv = document.getElementById("userDivDice");
let computerDiv = document.getElementById("computerDivDice");
let resultParagraph = document.getElementById("resultparagragh");

function rollDice(){
    return Math.floor(Math.random() * 6) + 1;
}

Button.addEventListener("click", () => {

    let userDiceNumber = rollDice();
    let computerDiceNumber = rollDice();

    userDiv.innerText = userDiceNumber;
    computerDiv.innerText = computerDiceNumber;

    if(userDiceNumber > computerDiceNumber){
        resultParagraph.innerText = "Good job! You win!";
    }
    else if(computerDiceNumber > userDiceNumber){
        resultParagraph.innerText = "So sad! Computer wins :(";
    }
    else{
        resultParagraph.innerText = "Same score!";
    }

});