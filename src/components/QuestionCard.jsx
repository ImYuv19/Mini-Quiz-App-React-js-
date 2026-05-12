function QuestionCard({
  questionData,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  correctAnswer,
  onAnswerClick
}) {
  const progressWidth = (questionNumber / totalQuestions) * 100;

  function getOptionClass(option) {
    if (!selectedAnswer) {
      return "option-button";
    }

    if (option === correctAnswer) {
      return "option-button correct-option";
    }

    if (option === selectedAnswer) {
      return "option-button wrong-option";
    }

    return "option-button faded-option";
  }

  const feedbackText =
    selectedAnswer === correctAnswer ? "Correct!" : "Wrong!";

  return (
    <div className="question-card">
      <p className="question-count">
        Question {questionNumber} of {totalQuestions}
      </p>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progressWidth}%` }}
        ></div>
      </div>

      <h2>{questionData.question}</h2>

      <div className="question-tags">
        <span>{questionData.category}</span>
        <span>{questionData.difficulty}</span>
      </div>

      <div className="options">
        {questionData.options.map((option, index) => (
          <button
            className={getOptionClass(option)}
            key={option}
            type="button"
            disabled={Boolean(selectedAnswer)}
            onClick={() => onAnswerClick(option)}
          >
            <span className="option-number">{index + 1}</span>
            {option}
          </button>
        ))}
      </div>

      {selectedAnswer && (
        <p
          className={
            selectedAnswer === correctAnswer
              ? "feedback-text correct-feedback"
              : "feedback-text wrong-feedback"
          }
        >
          {feedbackText}
        </p>
      )}
    </div>
  );
}

export default QuestionCard;
