import assistantFaq from "../data/assistantFaq";

export const matchFaq = (userInput) => {
  const normalized = userInput.trim().toLowerCase();
  if (!normalized) return null;

  let bestMatch = null;
  let bestScore = 0;

  assistantFaq.forEach((item) => {
    let score = 0;
    item.keywords.forEach((keyword) => {
      if (normalized.includes(keyword.toLowerCase())) score += 1;
    });
    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  });

  return bestScore > 0 ? bestMatch : null;
};