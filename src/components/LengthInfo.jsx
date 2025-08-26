import React from "react";
import { countWords } from "../utils/scoring";

export default function LengthInfo({ subject }) {
  const charCount = subject.length;
  const wordCount = countWords(subject);
  const tooLong = charCount > 60;
  const veryLong = charCount > 80;

  return (
    <div className="panel">
      <h3>Length Check</h3>
      <p><strong>Characters:</strong> {charCount}</p>
      <p><strong>Words:</strong> {wordCount}</p>
      {tooLong && (
        <p className={veryLong ? "warn danger" : "warn"}>
          {veryLong ? "Too long—aim under 60 characters." : "A bit long—consider tightening."}
        </p>
      )}
    </div>
  );
}