import runGame from "../index.js";
import getRandomInt from "../random.js";

const description = "What number is missing in the progression?";
const minLength = 5;
const maxLength = 10;
const maxStart = 50;
const maxStep = 10;

function buildProgression(start, step, length) {
  const progression = [];

  for (let index = 0; index < length; index += 1) {
    progression.push(start + index * step);
  }

  return progression;
}

function getRound() {
  const start = getRandomInt(1, maxStart);
  const step = getRandomInt(1, maxStep);
  const length = getRandomInt(minLength, maxLength);
  const progression = buildProgression(start, step, length);
  const missingIndex = getRandomInt(0, length - 1);
  const correctAnswer = String(progression[missingIndex]);
  progression[missingIndex] = "..";
  return [progression.join(" "), correctAnswer];
}

export default function playProgression() {
  runGame(description, getRound);
}
