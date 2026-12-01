const formatProgress = (number, total) => `Pregunta ${number} de ${total}`;

const QuestionCard = ({ question, number, total, children }) => (
  <fieldset
    className="question-card"
    aria-describedby={`question-${question.id}-progress`}
  >
    <legend id={`question-${question.id}-legend`}>{question.text}</legend>
    <p id={`question-${question.id}-progress`}>
      {formatProgress(number, total)}
    </p>
    {children}
  </fieldset>
);

export default QuestionCard;
