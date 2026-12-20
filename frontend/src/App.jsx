import { useState, useEffect } from 'react'
import Login from './pages/login'
import Dashboard from './pages/dashboard'
import Complaint from './pages/complaint'
import Track from './pages/track'
import { apiRequest } from './api'
import './App.css'

function App() {
  const [page, setPage] = useState('home')

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('campusUser')) || null
    } catch {
      return null
    }
  })

  const [complaints, setComplaints] = useState([])
  const [returnPage, setReturnPage] = useState('dashboard')

  // Scroll to a section on the home page
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  // LOGIN
  const handleLogin = (loginData) => {
    setUser(loginData)

    localStorage.setItem(
      'campusUser',
      JSON.stringify(loginData)
    )

    setPage('dashboard')
  }

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem('campusUser')
    setUser(null)
    setComplaints([])
    setReturnPage('dashboard')
    setPage('home')
  }

  // GO HOME
  const handleGoHome = (currentPage) => {
    setReturnPage(currentPage)
    setPage('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // CONTINUE FROM HOME
  const handleHomeContinue = () => {
    if (user) {
      setPage(returnPage || 'dashboard')
    } else {
      setPage('login')
    }
  }

  // LOAD COMPLAINTS
  useEffect(() => {
  if (!user?.token || !user?.role) {
    return
  }

  let cancelled = false

  const loadComplaints = async () => {
    try {
      const endpoint =
        user.role === 'Student'
          ? '/complaints/student'
          : '/complaints/staff'

      const data = await apiRequest(
        endpoint,
        { method: 'GET' },
        user.token
      )

      const list = Array.isArray(data)
        ? data
        : data.complaints || []

      if (!cancelled) {
        setComplaints(
          list.map((item) => ({
            ...item,
            id: item._id || item.id,
            student:
              item.studentName ||
              item.student?.name ||
              item.student,
            date: item.createdAt
              ? new Date(item.createdAt).toLocaleDateString()
              : item.date,
          }))
        )
      }
    } catch (error) {
      if (!cancelled) {
        console.error(
          'Could not load complaints:',
          error.message
        )
      }
    }
  }

  loadComplaints()

  return () => {
    cancelled = true
  }
}, [user?.token, user?.role])

  // SUBMIT COMPLAINT
  const handleComplaintSubmit = async (complaintData) => {
    if (!user?.token) {
      alert('Please login first.')
      setPage('login')
      return
    }

    try {
      const data = await apiRequest(
        '/complaints',
        {
          method: 'POST',
          body: JSON.stringify({
            title: complaintData.title,
            category: complaintData.category,
            description: complaintData.description,
          }),
        },
        user.token
      )

      const savedComplaint = data.complaint || data

      const newComplaint = {
        ...savedComplaint,
        id: savedComplaint._id || savedComplaint.id,
        student:
          savedComplaint.studentName ||
          user.name ||
          'Student',
        date: savedComplaint.createdAt
          ? new Date(savedComplaint.createdAt).toLocaleDateString()
          : new Date().toLocaleDateString(),
      }

      setComplaints((previous) => [
        newComplaint,
        ...previous,
      ])

      setPage('track')
    } catch (error) {
      alert(
        error.message ||
        'Complaint could not be submitted. Please try again.'
      )
    }
  }

  // UPDATE / RESOLVE / ESCALATE COMPLAINT
  const handleUpdateComplaint = async (
    id,
    newStatus,
    newLevel,
    extraData = {}
  ) => {
    if (!user?.token) {
      alert('Please login again.')
      return
    }

    const complaint = complaints.find(
      (item) => String(item.id) === String(id)
    )

    if (!complaint) {
      alert('Complaint not found.')
      return
    }

    try {
      let endpoint

      if (
        newLevel === 'Closed' ||
        String(newStatus).toLowerCase().includes('resolved')
      ) {
        endpoint = `/complaints/${id}/resolve`
      } else {
        endpoint = `/complaints/${id}/escalate`
      }

      const data = await apiRequest(
        endpoint,
        {
          method: 'PATCH',
          body: JSON.stringify(extraData),
        },
        user.token
      )

      const updatedComplaint = data.complaint || data

      setComplaints((previous) =>
        previous.map((item) =>
          String(item.id) === String(id)
            ? {
                ...item,
                ...updatedComplaint,
                id:
                  updatedComplaint._id ||
                  updatedComplaint.id ||
                  item.id,
                status:
                  updatedComplaint.status ||
                  newStatus,
                currentLevel:
                  updatedComplaint.currentLevel ||
                  newLevel,
                ...extraData,
              }
            : item
        )
      )
    } catch (error) {
      alert(
        error.message ||
        'Complaint could not be updated.'
      )
    }
  }

  // HOME PAGE
  if (page === 'home') {
    return (
      <div className="home-page">
        <header className="home-navbar">
          <div className="brand">
            <div className="brand-icon">SC</div>

            <div className="brand-text">
              <h2>Smart Campus</h2>
              <span>Complaint Management System</span>
            </div>
          </div>

          <nav className="home-nav">
            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth',
                })
              }
            >
              Home
            </button>

            <button onClick={() => scrollToSection('features')}>
              Features
            </button>

            <button onClick={() => scrollToSection('about')}>
              About
            </button>

            <button onClick={() => scrollToSection('process')}>
              How It Works
            </button>

            <button onClick={() => scrollToSection('contact')}>
              Contact
            </button>
          </nav>
        </header>

        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-badge">
              <span>●</span> SMART CAMPUS SOLUTION
            </div>

            <h1>
              Report Campus Issues.
              <br />
              <span>Get Them Resolved.</span>
            </h1>

            <p className="hero-description">
              A centralized complaint management system that helps
              students report campus problems and allows authorities
              to manage, track and resolve complaints efficiently.
            </p>

            <div className="hero-buttons">
              <button
                className="hero-login-btn"
                onClick={handleHomeContinue}
              >
                {user
                  ? 'Continue to Dashboard'
                  : 'Login to Continue'}
                <span> →</span>
              </button>
            </div>

            <div className="hero-points">
              <div>
                <span>✓</span> Easy Complaint Submission
              </div>

              <div>
                <span>✓</span> Transparent Tracking
              </div>

              <div>
                <span>✓</span> Structured Resolution
              </div>
            </div>
          </div>

          <div className="hero-side-card">
            <div className="side-card-header">
              <span>SMART CAMPUS</span>

              <div className="status-dot">
                <span></span> System Active
              </div>
            </div>

            <h3>Complaint Resolution</h3>

            <p>
              Every complaint follows a clear authority hierarchy.
            </p>

            <div className="mini-flow">
              <div className="mini-flow-item active">
                <div className="mini-number">01</div>

                <div>
                  <strong>Student</strong>
                  <small>Submit complaint</small>
                </div>
              </div>

              <div className="mini-line"></div>

              <div className="mini-flow-item">
                <div className="mini-number">02</div>

                <div>
                  <strong>Mentor</strong>
                  <small>Review complaint</small>
                </div>
              </div>

              <div className="mini-line"></div>

              <div className="mini-flow-item">
                <div className="mini-number">03</div>

                <div>
                  <strong>HOD</strong>
                  <small>Only if escalated</small>
                </div>
              </div>

              <div className="mini-line"></div>

              <div className="mini-flow-item">
                <div className="mini-number">04</div>

                <div>
                  <strong>Higher Management</strong>
                  <small>Final escalation</small>
                </div>
              </div>
            </div>

            <div className="side-card-footer">
              <span>✓</span> Complaint closes when resolved.
            </div>
          </div>
        </section>

        <section id="features" className="features-section">
          <div className="section-heading">
            <span>FEATURES</span>

            <h2>
              Everything you need to manage campus complaints
            </h2>

            <p>
              A simple and organized platform for reporting,
              monitoring and resolving campus-related problems.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">+</div>
              <h3>Easy Complaint Submission</h3>

              <p>
                Students can submit campus complaints with complete details.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">↗</div>
              <h3>Complaint Tracking</h3>

              <p>
                Students can monitor the progress of their complaints.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>Hierarchical Resolution</h3>

              <p>
                Complaints move to the next authority only when required.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">◉</div>
              <h3>Role Based Access</h3>

              <p>
                Different roles have different responsibilities.
              </p>
            </div>
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="about-content">
            <div className="about-text">
              <span className="section-tag">ABOUT THE SYSTEM</span>

              <h2>Making campus complaint management simple</h2>

              <p>
                Smart Campus Complaint Management System provides
                a centralized platform for students to report
                campus-related issues.
              </p>

              <p>
                Complaints are handled through a structured authority
                hierarchy so that every issue reaches the right person
                for resolution.
              </p>

              <div className="about-highlight">
                <span>✓</span>

                <div>
                  <strong>Transparent Resolution</strong>
                  <p>Every complaint follows a structured process.</p>
                </div>
              </div>
            </div>

            <div className="about-visual">
              <div className="visual-card">
                <div className="visual-header">
                  <span>COMPLAINT HIERARCHY</span>
                  <span className="online-dot">● Active</span>
                </div>

                <div className="visual-stat">
                  <strong>04</strong>
                  <span>Authority Levels</span>
                </div>

                <div className="visual-levels">
                  <div><span>01</span> Student</div>
                  <div><span>02</span> Mentor</div>
                  <div><span>03</span> HOD</div>
                  <div><span>04</span> Higher Management</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="process-section">
          <div className="section-heading">
            <span>HOW IT WORKS</span>

            <h2>A clear path from complaint to resolution</h2>

            <p>
              Every complaint follows a defined resolution process.
            </p>
          </div>

          <div className="process-flow">
            <div className="process-card">
              <div className="process-number">01</div>
              <h3>Student</h3>
              <p>Submit a complaint with complete information.</p>
            </div>

            <div className="process-line">→</div>

            <div className="process-card">
              <div className="process-number">02</div>
              <h3>Mentor</h3>
              <p>Reviews and resolves or escalates the complaint.</p>
            </div>

            <div className="process-line">→</div>

            <div className="process-card">
              <div className="process-number">03</div>
              <h3>HOD</h3>
              <p>Handles complaints escalated by the Mentor.</p>
            </div>

            <div className="process-line">→</div>

            <div className="process-card">
              <div className="process-number">04</div>
              <h3>Higher Management</h3>
              <p>Handles final escalation when required.</p>
            </div>
          </div>

          <div className="process-note">
            <span>✓</span>
            If an authority resolves the complaint, it is closed at that level.
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-card">
            <div className="contact-content">
              <span>CONTACT & SUPPORT</span>

              <h2>Have a campus issue?</h2>

              <p>
                Login to the system and submit your complaint.
                It will be directed to the appropriate authority.
              </p>
            </div>

            <button onClick={handleHomeContinue}>
              Login to Continue →
            </button>
          </div>
        </section>

        <footer className="home-footer">
          <div className="footer-left">
            <div className="footer-icon">SC</div>
            <strong>Smart Campus Complaint Management System</strong>
          </div>

          <div className="footer-links">
            <button onClick={() => scrollToSection('features')}>
              Features
            </button>

            <button onClick={() => scrollToSection('about')}>
              About
            </button>

            <button onClick={() => scrollToSection('process')}>
              How It Works
            </button>

            <button onClick={() => scrollToSection('contact')}>
              Contact
            </button>
          </div>

          <p>© 2026 Smart Campus Complaint Management System</p>
        </footer>
      </div>
    )
  }

  // LOGIN PAGE
  if (page === 'login') {
    return (
      <Login
        onLogin={handleLogin}
        onBack={() => setPage('home')}
      />
    )
  }

  // DASHBOARD PAGE
  if (page === 'dashboard') {
    if (!user) {
      return (
        <Login
          onLogin={handleLogin}
          onBack={() => setPage('home')}
        />
      )
    }

    return (
      <Dashboard
        user={user}
        complaints={complaints}
        onNewComplaint={() => setPage('complaint')}
        onTrack={() => setPage('track')}
        onLogout={handleLogout}
        onHome={() => handleGoHome('dashboard')}
        onUpdateComplaint={handleUpdateComplaint}
      />
    )
  }

  // COMPLAINT PAGE
  if (page === 'complaint') {
    if (!user) {
      return (
        <Login
          onLogin={handleLogin}
          onBack={() => setPage('home')}
        />
      )
    }

    return (
      <Complaint
        onSubmit={handleComplaintSubmit}
        onBack={() => setPage('dashboard')}
      />
    )
  }

  // TRACK PAGE
  if (page === 'track') {
    if (!user) {
      return (
        <Login
          onLogin={handleLogin}
          onBack={() => setPage('home')}
        />
      )
    }

    return (
      <Track
        complaints={complaints}
        user={user}
        onBack={() => setPage('dashboard')}
      />
    )
  }

  return null
}

export default App