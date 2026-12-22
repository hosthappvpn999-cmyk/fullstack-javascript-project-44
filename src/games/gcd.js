import runGame from "../index.js";
import getRandomInt from "../random.js";

const description = "Find the greatest common divisor of given numbers.";
const maxNumber = 100;

function findGcd(first, second) {
  let a = first;
  let b = second;

  while (b !== 0) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }

  return a;
}

function getRound() {
  const first = getRandomInt(1, maxNumber);
  const second = getRandomInt(1, maxNumber);
  const question = `${first} ${second}`;
  const correctAnswer = String(findGcd(first, second));
  return [question, correctAnswer];
}

export default function playGcd() {
  runGame(description, getRound);
}
