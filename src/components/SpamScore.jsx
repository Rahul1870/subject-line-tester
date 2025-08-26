import React, { useState } from "react";
import { heuristicSpamScore } from "../utils/scoring";
import { checkProfanity } from "../services/spamApi";

export default function SpamScore({ subject }) {
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(null);
  const [details, setDetails] = useState([]);
  const [apiUsed, setApiUsed] = useState(false);
  const disabled = subject.trim().length === 0;

  const handleCheck = async () => {
    setLoading(true);
    setDetails([]);
    try {
      const base = heuristicSpamScore(subject);
      let add = 0;
      let info = [`Heuristic score: ${base}`];

      // Try API (PurgoMalum) to detect profanity; add penalty if present
      let usedApi = false;
      try {
        const hasProfanity = await checkProfanity(subject);
        usedApi = true;
        if (hasProfanity === true) {
          add += 20;
          info.push("Profanity detected via API: +20");
        } else if (hasProfanity === false) {
          info.push("No profanity detected via API");
        } else {
          info.push("API unavailable — skipped profanity check");
        }
      } catch {
        info.push("API error — skipped profanity check");
      }

      const finalScore = Math.min(100, base + add);
      setScore(finalScore);
      setDetails(info);
      setApiUsed(usedApi);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel">
      <h3>Spam Score</h3>
      <button className="btn" onClick={handleCheck} disabled={disabled || loading}>
        {loading ? "Checking..." : "Check Spam Score"}
      </button>

      {score !== null && (
        <div className="result">
          <p className="big"><strong>Score:</strong> {score} / 100</p>
          <p>{score > 50 ? "❌ High chance of being flagged as spam" : "✅ Looks relatively safe"}</p>
          <ul className="details">
            {details.map((d, i) => <li key={i}>{d}</li>)}
          </ul>
          <small className="muted">
            {apiUsed
              ? "Used a free profanity API + heuristics."
              : "Used heuristics; API might be blocked by CORS or temporarily unavailable."}
          </small>
        </div>
      )}
    </div>
  );
}