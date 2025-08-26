export function countWords(s) {
  const t = s.trim();
  if (!t) return 0;
  return t.split(/\s+/).length;
}

function countExclamations(s) {
  const m = s.match(/!/g);
  return m ? m.length : 0;
}

function uppercaseRatio(s) {
  const letters = s.match(/[A-Za-z]/g);
  if (!letters) return 0;
  const uppers = letters.filter((ch) => ch === ch.toUpperCase());
  return uppers.length / letters.length;
}

export function heuristicSpamScore(subject) {
  const s = subject || "";
  let score = 0;
  const low = s.toLowerCase();

  const spamWords = [
    "free", "win", "winner", "guarantee", "guaranteed", "offer",
    "money", "urgent", "limited time", "click", "buy now", "discount",
    "100%", "act now", "congratulations", "risk-free", "trial", "cash"
  ];

  // keyword penalties
  spamWords.forEach((w) => {
    if (low.includes(w)) score += 10;
  });

  // punctuation & style
  score += Math.min(countExclamations(s) * 5, 20);
  const upr = uppercaseRatio(s);
  if (upr > 0.6 && s.length >= 8) score += 15;

  // length
  if (s.length > 60 && s.length <= 80) score += 10;
  if (s.length > 80) score += 20;

  // emojis (basic range; heuristic)
  const emojiMatches = s.match(/[\u{1F300}-\u{1FAFF}]/gu);
  if (emojiMatches && emojiMatches.length > 0) score += 5;

  return Math.min(100, score);
}