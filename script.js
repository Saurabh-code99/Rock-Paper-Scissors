let userScore = 0;
let compScore = 0;

const choises = document.querySelectorAll(".image");
const msg = document.querySelector(".msg");
let userNumber = document.querySelector(".number-u");
let compNumber = document.querySelector(".number-c");

choises.forEach((image) => {
  image.addEventListener("click", (e) => {
    let userChoise = image.getAttribute("id");
    playGame(userChoise);
  });
});

function playGame(userChoise) {
  let options = ["rock", "paper", "scissors"];
  let idx = Math.floor(Math.random() * 3);
  let compChoise = options[idx];

  if (userChoise === compChoise) {
    msg.innerText = "Game draw";
    msg.style.backgroundColor = "black";
  } else {
    if (userChoise === "rock") {
      if (compChoise === "scissors") {
        msg.innerText = "You win";
        userScore++;
        userNumber.innerText = userScore;
        msg.style.backgroundColor = "green";
      } else {
        msg.innerText = "You lose";
        compScore++;
        compNumber.innerText = compScore;
        msg.style.backgroundColor = "red";
      }
    } else if (userChoise === "paper") {
      if (compChoise === "rock") {
        msg.innerText = "You win";
        userScore++;
        userNumber.innerText = userScore;
        msg.style.backgroundColor = "green";
      } else {
        msg.innerText = "You lose";
        compScore++;
        compNumber.innerText = compScore;
        msg.style.backgroundColor = "red";
      }
    } else {
      if (compChoise === "paper") {
        msg.innerText = "You win";
        userScore++;
        userNumber.innerText = userScore;
        msg.style.backgroundColor = "green";
      } else {
        msg.innerText = "You lose";
        compScore++;
        compNumber.innerText = compScore;
        msg.style.backgroundColor = "red";
      }
    }
  }
}
