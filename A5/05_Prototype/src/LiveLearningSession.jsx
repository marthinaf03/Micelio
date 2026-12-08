
import { useState } from 'react'

const questions = [
  {
    question: 'What should you observe first when studying a mushroom?',
    options: [
      'Only its colour',
      'Several characteristics together',
      'Only where it grows',
    ],
    correct: 1,
    explanation:
      'Correct! Mushroom recognition requires observing several characteristics together, rather than relying on a single feature.',
  },
  {
    question: 'Which parts can help you describe a mushroom?',
    options: [
      'Cap, underside and stem',
      'Only the cap',
      'Only its size',
    ],
    correct: 0,
    explanation:
      'Exactly! The cap, underside and stem are useful features to observe and describe during a learning session.',
  },
  {
    question: 'Can a photograph alone confirm that a wild mushroom is safe to eat?',
    options: [
      'Yes, if the photograph is clear',
      'Yes, if an app identifies it',
      'No, an expert in-person assessment is needed',
    ],
    correct: 2,
    explanation:
      'Correct. A photograph or app cannot establish that a wild mushroom is safe to eat. Always seek qualified in-person identification.',
  },
]

function LiveLearningSession({ request, onBack, onComplete }) {
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const answeredCount = Object.keys(answers).length
  const allAnswered = answeredCount === questions.length

  const score = questions.filter(
    (question, index) => answers[index] === question.correct
  ).length

  function submitQuiz(event) {
    event.preventDefault()
    if (allAnswered) setSubmitted(true)
  }

  return (
    <main className="page-content live-session-page">
      <button className="back-button" onClick={onBack}>
        ← Back to my learning path
      </button>

      <div className="page-intro">
        <span className="eyebrow">GUIDED LEARNING · SESSION 01</span>
        <h1>Discover your species.</h1>
        <p>
          Learn to observe mushroom characteristics with the guidance
          of your mentor.
        </p>
      </div>

      <section className="live-session-banner">
        <div>
          <span className="eyebrow light">YOUR LEARNING SESSION</span>
          <h2>{request?.species || 'Mushroom observation'}</h2>
          <p>Mentor: {request?.mentorName || 'Your expert mentor'}</p>
          <span className="session-live-label">
            <span /> LEARNING SESSION
          </span>
        </div>
        <div className="session-banner-icon">🍄</div>
      </section>

      <section className="session-mentor-card">
        <div className="session-mentor-avatar">✦</div>
        <div>
          <span className="eyebrow">YOUR MENTOR</span>
          <h3>{request?.mentorName || 'Your mentor'}</h3>
          <p>
            Welcome! Today we will practise observing and describing
            mushroom characteristics carefully.
          </p>
        </div>
      </section>

      <section className="observation-section">
        <span className="eyebrow">PART 01 · OBSERVE</span>
        <h2>Look closer.</h2>
        <p>
          A careful observation starts by looking at different parts
          of the mushroom. Explore the characteristics below.
        </p>

        <div className="observation-grid">
          <article className="observation-card">
            <div className="observation-icon">🍄</div>
            <h3>The cap</h3>
            <p>
              Observe its shape, colour, surface and overall appearance.
            </p>
          </article>

          <article className="observation-card">
            <div className="observation-icon">🔎</div>
            <h3>The underside</h3>
            <p>
              Notice whether it has gills, pores or another structure.
            </p>
          </article>

          <article className="observation-card">
            <div className="observation-icon">🌿</div>
            <h3>The stem and habitat</h3>
            <p>
              Describe the stem and the environment where the mushroom
              was observed.
            </p>
          </article>
        </div>
      </section>

      <section className="session-quiz-section">
        <div className="quiz-heading">
          <span className="eyebrow">PART 02 · CHECK YOUR KNOWLEDGE</span>
          <h2>What have you learned?</h2>
          <p>
            Answer these three questions to review the main concepts
            from your session.
          </p>
        </div>

        <form onSubmit={submitQuiz}>
          {questions.map((question, index) => (
            <article className="quiz-question" key={index}>
              <span className="quiz-number">QUESTION 0{index + 1}</span>
              <h3>{question.question}</h3>

              <div className="quiz-options">
                {question.options.map((option, optionIndex) => (
                  <label
                    key={optionIndex}
                    className={`quiz-option ${
                      answers[index] === optionIndex ? 'selected' : ''
                    } ${
                      submitted && optionIndex === question.correct
                        ? 'correct'
                        : ''
                    } ${
                      submitted &&
                      answers[index] === optionIndex &&
                      optionIndex !== question.correct
                        ? 'incorrect'
                        : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={optionIndex}
                      checked={answers[index] === optionIndex}
                      disabled={submitted}
                      onChange={() =>
                        setAnswers((previous) => ({
                          ...previous,
                          [index]: optionIndex,
                        }))
                      }
                    />
                    {option}
                  </label>
                ))}
              </div>

              {submitted && (
                <p className="quiz-feedback">
                  {question.explanation}
                </p>
              )}
            </article>
          ))}

          {!submitted ? (
            <div className="quiz-submit-area">
              <span>{answeredCount} of 3 questions answered</span>
              <button
                type="submit"
                className="primary-button"
                disabled={!allAnswered}
              >
                Check my answers →
              </button>
            </div>
          ) : (
            <div className="quiz-results">
              <span className="eyebrow">SESSION RESULTS</span>
              <h3>You scored {score} out of 3.</h3>
              <p>
                {score === 3
                  ? 'Excellent work! You have understood the key observation concepts.'
                  : 'Good effort! Review the explanations and keep practising your observation skills.'}
              </p>
              <button
                type="button"
                className="primary-button"
                onClick={onComplete}
              >
                Complete learning session →
              </button>
            </div>
          )}
        </form>
      </section>

      <section className="session-safety-note">
        <strong>Remember: observation is not identification.</strong>
        <p>
          This educational activity does not identify a mushroom or
          establish whether it is safe to eat. Never consume wild
          mushrooms without qualified in-person identification.
        </p>
      </section>
    </main>
  )
}

export default LiveLearningSession
