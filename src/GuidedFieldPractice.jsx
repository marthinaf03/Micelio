
import { useState } from 'react'

const observationTasks = [
  {
    id: 'cap',
    title: 'Observe the cap',
    description: 'Look at its shape, colour and surface.',
    icon: '🍄',
  },
  {
    id: 'underside',
    title: 'Examine the underside',
    description: 'Observe whether it has gills, pores or another structure.',
    icon: '🔎',
  },
  {
    id: 'stem',
    title: 'Look at the stem',
    description: 'Notice its shape, texture, colour and proportions.',
    icon: '🌿',
  },
  {
    id: 'habitat',
    title: 'Explore the habitat',
    description: 'Observe the surrounding trees, soil and vegetation.',
    icon: '🌲',
  },
]

function GuidedFieldPractice({ request, onBack, onComplete }) {
  const storageKey = `micelio-field-practice-${request?.id || 'demo'}`

  const [checkedTasks, setCheckedTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || []
    } catch {
      return []
    }
  })

  const [notes, setNotes] = useState(() => {
    try {
      return localStorage.getItem(`${storageKey}-notes`) || ''
    } catch {
      return ''
    }
  })

  const [error, setError] = useState('')

  const progress = Math.round(
    (checkedTasks.length / observationTasks.length) * 100
  )

  function toggleTask(taskId) {
    const updated = checkedTasks.includes(taskId)
      ? checkedTasks.filter((id) => id !== taskId)
      : [...checkedTasks, taskId]

    setCheckedTasks(updated)
    localStorage.setItem(storageKey, JSON.stringify(updated))
    setError('')
  }

  function updateNotes(value) {
    setNotes(value)
    localStorage.setItem(`${storageKey}-notes`, value)
  }

  function handleComplete() {
    if (checkedTasks.length !== observationTasks.length) {
      setError('Please complete all four observation activities first.')
      return
    }

    if (!notes.trim()) {
      setError('Please add some observations to your field notes.')
      return
    }

    onComplete()
  }

  return (
    <main className="page-content field-practice-page">
      <button className="back-button" onClick={onBack}>
        ← Back to my learning path
      </button>

      <div className="page-intro">
        <span className="eyebrow">GUIDED LEARNING · SESSION 02</span>
        <h1>Explore the forest.</h1>
        <p>
          Put your observation skills into practice and learn how to
          describe a mushroom in its natural environment.
        </p>
      </div>

      <section className="field-practice-hero">
        <div>
          <span className="eyebrow light">YOUR FIELD PRACTICE</span>
          <h2>{request?.species || 'Mushroom observation'}</h2>
          <p>Guided by {request?.mentorName || 'Your expert mentor'}</p>
          <span className="field-session-label">
            <span /> GUIDED FIELD ACTIVITY
          </span>
        </div>
        <div className="field-hero-icon">🌲</div>
      </section>

      <section className="field-location-card">
        <div className="field-location-heading">
          <div>
            <span className="eyebrow">OBSERVATION AREA</span>
            <h2>A closer look at nature.</h2>
          </div>
          <span className="location-tag">FIELD GUIDE</span>
        </div>

        <div className="illustrated-forest">
          <div className="forest-sun">☀</div>
          <div className="forest-tree tree-one">🌲</div>
          <div className="forest-tree tree-two">🌳</div>
          <div className="forest-tree tree-three">🌲</div>
          <div className="forest-mushroom">🍄</div>
          <div className="forest-ground"></div>
          <span className="forest-caption">Observe · Explore · Learn</span>
        </div>

        <p className="field-location-description">
          Take your time to observe the surroundings. Look at the
          environment without disturbing the mushroom or its habitat.
        </p>
      </section>

      <section className="field-checklist-section">
        <div className="field-section-heading">
          <div>
            <span className="eyebrow">PART 01 · OBSERVATION CHECKLIST</span>
            <h2>What can you observe?</h2>
            <p>
              Complete each activity as you explore the mushroom with
              your mentor.
            </p>
          </div>
          <strong>{checkedTasks.length}/4</strong>
        </div>

        <div className="field-progress-track">
          <div
            className="field-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="field-checklist">
          {observationTasks.map((task) => {
            const checked = checkedTasks.includes(task.id)

            return (
              <label
                className={`field-check-item ${checked ? 'checked' : ''}`}
                key={task.id}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleTask(task.id)}
                />

                <span className="field-check-icon">{task.icon}</span>

                <span className="field-check-text">
                  <strong>{task.title}</strong>
                  <small>{task.description}</small>
                </span>

                <span className="field-check-status">
                  {checked ? 'Completed ✓' : 'To observe'}
                </span>
              </label>
            )
          })}
        </div>
      </section>

      <section className="field-notes-section">
        <span className="eyebrow">PART 02 · FIELD NOTES</span>
        <h2>What did you notice?</h2>
        <p>
          Record your observations and anything you discussed with your mentor.
        </p>

        <label className="field-notes-label">
          My observations
          <textarea
            rows="5"
            value={notes}
            onChange={(event) => updateNotes(event.target.value)}
            placeholder="e.g. The cap appears rounded, the surrounding area is humid and several trees are growing nearby..."
          />
        </label>

        <span className="field-notes-saved">
          Your notes are saved automatically on this device.
        </span>
      </section>

      <section className="field-mentor-tip">
        <div className="field-tip-icon">✦</div>
        <div>
          <span className="eyebrow">MENTOR'S TIP</span>
          <h3>Observe before you identify.</h3>
          <p>
            Take time to notice several characteristics together.
            A single feature is never enough to identify a wild mushroom.
          </p>
        </div>
      </section>

      <section className="field-completion-card">
        <div>
          <span className="eyebrow">FINAL CHECK</span>
          <h2>Ready to complete your field practice?</h2>
          <p>
            Complete all four observations and save your field notes
            before moving to the final step.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={handleComplete}
        >
          Complete field practice →
        </button>

        {error && <p className="field-form-error">{error}</p>}
      </section>

      <section className="field-safety-note">
        <strong>Protect yourself and the forest.</strong>
        <p>
          This activity is for educational observation only. Do not
          taste or consume wild mushrooms. Never pick or handle an
          unidentified mushroom without your qualified mentor's guidance.
        </p>
      </section>
    </main>
  )
}

export default GuidedFieldPractice
