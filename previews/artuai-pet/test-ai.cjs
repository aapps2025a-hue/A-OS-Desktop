const assert = require("node:assert/strict");
const {classify} = require("./ai.js");
const model = require("./train.cjs")();
const cases = {
  "hello there friend": "hello",
  "make me laugh please": "joke",
  "please follow my cursor": "follow",
  "do not follow me": "stay",
  "stop following": "stay",
  "go take a nap": "sleep",
  "wake up please": "wake",
  "do a funny dance": "dance",
  "wave to me": "wave",
  "open pet settings": "edit",
  "choose another pet": "choose",
  "what is the time now": "time",
  "what is the date today": "date",
  "what is my name": "myname",
  "what is your name": "identity",
  "thanks a lot": "thanks",
  "i am feeling sad": "comfort",
  "you are so cute": "compliment",
  "give me a random fact": "fact",
  "how long does sunlight take": "sunlight",
  "why do seasons change": "seasons",
  "a fact about earth": "earth",
  "name all the planets": "solar",
  "how many hearts has an octopus got": "octopus",
  "how does rain happen": "water",
  "who won the election": "unknown",
  "delete my files": "unknown",
  "tell me about the moon": "unknown",
  "what is quantum physics": "unknown",
  "what is the price of bitcoin": "unknown"
};
for (const [text, expected] of Object.entries(cases)) assert.equal(classify(text, model).intent, expected, text);
assert.equal(Object.keys(model.centroids).length, 24);
console.log(`PASS A-OS AI Mini: ${model.examples} training examples, ${Object.keys(cases).length} intent/unknown checks, deterministic offline inference.`);
