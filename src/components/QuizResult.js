import React from "react";

export default function QuizResult({ title, questions, answers, onRestart, onGoHome }) {
  const total = questions.length;
  let correct = 0;
  let wrong = 0;
  let empty = 0;

  questions.forEach((q, idx) => {
    const userAns = answers[idx];
    if (userAns === undefined) {
      empty += 1;
    } else if (userAns === q.correctIndex) {
      correct += 1;
    } else {
      wrong += 1;
    }
  });

  const correctPct = Math.round((correct / total) * 100);
  const wrongPct = Math.round((wrong / total) * 100);
  const emptyPct = Math.max(0, 100 - correctPct - wrongPct);

  const correctEnd = (correct / total) * 100;
  const wrongEnd = correctEnd + (wrong / total) * 100;

  const pieStyle = {
    background: `conic-gradient(
      #16a34a 0% ${correctEnd}%,
      #dc2626 ${correctEnd}% ${wrongEnd}%,
      #9ca3af ${wrongEnd}% 100%
    )`
  };

  return (
    <div className="quiz-card result-card">
      <h2>{title} - Nəticə</h2>

      <div className="result-content">
        <div className="pie-chart" style={pieStyle}>
          <div className="pie-center">{correctPct}%</div>
        </div>

        <div className="result-stats">
          <div className="stat-item correct-stat">
            <span className="dot green" />
            <span>Düzgün: <b>{correct}</b> ({correctPct}%)</span>
          </div>
          <div className="stat-item wrong-stat">
            <span className="dot red" />
            <span>Səhv: <b>{wrong}</b> ({wrongPct}%)</span>
          </div>
          <div className="stat-item empty-stat">
            <span className="dot gray" />
            <span>Boş: <b>{empty}</b> ({emptyPct}%)</span>
          </div>
        </div>
      </div>

      <div className="result-actions">
        <button className="nav-btn" onClick={onRestart}>
          Yenidən Başla
        </button>
        <button className="primary-btn" onClick={onGoHome}>
          Ana Səhifə
        </button>
      </div>
    </div>
  );
}
