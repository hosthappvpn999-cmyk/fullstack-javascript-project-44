import runGame from "../index.js";
import getRandomInt from "../random.js";

const description = "What is the result of the expression?";
const operators = ["+", "-", "*"];
const maxNumber = 50;

function calculate(left, operator, right) {
  switch (operator) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "*":
      return left * right;
    default:
      throw new Error(`Unknown operator: ${operator}`);
  }
}

function getRound() {
  const left = getRandomInt(1, maxNumber);
  const right = getRandomInt(1, maxNumber);
  const operator = operators[getRandomInt(0, operators.length - 1)];
  const question = `${left} ${operator} ${right}`;
  const correctAnswer = String(calculate(left, operator, right));
  return [question, correctAnswer];
}

export default function playCalc() {
  runGame(description, getRound);
}
