
import { useMemo, useState } from 'react'
import speciesBanner from './assets/species-banner.png'

const species = [
  {
    id: 1,
    name: 'Porcini',
    scientific: 'Boletus edulis',
    habitat: 'Woodland',
    difficulty: 'Intermediate',
    season: 'Summer – Autumn',
    description:
      'A well-known woodland bolete. Explore its cap, pore surface, stem and relationship with surrounding trees.',
    features: [
      'Brown cap',
      'Pale pore surface when young',
      'Stout stem',
      'Often associated with trees',
    ],
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Boletus%20edulis1.jpg',
    imageCredit: 'Wikimedia Commons',
    accent: 'green',
  },
  {
    id: 2,
    name: 'Fly agaric',
    scientific: 'Amanita muscaria',
    habitat: 'Woodland',
    difficulty: 'Advanced',
    season: 'Summer – Autumn',
    description:
      'A distinctive woodland mushroom, recognised by its red cap and pale patches. It is toxic and included for educational recognition only.',
    features: [
      'Red cap with pale patches',
      'White gills',
      'Ring on the stem',
      'Often associated with birch and conifers',
    ],
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Amanita%20muscaria%202018%20G02.jpg',
    imageCredit: 'Wikimedia Commons',
    accent: 'clay',
  },
  {
    id: 3,
    name: 'Chanterelle',
    scientific: 'Cantharellus cibarius',
    habitat: 'Forest',
    difficulty: 'Intermediate',
    season: 'Summer – Autumn',
    description:
      'A golden woodland fungus. Its colour, funnel-shaped cap and ridged underside are useful characteristics to study.',
    features: [
      'Golden-yellow colour',
      'Funnel-shaped cap',
      'Blunt ridges underneath',
      'Often found in woodland',
    ],
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Chanterelle%20Cantharellus%20cibarius.jpg',
    imageCredit: 'Wikimedia Commons',
    accent: 'gold',
  },
  {
    id: 4,
    name: 'Death cap',
    scientific: 'Amanita phalloides',
    habitat: 'Woodland',
    difficulty: 'Advanced',
    season: 'Summer – Autumn',
    description:
      'A highly poisonous mushroom. This species highlights why accurate identification and expert guidance are essential.',
    features: [
      'Greenish or olive-toned cap',
      'White gills',
      'Ring on the stem',
      'Volva at the stem base',
    ],
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Amanita%20phalloides%202011%20G1.jpg',
    imageCredit: 'Wikimedia Commons',
    accent: 'olive',
  },
]

function MushroomIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M8 23C8 14 15 7 24 7s16 7 16 16H8Z"
        fill="currentColor"
        opacity=".22"
      />
      <path
        d="M8 23C8 14 15 7 24 7s16 7 16 16H8Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M19 23v12c0 3 2 5 5 5s5-2 5-5V23"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16 23h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function SpeciesLibrary({ onBack, onLearnWithMentor }) {
  const [search, setSearch] = useState('')
  const [habitat, setHabitat] = useState('All')
  const [difficulty, setDifficulty] = useState('All')
  const [selectedSpecies, setSelectedSpecies] = useState(null)

  const filteredSpecies = useMemo(() => {
    return species.filter((item) => {
      const searchMatch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.scientific.toLowerCase().includes(search.toLowerCase())

      const habitatMatch =
        habitat === 'All' || item.habitat === habitat

      const difficultyMatch =
        difficulty === 'All' || item.difficulty === difficulty

      return searchMatch && habitatMatch && difficultyMatch
    })
  }, [search, habitat, difficulty])

  function resetFilters() {
    setSearch('')
    setHabitat('All')
    setDifficulty('All')
  }

  return (
    <main className="page-content species-library-page">
      <button className="back-button" type="button" onClick={onBack}>
        ← Back to dashboard
      </button>

      <div className="page-intro species-intro">
        <span className="eyebrow">THE MICELIO FIELD GUIDE</span>
        <h1>Discover the world of mushrooms.</h1>
        <p>
          Explore woodland species, learn their characteristics and
          develop your observation skills with expert guidance.
        </p>
      </div>

      <section className="species-library-banner">
        <div className="species-banner-copy">
          <span className="eyebrow light">
            OBSERVE · UNDERSTAND · LEARN
          </span>
          <h2>Every species tells a story.</h2>
          <p>
            Take a closer look at the fascinating world beneath the forest
            canopy. Discover species and learn what makes each one unique.
          </p>
          <div className="species-banner-caption">
            <span className="banner-dot" />
            YOUR DIGITAL FIELD GUIDE
          </div>
        </div>

        <div className="species-banner-art">
          <img
            src={speciesBanner}
            alt="A realistic porcini mushroom growing on the forest floor"
          />
        </div>
      </section>

      <section className="species-search-area">
        <div className="species-search-heading">
          <div>
            <span className="eyebrow">FIND YOUR SPECIES</span>
            <h2>Explore the collection</h2>
          </div>
          <span className="species-collection-count">
            {species.length} SPECIES
          </span>
        </div>

        <label htmlFor="species-search">Search by name</label>
        <div className="species-search-input-wrap">
          <span aria-hidden="true">⌕</span>
          <input
            id="species-search"
            type="search"
            placeholder="Common or scientific name..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="species-filters">
          <div>
            <label htmlFor="habitat-filter">Habitat</label>
            <select
              id="habitat-filter"
              value={habitat}
              onChange={(event) => setHabitat(event.target.value)}
            >
              <option value="All">All habitats</option>
              <option value="Woodland">Woodland</option>
              <option value="Forest">Forest</option>
            </select>
          </div>

          <div>
            <label htmlFor="difficulty-filter">
              Learning difficulty
            </label>
            <select
              id="difficulty-filter"
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
            >
              <option value="All">All levels</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {(search || habitat !== 'All' || difficulty !== 'All') && (
          <button
            type="button"
            className="species-reset-button"
            onClick={resetFilters}
          >
            Clear filters ×
          </button>
        )}
      </section>

      <div className="species-results-heading">
        <div>
          <span className="eyebrow">WOODLAND COLLECTION</span>
          <h2>Meet the species</h2>
        </div>
        <span>{filteredSpecies.length} results</span>
      </div>

      {filteredSpecies.length > 0 ? (
        <section className="species-grid">
          {filteredSpecies.map((item) => (
            <article className="species-card" key={item.id}>
              <div className="species-image-wrap">
                <img
                  src={item.image}
                  alt={`${item.name} – ${item.scientific}`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none'
                    event.currentTarget.nextSibling.style.display = 'flex'
                  }}
                />

                <div className="species-image-fallback">
                  <MushroomIcon />
                </div>

                <span className={`species-difficulty ${item.accent}`}>
                  {item.difficulty}
                </span>

                <span className="species-image-label">
                  FIELD GUIDE · 0{item.id}
                </span>
              </div>

              <div className="species-card-body">
                <div className="species-card-meta">
                  <span className="species-habitat">
                    {item.habitat}
                  </span>
                  <span>{item.season}</span>
                </div>

                <h3>{item.name}</h3>
                <p className="species-scientific">
                  {item.scientific}
                </p>
                <p className="species-description">
                  {item.description}
                </p>

                <button
                  type="button"
                  className="species-details-button"
                  onClick={() => setSelectedSpecies(item)}
                >
                  Explore species <span>↗</span>
                </button>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">⌕</div>
          <h2>No species found</h2>
          <p>Try changing your search or filters.</p>
          <button
            className="primary-button"
            type="button"
            onClick={resetFilters}
          >
            Reset filters
          </button>
        </div>
      )}

      <section className="species-safety-note">
        <strong>Learn safely, observe responsibly.</strong>
        <p>
          This library is an educational resource, not an identification
          or edibility tool. Never eat or collect a wild mushroom based
          on an app, photograph or description. Seek qualified
          in-person identification.
        </p>
      </section>

      {selectedSpecies && (
        <div
          className="species-modal-overlay"
          onClick={() => setSelectedSpecies(null)}
        >
          <section
            className="species-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="species-modal-title"
          >
            <button
              className="species-modal-close"
              type="button"
              onClick={() => setSelectedSpecies(null)}
              aria-label="Close"
            >
              ×
            </button>

            <div className="species-modal-image">
              <img
                src={selectedSpecies.image}
                alt={selectedSpecies.name}
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
              />
              <span>MICELIO FIELD GUIDE</span>
            </div>

            <span className="eyebrow">SPECIES PROFILE</span>
            <h2 id="species-modal-title">
              {selectedSpecies.name}
            </h2>
            <p className="species-scientific">
              {selectedSpecies.scientific}
            </p>
            <p>{selectedSpecies.description}</p>

            <div className="species-profile-facts">
              <p>
                <strong>Habitat</strong>
                <span>{selectedSpecies.habitat}</span>
              </p>
              <p>
                <strong>Season</strong>
                <span>{selectedSpecies.season}</span>
              </p>
              <p>
                <strong>Learning level</strong>
                <span>{selectedSpecies.difficulty}</span>
              </p>
            </div>

            <h3>Characteristics to observe</h3>
            <ul>
              {selectedSpecies.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <p className="species-image-credit">
              Image source: {selectedSpecies.imageCredit}
            </p>

            <div className="form-actions">
              <button
                className="secondary-button"
                type="button"
                onClick={() => setSelectedSpecies(null)}
              >
                Close profile
              </button>
              <button
                className="primary-button"
                type="button"
                onClick={() =>
                  onLearnWithMentor?.(selectedSpecies.name)
                }
              >
                Learn with a mentor →
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}

export default SpeciesLibrary
