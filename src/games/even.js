import runGame from "../index.js";
import getRandomInt from "../random.js";

const maxNumber = 100;
const description = 'Answer "yes" if the number is even, otherwise answer "no".';

const isEven = (number) => number % 2 === 0;

function getRound() {
  const number = getRandomInt(1, maxNumber);
  const correctAnswer = isEven(number) ? "yes" : "no";
  return [number, correctAnswer];
}

export default function playEven() {
  runGame(description, getRound);
}
