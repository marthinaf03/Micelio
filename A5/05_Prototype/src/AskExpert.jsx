
import { useState } from 'react'

function AskExpert({ onBack, onSubmit }) {
  const [photo, setPhoto] = useState(null)
  const [preview, setPreview] = useState('')
  const [photoData, setPhotoData] = useState('')
  const [description, setDescription] = useState('')
  const [location, setLocation] = useState('')
  const [features, setFeatures] = useState('')

  function handlePhoto(event) {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.')
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('Please select an image smaller than 2 MB.')
      return
    }

    setPhoto(file)

    const reader = new FileReader()

    reader.onload = () => {
      setPreview(reader.result)
      setPhotoData(reader.result)
    }

    reader.readAsDataURL(file)
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!photoData || !description.trim() || !location.trim()) {
      alert('Please add a photo, describe your doubt and enter where you found the mushroom.')
      return
    }

    onSubmit({
      id: Date.now(),
      type: 'Ask an expert',
      description: description.trim(),
      location: location.trim(),
      features: features.trim(),
      photoName: photo.name,
      photoData,
      status: 'Awaiting expert review',
      createdAt: new Date().toISOString(),
    })
  }

  return (
    <div className="page-content">
      <button className="back-button" type="button" onClick={onBack}>
        ← Back to dashboard
      </button>

      <div className="page-intro">
        <span className="eyebrow">ASK AN EXPERT · QUICK HELP</span>
        <h1>Let's solve your doubt.</h1>
        <p>
          Share what you found and tell us what you would like to understand.
          An experienced forager can help you investigate it.
        </p>
      </div>

      <form className="expert-form" onSubmit={handleSubmit}>
        <section className="form-section">
          <div className="form-heading">
            <span className="step-number">01</span>
            <div>
              <h2>Add a photograph</h2>
              <p>Upload a clear picture of the mushroom you found.</p>
            </div>
          </div>

          <label className="upload-area">
            {preview ? (
              <img
                src={preview}
                alt="Mushroom uploaded by user"
                className="photo-preview"
              />
            ) : (
              <>
                <span className="upload-icon">↑</span>
                <strong>Choose a photograph</strong>
                <span>JPG, PNG or WEBP · Maximum 2 MB</span>
              </>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handlePhoto}
              hidden
            />
          </label>

          {photo && <p className="file-name">Selected: {photo.name}</p>}
        </section>

        <section className="form-section">
          <div className="form-heading">
            <span className="step-number">02</span>
            <div>
              <h2>Tell us about your finding</h2>
              <p>More context helps the expert understand your question.</p>
            </div>
          </div>

          <label className="field-label" htmlFor="location">
            Where did you find it? *
          </label>
          <input
            id="location"
            className="form-input"
            placeholder="e.g. Beech forest, near a hiking trail"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            required
          />

          <label className="field-label" htmlFor="features">
            What did you notice?
          </label>
          <input
            id="features"
            className="form-input"
            placeholder="e.g. Brown cap, pale stem, growing near trees"
            value={features}
            onChange={(event) => setFeatures(event.target.value)}
          />

          <label className="field-label" htmlFor="description">
            What is your doubt? *
          </label>
          <textarea
            id="description"
            className="form-textarea"
            placeholder="Describe what you would like the expert to help you understand..."
            rows="5"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
          />
        </section>

        <div className="safety-notice">
          <strong>Safety reminder</strong>
          <p>
            Do not eat or taste the mushroom while waiting for an answer.
            A photograph or online opinion cannot establish that a mushroom
            is safe to eat. Seek qualified in-person identification.
          </p>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={onBack}
          >
            Cancel
          </button>

          <button type="submit" className="primary-button">
            Send my doubt →
          </button>
        </div>
      </form>
    </div>
  )
}

export default AskExpert
