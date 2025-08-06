function Randomnumber() {
  const result = Math.floor(Math.random() * 6 + 1);
  return result;
}

const DiceOfPlayerOne = Randomnumber().toString();
const DiceOfPlayerTwo = Randomnumber().toString();

document
  .getElementsByClassName("dice-image")[0]
  .setAttribute("src", `./images/dice${DiceOfPlayerOne}.png`);

document
  .getElementsByClassName("dice-image")[1]
  .setAttribute("src", `./images/dice${DiceOfPlayerTwo}.png`);

if (DiceOfPlayerOne > DiceOfPlayerTwo) {
  document.getElementsByClassName("player-status")[0].innerHTML = "Win ✅";
  document.getElementsByClassName("player-status")[1].innerHTML = "Lose ❌";
} else if (DiceOfPlayerOne === DiceOfPlayerTwo) {
  document.getElementsByClassName("player-status")[0].innerHTML = "Tie 😇";
  document.getElementsByClassName("player-status")[1].innerHTML = "Tie 😇";
} else {
  document.getElementsByClassName("player-status")[0].innerHTML = "Lose ❌";
  document.getElementsByClassName("player-status")[1].innerHTML = "Win ✅";
}
