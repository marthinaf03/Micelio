
import { useState } from 'react'

function LearningRequest({ mentor, onBack, onSubmit, initialSpecies }) {
  const [species, setSpecies] = useState(initialSpecies || '')
  const [sessionType, setSessionType] = useState('In-person field session')
  const [date, setDate] = useState('')
  const [goals, setGoals] = useState('')
  const [error, setError] = useState('')

  const availableSpecies = [
    ...new Set([
      ...(initialSpecies ? [initialSpecies] : []),
      ...mentor.species,
    ]),
  ]

  const today = (() => {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  })()

  function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!species) {
      setError('Please select a mushroom species.')
      return
    }

    if (!date || date < today) {
      setError('Please select a valid future date.')
      return
    }

    if (!goals.trim()) {
      setError('Please tell your mentor what you would like to learn.')
      return
    }

    if (!onSubmit) {
      setError('The request could not be submitted.')
      return
    }

    onSubmit({
      id: Date.now(),
      type: 'learning-session',
      title: 'Learning session request',
      mentorName: mentor.name,
      species,
      sessionType,
      preferredDate: date,
      learningGoals: goals.trim(),
      status: 'Awaiting mentor confirmation',
      submittedAt: new Date().toISOString(),
    })
  }

  return (
    <main className="page-content learning-request-page learning-request-redesign">
      <button type="button" className="back-button" onClick={onBack}>
        ← Back to mentor profile
      </button>

      <div className="learning-request-intro">
        <span className="eyebrow">GUIDED LEARNING · STEP 02</span>
        <h1>Plan your learning journey.</h1>
        <p>
          Every expert has something valuable to teach. Choose what you
          want to discover and organise your first learning session.
        </p>
      </div>

      <form className="learning-request-card learning-request-card-redesign" onSubmit={handleSubmit}>
        <div className="learning-request-mentor">
          <div className="learning-request-mentor-photo">
            {mentor.photo ? (
              <img src={mentor.photo} alt={mentor.name} />
            ) : (
              <span>{mentor.initials}</span>
            )}
          </div>

          <div className="learning-request-mentor-info">
            <span className="eyebrow">YOUR SELECTED MENTOR</span>
            <h2>{mentor.name}</h2>
            <p>{mentor.role}</p>
            <span className="learning-mentor-location">
              ⌖ {mentor.location}
            </span>
          </div>

          <div className="learning-mentor-confirmed">
            <span>✓</span>
            Mentor selected
          </div>
        </div>

        <div className="learning-request-progress">
          <span>YOUR SESSION PLAN</span>
          <span>3 steps to complete</span>
        </div>

        <section className="learning-form-section learning-form-redesign">
          <span className="learning-step-badge">01</span>

          <div className="learning-form-content">
            <span className="eyebrow">FIRST · THE SPECIES</span>
            <h2>What would you like to learn?</h2>
            <p className="helper-text">
              Choose the mushroom species you want to recognise with your mentor.
            </p>

            <div className="species-choice-grid">
              {availableSpecies.map((item) => (
                <label
                  key={item}
                  className={`species-choice ${
                    species === item ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="species"
                    value={item}
                    checked={species === item}
                    onChange={(event) => setSpecies(event.target.value)}
                  />
                  <span className="species-choice-icon">🍄</span>
                  <strong>{item}</strong>
                  <small>
                    {species === item ? '✓ Selected' : 'Select species'}
                  </small>
                </label>
              ))}
            </div>
          </div>
        </section>

        <section className="learning-form-section learning-form-redesign">
          <span className="learning-step-badge">02</span>

          <div className="learning-form-content">
            <span className="eyebrow">SECOND · THE EXPERIENCE</span>
            <h2>Choose your learning format</h2>
            <p className="helper-text">
              How would you prefer to meet your mentor?
            </p>

            <div className="learning-format-options">
              <label
                className={`learning-format-option ${
                  sessionType === 'In-person field session' ? 'selected' : ''
                }`}
              >
                <input
                  type="radio"
                  name="sessionType"
                  value="In-person field session"
                  checked={sessionType === 'In-person field session'}
                  onChange={(event) => setSessionType(event.target.value)}
                />
                <span className="format-icon">🌲</span>
                <strong>Field session</strong>
                <small>Explore the forest together and learn in nature.</small>
                <span className="format-selection">
                  {sessionType === 'In-person field session' ? '✓ Selected' : 'Choose format'}
                </span>
              </label>

              <label
                className={`learning-format-option ${
                  sessionType === 'Online learning session' ? 'selected' : ''
                }`}
              >
                <input
                  type="radio"
                  name="sessionType"
                  value="Online learning session"
                  checked={sessionType === 'Online learning session'}
                  onChange={(event) => setSessionType(event.target.value)}
                />
                <span className="format-icon">💻</span>
                <strong>Online session</strong>
                <small>Learn remotely through a guided lesson.</small>
                <span className="format-selection">
                  {sessionType === 'Online learning session' ? '✓ Selected' : 'Choose format'}
                </span>
              </label>
            </div>
          </div>
        </section>

        <section className="learning-form-section learning-form-redesign">
          <span className="learning-step-badge">03</span>

          <div className="learning-form-content learning-fields">
            <span className="eyebrow">THIRD · YOUR AVAILABILITY</span>
            <h2>When would you like to start?</h2>
            <p className="helper-text">
              Select a preferred date. Your mentor will confirm availability.
            </p>

            <label className="learning-field">
              Preferred date
              <input
                type="date"
                min={today}
                value={date}
                onChange={(event) => setDate(event.target.value)}
                required
              />
            </label>

            <label className="learning-field">
              What would you like to learn?
              <textarea
                rows="5"
                value={goals}
                onChange={(event) => setGoals(event.target.value)}
                placeholder="Tell your mentor about your learning goals. For example: I would like to recognise this species, understand its main characteristics and learn how to observe it in its natural habitat..."
                required
              />
            </label>
          </div>
        </section>

        <div className="learning-safety-note learning-safety-redesign">
          <span className="learning-safety-icon">✳</span>
          <div>
            <strong>Learning responsibly</strong>
            <p>
              This session helps develop your identification skills.
              Never consume a wild mushroom based only on an app,
              photograph or learning session. Always seek qualified
              in-person identification.
            </p>
          </div>
        </div>

        {error && (
          <p className="form-error learning-request-error" role="alert">
            {error}
          </p>
        )}

        <div className="form-actions learning-request-actions">
          <button type="button" className="secondary-button" onClick={onBack}>
            Cancel
          </button>

          <button type="submit" className="primary-button">
            Send learning request →
          </button>
        </div>
      </form>
    </main>
  )
}

export default LearningRequest
