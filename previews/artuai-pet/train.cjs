const {tokens, vector} = require("./ai.js");
const examples = require("./training.json");

module.exports = function train() {
  const documents = Object.values(examples).flat();
  const frequencies = {};
  for (const text of documents) for (const token of new Set(tokens(text))) frequencies[token] = (frequencies[token] || 0) + 1;
  const idf = Object.fromEntries(Object.entries(frequencies).map(([token, count]) => [token, Math.log((documents.length + 1) / (count + 1)) + 1]));
  const centroids = {};
  for (const [intent, phrases] of Object.entries(examples)) {
    const sum = {};
    for (const phrase of phrases) for (const [word, weight] of Object.entries(vector(phrase, idf))) sum[word] = (sum[word] || 0) + weight;
    const length = Math.hypot(...Object.values(sum));
    centroids[intent] = Object.fromEntries(Object.entries(sum).map(([word, weight]) => [word, Number((weight / length).toFixed(7))]));
  }
  return {name: "A-OS AI Mini 1.0", algorithm: "TF-IDF nearest-centroid intent classifier", examples: documents.length, idf, centroids};
};
