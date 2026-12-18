import { useMemo, useState } from 'react'

const catalogSpecies = [
  'Porcini',
  'Fly agaric',
  'Chanterelle',
  'Death cap',
  'Oyster mushroom',
  'Parasol mushroom',
  'Morel',
  'Shaggy inkcap',
  'Bay bolete',
  'False chanterelle',
]

function LearningRequest({ mentor, onBack, onSubmit, initialSpecies }) {
  const [species, setSpecies] = useState(initialSpecies || '')
  const [sessionType, setSessionType] = useState('In-person field session')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [goals, setGoals] = useState('')
  const [error, setError] = useState('')
  const [reviewing, setReviewing] = useState(false)

  const availableSpecies = useMemo(() => {
    const ordered = [...new Set([...catalogSpecies, ...(mentor.species || []), ...(initialSpecies ? [initialSpecies] : [])])]
    return ordered
  }, [mentor.species, initialSpecies])

  const minDate = (() => {
    const nextDay = new Date()
    nextDay.setDate(nextDay.getDate() + 1)
    const year = nextDay.getFullYear()
    const month = String(nextDay.getMonth() + 1).padStart(2, '0')
    const day = String(nextDay.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  })()

  const mentorCoversSpecies = !species || (mentor.species || []).some(
    (item) => item.toLowerCase() === species.toLowerCase()
  )

  function validateAndReview(event) {
    event.preventDefault()
    setError('')
    if (!species) return setError('Please select a species or choose “I’m not sure yet”.')
    if (!date || date < minDate) return setError('Please select a date from tomorrow onwards.')
    if (!goals.trim()) return setError('Please tell your mentor what you would like to learn.')
    setReviewing(true)
  }

  function confirmRequest() {
    if (!onSubmit) {
      setError('The request could not be submitted. Please try again.')
      setReviewing(false)
      return
    }
    onSubmit({
      id: Date.now(),
      type: 'learning-session',
      title: 'Learning session request',
      mentorName: mentor.name,
      mentorRole: mentor.role,
      species,
      sessionType,
      preferredDate: date,
      preferredTime: time || 'Flexible',
      learningGoals: goals.trim(),
      status: 'Awaiting mentor confirmation',
      submittedAt: new Date().toISOString(),
    })
  }

  return (
    <main className="page-content learning-request-page learning-request-redesign">
      <button type="button" className="back-button" onClick={reviewing ? () => setReviewing(false) : onBack}>
        ← {reviewing ? 'Back to edit request' : 'Back to mentor profile'}
      </button>

      <div className="learning-request-intro">
        <span className="eyebrow">GUIDED LEARNING · {reviewing ? 'FINAL REVIEW' : 'SESSION PLANNER'}</span>
        <h1>{reviewing ? 'Review your request.' : 'Plan your learning journey.'}</h1>
        <p>
          {reviewing
            ? 'Check the details below before sending your request to the mentor.'
            : 'Choose what you want to discover and organise your first learning session.'}
        </p>
      </div>

      {reviewing ? (
        <section className="learning-request-card learning-request-card-redesign request-review-card">
          <div className="learning-request-mentor">
            <div className="learning-request-mentor-photo">
              {mentor.photo ? <img src={mentor.photo} alt={mentor.name} /> : <span>{mentor.initials}</span>}
            </div>
            <div className="learning-request-mentor-info">
              <span className="eyebrow">YOUR SELECTED MENTOR</span>
              <h2>{mentor.name}</h2>
              <p>{mentor.role}</p>
              <span className="learning-mentor-location">⌖ {mentor.location}</span>
            </div>
            <div className="learning-mentor-confirmed"><span>✓</span> Mentor selected</div>
          </div>
          <div className="request-review-heading">
            <span className="eyebrow">REQUEST SUMMARY</span>
            <h2>Your learning session</h2>
          </div>
          <dl className="request-review-list">
            <div><dt>Species or topic</dt><dd>{species}</dd></div>
            <div><dt>Learning format</dt><dd>{sessionType === 'In-person field session' ? 'Field session' : 'Online session'}</dd></div>
            <div><dt>Preferred date</dt><dd>{new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}</dd></div>
            <div><dt>Preferred time</dt><dd>{time || 'Flexible'}</dd></div>
            <div><dt>Learning goals</dt><dd>{goals.trim()}</dd></div>
          </dl>
          {!mentorCoversSpecies && (
            <div className="learning-review-note">
              This topic is not listed among {mentor.name.split(' ')[0]}’s usual topics. The mentor can review your request and let you know whether they can support it.
            </div>
          )}
          <div className="learning-review-note">
            Sending this form creates a request, not a confirmed booking. Your mentor must confirm availability separately.
          </div>
          {error && <p className="form-error learning-request-error" role="alert">{error}</p>}
          <div className="form-actions learning-request-actions">
            <button type="button" className="secondary-button" onClick={() => setReviewing(false)}>Edit request</button>
            <button type="button" className="primary-button" onClick={confirmRequest}>Confirm & send request →</button>
          </div>
        </section>
      ) : (
        <form className="learning-request-card learning-request-card-redesign" onSubmit={validateAndReview}>
          <div className="learning-request-mentor">
            <div className="learning-request-mentor-photo">
              {mentor.photo ? <img src={mentor.photo} alt={mentor.name} /> : <span>{mentor.initials}</span>}
            </div>
            <div className="learning-request-mentor-info">
              <span className="eyebrow">YOUR SELECTED MENTOR</span>
              <h2>{mentor.name}</h2>
              <p>{mentor.role}</p>
              <span className="learning-mentor-location">⌖ {mentor.location}</span>
            </div>
            <div className="learning-mentor-confirmed"><span>✓</span> Mentor selected</div>
          </div>

          <div className="learning-request-progress">
            <span>YOUR SESSION PLAN</span><span>3 steps to complete</span>
          </div>

          <section className="learning-form-section learning-form-redesign">
            <span className="learning-step-badge">01</span>
            <div className="learning-form-content">
              <span className="eyebrow">FIRST · THE SPECIES</span>
              <h2>What would you like to learn?</h2>
              <p className="helper-text">Choose a topic from the field guide, or ask your mentor for help choosing one.</p>
              <div className="species-choice-grid learning-species-grid">
                {availableSpecies.map((item) => (
                  <label key={item} className={`species-choice ${species === item ? 'selected' : ''}`}>
                    <input type="radio" name="species" value={item} checked={species === item} onChange={(event) => setSpecies(event.target.value)} />
                    <span className="species-choice-icon">🍄</span>
                    <strong>{item}</strong>
                    <small>{species === item ? '✓ Selected' : 'Select topic'}</small>
                  </label>
                ))}
                <label className={`species-choice species-unsure-choice ${species === 'Not sure yet' ? 'selected' : ''}`}>
                  <input type="radio" name="species" value="Not sure yet" checked={species === 'Not sure yet'} onChange={(event) => setSpecies(event.target.value)} />
                  <span className="species-choice-icon">✳</span>
                  <strong>I’m not sure yet</strong>
                  <small>{species === 'Not sure yet' ? '✓ Selected' : 'Choose with your mentor'}</small>
                </label>
              </div>
              {species && species !== 'Not sure yet' && !mentorCoversSpecies && (
                <p className="learning-topic-caveat">This species is not listed among this mentor’s usual topics. You can still submit a request and the mentor can review it.</p>
              )}
            </div>
          </section>

          <section className="learning-form-section learning-form-redesign">
            <span className="learning-step-badge">02</span>
            <div className="learning-form-content">
              <span className="eyebrow">SECOND · THE EXPERIENCE</span>
              <h2>Choose your learning format</h2>
              <p className="helper-text">How would you prefer to meet your mentor?</p>
              <div className="learning-format-options">
                <label className={`learning-format-option ${sessionType === 'In-person field session' ? 'selected' : ''}`}>
                  <input type="radio" name="sessionType" value="In-person field session" checked={sessionType === 'In-person field session'} onChange={(event) => setSessionType(event.target.value)} />
                  <span className="format-icon">🌲</span>
                  <strong>Field session</strong>
                  <small>Explore outdoor habitats together, practise observation and discuss responsible field techniques.</small>
                  <span className="format-selection">{sessionType === 'In-person field session' ? '✓ Selected' : 'Choose format'}</span>
                </label>
                <label className={`learning-format-option ${sessionType === 'Online learning session' ? 'selected' : ''}`}>
                  <input type="radio" name="sessionType" value="Online learning session" checked={sessionType === 'Online learning session'} onChange={(event) => setSessionType(event.target.value)} />
                  <span className="format-icon">💻</span>
                  <strong>Online session</strong>
                  <small>Learn remotely through a guided lesson, image discussion and species observation exercises.</small>
                  <span className="format-selection">{sessionType === 'Online learning session' ? '✓ Selected' : 'Choose format'}</span>
                </label>
              </div>
            </div>
          </section>

          <section className="learning-form-section learning-form-redesign">
            <span className="learning-step-badge">03</span>
            <div className="learning-form-content learning-fields">
              <span className="eyebrow">THIRD · YOUR AVAILABILITY</span>
              <h2>When would you like to start?</h2>
              <p className="helper-text">Choose a preferred date and, if useful, a time window. The mentor will confirm availability.</p>
              <label className="learning-field">Preferred date
                <input type="date" min={minDate} value={date} onChange={(event) => setDate(event.target.value)} required />
              </label>
              <label className="learning-field">Preferred time <span className="optional-label">(optional)</span>
                <select value={time} onChange={(event) => setTime(event.target.value)}>
                  <option value="">No preference</option>
                  <option value="Morning (09:00–12:00)">Morning (09:00–12:00)</option>
                  <option value="Afternoon (12:00–17:00)">Afternoon (12:00–17:00)</option>
                  <option value="Evening (17:00–20:00)">Evening (17:00–20:00)</option>
                </select>
              </label>
              <label className="learning-field">What would you like to learn?
                <textarea rows="5" value={goals} onChange={(event) => setGoals(event.target.value)} placeholder="Tell your mentor about your learning goals. For example: I would like to understand the main characteristics of this species and learn how to observe it in its natural habitat..." required />
              </label>
            </div>
          </section>

          <div className="learning-safety-note learning-safety-redesign">
            <span className="learning-safety-icon">✳</span>
            <div><strong>Learning responsibly</strong><p>This session helps develop your observation skills. Never consume a wild mushroom based only on an app, photograph or learning session. Always seek qualified in-person identification.</p></div>
          </div>
          {error && <p className="form-error learning-request-error" role="alert">{error}</p>}
          <div className="form-actions learning-request-actions">
            <button type="button" className="secondary-button" onClick={onBack}>Cancel</button>
            <button type="submit" className="primary-button">Review request →</button>
          </div>
        </form>
      )}
    </main>
  )
}

export default LearningRequest
