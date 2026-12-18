
import { useState } from 'react'

import elenaPhoto from './assets/mentors/elena.png'
import lucaPhoto from './assets/mentors/luca.png'
import sofiaPhoto from './assets/mentors/sofia.png'

const experts = [
  {
    id: 1,
    name: 'Elena Rossi',
    role: 'Certified mycologist',
    location: 'Northern Italy',
    experience: '12 years of experience',
    specialties: ['Mushroom identification', 'Forest ecology'],
    species: ['Porcini', 'Chanterelles', 'Oyster mushrooms'],
    rating: '4.9',
    sessions: '86 learning sessions',
    languages: ['Italian', 'English'],
    learningFormats: ['Online learning session', 'Guided field practice'],
    teachingApproach: 'A patient, observation-first approach designed to help beginners build confidence without rushing identification.',
    availabilityNote: 'Availability is illustrative in this prototype; the mentor confirms the preferred date after receiving a request.',
    initials: 'ER',
    color: 'sage',
    photo: elenaPhoto,
    description:
      'Elena helps beginners develop the skills to recognise wild mushroom species through observation, field practice and responsible foraging.',
  },
  {
    id: 2,
    name: 'Luca Bianchi',
    role: 'Expert forager',
    location: 'Central Italy',
    experience: '8 years of experience',
    specialties: ['Responsible foraging', 'Species recognition'],
    species: ['Porcini', 'Morels', 'Chanterelles'],
    rating: '4.8',
    sessions: '64 learning sessions',
    languages: ['Italian'],
    learningFormats: ['Guided field practice'],
    teachingApproach: 'Practical woodland observation, habitat awareness and responsible field learning.',
    availabilityNote: 'Availability is illustrative in this prototype; the mentor confirms the preferred date after receiving a request.',
    initials: 'LB',
    color: 'sand',
    photo: lucaPhoto,
    description:
      'Luca specialises in guided forest walks and teaches beginners how to observe the characteristics of mushrooms in their natural environment.',
  },
  {
    id: 3,
    name: 'Sofia Conti',
    role: 'Forest educator',
    location: 'Southern Italy',
    experience: '10 years of experience',
    specialties: ['Forest education', 'Wild species'],
    species: ['Oyster mushrooms', 'Morels', 'Boletes'],
    rating: '5.0',
    sessions: '72 learning sessions',
    languages: ['Italian', 'English'],
    learningFormats: ['Online learning session', 'Guided field practice'],
    teachingApproach: 'A nature-education approach combining species observation with an understanding of woodland ecosystems.',
    availabilityNote: 'Availability is illustrative in this prototype; the mentor confirms the preferred date after receiving a request.',
    initials: 'SC',
    color: 'clay',
    photo: sofiaPhoto,
    description:
      'Sofia combines nature education with practical learning activities to help people understand woodland ecosystems and mushroom diversity.',
  },
]

function ExpertAvatar({ expert, large = false }) {
  return (
    <div
      className={`expert-avatar expert-avatar-redesign ${expert.color} ${
        large ? 'large' : ''
      }`}
      aria-label={`Photo of ${expert.name}`}
      role="img"
      style={{ overflow: 'hidden', padding: 0 }}
    >
      <img
        src={expert.photo}
        alt={expert.name}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          borderRadius: 'inherit',
        }}
      />
    </div>
  )
}

function FindExpert({ onBack, onStartLearning, initialSpecies }) {
  const [selectedExpert, setSelectedExpert] = useState(null)

  if (selectedExpert) {
    const canTeachSpecies =
      !initialSpecies ||
      selectedExpert.species.some(
        (item) => item.toLowerCase() === initialSpecies.toLowerCase()
      )

    return (
      <main className="page-content expert-page">
        <button
          className="back-button"
          type="button"
          onClick={() => setSelectedExpert(null)}
        >
          ← Back to experts
        </button>

        <section className="expert-profile-card expert-profile-redesign">
          <div className="expert-profile-header">
            <ExpertAvatar expert={selectedExpert} large />

            <div className="expert-profile-heading">
              <span className="eyebrow">MICELIO MENTOR</span>
              <h1>{selectedExpert.name}</h1>
              <p className="expert-role">{selectedExpert.role}</p>
              <span className="expert-profile-location">
                <span>⌖</span> {selectedExpert.location}
              </span>
            </div>

            <div className="expert-profile-rating">
              <span>★</span>
              <strong>{selectedExpert.rating}</strong>
              <small>Mentor rating</small>
            </div>
          </div>

          <div className="expert-profile-stats">
            <div className="expert-stat-card">
              <span className="expert-stat-icon">★</span>
              <strong>{selectedExpert.rating}</strong>
              <span>Community rating</span>
            </div>

            <div className="expert-stat-card">
              <span className="expert-stat-icon">◎</span>
              <strong>{selectedExpert.sessions}</strong>
              <span>Learning sessions</span>
            </div>

            <div className="expert-stat-card">
              <span className="expert-stat-icon">⌁</span>
              <strong>{selectedExpert.experience}</strong>
              <span>Field experience</span>
            </div>
          </div>

          {initialSpecies && (
            <div className="expert-profile-section expert-learning-goal">
              <div className="expert-section-icon">✳</div>
              <div>
                <span className="eyebrow">YOUR LEARNING GOAL</span>
                <h2>{initialSpecies}</h2>
                <p>
                  {canTeachSpecies
                    ? 'This mentor lists this species among their learning topics.'
                    : 'This species is not listed among this mentor’s usual topics. You can still ask about it during your session.'}
                </p>
                <span
                  className={`expert-match-label ${
                    canTeachSpecies ? 'is-match' : 'is-other'
                  }`}
                >
                  {canTeachSpecies
                    ? '✓ Suitable learning topic'
                    : 'Additional topic'}
                </span>
              </div>
            </div>
          )}

          <div className="expert-profile-section expert-about-section">
            <span className="eyebrow">GET TO KNOW YOUR MENTOR</span>
            <h2>About</h2>
            <p>{selectedExpert.description}</p>
          </div>

          <div className="expert-profile-section">
            <span className="eyebrow">AREAS OF KNOWLEDGE</span>
            <h2>Specialties</h2>
            <div className="expert-tags expert-tags-redesign">
              {selectedExpert.specialties.map((item) => (
                <span key={item}>
                  <span className="expert-tag-check">✓</span>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="expert-profile-section expert-mentor-details">
            <span className="eyebrow">HOW YOU CAN LEARN</span>
            <h2>Learning formats</h2>
            <div className="expert-format-list">
              {selectedExpert.learningFormats.map((format) => (
                <span key={format}>{format === 'Guided field practice' ? '🌲' : '💻'} {format}</span>
              ))}
            </div>
            <p className="expert-availability-note">{selectedExpert.availabilityNote}</p>
            <h3>Teaching approach</h3>
            <p>{selectedExpert.teachingApproach}</p>
            <p><strong>Languages:</strong> {selectedExpert.languages.join(' · ')}</p>
          </div>

          <div className="expert-profile-section">
            <span className="eyebrow">FIELD GUIDE TOPICS</span>
            <h2>Species you can learn</h2>
            <div className="expert-tags expert-tags-redesign species-tags-redesign">
              {selectedExpert.species.map((item) => (
                <span key={item}>🍃 {item}</span>
              ))}
            </div>
          </div>

          <div className="expert-profile-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => setSelectedExpert(null)}
            >
              Back
            </button>

            <button
              type="button"
              className="primary-button"
              onClick={() =>
                onStartLearning?.(selectedExpert, initialSpecies)
              }
            >
              Request a learning session →
            </button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="page-content expert-page">
      <div className="page-intro">
        <span className="eyebrow">LEARN WITH GUIDANCE</span>
        <h1>Find your mentor.</h1>
        <p>
          Connect with experienced people who can guide you in recognising
          new mushroom species, step by step.
        </p>
      </div>

      {initialSpecies && (
        <div className="species-safety-note">
          <strong>Your selected learning species: {initialSpecies}</strong>
          <p>Choose a mentor to continue your learning journey.</p>
        </div>
      )}

      <section className="expert-intro-banner">
        <div>
          <span className="eyebrow">YOUR NEXT LEARNING STEP</span>
          <h2>Learn in the forest, grow with confidence.</h2>
          <p>
            Choose a mentor and start a guided learning journey focused on
            observation, knowledge and responsible foraging.
          </p>
        </div>
        <div className="expert-banner-icon">🍄</div>
      </section>

      <div className="expert-list-heading">
        <div>
          <span className="eyebrow">MICELIO COMMUNITY</span>
          <h2>Available mentors</h2>
        </div>
        <span className="muted">{experts.length} mentors</span>
      </div>

      <section className="expert-list">
        {experts.map((expert) => {
          const matches =
            initialSpecies &&
            expert.species.some(
              (item) => item.toLowerCase() === initialSpecies.toLowerCase()
            )

          return (
            <article
              className="expert-card expert-card-redesign"
              key={expert.id}
            >
              <ExpertAvatar expert={expert} />

              <div className="expert-card-info">
                <div className="expert-card-title">
                  <div>
                    <h3>{expert.name}</h3>
                    <span>{expert.role}</span>
                  </div>
                  <span className="expert-rating">★ {expert.rating}</span>
                </div>

                <p className="expert-location">⌖ {expert.location}</p>
                <p className="expert-description">{expert.description}</p>

                {matches && (
                  <span className="species-habitat">
                    Suitable topic: {initialSpecies}
                  </span>
                )}

                <div className="expert-tags">
                  {expert.specialties.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <div className="expert-card-footer">
                  <span>{expert.experience}</span>
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => setSelectedExpert(expert)}
                  >
                    View profile →
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </section>

      <div className="expert-safety-note">
        <strong>Learn responsibly</strong>
        <p>
          A learning session supports species recognition but does not replace
          qualified in-person identification before consuming wild mushrooms.
        </p>
      </div>

      {onBack && (
        <button type="button" className="back-button" onClick={onBack}>
          ← Back to dashboard
        </button>
      )}
    </main>
  )
}

export default FindExpert
