  import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Brain, Mail, Lock, User, ArrowLeft } from 'lucide-react'
import './Auth.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'


export default function Auth({ mode = 'login' }) {
  const navigate = useNavigate()

  const [isSignup, setIsSignup] = useState(mode === 'signup')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()

    setError('')
    setSuccess('')

    if (isSignup && !name.trim()) {
      setError('Please enter your full name.')
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.')
      return
    }

    setLoading(true)

    try {
      const endpoint = isSignup ? '/auth/signup' : '/auth/login'

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(
          isSignup
            ? {
                fullName: name.trim(),
                email: email.trim(),
                password,
              }
            : {
                email: email.trim(),
                password,
              }
        ),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Something went wrong.')
      }

      if (data.token) {
        sessionStorage.setItem('mindmate_token', data.token)
      }

      if (data.user) {
        sessionStorage.setItem(
          'mindmate_user',
          JSON.stringify(data.user)
        )
      }

      if (isSignup) {
        setSuccess('Account created successfully! Welcome to MindMate 💜')
      } else {
        setSuccess('Login successful! Welcome back 💜')
      }

       setTimeout(() => {
       navigate('/dashboard', { replace: true })
         }, 700)
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Unable to connect to server. Please make sure your backend is running.'
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <Link
        to="/"
        className="auth-back"
        aria-label="Back to home"
        title="Back to home"
      >
        <ArrowLeft size={20} />
      </Link>

      <section className="auth-card">
        <div className="auth-logo">
          <Brain size={30} />
        </div>

        <h1>{isSignup ? 'Join MindMate' : 'Welcome Back'}</h1>

        <p className="auth-subtitle">
          {isSignup
            ? 'Begin your wellness journey with MindMate today.'
            : 'Your safe space is always here for you.'}
        </p>

        <div className="auth-switch">
          <button
            className={!isSignup ? 'active' : ''}
            onClick={() => {
              setIsSignup(false)
              setError('')
              setSuccess('')
            }}
            type="button"
          >
            Login
          </button>

          <button
            className={isSignup ? 'active' : ''}
            onClick={() => {
              setIsSignup(true)
              setError('')
              setSuccess('')
            }}
            type="button"
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <label className="auth-field">
              <span>Full name</span>

              <div className="auth-input">
                <User size={18} />

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                />
              </div>
            </label>
          )}

          <label className="auth-field">
            <span>Email address</span>

            <div className="auth-input">
              <Mail size={18} />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
          </label>

          <label className="auth-field">
            <span>Password</span>

            <div className="auth-input">
              <Lock size={18} />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                minLength={8}
                required
              />
            </div>
          </label>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          {success && (
            <p className="auth-success" role="status">
              {success}
            </p>
          )}

          <button
            className="auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading
              ? 'Please wait...'
              : isSignup
                ? 'Create Account'
                : 'Login to MindMate'}
          </button>
        </form>

        <p className="auth-bottom">
          {isSignup
            ? 'Already have an account?'
            : 'New to MindMate?'}{' '}

          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup)
              setError('')
              setSuccess('')
            }}
          >
            {isSignup ? 'Login' : 'Create account'}
          </button>
        </p>

        <p className="auth-note">
          MindMate AI provides wellness support and is not a substitute
          for professional mental health care.
        </p>
      </section>
    </main>
  )
}