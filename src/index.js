import readlineSync from "readline-sync";
import greet from "./cli.js";

const roundCount = 3;

export function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function runGame(description, getRound) {
  const name = greet();
  console.log(description);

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
