import { useEffect, useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import './index.css'

function HomePage() {
  const [courses, setCourses] = useState([])
  const [placements, setPlacements] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadData() {
      try {
        const [courseRes, placementRes] = await Promise.all([
          fetch('https://tlsr.onrender.com/api/courses'),
          fetch('https://tlsr.onrender.com/api/placements'),
        ])

        if (!courseRes.ok || !placementRes.ok) {
          throw new Error('Failed to load data from server')
        }

        const [courseData, placementData] = await Promise.all([
          courseRes.json(),
          placementRes.json(),
        ])

        setCourses(courseData)
        setPlacements(placementData)
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error(err)
        setError('Unable to connect to Tech-Lion API. Please start the backend.')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  return (
    <div className="page">
      <header className="nav">
        <div className="logo-mark">
          <span className="logo-icon">TL</span>
          <div className="logo-text">
            <span className="logo-title">Tech-Lion</span>
            <span className="logo-subtitle">Coding & Career Academy</span>
          </div>
        </div>
        <nav className="nav-links">
          <a href="#courses">Courses</a>
          <a href="#placements">Placements</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="hero-kicker">#1 Tech Coaching Institute</p>
            <h1>
              Launch your career with
              <span> Tech-Lion Full Stack & Data Programs</span>
            </h1>
            <p className="hero-subtitle">
              Mentor-led, placement-focused training in Java, MERN, MEAN, Python,
              AI/ML, Data Science and Analytics with real projects and interview
              preparation.
            </p>
            <div className="hero-actions">
              <a href="#courses" className="btn btn-primary">
                View Courses
              </a>
              <a href="#placements" className="btn btn-ghost">
                Placement Success
              </a>
            </div>
            <div className="hero-stats">
              <div>
                <span className="stat-value">1200+</span>
                <span className="stat-label">Students Placed</span>
              </div>
              <div>
                <span className="stat-value">150+</span>
                <span className="stat-label">Hiring Partners</span>
              </div>
              <div>
                <span className="stat-value">4.9/5</span>
                <span className="stat-label">Student Rating</span>
              </div>
            </div>
          </div>

          <div className="hero-banner">
            <div className="hero-badge">Placement Guarantee Focus</div>
            <div className="hero-card hero-card-main">
              <h2>Become Job‑Ready Full Stack & Data Engineer</h2>
              <p>Live classes, doubt support, mock interviews and capstone projects.</p>
              <ul>
                <li>Hands‑on coding every week</li>
                <li>Resume & LinkedIn makeover</li>
                <li>Dedicated placement cell</li>
              </ul>
            </div>
            <div className="hero-card hero-card-floating">
              <p className="hero-card-title">Upcoming Batch</p>
              <p className="hero-card-date">Starting 15 March</p>
              <p className="hero-card-tagline">Limited seats · Apply now</p>
            </div>
          </div>
        </section>

        <section id="courses" className="section">
          <div className="section-header">
            <p className="section-kicker">Courses Offered</p>
            <h2>Choose your Tech-Lion track</h2>
            <p className="section-subtitle">
              Industry‑aligned curriculum designed with input from top product
              companies and startups.
            </p>
            {loading && <p className="section-note">Loading courses…</p>}
            {error && <p className="section-error">{error}</p>}
          </div>

          <div className="courses-grid">
            {courses.map((course, index) => (
              <article
                key={course.id}
                className="course-card"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <h3>{course.name}</h3>
                <p>
                  Master core concepts, build real projects and crack product
                  company interviews with mentor support.
                </p>
                <div className="course-tags">
                  <span>{course.mode}</span>
                  <span>Projects</span>
                  <span>Placement Prep</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="placements" className="section section-alt">
          <div className="section-header">
            <p className="section-kicker">Placement Spotlight</p>
            <h2>Focused on real career outcomes</h2>
            <p className="section-subtitle">
              From first day of class to your first offer letter, Tech-Lion is
              with you at every step.
            </p>
          </div>

          <div className="placements-layout">
            <div className="placement-card placement-card-main">
              <h3>End‑to‑End Placement Support</h3>
              <ul>
                <li>Dedicated placement team and career mentor</li>
                <li>Company‑specific interview preparation</li>
                <li>DSA, system design and portfolio building</li>
                <li>Weekly mock interviews with feedback</li>
                <li>Soft skills and communication training</li>
              </ul>
            </div>

            <div className="placement-side">
              <div className="placement-metrics">
                <div>
                  <span className="stat-value">8 LPA</span>
                  <span className="stat-label">Avg. Package (Top 20%)</span>
                </div>
                <div>
                  <span className="stat-value">3–12 LPA</span>
                  <span className="stat-label">Typical Salary Range</span>
                </div>
              </div>
              <div className="placement-companies">
                <p>Students placed at</p>
                <div className="company-pills">
                  {placements.map((p) => (
                    <span key={p.id}>
                      {p.company}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section section-contact">
          <div className="contact-card">
            <h2>Ready to roar with Tech-Lion?</h2>
            <p>
              Share your details and our counsellor will help you choose the
              right course and clarify all your doubts.
            </p>
            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault()
                alert('Thank you! Our team will contact you shortly.')
              }}
            >
              <div className="form-row">
                <input placeholder="Your Name" required />
                <input placeholder="Phone / WhatsApp" required />
              </div>
              <input placeholder="Email (optional)" />
              <select defaultValue="">
                <option value="" disabled>
                  Interested Program
                </option>
                {courses.map((course) => (
                  <option key={course.id}>{course.name}</option>
                ))}
              </select>
              <button type="submit" className="btn btn-primary btn-full">
                Get Free Counselling Call
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Tech-Lion Coaching Institute.</span>
        <span>Built with ❤️ for future engineers.</span>
        <span>
          <Link to="/admin">Admin</Link>
        </span>
      </footer>
    </div>
  )
}

function AdminPage() {
  const [email, setEmail] = useState('admi@gmail.com')
  const [password, setPassword] = useState('12345')
  const [status, setStatus] = useState(null)

  async function handleLogin(e) {
    e.preventDefault()
    setStatus('Logging in...')
    try {
      const res = await fetch('https://tlsr.onrender.com/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Login failed')
      }
      localStorage.setItem('techlion_admin_token', data.token)
      setStatus('Logged in as admin. You can now call secured APIs (bulk add, etc.).')
    } catch (err) {
      setStatus(err.message)
    }
  }

  return (
    <div className="page">
      <header className="nav">
        <div className="logo-mark">
          <span className="logo-icon">TL</span>
          <div className="logo-text">
            <span className="logo-title">Tech-Lion</span>
            <span className="logo-subtitle">Admin Panel</span>
          </div>
        </div>
        <nav className="nav-links">
          <Link to="/">Back to Website</Link>
        </nav>
      </header>

      <main>
        <section className="section section-contact">
          <div className="contact-card">
            <h2>Admin Login</h2>
            <p>Sign in as admin to manage courses, placements and batches.</p>
            <form className="contact-form" onSubmit={handleLogin}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Admin email"
                required
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
              />
              <button type="submit" className="btn btn-primary btn-full">
                Login
              </button>
              {status && <p className="section-note">{status}</p>}
            </form>
          </div>
        </section>
      </main>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
  )
}

export default App
