import { useEffect, useState } from "react";

function Result({ score, totalQuestions, userAnswers, onRestart }) {
  const [showReview, setShowReview] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    return Number(localStorage.getItem("miniQuizBestScore")) || 0;
  });
  const currentReview = userAnswers[reviewIndex];
  const isFirstReview = reviewIndex === 0;
  const isLastReview = reviewIndex === userAnswers.length - 1;
  const displayedBestScore = Math.max(score, bestScore);
  const scorePercentage = (score / totalQuestions) * 100;
  const scoreCircleStyle = {
    background: `conic-gradient(#0f766e ${scorePercentage}%, #dc2626 ${scorePercentage}% 100%)`
  };

  useEffect(() => {
    if (score > bestScore) {
      localStorage.setItem("miniQuizBestScore", score);
      setBestScore(score);
    }
  }, [score, bestScore]);

  let scoreMessage = "Keep practicing!";
  let performanceMessage =
    "You are still learning the basics. Review the answers and try again.";

  if (scorePercentage >= 80) {
    scoreMessage = "Great job!";
    performanceMessage =
      "You understand React basics well. Try building a small component project next.";
  } else if (scorePercentage >= 50) {
    scoreMessage = "Good try!";
    performanceMessage =
      "You know some React basics. Review the missed answers and practice the confusing parts.";
  }

  function handleReviewClick() {
    setShowReview(true);
  }

  function showPreviousReview() {
    if (!isFirstReview) {
      setReviewIndex(reviewIndex - 1);
    }
  }

  function showNextReview() {
    if (!isLastReview) {
      setReviewIndex(reviewIndex + 1);
    }
  }

  function showReviewItem(index) {
    setReviewIndex(index);
  }

  if (showReview) {
    return (
      <div className="review-page">
        <h2>Question Review</h2>

        <div className="review-dots">
          {userAnswers.map((answer, index) => (
            <button
              className={`review-dot ${
                answer.isCorrect ? "dot-correct" : "dot-wrong"
              } ${reviewIndex === index ? "active-dot" : ""}`}
              key={answer.question}
              type="button"
              onClick={() => showReviewItem(index)}
              aria-label={`Review question ${index + 1}`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        {currentReview && (
          <div
            className={`review-item ${
              currentReview.isCorrect ? "correct-answer" : "wrong-answer"
            }`}
          >
            <p className="review-count">
              Review {reviewIndex + 1} of {totalQuestions}
            </p>

            <p className="review-question">
              {reviewIndex + 1}. {currentReview.question}
            </p>

            <p>
              Your answer:{" "}
              <strong
                className={
                  currentReview.isCorrect ? "user-correct-text" : "user-wrong-text"
                }
              >
                {currentReview.selectedAnswer}
              </strong>
            </p>

            <p className="correct-answer-text">
              Correct answer: <strong>{currentReview.correctAnswer}</strong>
            </p>

            <p className="answer-reason">
              <strong>Why this is correct: </strong>
              {currentReview.reason}
            </p>
          </div>
        )}

        <div className="review-buttons">
          <button
            className="small-button"
            type="button"
            onClick={showPreviousReview}
            disabled={isFirstReview}
          >
            Previous
          </button>

          <button
            className="small-button"
            type="button"
            onClick={showNextReview}
            disabled={isLastReview}
          >
            Next
          </button>
        </div>

        <button
          className="back-button"
          type="button"
          onClick={() => setShowReview(false)}
        >
          Back to Result
        </button>
      </div>
    );
  }

  return (
    <div className="result-card">
      {scorePercentage >= 80 && (
        <div className="confetti" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      )}

      <h2>Quiz Completed!</h2>
      <div className="score-circle" style={scoreCircleStyle}>
        <div className="score-circle-content">
          <strong>{score}</strong>
          <span>/ {totalQuestions}</span>
        </div>
      </div>
      <p>
        Your score is <strong>{score}</strong> out of{" "}
        <strong>{totalQuestions}</strong>.
      </p>
      <p className="score-message">{scoreMessage}</p>
      <p className="performance-message">{performanceMessage}</p>
      <p className="best-score">
        Best score: <strong>{displayedBestScore}</strong> / {totalQuestions}
      </p>

      <div className="result-buttons">
        <button
          className="review-toggle-button"
          type="button"
          onClick={handleReviewClick}
        >
          Review Answers
        </button>

        <button className="restart-button" type="button" onClick={onRestart}>
          Try Again
        </button>
      </div>
    </div>
  );
}

export default Result;
