export const QUOTES = [
  { text: "Small progress is still progress.", author: "" },
  { text: "Focus on the next step, not the whole staircase.", author: "" },
  { text: "Done is better than perfect.", author: "" },
];

export function getRandomQuote() {
  const idx = Math.floor(Math.random() * QUOTES.length);
  return QUOTES[idx];
}
