import runGame from "../index.js";
import getRandomInt from "../random.js";

const description = 'Answer "yes" if given number is prime. Otherwise answer "no".';
const maxNumber = 100;

function isPrime(number) {
  if (number < 2) {
    return false;
  }

  for (let divisor = 2; divisor * divisor <= number; divisor += 1) {
    if (number % divisor === 0) {
      return false;
    }
  }

  return true;
}

function getRound() {
  const number = getRandomInt(1, maxNumber);
  const correctAnswer = isPrime(number) ? "yes" : "no";
  return [number, correctAnswer];
}

export default function playPrime() {
  runGame(description, getRound);
}
