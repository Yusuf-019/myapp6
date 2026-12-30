import React, { useRef, useState } from "react";
import { initialQuizzes } from "./data/initialQuizzes";
import Home from "./components/Home";
import CreateQuiz from "./components/CreateQuiz";
import QuizPlayer from "./components/QuizPlayer";
import "./App.css";

export default function App() {
  const [quizzes, setQuizzes] = useState(initialQuizzes);
  const [screen, setScreen] = useState("home");
  const [activeQuiz, setActiveQuiz] = useState(null);
  const nextQuizId = useRef(initialQuizzes.length + 1);

  const handleSelectQuiz = (quiz) => {
    setActiveQuiz(quiz);
    setScreen("play");
  };

  const handleSaveQuiz = (newQuizData) => {
    const newQuiz = {
      id: nextQuizId.current,
      ...newQuizData
    };
    nextQuizId.current += 1;
    setQuizzes([...quizzes, newQuiz]);
    setScreen("home");
  };

  const handleGoHome = () => {
    setActiveQuiz(null);
    setScreen("home");
  };

  return (
    <div className="app-bg">
      <div className="header-pill">
        <h1>Quiz Application UI</h1>
      </div>

      {screen === "home" && (
        <Home
          quizzes={quizzes}
          onSelectQuiz={handleSelectQuiz}
          onGoCreate={() => setScreen("create")}
        />
      )}

      {screen === "create" && (
        <CreateQuiz
          onSaveQuiz={handleSaveQuiz}
          onCancel={handleGoHome}
        />
      )}

      {screen === "play" && activeQuiz && (
        <QuizPlayer
          quiz={activeQuiz}
          onGoHome={handleGoHome}
        />
      )}
    </div>
  );
}
