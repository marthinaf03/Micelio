
import { useState } from 'react'
import AskExpert from './AskExpert'
import CheckHarvest from './CheckHarvest'
import FindExpert from './FindExpert'
import LearningRequest from './LearningRequest'
import MyLearningPath from './MyLearningPath'
import LiveLearningSession from './LiveLearningSession'
import GuidedFieldPractice from './GuidedFieldPractice'
import SpeciesLibrary from './SpeciesLibrary'

import dashboardHero from './assets/dashboard/dashboard-hero.png'
import askExpertImage from './assets/dashboard/ask-expert.png'
import harvestCheckImage from './assets/dashboard/harvest-check.png'
import guidedLearningImage from './assets/dashboard/guided-learning.png'
import martinaPhoto from './assets/martina.jpg'

import './App.css'

const initialRequests = () => {
  try {
    return JSON.parse(localStorage.getItem('micelioRequests')) || []
  } catch {
    return []
  }
}

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [requests, setRequests] = useState(initialRequests)
  const [selectedMentor, setSelectedMentor] = useState(null)
  const [selectedSpecies, setSelectedSpecies] = useState('')

  const menu = [
    { name: 'Dashboard', icon: '⌂' },
    { name: 'My learning path', icon: '▤' },
    { name: 'Species library', icon: '♧' },
    { name: 'Ask an expert', icon: '✳' },
    { name: 'Find an expert', icon: '♙' },
    { name: 'Check your harvest', icon: '✓' },
    { name: 'My requests', icon: '◷' },
  ]

  function goToPage(page) {
    setActivePage(page)
  }

  function saveRequest(newRequest) {
    const updatedRequests = [newRequest, ...requests]

    try {
      localStorage.setItem('micelioRequests', JSON.stringify(updatedRequests))
      setRequests(updatedRequests)
      setActivePage('My requests')
    } catch {
      alert('The request could not be saved. Please try a smaller photograph.')
    }
  }

  const latestLearningRequest = requests.find(
    (request) => request.type === 'learning-session' && (request.status || '').toLowerCase() !== 'cancelled'
  )

  function updateLearningProgress(stepNumber) {
    if (!latestLearningRequest) return false

    const storageKey = `micelio-learning-progress-${latestLearningRequest.id}`

    try {
      const previousProgress =
        JSON.parse(localStorage.getItem(storageKey)) || []

      const updatedProgress = [
        ...new Set([...previousProgress, stepNumber]),
      ]

      localStorage.setItem(storageKey, JSON.stringify(updatedProgress))
      return true
    } catch {
      alert('Your progress could not be saved. Please try again.')
      return false
    }
  }

  function completeLiveSession() {
    if (updateLearningProgress(2)) {
      setActivePage('My learning path')
    }
  }

  function completeFieldPractice() {
    if (updateLearningProgress(3)) {
      setActivePage('My learning path')
    }
  }

  function Dashboard() {
    return (
      <>
        <section className="welcome">
          <div>
            <span className="eyebrow">YOUR FORAGING JOURNEY</span>
            <h2>Welcome back, Martina.</h2>
            <p>
              Discover, learn and explore the world of wild mushrooms
              with expert guidance.
            </p>
          </div>
          <div className="welcome-mark">✳</div>
        </section>

        <section className="hero-card">
          <img
            className="hero-background-image"
            src={dashboardHero}
            alt=""
          />

          <div className="hero-copy">
            <span className="eyebrow light">LEARN WITH CONFIDENCE</span>
            <h2>Every mushroom<br />has a story.</h2>
            <p>
              Build your knowledge with experienced foragers and learn
              to recognise wild species responsibly.
            </p>
            <button
              className="primary-button"
              onClick={() => goToPage('Species library')}
            >
              Explore species <span>→</span>
            </button>
          </div>
        </section>

        <section className="section-heading">
          <div>
            <span className="eyebrow">YOUR NEXT STEPS</span>
            <h2>Continue your journey</h2>
          </div>
          <span className="muted">3 learning activities</span>
        </section>

        <section className="task-grid task-grid-with-images">
          <article className="task-card task-card-with-image">
            <img
              className="task-card-image"
              src={askExpertImage}
              alt="A person observing a mushroom in the forest"
            />
            <div className="task-card-content">
              <div className="task-icon">⌕</div>
              <span className="task-type">QUICK HELP</span>
              <h3>Ask an expert</h3>
              <p>
                Found a mushroom and have a doubt? Share what you observed
                and ask an experienced forager.
              </p>
              <button onClick={() => goToPage('Ask an expert')}>
                Resolve a doubt <span>→</span>
              </button>
            </div>
          </article>

          <article className="task-card task-card-with-image">
            <img
              className="task-card-image"
              src={harvestCheckImage}
              alt="A basket containing foraged mushrooms"
            />
            <div className="task-card-content">
              <div className="task-icon">✓</div>
              <span className="task-type">HARVEST CHECK</span>
              <h3>Check your harvest</h3>
              <p>
                Request an expert review of the mushrooms you collected
                before considering what to do next.
              </p>
              <button onClick={() => goToPage('Check your harvest')}>
                Request a check <span>→</span>
              </button>
            </div>
          </article>

          <article className="task-card task-card-with-image">
            <img
              className="task-card-image"
              src={guidedLearningImage}
              alt="A mushroom expert guiding a beginner in the forest"
              style={{ objectPosition: 'center 25%' }}
            />
            <div className="task-card-content">
              <div className="task-icon">♧</div>
              <span className="task-type">GUIDED LEARNING</span>
              <h3>Learn a new species</h3>
              <p>
                Meet a mentor, follow a guided learning session and build
                your recognition skills.
              </p>
              <button
                onClick={() => {
                  setSelectedSpecies('')
                  goToPage('Find an expert')
                }}
              >
                Find a mentor <span>→</span>
              </button>
            </div>
          </article>
        </section>

        <section className="bottom-grid">
          <div className="learning-card">
            <div className="section-heading">
              <div>
                <span className="eyebrow">KEEP DISCOVERING</span>
                <h2>Explore the forest</h2>
              </div>
              <button
                className="text-button"
                onClick={() => goToPage('Species library')}
              >
                View library →
              </button>
            </div>

            <div className="species-preview">
              <div className="species-symbol">🍄</div>
              <div>
                <strong>Porcini</strong>
                <span>Boletus edulis · Learning species</span>
              </div>
              <span className="species-arrow">→</span>
            </div>
          </div>

          <div className="safety-card">
            <span className="safety-icon">!</span>
            <div>
              <strong>Safety comes first</strong>
              <p>
                Never eat a wild mushroom based only on an app or
                photograph. Always seek qualified in-person identification.
              </p>
            </div>
          </div>
        </section>
      </>
    )
  }

  function MyRequests() {
    const [activeFilter, setActiveFilter] = useState('All')
    const [expandedRequest, setExpandedRequest] = useState(null)

    const filters = ['All', 'Awaiting confirmation', 'Cancelled']
    const visibleRequests = requests.filter((request) => {
      if (activeFilter === 'All') return true
      if (activeFilter === 'Awaiting confirmation') {
        return (request.status || '').toLowerCase().includes('awaiting')
      }
      return (request.status || '').toLowerCase() === 'cancelled'
    })

    function cancelRequest(requestId) {
      const updated = requests.map((request) =>
        request.id === requestId
          ? { ...request, status: 'Cancelled', cancelledAt: new Date().toISOString() }
          : request
      )
      try {
        localStorage.setItem('micelioRequests', JSON.stringify(updated))
        setRequests(updated)
      } catch {
        alert('The request could not be updated. Please try again.')
      }
    }

    return (
      <div className="page-content my-requests-page">
        <div className="page-intro">
          <span className="eyebrow">YOUR ACTIVITY</span>
          <h1>My requests</h1>
          <p>Keep track of the questions and expert reviews you have submitted.</p>
        </div>

        {requests.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">◷</div>
            <h2>No requests yet</h2>
            <p>Your requests to experts will appear here.</p>
            <button className="primary-button" onClick={() => goToPage('Ask an expert')}>Ask an expert →</button>
          </div>
        ) : (
          <>
            <div className="requests-overview-strip">
              <div><strong>{requests.length}</strong><span>Total requests</span></div>
              <div><strong>{requests.filter((item) => (item.status || '').toLowerCase().includes('awaiting')).length}</strong><span>Awaiting response</span></div>
              <div><strong>{requests.filter((item) => (item.status || '').toLowerCase() === 'cancelled').length}</strong><span>Cancelled</span></div>
            </div>
            <div className="request-filter-bar" role="group" aria-label="Filter requests">
              {filters.map((filter) => (
                <button key={filter} type="button" className={activeFilter === filter ? 'active' : ''} onClick={() => setActiveFilter(filter)}>
                  {filter}
                  {filter === 'All' && <span>{requests.length}</span>}
                </button>
              ))}
            </div>
            {visibleRequests.length === 0 ? (
              <div className="requests-filter-empty"><h2>No requests in this category</h2><p>Choose another filter to see your activity.</p></div>
            ) : (
              <div className="request-list">
                {visibleRequests.map((request) => {
                  const isHarvest = request.type === 'harvest-check'
                  const isLearning = request.type === 'learning-session'
                  const isCancelled = (request.status || '').toLowerCase() === 'cancelled'
                  const isExpanded = expandedRequest === request.id
                  const submittedDate = new Date(request.submittedAt || request.createdAt || Date.now())
                  const statusLabel = request.status || 'Awaiting expert review'

                  return (
                    <article className={`request-card request-card-enhanced ${isCancelled ? 'request-card-cancelled' : ''}`} key={request.id}>
                      <div className="request-card-top">
                        <div>
                          <span className="task-type">{isHarvest ? 'HARVEST CHECK' : isLearning ? 'GUIDED LEARNING' : 'ASK AN EXPERT'}</span>
                          <h2>{isHarvest ? 'Harvest review request' : isLearning ? 'Learning session request' : 'Question about a mushroom'}</h2>
                        </div>
                        <span className={`request-status ${isCancelled ? 'cancelled' : ''}`}>{statusLabel}</span>
                      </div>

                      {isLearning ? (
                        <div className="request-summary-grid">
                          <div><span>MENTOR</span><strong>{request.mentorName}</strong></div>
                          <div><span>SPECIES / TOPIC</span><strong>{request.species}</strong></div>
                          <div><span>FORMAT</span><strong>{request.sessionType === 'In-person field session' ? 'Field session' : 'Online session'}</strong></div>
                          <div><span>PREFERRED DATE</span><strong>{request.preferredDate}</strong></div>
                        </div>
                      ) : (
                        <>
                          {request.location && <p><strong>Location:</strong> {request.location}</p>}
                          {isHarvest && request.date && <p><strong>Collection date:</strong> {request.date}</p>}
                          {request.features && <p><strong>Observed features:</strong> {request.features}</p>}
                          {isHarvest && request.description && <p><strong>Harvest description:</strong> {request.description}</p>}
                          {isHarvest && request.reviewer && <p><strong>Requested reviewer:</strong> {request.reviewer}</p>}
                          {isHarvest && request.doubts && <p><strong>Additional doubts:</strong> {request.doubts}</p>}
                          {!isHarvest && request.description && <p><strong>Your question:</strong> {request.description}</p>}
                        </>
                      )}

                      {(isHarvest && request.photos?.length > 0) && (
                        <div className="harvest-request-photos">{request.photos.map((photo, index) => <img className="request-photo" key={index} src={photo} alt={`Harvest photograph ${index + 1}`} />)}</div>
                      )}
                      {!isHarvest && request.photoData && <img className="request-photo" src={request.photoData} alt="Uploaded mushroom" />}

                      {isLearning && isExpanded && (
                        <div className="request-expanded-details">
                          <div className="request-timeline">
                            <div className="timeline-step completed"><span>✓</span><div><strong>Request submitted</strong><small>{submittedDate.toLocaleString()}</small></div></div>
                            <div className={`timeline-step ${isCancelled ? 'cancelled-step' : 'current'}`}><span>{isCancelled ? '×' : '2'}</span><div><strong>{isCancelled ? 'Request cancelled' : 'Awaiting mentor confirmation'}</strong><small>{isCancelled ? 'This request is no longer active.' : 'The preferred date is not confirmed until the mentor responds.'}</small></div></div>
                            <div className="timeline-step upcoming"><span>3</span><div><strong>Session confirmed</strong><small>Available after the mentor confirms the request.</small></div></div>
                          </div>
                          <p><strong>Preferred time:</strong> {request.preferredTime || 'Flexible'}</p>
                          <p><strong>Learning goals:</strong> {request.learningGoals}</p>
                          {request.species && request.species !== 'Not sure yet' && <p><strong>Topic note:</strong> This request is for learning and observation only, not an edibility assessment.</p>}
                        </div>
                      )}

                      <div className="request-card-footer">
                        <p className="request-date">Submitted: {submittedDate.toLocaleString()}</p>
                        <div className="request-card-actions">
                          {isLearning && <button type="button" className="text-button" onClick={() => setExpandedRequest(isExpanded ? null : request.id)}>{isExpanded ? 'Hide details ↑' : 'View details →'}</button>}
                          {!isCancelled && (request.status || '').toLowerCase().includes('awaiting') && <button type="button" className="request-cancel-button" onClick={() => { if (window.confirm('Cancel this request?')) cancelRequest(request.id) }}>Cancel request</button>}
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </>
        )}
      </div>
    )
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <h1>MICELIO<span>.</span></h1>
          <p>LEARN · FORAGE · PROTECT</p>
        </div>

        <div className="profile-mini">
          <img
            src={martinaPhoto}
            alt="Martina"
            className="avatar profile-photo"
          />
          <div>
            <strong>Martina</strong>
            <small>Beginner forager</small>
          </div>
        </div>

        <nav className="navigation">
          <span className="nav-label">MENU</span>

          {menu.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? 'active' : ''
              }`}
              onClick={() => goToPage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-note">
          <span>FIELD NOTE</span>
          <p>
            Learn with experienced people. Never rely on an app alone
            to decide whether a mushroom is safe to eat.
          </p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            MICELIO / <span>{activePage.toUpperCase()}</span>
          </div>

          <div className="user-menu">
            <img
              src={martinaPhoto}
              alt="Martina"
              className="topbar-profile-photo"
            />
            <span>Martina</span>
            <span>⌄</span>
          </div>
        </header>

        {activePage === 'Dashboard' && <Dashboard />}

        {activePage === 'Ask an expert' && (
          <AskExpert
            onBack={() => goToPage('Dashboard')}
            onSubmit={saveRequest}
          />
        )}

        {activePage === 'Check your harvest' && (
          <CheckHarvest
            onBack={() => goToPage('Dashboard')}
            onSubmit={saveRequest}
            onViewRequests={() => goToPage('My requests')}
          />
        )}

        {activePage === 'Find an expert' && (
          <FindExpert
            onBack={() => {
              setSelectedSpecies('')
              goToPage('Dashboard')
            }}
            initialSpecies={selectedSpecies}
            onStartLearning={(expert, speciesName) => {
              setSelectedMentor(expert)
              if (speciesName) {
                setSelectedSpecies(speciesName)
              }
              goToPage('Learning request')
            }}
          />
        )}

        {activePage === 'Learning request' && selectedMentor && (
          <LearningRequest
            mentor={selectedMentor}
            initialSpecies={selectedSpecies}
            onBack={() => goToPage('Find an expert')}
            onSubmit={saveRequest}
          />
        )}

        {activePage === 'My learning path' && (
          <MyLearningPath
            request={latestLearningRequest}
            onFindMentor={() => {
              setSelectedSpecies('')
              goToPage('Find an expert')
            }}
            onStartSession={() => goToPage('Live Learning Session')}
            onStartFieldPractice={() => goToPage('Guided Field Practice')}
          />
        )}

        {activePage === 'Live Learning Session' && (
          <LiveLearningSession
            request={latestLearningRequest}
            onBack={() => goToPage('My learning path')}
            onComplete={completeLiveSession}
          />
        )}

        {activePage === 'Guided Field Practice' && (
          <GuidedFieldPractice
            request={latestLearningRequest}
            onBack={() => goToPage('My learning path')}
            onComplete={completeFieldPractice}
          />
        )}

        {activePage === 'Species library' && (
          <SpeciesLibrary
            onBack={() => goToPage('Dashboard')}
            onLearnWithMentor={(speciesName) => {
              setSelectedSpecies(speciesName)
              goToPage('Find an expert')
            }}
          />
        )}

        {activePage === 'My requests' && <MyRequests />}

        <footer>MICELIO · LEARN · FORAGE · PROTECT</footer>
      </main>
    </div>
  )
}

export default App
