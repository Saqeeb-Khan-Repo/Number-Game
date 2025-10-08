
const start = document.getElementById("start");
const minNo = 1;
const MaxNo = 10;
let answer;
let attempt;
let guess;
let running = false;

function startGame() {
  answer = Math.floor(Math.random() * (MaxNo - minNo + 1) + minNo);
  attempt = 0;
  running = true;

  document.getElementById("display").textContent = "";
}

start.onclick = function () {
    startGame();
  while (running) {
    guess = window.prompt(`Guess a Number between ${minNo} - ${MaxNo}`);
    guess = Number(guess);

    if (isNaN(guess)) {
      window.alert(`enter an valid number`);
    } else if (guess < minNo || guess > MaxNo) {
      window.alert(`enter an valid number`);
    } else {
      attempt++;

      if (guess < answer) {
        window.alert(`TOO LESS! try another `);
      } else if (guess > answer) {
        window.alert(`TOO high! try another `);
      } else {
        window.alert(
          `CORRECT! Answer is ${answer} . It took you ${attempt} attempt  `
        );

        total = `CORRECT! Answer is ${answer} . It took you ${attempt} attempt`;
        document.getElementById("display").textContent = total;
        running = false;
      }
    }
  }
};

document.getElementById("reset").onclick = function(){
  startGame();

  document.getElementById("display").textContent = "Game reset . Click to Start Again";
}
