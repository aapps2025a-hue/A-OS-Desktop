// Shared tokenizer and inference for the build-time trained TF-IDF intent model.
const AOSPetAI = (() => {
  const stop = new Set("a an the is are am i me you your my it to of in on at for with and or please can could would will do does did what how have has tell about something some give really very".split(" "));
  function tokens(text) {
    const words = String(text).toLowerCase().replace(/['\u2019]/g, "").match(/[a-z0-9]+/g) || [];
    const useful = words.filter(word => !stop.has(word));
    return useful.concat(words.slice(1).map((word, index) => words[index] + "_" + word));
  }
  function vector(text, idf) {
    const values = {};
    for (const word of tokens(text)) if (Object.hasOwn(idf, word)) values[word] = (values[word] || 0) + idf[word];
    const length = Math.hypot(...Object.values(values)) || 1;
    for (const word of Object.keys(values)) values[word] /= length;
    return values;
  }
  function classify(text, model) {
    const query = vector(text, model.idf);
    const scores = Object.entries(model.centroids).map(([intent, weights]) => ({intent,
      score: Object.entries(query).reduce((sum, [word, value]) => sum + value * (weights[word] || 0), 0)})).sort((a, b) => b.score - a.score);
    const best = scores[0];
    const margin = best.score - (scores[1]?.score || 0);
    return {intent: best.score >= .24 && margin >= .045 ? best.intent : "unknown", score: best.score, margin};
  }
  return {tokens, vector, classify};
})();
if (typeof module !== "undefined") module.exports = AOSPetAI;
