import React from "react";

export default function Home({ quizzes, onSelectQuiz, onGoCreate }) {
  return (
    <div className="quiz-card home-card">
      <div className="home-header">
        <h2>Mövcud Quizlər</h2>
        <button className="primary-btn" onClick={onGoCreate}>
          + Yeni Quiz Yarat
        </button>
      </div>

      <div className="quiz-grid">
        {quizzes.map((quiz) => (
          <div key={quiz.id} className="quiz-select-item">
            <div>
              <h3>{quiz.title}</h3>
              <p>{quiz.questions.length} sual</p>
            </div>
            <button className="nav-btn" onClick={() => onSelectQuiz(quiz)}>
              Başla
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
