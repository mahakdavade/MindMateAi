 import { useEffect, useState } from 'react'
import {
  Brain,
  LayoutDashboard,
  MessageCircle,
  Heart,
  BookOpen,
  Wind,
  LogOut,
  Sun,
  Smile,
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
  CalendarDays,
  ChevronRight,
  ChevronLeft,
  X,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import './Dashboard.css'
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const navigation = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'AI Companion', icon: MessageCircle },
  { label: 'Mood Tracker', icon: Heart },
  { label: 'My Journal', icon: BookOpen },
  { label: 'Relaxation', icon: Wind },
]
const moods = [
  { label: 'Awful', emoji: '😞', color: '#fee2e2' },
  { label: 'Low', emoji: '😔', color: '#ffedd5' },
  { label: 'Okay', emoji: '😐', color: '#fef3c7' },
  { label: 'Good', emoji: '😊', color: '#d1fae5' },
  { label: 'Great', emoji: '🤩', color: '#ede9fe' },
]
function getTodayDate() {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
function formatDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
function getMoodDetails(moodName) {
  return moods.find(
    (mood) => mood.label.toLowerCase() === moodName?.toLowerCase()
  )
}
export default function Dashboard() {
  const [selectedMood, setSelectedMood] = useState('')
  const [savingMood, setSavingMood] = useState(false)
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(true)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [moodHistory, setMoodHistory] = useState([])
  const [calendarDate, setCalendarDate] = useState(getTodayDate())
  const [displayedMonth, setDisplayedMonth] = useState(() => {
    const today = new Date()
    return new Date(today.getFullYear(), today.getMonth(), 1)
  })
  const navigate = useNavigate()
  const token = sessionStorage.getItem('mindmate_token')
  const savedUser = JSON.parse(
    sessionStorage.getItem('mindmate_user') || '{}'
  )
  useEffect(() => {
    let mounted = true
    async function loadDashboard() {
      if (!token) {
        navigate('/login', { replace: true })
        return
      }
      try {
        const response = await fetch(`${API_URL}/moods`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        const result = await response.json()
        if (response.status === 401) {
          sessionStorage.removeItem('mindmate_token')
          sessionStorage.removeItem('mindmate_user')
          navigate('/login', { replace: true })
          return
        }
        if (!response.ok) {
          throw new Error(result.message || 'Unable to load moods')
        }
        if (!mounted) return
        const userMoods = result.moods || []
        setMoodHistory(userMoods)
        const todayMood = userMoods.find(
          (entry) => entry.moodDate === getTodayDate()
        )
        if (todayMood) {
          setSelectedMood(todayMood.mood)
        }
      } catch (error) {
        if (mounted) {
          setNotice(error.message)
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }
    loadDashboard()
    return () => {
      mounted = false
    }
  }, [navigate, token])
  function handleLogout() {
    sessionStorage.removeItem('mindmate_token')
    sessionStorage.removeItem('mindmate_user')
    navigate('/', { replace: true })
  }
  function handleBack() {
    if (window.history.state?.idx > 0) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }
  async function saveMood(mood) {
    if (!token) {
      navigate('/login')
      return
    }
    setSavingMood(true)
    setNotice('')
    try {
      const response = await fetch(`${API_URL}/moods`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          mood: mood.label,
          moodDate: getTodayDate(),
        }),
      })
      const result = await response.json()
      if (response.status === 401) {
        sessionStorage.removeItem('mindmate_token')
        sessionStorage.removeItem('mindmate_user')
        navigate('/login', { replace: true })
        return
      }
      if (!response.ok) {
        throw new Error(result.message || 'Could not save mood')
      }
      setSelectedMood(mood.label)
      setMoodHistory((previous) => {
        const updated = previous.filter(
          (entry) => entry.moodDate !== getTodayDate()
        )
        return [
          ...updated,
          {
            mood: mood.label,
            moodDate: getTodayDate(),
          },
        ]
      })
      setNotice(
        `${mood.emoji} Your mood (${mood.label}) has been saved successfully!`
      )
    } catch (error) {
      setNotice(`Could not save mood: ${error.message}`)
    } finally {
      setSavingMood(false)
    }
  }
  function handleNavigation(label) {
    setProfileMenuOpen(false)
    if (label === 'Dashboard') {
      navigate('/dashboard')
    } else if (label === 'AI Companion') {
      navigate('/companion')
    } else if (label === 'My Journal' || label === 'Journal') {
      navigate('/journal')
    } else if (label === 'Mood Tracker') {
      document.getElementById('mood-section')?.scrollIntoView({
        behavior: 'smooth',
      })
    } else if (label === 'Relaxation') {
      navigate('/relaxation')
    } else if (label === 'Home') {
      navigate('/')
    }
  }
  function changeMonth(direction) {
    setDisplayedMonth((previous) => {
      return new Date(
        previous.getFullYear(),
        previous.getMonth() + direction,
        1
      )
    })
  }
  function selectCalendarDate(dateString) {
    setCalendarDate(dateString)
  }
  const monthName = displayedMonth.toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  })
  const firstDay = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth(),
    1
  ).getDay()
  const daysInMonth = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth() + 1,
    0
  ).getDate()
  const startingDay = (firstDay + 6) % 7
  const calendarCells = [
    ...Array(startingDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]
  const selectedDateMood = moodHistory.find(
    (entry) => entry.moodDate === calendarDate
  )
  const selectedMoodDetails = getMoodDetails(selectedDateMood?.mood)
  const today = getTodayDate()
  const profileNavigation = [
    { label: 'Home', icon: LayoutDashboard },
    { label: 'Journal', icon: BookOpen },
    { label: 'AI Companion', icon: MessageCircle },
    { label: 'Mood Tracker', icon: Heart },
    { label: 'Relaxation', icon: Wind },
  ]
  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <Link to="/" className="dashboard-brand">
          <span className="dashboard-brand-icon">
            <Brain size={25} />
          </span>
          <span>
            <strong>MindMate</strong>
            <small>YOUR WELLNESS SPACE</small>
          </span>
        </Link>
        <div
  className="dashboard-nav-label"
  style={{ textTransform: 'none', letterSpacing: '0' }}
>
  Home <span style={{ margin: '0 6px', opacity: 0.6 }}>‹</span> Dashboard
</div>
        <nav className="dashboard-nav">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.label}
                className={`dashboard-nav-item ${item.active ? 'nav-active' : ''}`}
                onClick={() => handleNavigation(item.label)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                {item.active && <span className="nav-active-dot" />}
              </button>
            )
          })}
        </nav>
        <div className="dashboard-sidebar-bottom">
          <div className="sidebar-support-card">
            <span className="support-sparkle">
              <Sparkles size={18} />
            </span>
            <strong>Take a little pause</strong>
            <p>You deserve a moment of peace today.</p>
            <button onClick={() => navigate('/relaxation')}>
              Take a breath <ChevronRight size={15} />
            </button>
          </div>
          <button
            className="dashboard-nav-item logout-item"
            onClick={handleLogout}
          >
            <LogOut size={19} />
            <span>Log out</span>
          </button>
        </div>
      </aside>
      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="dashboard-topbar-left">
            <button
              className="dashboard-back-button"
              onClick={handleBack}
              aria-label="Go back"
              title="Go back"
              type="button"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              className="dashboard-profile-mobile"
              type="button"
              aria-label="Open profile navigation"
              aria-expanded={profileMenuOpen}
              onClick={() => setProfileMenuOpen((previous) => !previous)}
            >
              {savedUser.fullName?.charAt(0)?.toUpperCase() || 'M'}
            </button>
            <div className="dashboard-breadcrumb">
              <button
                type="button"
                className="dashboard-home-link"
                onClick={() => navigate('/')}
                aria-label="Go to home page"
              >
                Home
              </button>
              <span className="dashboard-breadcrumb-separator" aria-hidden="true">‹</span>
              <strong className="dashboard-current-page">Dashboard</strong>
            </div>
          </div>
          {profileMenuOpen && (
            <>
              <button
                className="profile-menu-overlay"
                type="button"
                aria-label="Close profile menu"
                onClick={() => setProfileMenuOpen(false)}
              />
              <div className="dashboard-profile-dropdown">
                {profileNavigation.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      type="button"
                      key={item.label}
                      onClick={() => handleNavigation(item.label)}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                      <ChevronRight size={15} />
                    </button>
                  )
                })}
              </div>
            </>
          )}
          <div className="dashboard-top-actions">
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                className="today-date"
                onClick={() => setCalendarOpen((previous) => !previous)}
                aria-expanded={calendarOpen}
                aria-label="Open mood calendar"
                style={{
                  border: 'none',
                  cursor: 'pointer',
                  font: 'inherit',
                }}
              >
                <CalendarDays size={16} />
                Your daily check-in
              </button>
              {calendarOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 14px)',
                    right: 0,
                    width: 'min(330px, calc(100vw - 35px))',
                    background: 'var(--dash-card, #ffffff)',
                    border: '1px solid rgba(121, 87, 213, 0.16)',
                    borderRadius: '18px',
                    padding: '18px',
                    boxShadow: '0 14px 45px rgba(48, 41, 74, 0.16)',
                    zIndex: 100,
                    color: 'var(--dash-dark, #30294a)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '18px',
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: '16px' }}>
                        Mood Calendar
                      </strong>
                      <p
                        style={{
                          margin: '4px 0 0',
                          fontSize: '12px',
                          color: 'var(--dash-muted, #89849d)',
                        }}
                      >
                        Your personal mood history
                      </p>
                    </div>
                    <button
                      onClick={() => setCalendarOpen(false)}
                      aria-label="Close calendar"
                      style={{
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        color: 'inherit',
                      }}
                    >
                      <X size={19} />
                    </button>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '15px',
                    }}
                  >
                    <button
                      onClick={() => changeMonth(-1)}
                      aria-label="Previous month"
                      style={calendarArrowStyle}
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <strong style={{ fontSize: '14px' }}>
                      {monthName}
                    </strong>
                    <button
                      onClick={() => changeMonth(1)}
                      aria-label="Next month"
                      style={calendarArrowStyle}
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                  <div style={calendarGridStyle}>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(
                      (day) => (
                        <span
                          key={day}
                          style={{
                            fontSize: '11px',
                            textAlign: 'center',
                            color: 'var(--dash-muted, #89849d)',
                            fontWeight: 600,
                            padding: '5px 0',
                          }}
                        >
                          {day}
                        </span>
                      )
                    )}
                    {calendarCells.map((day, index) => {
                      if (!day) {
                        return <span key={`empty-${index}`} />
                      }
                      const dateString = [
                        displayedMonth.getFullYear(),
                        String(displayedMonth.getMonth() + 1).padStart(2, '0'),
                        String(day).padStart(2, '0'),
                      ].join('-')
                      const dayMood = moodHistory.find(
                        (entry) => entry.moodDate === dateString
                      )
                      const isSelected = calendarDate === dateString
                      const isToday = today === dateString
                      return (
                        <button
                          key={dateString}
                          onClick={() => selectCalendarDate(dateString)}
                          title={
                            dayMood
                              ? `${dayMood.mood} mood`
                              : 'No mood recorded'
                          }
                          style={{
                            height: '37px',
                            width: '100%',
                            position: 'relative',
                            borderRadius: '10px',
                            border: isSelected
                              ? '2px solid #7957d5'
                              : isToday
                                ? '1px solid #b9a4f0'
                                : '1px solid transparent',
                            background: isSelected
                              ? '#eee8ff'
                              : dayMood
                                ? '#f5f0ff'
                                : 'transparent',
                            color: 'var(--dash-dark, #30294a)',
                            fontWeight: isSelected || isToday ? 700 : 500,
                            cursor: 'pointer',
                            fontSize: '13px',
                          }}
                        >
                          {day}
                          {dayMood && (
                            <span
                              style={{
                                position: 'absolute',
                                width: '5px',
                                height: '5px',
                                borderRadius: '50%',
                                background: '#7957d5',
                                bottom: '3px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                              }}
                            />
                          )}
                        </button>
                      )
                    })}
                  </div>
                  <div
                    style={{
                      marginTop: '17px',
                      padding: '14px',
                      borderRadius: '13px',
                      background: '#f7f4ff',
                    }}
                  >
                    <span
                      style={{
                        display: 'block',
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#7957d5',
                        marginBottom: '8px',
                      }}
                    >
                      MOOD ON {formatDate(calendarDate).toUpperCase()}
                    </span>
                    {selectedMoodDetails ? (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '11px',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '29px',
                            background: selectedMoodDetails.color,
                            width: '43px',
                            height: '43px',
                            borderRadius: '12px',
                            display: 'grid',
                            placeItems: 'center',
                          }}
                        >
                          {selectedMoodDetails.emoji}
                        </span>
                        <div>
                          <strong style={{ fontSize: '15px' }}>
                            {selectedMoodDetails.label}
                          </strong>
                          <p
                            style={{
                              margin: '3px 0 0',
                              fontSize: '11px',
                              color: '#89849d',
                            }}
                          >
                            Your mood was recorded on this day.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p
                        style={{
                          fontSize: '13px',
                          margin: 0,
                          color: '#89849d',
                        }}
                      >
                        No mood recorded for this day.
                      </p>
                    )}
                  </div>
                  <div
                    style={{
                      marginTop: '12px',
                      fontSize: '11px',
                      color: 'var(--dash-muted, #89849d)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        background: '#7957d5',
                      }}
                    />
                    Mood recorded
                  </div>
                </div>
              )}
            </div>
            <span className="dashboard-avatar desktop-dashboard-avatar">
              {savedUser.fullName?.charAt(0)?.toUpperCase() || 'M'}
            </span>
          </div>
        </header>
        <div className="dashboard-content">
          <section className="dashboard-welcome">
            <div>
              <div className="dashboard-eyebrow">
                <Sun size={16} /> A NEW DAY, A NEW BEGINNING
              </div>
              <h1>
                A little space for <span>you.</span>
              </h1>
              <p>
                Welcome {savedUser.fullName || 'to your safe space'}.
                Take things at your own pace — you don't have to figure
                everything out today.
              </p>
            </div>
            <div className="welcome-art" aria-hidden="true">
              <div className="welcome-orbit orbit-one" />
              <div className="welcome-orbit orbit-two" />
              <div className="welcome-brain-wrap">
                <span className="brain-live-label"><i /> LIVE AI</span>
                <span className="brain-particle brain-particle-one" />
                <span className="brain-particle brain-particle-two" />
                <span className="brain-particle brain-particle-three" />
                <div className="welcome-brain"><Brain size={112} strokeWidth={1.25} /></div>
              </div>
              <span className="welcome-star star-one">✦</span>
              <span className="welcome-star star-two">✧</span>
            </div>
          </section>
          {notice && (
            <div className="dashboard-notice" role="status">
              <span>{notice}</span>
              <button
                aria-label="Dismiss message"
                onClick={() => setNotice('')}
              >
                <X size={17} />
              </button>
            </div>
          )}
          <section
            className="mood-checkin dashboard-panel"
            id="mood-section"
          >
            <div className="panel-heading">
              <div>
                <span className="section-kicker">
                  CHECK IN WITH YOURSELF
                </span>
                <h2>How are you feeling today?</h2>
                <p>
                  Every feeling is welcome here. There are no wrong answers.
                </p>
              </div>
              <span className="mood-heading-icon">
                <Heart size={22} />
              </span>
            </div>
            <div className="mood-options">
              {moods.map((mood) => (
                <button
                  key={mood.label}
                  className={`mood-option ${
                    selectedMood === mood.label ? 'mood-selected' : ''
                  }`}
                  onClick={() => saveMood(mood)}
                  disabled={savingMood || loading}
                >
                  <span
                    className="mood-emoji"
                    style={{ backgroundColor: mood.color }}
                  >
                    {mood.emoji}
                  </span>
                  <span>{mood.label}</span>
                </button>
              ))}
            </div>
            <div className="mood-footnote">
              <span>
                <Heart size={14} /> Your feelings matter.
              </span>
              <span>
                {loading
                  ? 'Loading your check-in...'
                  : savingMood
                    ? 'Saving your mood...'
                    : selectedMood
                      ? 'Today’s mood is saved'
                      : 'Just for you · No judgment'}
              </span>
            </div>
          </section>
          <div className="dashboard-section-title">
            <div>
              <span className="section-kicker">
                YOUR WELLNESS JOURNEY
              </span>
              <h2>What do you need today?</h2>
            </div>
            <span className="gentle-reminder">
              <Sparkles size={15} /> One small step is enough
            </span>
          </div>
          <section className="dashboard-feature-grid">
            <article className="dashboard-feature-card companion-card">
              <div className="feature-icon feature-purple">
                <MessageCircle size={23} />
              </div>
              <span className="feature-label">HERE FOR YOU</span>
              <h3>Talk it out</h3>
              <p>
                Sometimes it helps to put your feelings into words. Start
                with whatever is on your mind.
              </p>
              <button onClick={() => navigate('/companion')}>
                Meet your companion <ArrowUpRight size={17} />
              </button>
              <div className="feature-decoration">✳</div>
            </article>
            <article className="dashboard-feature-card journal-card">
              <div className="feature-icon feature-peach">
                <BookOpen size={23} />
              </div>
              <span className="feature-label">A MOMENT FOR YOU</span>
              <h3>Write it down</h3>
              <p>
                Let your thoughts flow freely. This is your space to reflect,
                release, and grow.
              </p>
              <button onClick={() => navigate('/journal')}>
                Open your journal <ArrowUpRight size={17} />
              </button>
              <div className="feature-decoration">✎</div>
            </article>
            <article className="dashboard-feature-card breathe-card">
              <div className="feature-icon feature-blue">
                <Wind size={23} />
              </div>
              <span className="feature-label">SLOW DOWN</span>
              <h3>Find your calm</h3>
              <p>
                Give yourself a few quiet moments. A gentle breath can be a
                good place to begin.
              </p>
              <button onClick={() => navigate('/relaxation')}>
                Take a mindful pause <ArrowUpRight size={17} />
              </button>
              <div className="feature-decoration">☁</div>
            </article>
          </section>
          <section className="dashboard-bottom-grid">
            <div className="dashboard-panel daily-note">
              <div className="daily-note-icon">
                <Sparkles size={20} />
              </div>
              <div>
                <span className="section-kicker">A GENTLE REMINDER</span>
                <h3>You don't have to be perfect to make progress.</h3>
                <p>
                  Rest is productive, small steps count, and you deserve
                  kindness — especially from yourself.
                </p>
              </div>
            </div>
            <div className="dashboard-panel journey-card">
              <div className="journey-card-top">
                <div className="journey-icon">
                  <Smile size={21} />
                </div>
                <span className="section-kicker">YOUR JOURNEY</span>
              </div>
              <h3>Every day is a fresh start.</h3>
              <p>
                Your wellness journey is personal. Begin with one small act
                of care.
              </p>
              <div className="journey-progress">
                <span />
              </div>
              <small>Your journey starts with showing up.</small>
            </div>
          </section>
          <footer className="dashboard-footer">
            <span>
              <Brain size={16} /> MindMate AI
            </span>
            <span>Made with care, for your well-being 💜</span>
          </footer>
        </div>
      </main>
    </div>
  )
}
const calendarArrowStyle = {
  width: '30px',
  height: '30px',
  border: '1px solid rgba(121, 87, 213, 0.16)',
  borderRadius: '9px',
  background: '#f7f4ff',
  color: '#7957d5',
  display: 'grid',
  placeItems: 'center',
  cursor: 'pointer',
}
const calendarGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
  gap: '4px',
}
