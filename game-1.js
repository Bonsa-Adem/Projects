
let score = {
  wins: 0,
  loses: 0,
  ties: 0
};

score = JSON.parse(localStorage.getItem(`score`)) || score;

let removeScore = document.querySelector(".js-remove");
removeScore.addEventListener(`click`, ()=>{
  localStorage.removeItem(`score`);
  score = {
    wins: 0,
    loses: 0,
    ties: 0
  };
});

                          /*     THIS IS THE ADDED PART     */

document.body.addEventListener(`keydown`, (event) => {
  if(event.key === `r`){
    playGame(`rock`);
  } else if(event.key === `p`){
    playGame(`paper`);
  } else if(event.key === `s`){
    playGame(`scissors`);
  }
});

function pickComputerMove () {
  const random = Math.random();
  let computerMove = ``;
  if(random > 0 && random <= 1/3) {
    computerMove = `Rock`;
  } else if(random > 1/3 && random <= 2/3){
    computerMove = `Paper`;
  } else if(random > 2/3 && random <= 1) {
    computerMove = `Scissors`;
  };
  return computerMove;
};

let isPlaying = false;
let id;
function autoPlay (){
  if(!isPlaying){
    id = setInterval(
      ()=>{
        let playerMove = pickComputerMove();
        playGame(playerMove);
      }
      ,1000);
      isPlaying = true;
  } else {
    clearInterval(id);
    isPlaying= false;
  }
};


let result = ``;
function playGame (playerMove) {
  let computerMove = pickComputerMove();
  if (computerMove === `Rock`){
    if (playerMove === `Rock`){
      result = `Tie.`;
    } else if (playerMove === `Paper`) {
      result = `You Win.`;
    } else if (playerMove === `Scissors`) {
      result = `You Lose.`
    };

  };

  if (computerMove === `Paper`){
    if (playerMove === `Rock`){
      result = `You Lose.`;
    } else if (playerMove === `Paper`) {
      result = `Tie.`;
    } else if (playerMove === `Scissors`) {
      result = `You Win.`
    }
  };

  if (computerMove === `Scissors`){
    if (playerMove === `Rock`){
      result = `You Win.`;
    } else if (playerMove === `Paper`) {
      result = `You Lose.`;
    } else if (playerMove === `Scissors`) {
      result = `Tie.`
    }
  };

  if(result === `You Win.`){
    score.wins += 1;
  } else if(result === `You Lose.`){
    score.loses += 1;
  } else if (result === `Tie.`) {
    score.ties += 1
  };

localStorage.setItem(`score`, JSON.stringify(score));

const moves = document.querySelector(".moves");
const displayResults = document.querySelector(".results");
const displayScores = document.querySelector(".scores");

displayScores.innerHTML = `Wins: <span class="span1">${score.wins}</span>, Losses: <span class="span1">${score.loses}</span>, Ties: <span class="span1">${score.ties}</span>`;
displayResults.innerHTML = `${result}`;

display();

function display () {
  let sign = ``;
  let sign2 = ``;
  if (playerMove === `Rock`){
    sign = `✊`
  } else if (playerMove === `Paper`) {
    sign = `✋`
  } else if (playerMove === `Scissors`){
    sign = `✌️`
  };
  if (computerMove === `Rock`){
    sign2 = `✊`
  } else if (computerMove === `Paper`) {
    sign2 = `✋`
  } else if (computerMove === `Scissors`){
    sign2 = `✌️`
  };
  moves.innerHTML = `You <span>${sign}</span> <span class="span">-</span> <span>${sign2}</span> Computer`;
};
};



