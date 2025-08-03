let userscore = 0;
let compscore = 0;
let choices = document.querySelectorAll(".choice");
let resultmsg = document.getElementById("result");
let userscoremsg = document.getElementById("userscore");
let compscoremsg = document.getElementById("compscore");

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    let userchoice = choice.getAttribute("id");
    let idx = ["rock", "paper", "scissors"];
    let ranidx = Math.floor(Math.random() * 3);
    let compchoice = idx[ranidx];
    playgame(userchoice, compchoice);
  });
});

const playgame = (userchoice, compchoice) => {
  if (userchoice === compchoice) {
    drawgame();
  } else {
    let userwin = true;
    if (compchoice === "rock") {
      userwin = userchoice === "paper" ? true : false;
    } else if (compchoice === "paper") {
      userwin = userchoice === "rock" ? false : true;
    } else {
      userwin = userchoice === "rock" ? true : false;
    }
    result(userwin, userchoice, compchoice);
  }
};

function drawgame() {
  resultmsg.innerText = `Game Drawn! Play Again.`;
  resultmsg.style.backgroundColor = "blue";
}

function result(userwin, userchoice, compchoice) {
  if (userwin) {
    userscore++;
    userscoremsg.innerText = userscore;
    resultmsg.innerText = `You Win! Your ${userchoice} beats computer's ${compchoice}`;
    resultmsg.style.backgroundColor = "green";
  } else {
    compscore++;
    compscoremsg.innerText = compscore;
    resultmsg.innerText = `Computer Win! Computer's ${compchoice} beats your ${userchoice}`;
    resultmsg.style.backgroundColor = "red";
  }
}
