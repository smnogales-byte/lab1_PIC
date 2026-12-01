const TextAnswer = ({ questionId }) => (
  <textarea
    id={`question-${questionId}-answer`}
    name={`question-${questionId}`}
    rows={4}
    aria-labelledby={`question-${questionId}-legend`}
  />
);

export default TextAnswer;
