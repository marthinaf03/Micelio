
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
    difficulty: 'Beginner',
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
  {
    id: 5,
    name: 'Oyster mushroom',
    scientific: 'Pleurotus ostreatus',
    habitat: 'Forest',
    difficulty: 'Beginner',
    season: 'Autumn – Winter',
    description: 'A shelf-forming wood-decay fungus often observed growing in overlapping clusters on dead or weakened hardwood.',
    features: ['Fan-shaped cap', 'Decurrent gills', 'Short or off-centre stem', 'Often grows in clusters on wood'],
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pleurotus_ostreatus.jpg',
    imageCredit: 'Wikimedia Commons',
    accent: 'green',
  },
  {
    id: 6,
    name: 'Parasol mushroom',
    scientific: 'Macrolepiota procera',
    habitat: 'Grassland',
    difficulty: 'Intermediate',
    season: 'Summer – Autumn',
    description: 'A large grassland and woodland-edge mushroom known for its broad cap and distinctive surface pattern. Similar-looking species can be dangerous.',
    features: ['Broad cap with scales', 'Central raised disc', 'Tall stem with patterning', 'Movable-looking ring may be present'],
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Macrolepiota_procera.jpg',
    imageCredit: 'Wikimedia Commons',
    accent: 'gold',
  },
  {
    id: 7,
    name: 'Morel',
    scientific: 'Morchella esculenta',
    habitat: 'Forest',
    difficulty: 'Advanced',
    season: 'Spring',
    description: 'A spring-fruiting fungus with a deeply pitted cap. Accurate identification requires careful examination and expert knowledge.',
    features: ['Honeycomb-like cap surface', 'Hollow interior', 'Cap attached to stem', 'Often found in spring habitats'],
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Morchella_esculenta.jpg',
    imageCredit: 'Wikimedia Commons',
    accent: 'olive',
  },
  {
    id: 8,
    name: 'Shaggy inkcap',
    scientific: 'Coprinus comatus',
    habitat: 'Grassland',
    difficulty: 'Beginner',
    season: 'Spring – Autumn',
    description: 'A distinctive species often seen on lawns, pathsides and disturbed ground. Its cap changes markedly as it matures.',
    features: ['Tall cylindrical young cap', 'Shaggy surface scales', 'Crowded gills darken with age', 'Often appears in groups'],
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Coprinus_comatus.jpg',
    imageCredit: 'Wikimedia Commons',
    accent: 'green',
  },
  {
    id: 9,
    name: 'Bay bolete',
    scientific: 'Imleria badia',
    habitat: 'Woodland',
    difficulty: 'Intermediate',
    season: 'Summer – Autumn',
    description: 'A bolete associated with woodland trees. Its brown cap and pore surface make it useful for studying bolete structure.',
    features: ['Chestnut-brown cap', 'Yellowish pores that may bruise blue', 'Slender to stout stem', 'Often associated with conifers'],
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Imleria_badia.jpg',
    imageCredit: 'Wikimedia Commons',
    accent: 'olive',
  },
  {
    id: 10,
    name: 'False chanterelle',
    scientific: 'Hygrophoropsis aurantiaca',
    habitat: 'Woodland',
    difficulty: 'Advanced',
    season: 'Summer – Winter',
    description: 'An orange woodland species that can resemble chanterelles at a glance. Comparing underside structures is an educational exercise.',
    features: ['Orange funnel-shaped cap', 'Thin, crowded true gills', 'Often grows on woodland litter', 'Can be confused with other orange fungi'],
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hygrophoropsis_aurantiaca.jpg',
    imageCredit: 'Wikimedia Commons',
    accent: 'clay',
  }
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
  const [season, setSeason] = useState('All')
  const [savedOnly, setSavedOnly] = useState(false)
  const [selectedSpecies, setSelectedSpecies] = useState(null)
  const [activeGuide, setActiveGuide] = useState('anatomy')
  const [savedSpecies, setSavedSpecies] = useState(() => {
    try { return JSON.parse(localStorage.getItem('micelioSavedSpecies')) || [] }
    catch { return [] }
  })

  const filteredSpecies = useMemo(() => {
    return species.filter((item) => {
      const searchMatch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.scientific.toLowerCase().includes(search.toLowerCase())

      const habitatMatch =
        habitat === 'All' || item.habitat === habitat

      const difficultyMatch =
        difficulty === 'All' || item.difficulty === difficulty
      const seasonMatch = season === 'All' || item.season.includes(season)
      const savedMatch = !savedOnly || savedSpecies.includes(item.id)

      return searchMatch && habitatMatch && difficultyMatch && seasonMatch && savedMatch
    })
  }, [search, habitat, difficulty, season, savedOnly, savedSpecies])

  function resetFilters() {
    setSearch('')
    setHabitat('All')
    setDifficulty('All')
    setSeason('All')
    setSavedOnly(false)
  }

  function toggleSaved(item) {
    setSavedSpecies((previous) => {
      const next = previous.includes(item.id)
        ? previous.filter((id) => id !== item.id)
        : [...previous, item.id]
      localStorage.setItem('micelioSavedSpecies', JSON.stringify(next))
      return next
    })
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
              <option value="Grassland">Grassland</option>
            </select>
          </div>

          <div>
            <label htmlFor="difficulty-filter">
              Learning level
            </label>
            <select
              id="difficulty-filter"
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
            >
              <option value="All">All levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
          <div>
            <label htmlFor="season-filter">Season</label>
            <select id="season-filter" value={season} onChange={(event) => setSeason(event.target.value)}>
              <option value="All">All seasons</option>
              <option value="Spring">Spring</option>
              <option value="Summer">Summer</option>
              <option value="Autumn">Autumn</option>
              <option value="Winter">Winter</option>
            </select>
          </div>
        </div>
        <button type="button" className={`saved-filter-button ${savedOnly ? 'active' : ''}`} onClick={() => setSavedOnly((value) => !value)}>
          {savedOnly ? '♥ Showing saved species' : '♡ Show saved species'}
        </button>

        {(search || habitat !== 'All' || difficulty !== 'All' || season !== 'All' || savedOnly) && (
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

                <button className={`species-save ${savedSpecies.includes(item.id) ? 'is-saved' : ''}`} type="button" onClick={() => toggleSaved(item)} aria-label={savedSpecies.includes(item.id) ? 'Remove from saved species' : 'Save species'}>{savedSpecies.includes(item.id) ? '♥' : '♡'}</button>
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

      <section className="field-guide-tools">
        <div className="field-guide-heading">
          <span className="eyebrow">BUILD YOUR KNOWLEDGE</span>
          <h2>A little field knowledge goes a long way.</h2>
          <p>Use these learning notes to understand the language of mushroom observation. They support learning, not identification or edibility decisions.</p>
        </div>
        <div className="guide-tabs" role="tablist" aria-label="Field guide topics">
          <button type="button" className={activeGuide === 'anatomy' ? 'active' : ''} onClick={() => setActiveGuide('anatomy')}>Mushroom anatomy</button>
          <button type="button" className={activeGuide === 'observe' ? 'active' : ''} onClick={() => setActiveGuide('observe')}>What to observe</button>
          <button type="button" className={activeGuide === 'glossary' ? 'active' : ''} onClick={() => setActiveGuide('glossary')}>Mini glossary</button>
        </div>
        {activeGuide === 'anatomy' && <div className="guide-content-grid">
          <article><span>01</span><h3>Cap</h3><p>The upper part of the mushroom. Notice its shape, surface, colour and how these features change with age and weather.</p></article>
          <article><span>02</span><h3>Underside</h3><p>The underside may have gills, pores, ridges or other structures. Observe it without assuming one feature proves an identity.</p></article>
          <article><span>03</span><h3>Stem</h3><p>Look at its shape, texture, proportions and any visible ring. Record what you see rather than relying on one clue.</p></article>
          <article><span>04</span><h3>Base</h3><p>The base can hold important structures, sometimes partly hidden in soil or leaf litter. Do not disturb protected habitats.</p></article>
        </div>}
        {activeGuide === 'observe' && <div className="guide-content-grid">
          <article><span>01</span><h3>Look around</h3><p>Record the habitat, nearby trees, ground conditions and whether the mushroom grows alone or in a group.</p></article>
          <article><span>02</span><h3>Observe carefully</h3><p>Notice cap, underside, stem and base. Photograph multiple angles with a scale reference where appropriate.</p></article>
          <article><span>03</span><h3>Keep a record</h3><p>Note the date, general location and environmental conditions. Avoid collecting where it is prohibited.</p></article>
          <article><span>04</span><h3>Ask an expert</h3><p>Share observations with a qualified local expert. Never use an app or image alone to decide whether a mushroom is edible.</p></article>
        </div>}
        {activeGuide === 'glossary' && <div className="glossary-list">
          <div><strong>Gills</strong><p>Thin plate-like structures on the underside of some mushroom caps.</p></div>
          <div><strong>Pores</strong><p>Small openings on the underside of a bolete-like mushroom.</p></div>
          <div><strong>Ridges</strong><p>Blunt, vein-like folds found beneath some caps.</p></div>
          <div><strong>Volva</strong><p>A cup-like or sac-like structure at the base of some mushrooms.</p></div>
          <div><strong>Ring</strong><p>A skirt-like structure around the stem of some species.</p></div>
          <div><strong>Mycelium</strong><p>A network of fine fungal threads that forms the main body of a fungus.</p></div>
        </div>}
      </section>

      <section className="species-safety-note">
        <strong>Learn safely, observe responsibly.</strong>
        <p>
          Learning levels describe the depth of the educational material, not the safety of a species. This library is an educational resource, not an identification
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

            <div className="species-profile-learning-note">
              <strong>Learning note</strong>
              <p>Use these features to practise careful observation and compare reliable field-guide sources. No single feature, photograph or app result can confirm a mushroom identity.</p>
            </div>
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
