import React from "react";

export default function Preview({ subject }) {
  const display = subject.trim() || "(Your subject will appear here)";
  const from = "Example Corp";
  const snippet = "Thanks for being with us — exclusive updates inside.";
  return (
    <div className="block">
      <h3>Inbox Preview</h3>
      <div className="inbox">
        <div className="from">{from}</div>
        <div className="subject">{display}</div>
        <div className="snippet">{snippet}</div>
      </div>
    </div>
  );
}