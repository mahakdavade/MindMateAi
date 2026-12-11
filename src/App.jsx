 import { useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'

import {
  Heart,
  MessageCircle,
  BookHeart,
  Wind,
  Sparkles,
  ArrowRight,
  Menu,
  X,
  ShieldCheck,
  Moon,
  Sun,
  Play,
  Waves,
  Flower2,
  LogOut,
  Mail,
  LayoutDashboard,
} from 'lucide-react'

import Auth from './Auth.jsx'
import Dashboard from './Dashboard.jsx'
import Journal from './Journal.jsx'
import AICompanion from './AICompanion.jsx'
import Relaxation from './Relaxation.jsx'
import ActivitySession from './ActivitySession.jsx'

import './App.css'
import './Theme.css'

import ThemeToggle from './ThemeToggle.jsx'

const CONTACT_EMAIL = 'supportmindmate7@gmail.com'

const features = [
  {
    icon: MessageCircle,
    title: 'AI Voice Companion',
    description: 'Talk freely, share your thoughts, and feel heard without judgment.',
    color: 'lavender',
    path: '/companion',
  },
  {
    icon: BookHeart,
    title: 'Your Safe Journal',
    description: 'Write your feelings, save reflections, and revisit your journey.',
    color: 'pink',
    path: '/journal',
  },
  {
    icon: Wind,
    title: 'Breathe & Relax',
    description: 'Slow down with breathing exercises and peaceful mindfulness.',
    color: 'blue',
    path: '/relaxation',
  },
  {
    icon: Heart,
    title: 'Mood Tracker',
    description: 'Check in with yourself and notice how your mood changes over time.',
    color: 'peach',
    path: '/dashboard',
  },
]

const moods = [
  { emoji: '😊', label: 'Happy' },
  { emoji: '😌', label: 'Calm' },
  { emoji: '😐', label: 'Okay' },
  { emoji: '😔', label: 'Low' },
  { emoji: '😰', label: 'Anxious' },
]

function Home() {
  const navigate = useNavigate()

  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedMood, setSelectedMood] = useState('')
  const [greeting, setGreeting] = useState(false)

  const [user, setUser] = useState(() => {
    const token = sessionStorage.getItem('mindmate_token')
    const savedUser = sessionStorage.getItem('mindmate_user')

    if (!token) return null

    try {
      return savedUser
        ? JSON.parse(savedUser)
        : { fullName: 'MindMate User' }
    } catch {
      return { fullName: 'MindMate User' }
    }
  })

  function closeMenu() {
    setMenuOpen(false)
  }

  function scrollToSection(id) {
    closeMenu()

    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  function goToFeature(path) {
    closeMenu()
    navigate(path)
  }

  function handleLogout() {
    sessionStorage.removeItem('mindmate_token')
    sessionStorage.removeItem('mindmate_user')

    setUser(null)
    closeMenu()

    alert('Logout successful 💜')
    navigate('/')
  }

  function openDashboard() {
    closeMenu()

    if (sessionStorage.getItem('mindmate_token')) {
      navigate('/dashboard')
    } else {
      navigate('/login')
    }
  }

  function openExplore() {
    setGreeting(false)

    setTimeout(() => {
      scrollToSection('features')
    }, 100)
  }

  function startRelaxation() {
    setGreeting(false)
    navigate('/relaxation')
  }

  return (
    <main className="app-shell">

      {/* NAVIGATION */}

      <nav className="navbar">

        <a
          className="brand"
          href="#home"
          aria-label="MindMate AI home"
        >
          <span className="brand-icon">
            <Heart size={21} />
          </span>

          <span>
            mindmate<span className="brand-ai">.ai</span>
          </span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <div className="nav-links">

          <a href="#home">Home</a>

          <a href="#features">Features</a>

          <a href="#wellness">Wellness</a>

          <button
            className="nav-login"
            onClick={() => navigate('/contact')}
          >
            <Mail size={15} />
            Contact Us
          </button>

          {user ? (
            <>
              <button
                className="nav-login"
                onClick={openDashboard}
              >
                <LayoutDashboard size={15} />
                My Dashboard
              </button>

              <button
                className="nav-login"
                onClick={handleLogout}
              >
                <LogOut size={15} />
                Log out
              </button>
            </>
          ) : (
            <>
              <button
                className="nav-login"
                onClick={() => navigate('/login')}
              >
                Log in
              </button>

              <button
                className="nav-signup"
                onClick={() => navigate('/signup')}
              >
                Get started <ArrowRight size={15} />
              </button>
            </>
          )}

        </div>

        {/* MOBILE NAVIGATION */}

        {menuOpen && (
          <div className="mobile-nav-panel">

            <div className="mobile-menu-heading">

              <span className="mobile-menu-logo">
                <Heart size={17} />
              </span>

              <div>
                <strong>Your MindMate space</strong>
                <small>A little moment for yourself</small>
              </div>

            </div>

            <button
              className="mobile-nav-item"
              onClick={() => {
                closeMenu()
                navigate('/contact')
              }}
            >
              <Mail size={19} />
              <span>Contact Us</span>
              <ArrowRight size={16} className="mobile-nav-arrow" />
            </button>

            <button
              className="mobile-nav-item"
              onClick={openDashboard}
            >
              <LayoutDashboard size={19} />
              <span>My Dashboard</span>
              <ArrowRight size={16} className="mobile-nav-arrow" />
            </button>

            <button
              className="mobile-nav-item"
              onClick={() => scrollToSection('features')}
            >
              <Sparkles size={19} />
              <span>Features</span>
              <ArrowRight size={16} className="mobile-nav-arrow" />
            </button>

            <button
              className="mobile-nav-item"
              onClick={() => scrollToSection('wellness')}
            >
              <Heart size={19} />
              <span>Wellness</span>
              <ArrowRight size={16} className="mobile-nav-arrow" />
            </button>

            {!user && (
              <>
                <button
                  className="mobile-nav-item"
                  onClick={() => {
                    closeMenu()
                    navigate('/login')
                  }}
                >
                  <Heart size={19} />
                  <span>Login</span>
                  <ArrowRight size={16} className="mobile-nav-arrow" />
                </button>

                <button
                  className="mobile-nav-item"
                  onClick={() => {
                    closeMenu()
                    navigate('/signup')
                  }}
                >
                  <Sparkles size={19} />
                  <span>Sign Up</span>
                  <ArrowRight size={16} className="mobile-nav-arrow" />
                </button>
              </>
            )}

            {user && (
              <button
                className="mobile-nav-item mobile-logout"
                onClick={handleLogout}
              >
                <LogOut size={19} />
                <span>Logout</span>
                <ArrowRight size={16} className="mobile-nav-arrow" />
              </button>
            )}

          </div>
        )}

      </nav>

      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-copy">

          <div className="eyebrow">
            <Sparkles size={15} />
            YOUR PERSONAL WELLNESS SPACE
          </div>

          <h1>
            A little more peace,
            <span> a little more you.</span>
          </h1>

          <p className="hero-description">
            Meet your gentle AI companion for life's ups and downs.
            Take a breath, share what's on your mind, and find your
            own little moment of calm.
          </p>

          <div className="hero-actions">

            <button
              className="primary-button"
              onClick={() => scrollToSection('wellness')}
            >
              Begin your journey <ArrowRight size={18} />
            </button>

            <button
              className="secondary-button"
              onClick={() => scrollToSection('features')}
            >
              Explore features
            </button>

          </div>

          <div className="trust-note">
            <ShieldCheck size={17} />
            <span>A gentle space for your thoughts and feelings</span>
          </div>

        </div>

        {/* HERO 3D ART */}

        <div className="hero-art" aria-label="Glowing AI wellness companion">

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orb-glow" />

          <div className="ai-orb">

            <div className="orb-shine" />

            <Sparkles className="orb-sparkle sparkle-one" size={28} />
            <Sparkles className="orb-sparkle sparkle-two" size={17} />

            <Heart className="orb-heart" size={43} strokeWidth={1.35} />

          </div>

          <div className="floating-note note-top">

            <span className="note-icon">
              <Moon size={17} />
            </span>

            <span>
              <strong>Take a pause</strong>
              <small>You deserve a moment</small>
            </span>

          </div>

          <div className="floating-note note-bottom">

            <span className="note-icon note-icon-pink">
              <Heart size={17} />
            </span>

            <span>
              <strong>You matter.</strong>
              <small>Just as you are.</small>
            </span>

          </div>

          <span className="art-star star-one">✦</span>
          <span className="art-star star-two">✧</span>
          <span className="art-star star-three">✦</span>

        </div>

      </section>

      {/* WELCOME STRIP */}

      <section className="welcome-strip">

        <div className="welcome-icon">
          <Flower2 size={23} />
        </div>

        <div>
          <strong>There is no perfect way to feel.</strong>

          <p>
            Whatever today looks like, you can start exactly where you are.
          </p>
        </div>

        <Heart className="welcome-heart" size={25} />

      </section>

      {/* FEATURES SECTION */}

      <section className="features-section" id="features">

        <div className="section-heading">

          <span className="section-kicker">
            MADE FOR YOUR WELL-BEING
          </span>

          <h2>
            A softer way to care for <span>yourself.</span>
          </h2>

          <p>
            Small, thoughtful tools to help you reconnect with what you need.
          </p>

        </div>

        <div className="feature-grid">

          {features.map(({ icon: Icon, title, description, color, path }) => (

            <article
              className="feature-card"
              key={title}
            >

              <div className={`feature-icon ${color}`}>
                <Icon size={23} />
              </div>

              <h3>{title}</h3>

              <p>{description}</p>

              <button
                type="button"
                className="feature-link"
                onClick={() => goToFeature(path)}
                aria-label={`Explore ${title}`}
              >
                Explore <ArrowRight size={15} />
              </button>

            </article>

          ))}

        </div>

      </section>

      {/* WELLNESS SECTION */}

      <section className="checkin-section" id="wellness">

        <div className="checkin-copy">

          <span className="section-kicker">
            A MOMENT FOR YOU
          </span>

          <h2>
            How is your heart <span>feeling today?</span>
          </h2>

          <p>
            There's no right or wrong answer. Just check in with yourself,
            without judgment.
          </p>

          <div className="mood-options">

            {moods.map((mood) => (

              <button
                className={`mood-option ${
                  selectedMood === mood.label ? 'mood-selected' : ''
                }`}
                key={mood.label}
                onClick={() => setSelectedMood(mood.label)}
                aria-pressed={selectedMood === mood.label}
              >
                <span>{mood.emoji}</span>
                <small>{mood.label}</small>
              </button>

            ))}

          </div>

          {selectedMood && (

            <div className="mood-response" role="status">

              <p>
                Thank you for checking in. You chose {selectedMood.toLowerCase()}.
                Be gentle with yourself today. 💜
              </p>

              <button
                className="feature-link"
                onClick={openDashboard}
              >
                Open Full Mood Tracker <ArrowRight size={15} />
              </button>

            </div>

          )}

        </div>

        {/* BREATHING CARD */}

        <div className="breathing-card">

          <div className="breathing-top">

            <span className="breathing-symbol">
              <Waves size={20} />
            </span>

            <span className="breathing-label">
              YOUR CALM CORNER
            </span>

            <span className="breathing-sun">
              <Sun size={18} />
            </span>

          </div>

          <div className="breathing-visual">

            <div className="breath-ring ring-outer" />
            <div className="breath-ring ring-middle" />

            <div className="breath-circle">
              <Flower2 size={39} strokeWidth={1.2} />
            </div>

          </div>

          <h3>A breath of calm</h3>

          <p>
            Let your shoulders soften. Give yourself permission to pause.
          </p>

          <button
            className="breathing-button"
            onClick={startRelaxation}
          >
            <Play size={15} fill="currentColor" />
            Start a quiet moment
          </button>

        </div>

      </section>

      {/* QUOTE SECTION */}

      <section className="quote-section">

        <Sparkles size={21} />

        <p>
          You don't have to have it all figured out to take the next small step.
        </p>

        <span>ONE BREATH AT A TIME</span>

      </section>

      {/* FOOTER */}

      <footer className="footer">

        <a className="brand footer-brand" href="#home">

          <span className="brand-icon">
            <Heart size={18} />
          </span>

          <span>
            mindmate<span className="brand-ai">.ai</span>
          </span>

        </a>

        <p>A kinder space to check in with yourself.</p>

        <div className="footer-contact">

          <span>Have questions? We're here for you.</span>

          <button
            className="feature-link"
            onClick={() => navigate('/contact')}
          >
            Contact Us <ArrowRight size={15} />
          </button>

          <a href={`mailto:${CONTACT_EMAIL}`}>
            <Mail size={15} />
            {CONTACT_EMAIL}
          </a>

        </div>

        <span className="footer-disclaimer">
          MindMate AI supports well-being and is not a substitute for
          professional mental health care.
        </span>

        <span className="copyright">
          © 2026 MindMate AI. All rights reserved.
        </span>

      </footer>

      {/* WELCOME MODAL */}

      {greeting && (

        <div
          className="modal-backdrop"
          onClick={() => setGreeting(false)}
        >

          <section
            className="welcome-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setGreeting(false)}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="modal-orb">
              <Heart size={30} />
            </div>

            <span className="section-kicker">
              YOUR JOURNEY STARTS HERE
            </span>

            <h2 id="modal-title">
              Hello, lovely human.
            </h2>

            <p>
              Your wellness journey starts with a small moment for yourself.
              Take your time and explore your wellness space.
            </p>

            <button
              className="primary-button modal-button"
              onClick={openExplore}
            >
              Explore MindMate <ArrowRight size={17} />
            </button>

            <button
              className="secondary-button"
              onClick={startRelaxation}
            >
              Start Relaxation
            </button>

          </section>

        </div>

      )}

    </main>
  )
}

/* CONTACT PAGE */

function Contact() {
  const navigate = useNavigate()

  return (

    <main className="contact-page">

      <div className="contact-decoration contact-decoration-one" />
      <div className="contact-decoration contact-decoration-two" />

      <div className="contact-topbar">

        <button
          className="contact-back"
          onClick={() => navigate('/')}
        >
          <ArrowRight size={17} className="contact-back-icon" />
          Back to Home
        </button>

        <a className="brand" href="/">
          <span className="brand-icon">
            <Heart size={21} />
          </span>

          <span>
            mindmate<span className="brand-ai">.ai</span>
          </span>
        </a>

      </div>

      <section className="contact-card">

        <div className="contact-icon-wrapper">

          <div className="contact-icon">
            <Mail size={32} />
          </div>

          <span className="contact-icon-sparkle">✦</span>

        </div>

        <span className="contact-kicker">
          WE'RE HERE FOR YOU
        </span>

        <h1>
          Contact <span>us.</span>
        </h1>

        <p className="contact-description">
          If you have any questions or concerns, please feel free to contact us at
        </p>

        <a
          className="contact-email"
          href={`mailto:${CONTACT_EMAIL}`}
        >
          <Mail size={19} />
          {CONTACT_EMAIL}
          <ArrowRight size={17} className="contact-email-arrow" />
        </a>

        <div className="contact-divider">
          <span />
          <Heart size={15} />
          <span />
        </div>

        <p className="contact-note">
          MindMate AI — A kinder space to check in with yourself.
        </p>

        <button
          className="primary-button contact-home-button"
          onClick={() => navigate('/')}
        >
          Back to MindMate <ArrowRight size={17} />
        </button>

      </section>

      <footer className="contact-footer">

        <span>© 2026 MindMate AI</span>

        <a href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>

        <span>Made with care 💜</span>

      </footer>

    </main>

  )
}

/* PROTECTED ROUTES */

function ProtectedDashboard() {

  const authenticated = Boolean(
    sessionStorage.getItem('mindmate_token')
  )

  if (!authenticated) {
    return <Navigate to="/login" replace />
  }

  return <Dashboard />
}

function ProtectedCompanion() {

  const authenticated = Boolean(
    sessionStorage.getItem('mindmate_token')
  )

  if (!authenticated) {
    return <Navigate to="/login" replace />
  }

  return <AICompanion />
}

function ProtectedRelaxation() {

  const authenticated = Boolean(
    sessionStorage.getItem('mindmate_token')
  )

  if (!authenticated) {
    return <Navigate to="/login" replace />
  }

  return <Relaxation />
}

function ProtectedActivitySession() {

  const authenticated = Boolean(
    sessionStorage.getItem('mindmate_token')
  )

  if (!authenticated) {
    return <Navigate to="/login" replace />
  }

  return <ActivitySession />
}

/* MAIN APP */

export default function App() {

  return (

    <>
      <ThemeToggle />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={<Auth mode="login" />}
        />

        <Route
          path="/signup"
          element={<Auth mode="signup" />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/dashboard"
          element={<ProtectedDashboard />}
        />

        <Route
          path="/companion"
          element={<ProtectedCompanion />}
        />

        <Route
          path="/relaxation"
          element={<ProtectedRelaxation />}
        />

        <Route
          path="/activity/:activityId"
          element={<ProtectedActivitySession />}
        />

        <Route
          path="/journal"
          element={<Journal />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </>

  )
}