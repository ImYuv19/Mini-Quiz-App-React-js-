import { useEffect, useState } from "react";
import quizQuestions from "../data/quizData.jsx";
import QuestionCard from "./QuestionCard.jsx";
import Result from "./Result.jsx";

function Quiz() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState("");

  const totalQuestions = quizQuestions.length;
  const activeQuestion = quizQuestions[currentQuestion];

  function playSound(type) {
    try {
      const audioContext = new AudioContext();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const soundFrequency =
        type === "correct" ? 700 : type === "wrong" ? 220 : 520;

      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      oscillator.frequency.value = soundFrequency;
      gain.gain.value = 0.08;

      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.16);
    } catch {
      // If the browser blocks audio, the quiz should still work normally.
    }
  }

  useEffect(() => {
    function handleKeyPress(event) {
      const optionIndex = Number(event.key) - 1;

      if (
        !quizStarted ||
        showResult ||
        selectedAnswer ||
        optionIndex < 0 ||
        optionIndex >= activeQuestion.options.length
      ) {
        return;
      }

      handleAnswerClick(activeQuestion.options[optionIndex]);
    }

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [quizStarted, showResult, selectedAnswer, activeQuestion]);

  function startQuiz() {
    setQuizStarted(true);
  }

  function handleAnswerClick(selectedOption) {
    if (selectedAnswer) {
      return;
    }

    const isCorrect = selectedOption === activeQuestion.answer;
    setSelectedAnswer(selectedOption);
    playSound(isCorrect ? "correct" : "wrong");

    // Save the user's answer so we can show it in the review section later.
    setUserAnswers([
      ...userAnswers,
      {
        question: activeQuestion.question,
        selectedAnswer: selectedOption,
        correctAnswer: activeQuestion.answer,
        reason: activeQuestion.reason,
        isCorrect: isCorrect
      }
    ]);

    // Increase score only when the selected option matches the correct answer.
    if (isCorrect) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;

    // Wait a short moment so the user can see if the answer was right or wrong.
    setTimeout(() => {
      if (nextQuestion < totalQuestions) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer("");
      } else {
        playSound("complete");
        setShowResult(true);
      }
    }, 800);
  }

  function restartQuiz() {
    setQuizStarted(false);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setUserAnswers([]);
    setSelectedAnswer("");
  }

  return (
    <section className="quiz-box">
      <h1>Mini Quiz App</h1>

      {!quizStarted ? (
        <div className="start-screen">
          <h2>Ready for a quick React quiz?</h2>
          <p>Test your React basics in five quick questions.</p>

          <button className="start-button" type="button" onClick={startQuiz}>
            Start Quiz
          </button>
        </div>
      ) : showResult ? (
        <Result
          score={score}
          totalQuestions={totalQuestions}
          userAnswers={userAnswers}
          onRestart={restartQuiz}
        />
      ) : (
        <QuestionCard
          questionData={activeQuestion}
          questionNumber={currentQuestion + 1}
          totalQuestions={totalQuestions}
          selectedAnswer={selectedAnswer}
          correctAnswer={activeQuestion.answer}
          onAnswerClick={handleAnswerClick}
        />
      )}
    </section>
  );
}

export default Quiz;
