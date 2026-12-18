
import { useEffect, useRef, useState } from 'react'

function CheckHarvest({ onSubmit, onBack, onViewRequests }) {
  const [photos, setPhotos] = useState([])
  const previewUrls = useRef([])
  const [location, setLocation] = useState('')
  const [date, setDate] = useState('')
  const [description, setDescription] = useState('')
  const [doubts, setDoubts] = useState('')
  const [reviewer, setReviewer] = useState('Expert forager')
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    return () => previewUrls.current.forEach((url) => URL.revokeObjectURL(url))
  }, [])

  function handlePhotos(event) {
    const selectedFiles = Array.from(event.target.files || [])
    const remainingSlots = 5 - photos.length

    if (selectedFiles.length > remainingSlots) {
      setError('You can upload a maximum of five photographs.')
      event.target.value = ''
      return
    }

    const validFiles = selectedFiles.filter(
      (file) =>
        ['image/jpeg', 'image/png', 'image/webp'].includes(file.type) &&
        file.size <= 2 * 1024 * 1024
    )

    if (validFiles.length !== selectedFiles.length) {
      setError('Use JPG, PNG or WEBP images, maximum 2 MB each.')
    } else {
      setError('')
    }

    const newPhotos = validFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name,
    }))

    previewUrls.current.push(...newPhotos.map((photo) => photo.preview))
    setPhotos((previous) => [...previous, ...newPhotos])
    event.target.value = ''
  }

  function removePhoto(index) {
    setPhotos((previous) => {
      const photoToRemove = previous[index]
      URL.revokeObjectURL(photoToRemove.preview)
      return previous.filter((_, i) => i !== index)
    })
  }

  function readPhotos(files) {
    return Promise.all(
      files.map(
        (file) =>
          new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.onload = () => resolve(reader.result)
            reader.onerror = reject
            reader.readAsDataURL(file)
          })
      )
    )
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (photos.length === 0) {
      setError('Please upload at least one photograph.')
      return
    }

    if (!onSubmit) {
      setError('The request could not be submitted. Please try again.')
      return
    }

    try {
      const photoData = await readPhotos(photos.map((photo) => photo.file))

      const newRequest = {
        id: Date.now(),
        type: 'harvest-check',
        title: 'Harvest review request',
        photos: photoData,
        location,
        date,
        description,
        doubts,
        reviewer,
        status: 'Awaiting expert review',
        submittedAt: new Date().toISOString(),
      }

      onSubmit(newRequest)
      setSuccess(true)
    } catch {
      setError(
        'The photos could not be processed. Try using fewer or smaller images.'
      )
    }
  }

  if (success) {
    return (
      <main className="page-content harvest-page">
        <section className="harvest-card success-card">
          <span className="success-icon">✓</span>
          <p className="eyebrow">REQUEST SUBMITTED</p>
          <h2>Your harvest is awaiting review.</h2>
          <p>
            Your photographs and harvest details have been saved in My Requests.
          </p>

          <div className="safety-message">
            <strong>Safety reminder</strong>
            <p>
              Do not eat or taste any mushroom while waiting for a response.
              An online review cannot guarantee edibility. Seek qualified
              in-person identification.
            </p>
          </div>

          <button
            type="button"
            className="primary-button"
            onClick={onViewRequests}
          >
            Go to My Requests →
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className="page-content harvest-page">
      <div className="page-intro">
        <span className="eyebrow">ASK AN EXPERT · HARVEST REVIEW</span>
        <h1>Check your harvest.</h1>
        <p>
          Before cooking your harvest, ask an experienced forager or mycologist
          to review what you have collected.
        </p>
      </div>

      <form className="harvest-card" onSubmit={handleSubmit}>
        <section className="harvest-section">
          <span className="step-number">01</span>
          <div className="harvest-section-content">
            <h2>Add photographs</h2>
            <p className="helper-text">
              Upload clear pictures of the mushrooms you collected. You can add
              up to five images.
            </p>

            <label className="harvest-upload">
              <span className="upload-icon">↑</span>
              <strong>Choose photographs</strong>
              <span>JPG, PNG or WEBP · Maximum 2 MB each</span>
              <span className="upload-button-text">Browse files</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handlePhotos}
              />
            </label>

            {photos.length > 0 && (
              <div className="harvest-photo-grid">
                {photos.map((photo, index) => (
                  <div className="harvest-photo-item" key={`${photo.name}-${index}`}>
                    <img src={photo.preview} alt={`Mushroom photo ${index + 1}`} />
                    <button
                      type="button"
                      className="remove-photo"
                      onClick={() => removePhoto(index)}
                      aria-label={`Remove ${photo.name}`}
                    >
                      ×
                    </button>
                    <span>{photo.name}</span>
                  </div>
                ))}
              </div>
            )}

            <p className="photo-count">{photos.length} of 5 photographs added</p>
          </div>
        </section>

        <section className="harvest-section">
          <span className="step-number">02</span>
          <div className="harvest-section-content">
            <h2>Tell us about your harvest</h2>
            <p className="helper-text">
              Give the expert some context about your collection.
            </p>

            <div className="harvest-fields">
              <label className="harvest-field">
                <span>Where did you collect the mushrooms? *</span>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  placeholder="e.g. Beech forest, near a hiking trail"
                />
              </label>

              <label className="harvest-field">
                <span>When did you collect them? *</span>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                />
              </label>

              <label className="harvest-field">
                <span>Describe your harvest *</span>
                <textarea
                  required
                  rows="4"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="e.g. Three mushrooms of different sizes..."
                />
              </label>

              <label className="harvest-field">
                <span>Is there anything you are unsure about?</span>
                <textarea
                  rows="3"
                  value={doubts}
                  onChange={(event) => setDoubts(event.target.value)}
                  placeholder="Tell us what you would like the expert to check..."
                />
              </label>
            </div>
          </div>
        </section>

        <section className="harvest-section">
          <span className="step-number">03</span>
          <div className="harvest-section-content">
            <h2>Choose your reviewer</h2>
            <p className="helper-text">
              Select who you would like to review your harvest.
            </p>

            <div className="reviewer-options">
              <label
                className={`reviewer-option ${reviewer === 'Expert forager' ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name="reviewer"
                  value="Expert forager"
                  checked={reviewer === 'Expert forager'}
                  onChange={(event) => setReviewer(event.target.value)}
                />
                <span className="reviewer-icon">🌿</span>
                <span className="reviewer-copy">
                  <strong>Expert forager</strong>
                  <small>Experienced in identifying woodland species</small>
                </span>
              </label>

              <label
                className={`reviewer-option ${reviewer === 'Mycologist' ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name="reviewer"
                  value="Mycologist"
                  checked={reviewer === 'Mycologist'}
                  onChange={(event) => setReviewer(event.target.value)}
                />
                <span className="reviewer-icon">🔬</span>
                <span className="reviewer-copy">
                  <strong>Mycologist</strong>
                  <small>Specialist in mushroom identification</small>
                </span>
              </label>
            </div>
          </div>
        </section>

        <div className="safety-message">
          <strong>Safety reminder</strong>
          <p>
            Do not eat or taste the mushrooms while waiting for an answer.
            Photographs and online opinions cannot establish that mushrooms
            are safe to eat. Seek qualified in-person identification before
            consumption.
          </p>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={onBack}
          >
            Cancel
          </button>
          <button type="submit" className="primary-button">
            Submit harvest for review →
          </button>
        </div>
      </form>
    </main>
  )
}

export default CheckHarvest
