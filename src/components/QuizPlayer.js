import React, { useState } from "react";
import QuizResult from "./QuizResult";

export default function QuizPlayer({ quiz, onGoHome }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = quiz.questions[currentIndex];
  const selectedIndex = answers[currentIndex];

  const handleSelectOption = (optIdx) => {
    setAnswers({
      ...answers,
      [currentIndex]: optIdx
    });
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setAnswers({});
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <QuizResult
        title={quiz.title}
        questions={quiz.questions}
        answers={answers}
        onRestart={handleRestart}
        onGoHome={onGoHome}
      />
    );
  }

  return (
    <div className="quiz-card">
      <div className="quiz-top-bar">
        <button className="back-link" onClick={onGoHome}>
          ← Ana səhifə
        </button>
        <h2 className="quiz-title">{quiz.title}</h2>
        <button className="finish-link" onClick={() => setIsFinished(true)}>
          Bitir
        </button>
      </div>

      <div className="quiz-body">
        <div className="quiz-left">
          <div className="question-box">
            <h3>Question {currentIndex + 1}</h3>
            <p>{currentQuestion.text}</p>
          </div>

          <div className="options-list">
            {currentQuestion.options.map((opt, idx) => (
              <button
                key={idx}
                className={selectedIndex === idx ? "option-btn selected" : "option-btn"}
                onClick={() => handleSelectOption(idx)}
              >
                {opt}
              </button>
            ))}
          </div>

          <div className="nav-buttons">
            <button
              className="nav-btn"
              onClick={handlePrev}
              disabled={currentIndex === 0}
            >
              Prev
            </button>
            <button className="nav-btn" onClick={handleNext}>
              {currentIndex === quiz.questions.length - 1 ? "Finish" : "Next"}
            </button>
          </div>
        </div>

        <div className="palette-box">
          <div className="palette-header">
            <span>
              Question {currentIndex + 1}/{quiz.questions.length}
            </span>
          </div>

          <div className="palette-grid">
            {quiz.questions.map((q, idx) => {
              let circleClass = "palette-circle";
              if (idx === currentIndex) {
                circleClass += " current";
              } else if (answers[idx] !== undefined) {
                circleClass += " answered";
              }

              return (
                <button
                  key={q.id}
                  className={circleClass}
                  onClick={() => setCurrentIndex(idx)}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
