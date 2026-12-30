import React, { useState } from "react";
import { quizSchema } from "../schemas/quizSchema";

function makeEmptyQuestion() {
  return {
    text: "",
    options: ["", "", "", ""],
    correctIndex: 0
  };
}

export default function CreateQuiz({ onSaveQuiz, onCancel }) {
  const [title, setTitle] = useState("");
  const [count, setCount] = useState(1);
  const [questions, setQuestions] = useState([makeEmptyQuestion()]);
  const [errorMsg, setErrorMsg] = useState("");

  const handleCountChange = (e) => {
    let num = Number(e.target.value);
    if (num < 1) num = 1;
    if (num > 30) num = 30;
    setCount(num);

    const newList = [...questions];
    while (newList.length < num) {
      newList.push(makeEmptyQuestion());
    }
    if (newList.length > num) {
      newList.length = num;
    }
    setQuestions(newList);
  };

  const handleTextChange = (index, value) => {
    const newList = [...questions];
    newList[index].text = value;
    setQuestions(newList);
  };

  const handleCorrectChange = (index, optIdx) => {
    const newList = [...questions];
    newList[index].correctIndex = optIdx;
    setQuestions(newList);
  };

  const handleOptionChange = (index, optIdx, value) => {
    const newList = [...questions];
    newList[index].options[optIdx] = value;
    setQuestions(newList);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = quizSchema.safeParse({ title, questions });

    if (!result.success) {
      setErrorMsg(result.error.issues[0].message);
      return;
    }

    setErrorMsg("");
    const readyQuestions = [];
    for (let i = 0; i < result.data.questions.length; i++) {
      const q = result.data.questions[i];
      readyQuestions.push({
        id: i + 1,
        text: q.text,
        options: q.options,
        correctIndex: q.correctIndex
      });
    }

    onSaveQuiz({
      title: result.data.title,
      questions: readyQuestions
    });
  };

  return (
    <form className="quiz-card create-card" onSubmit={handleSubmit}>
      <div className="home-header">
        <h2>Yeni Quiz Yarat</h2>
        <button type="button" className="nav-btn" onClick={onCancel}>
          Geri
        </button>
      </div>

      {errorMsg && <p className="field-error" style={{ marginBottom: "12px" }}>{errorMsg}</p>}

      <div className="create-top-fields">
        <label>
          Quizin adı:
          <input
            type="text"
            placeholder="Məsələn: Tarix Quiz"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label>
          Sual sayı:
          <input
            type="number"
            min="1"
            max="30"
            value={count}
            onChange={handleCountChange}
          />
        </label>
      </div>

      <p className="hint-text">
        Düzgün variantı radio düyməsi ilə seçin. Heç bir sahə boş qala bilməz.
      </p>

      <div className="form-questions-list">
        {questions.map((q, index) => (
          <div key={index} className="form-question-box">
            <h3>Sual {index + 1}</h3>

            <input
              type="text"
              placeholder="Sualın mətni"
              value={q.text}
              onChange={(e) => handleTextChange(index, e.target.value)}
            />

            <div className="form-options-grid">
              {q.options.map((opt, optIdx) => (
                <div key={optIdx} className="form-option-row">
                  <input
                    type="radio"
                    name={`correct-${index}`}
                    checked={q.correctIndex === optIdx}
                    onChange={() => handleCorrectChange(index, optIdx)}
                  />
                  <input
                    type="text"
                    placeholder={`Variant ${optIdx + 1}`}
                    value={opt}
                    onChange={(e) => handleOptionChange(index, optIdx, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="create-actions">
        <button type="submit" className="primary-btn">
          Quizi Yadda Saxla
        </button>
      </div>
    </form>
  );
}
