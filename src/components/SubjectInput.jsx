import React from "react";

export default function SubjectInput({ value, onChange }) {
  return (
    <div className="block">
      <label className="label" htmlFor="subject">Enter Subject Line</label>
      <input
        id="subject"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g., Limited-time offer on your favorite items"
        className="input"
        maxLength={120}
      />
    </div>
  );
}