import readlineSync from "readline-sync";
import greet from "../cli.js";

const maxNumber = 100;
const roundCount = 3;

const isEven = (number) => number % 2 === 0;

function getRound() {
  const number = Math.floor(Math.random() * maxNumber) + 1;
  const correctAnswer = isEven(number) ? "yes" : "no";
  return [number, correctAnswer];
}

export default function playEven() {
  const name = greet();
  console.log('Answer "yes" if the number is even, otherwise answer "no".');

  for (let round = 0; round < roundCount; round += 1) {
    const [question, correctAnswer] = getRound();
    console.log(`Question: ${question}`);
    const answer = readlineSync.question("Your answer: ", { keepWhitespace: true });

    if (answer !== correctAnswer) {
      console.log(`'${answer}' is the wrong answer ;(. The correct answer was '${correctAnswer}'.`);
      console.log(`Let's try again, ${name}!`);
      return;
    }

    console.log("Correct!");
  }

  console.log(`Congratulations, ${name}!`);
}
