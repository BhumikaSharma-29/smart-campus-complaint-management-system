import { useState } from 'react'
import { apiRequest } from '../api'
import './login.css'

function Login({ onLogin, onBack }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const email = e.target.email.value.trim().toLowerCase()
    const password = e.target.password.value
    const role = e.target.role.value

    if (!email || !password || !role) {
      setError('Please fill all fields.')
      return
    }

    if (
      role === 'Student' &&
      !email.endsWith('@galgotiacollege.edu')
    ) {
      setError('Please enter your college email address.')
      return
    }

    try {
      setLoading(true)

      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password, role }),
      })

      onLogin({
        ...data.user,
        token: data.token,
      })
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">

        <div className="login-brand">
          <div className="login-brand-icon">SC</div>
          <div>
            <strong>Smart Campus</strong>
            <span>Complaint Management System</span>
          </div>
        </div>

        <div className="login-heading">
          <span>WELCOME BACK</span>
          <h1>Login to your account</h1>
          <p>Access your complaint management dashboard securely.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>College Email</label>
            <input
              type="email"
              name="email"
              placeholder="name@galgotiacollege.edu"
              autoComplete="username"
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />
          </div>

          <div className="input-group">
            <label>Login As</label>
            <select name="role" defaultValue="" required>
              <option value="" disabled>Select your role</option>
              <option value="Student">Student</option>
              <option value="Mentor">Mentor</option>
              <option value="HOD">HOD</option>
              <option value="Higher Management">Higher Management</option>
            </select>
          </div>

          {error && (
            <div
              role="alert"
              style={{
                color: '#b91c1c',
                background: '#fef2f2',
                padding: '10px 12px',
                borderRadius: '7px',
                fontSize: '13px',
                marginBottom: '15px',
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
            {!loading && <span> →</span>}
          </button>
        </form>

        <button
          type="button"
          className="login-home-btn"
          onClick={onBack}
        >
          ← Back to Home
        </button>

        <div className="login-security">
          <span>✓</span> Campus complaint access
        </div>

      </div>
    </div>
  )
}

export default Login