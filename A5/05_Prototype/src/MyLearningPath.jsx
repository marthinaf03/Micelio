
import { useState } from 'react'

const learningSteps = [
  {
    id: 1,
    title: 'Meet your mentor',
    description: 'Get to know your mentor and define your learning goals.',
    icon: '🤝',
  },
  {
    id: 2,
    title: 'Live learning session',
    description: 'Discover the main characteristics of your selected species.',
    icon: '🔎',
  },
  {
    id: 3,
    title: 'Guided field practice',
    description: 'Observe the species in its natural habitat with your mentor.',
    icon: '🌲',
  },
  {
    id: 4,
    title: 'Species unlocked',
    description: 'Complete your learning journey and review what you have learned.',
    icon: '🏆',
  },
]

function MyLearningPath({ request, onFindMentor, onStartSession, onStartFieldPractice }) {
  const storageKey = `micelio-learning-progress-${request?.id || 'demo'}`

  const [completedSteps, setCompletedSteps] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || []
    } catch {
      return []
    }
  })

  const activeStep = learningSteps.find(
    (step) => !completedSteps.includes(step.id)
  )?.id || 4

  const progress = Math.round((completedSteps.length / 4) * 100)
  const isUnlocked = completedSteps.includes(4)

  function completeStep(stepId) {
    const updated = [...new Set([...completedSteps, stepId])]
    setCompletedSteps(updated)
    localStorage.setItem(storageKey, JSON.stringify(updated))
  }

  if (!request) {
    return (
      <main className="page-content learning-path-page">
        <div className="page-intro">
          <span className="eyebrow">YOUR PERSONAL JOURNEY</span>
          <h1>My learning path.</h1>
          <p>
            Your guided learning journey will appear here once you have
            requested a session with a mentor.
          </p>
        </div>

        <div className="learning-empty-card">
          <div className="learning-empty-icon">🌱</div>
          <h2>Your journey starts here.</h2>
          <p>
            Find a mentor, choose a mushroom species and start building
            your recognition skills step by step.
          </p>
          <button className="primary-button" onClick={onFindMentor}>
            Find a mentor →
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="page-content learning-path-page">
      <div className="page-intro">
        <span className="eyebrow">YOUR PERSONAL JOURNEY</span>
        <h1>My learning path.</h1>
        <p>
          Follow your progress and develop your mushroom recognition
          skills with expert guidance.
        </p>
      </div>

      <section className="learning-path-hero">
        <div>
          <span className="eyebrow light">YOUR CURRENT LEARNING GOAL</span>
          <h2>{request.species}</h2>
          <p>Guided by {request.mentorName}</p>
          <span className="learning-path-status">
            {isUnlocked ? 'Learning journey completed' : 'Learning in progress'}
          </span>
        </div>
        <div className="learning-path-hero-icon">🍄</div>
      </section>

      <section className="learning-progress-card">
        <div className="progress-heading">
          <div>
            <span className="eyebrow">YOUR PROGRESS</span>
            <h2>{completedSteps.length} of 4 steps completed</h2>
          </div>
          <strong>{progress}%</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      <section className="learning-timeline">
        <div className="learning-timeline-heading">
          <span className="eyebrow">YOUR LEARNING JOURNEY</span>
          <h2>One step at a time.</h2>
        </div>

        {learningSteps.map((step) => {
          const isCompleted = completedSteps.includes(step.id)
          const isCurrent = activeStep === step.id && !isCompleted
          const isLocked = step.id > activeStep && !isCompleted

          return (
            <article
              className={`learning-step ${
                isCompleted ? 'completed' : ''
              } ${isCurrent ? 'current' : ''} ${
                isLocked ? 'locked' : ''
              }`}
              key={step.id}
            >
              <div className="learning-step-marker">
                {isCompleted ? '✓' : step.id}
              </div>

              <div className="learning-step-content">
                <div className="learning-step-top">
                  <span className="learning-step-icon">{step.icon}</span>
                  <span className="learning-step-label">
                    {isCompleted
                      ? 'COMPLETED'
                      : isCurrent
                        ? 'CURRENT STEP'
                        : 'UPCOMING'}
                  </span>
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>

                {isCurrent && step.id === 1 && (
                  <button
                    className="primary-button"
                    onClick={() => completeStep(1)}
                  >
                    Mark as completed →
                  </button>
                )}

                {isCurrent && step.id === 2 && (
                  <button
                    className="primary-button"
                    onClick={onStartSession}
                  >
                    Start learning session →
                  </button>
                )}

                {isCurrent && step.id === 3 && (
                  <button
                    className="primary-button"
                    onClick={onStartFieldPractice}
                  >
                    Start field practice →
                  </button>
                )}

                {isCurrent && step.id === 4 && (
                  <button
                    className="primary-button"
                    onClick={() => completeStep(4)}
                  >
                    Unlock my species →
                  </button>
                )}

                {isCompleted && (
                  <span className="completed-label">
                    ✓ Step completed
                  </span>
                )}
              </div>
            </article>
          )
        })}
      </section>

      {isUnlocked && (
        <section className="species-unlocked-card">
          <div className="unlocked-icon">🏆</div>
          <span className="eyebrow">NEW ACHIEVEMENT</span>
          <h2>Species unlocked!</h2>
          <p>
            You have completed all the steps in your learning journey
            for {request.species}.
          </p>
        </section>
      )}

      <section className="learning-path-mentor">
        <div className="mentor-small-icon">♙</div>
        <div>
          <span className="eyebrow">YOUR MENTOR</span>
          <h3>{request.mentorName}</h3>
          <p>{request.sessionType}</p>
        </div>
      </section>

      <div className="learning-path-safety">
        <strong>Remember: learn responsibly.</strong>
        <p>
          Completing this learning path does not certify that a mushroom
          is safe to eat. Always seek qualified in-person identification
          before consumption.
        </p>
      </div>
    </main>
  )
}

export default MyLearningPath
