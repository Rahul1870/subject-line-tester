import React, { useState } from "react";
import SubjectInput from "./components/SubjectInput";
import LengthInfo from "./components/LengthInfo";
import SpamScore from "./components/SpamScore";
import Preview from "./components/Preview";

export default function App() {
  const [subject, setSubject] = useState("");

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Subject & Email Line Tester</h1>
        <p className="subtitle">Check length • Estimate spam score • Preview inbox line</p>
      </header>

      <main className="container">
        <section className="card">
          <SubjectInput
            value={subject}
            onChange={setSubject}
          />

          <div className="grid-two">
            <LengthInfo subject={subject} />
            <SpamScore subject={subject} />
          </div>

          <Preview subject={subject} />
        </section>

        <section className="card tips">
          <h3>Best Practices</h3>
          <ul>
            <li>Keep subjects under <strong>60 characters</strong>.</li>
            <li>Avoid clickbait words like <em>FREE, WIN, 100% GUARANTEED</em>.</li>
            <li>Limit punctuation and ALL CAPS.</li>
          </ul>
        </section>
      </main>

      <footer className="footer">
        <small>Assignment: Frontend Internship • Built with React</small>
      </footer>
    </div>
  );
}