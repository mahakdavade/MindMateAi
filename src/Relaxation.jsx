import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  Wind,
  Heart,
  Sparkles,
  Brain,
  Clock3,
  CheckCircle2,
  Leaf,
  Flower2,
  Sun,
  StretchHorizontal,
  Star,
  Quote,
} from 'lucide-react'

import { useNavigate } from 'react-router-dom'
import './Relaxation.css'

const durations = [2, 5, 10, 15]

const activities = [
  {
    id: 'breathing',
    title: 'Guided Breathing',
    category: 'BREATHE',
    description: 'Find your rhythm and let the moment slow down.',
    icon: Wind,
    instruction: 'Breathe in gently... and breathe out naturally.',
    image:
      'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800&auto=format&fit=crop&q=85',
    color: 'lavender',
  },
  {
    id: 'mindfulness',
    title: 'Mindful Meditation',
    category: 'BE PRESENT',
    description: 'Give your mind a quiet space to simply be.',
    icon: Brain,
    instruction: 'Notice your thoughts. Let them pass without judgment.',
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=85',
    color: 'pink',
  },
  {
    id: 'grounding',
    title: '5-Senses Grounding',
    category: 'RECONNECT',
    description: 'Reconnect with the world around you.',
    icon: Leaf,
    instruction: 'Notice what you can see, hear, feel, smell and taste.',
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop&q=85',
    color: 'green',
  },
  {
    id: 'affirmations',
    title: 'Positive Affirmations',
    category: 'ENCOURAGE',
    description: 'Make space for kinder thoughts about yourself.',
    icon: Heart,
    instruction: 'I am allowed to grow at my own pace.',
    image:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&auto=format&fit=crop&q=85',
    color: 'rose',
  },
  {
    id: 'stretch',
    title: 'Gentle Stretch Break',
    category: 'REFRESH',
    description: 'Take a comfortable pause and move gently.',
    icon: StretchHorizontal,
    instruction: 'Relax your shoulders and gently stretch if comfortable.',
    image:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&auto=format&fit=crop&q=85',
    color: 'peach',
  },
  {
    id: 'gratitude',
    title: 'Gratitude Practice',
    category: 'APPRECIATE',
    description: 'Notice the little things that bring you joy.',
    icon: Sparkles,
    instruction: 'Think of one small thing that made today meaningful.',
    image:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&auto=format&fit=crop&q=85',
    color: 'gold',
  },
  {
    id: 'selflove',
    title: 'Self-Love Moments',
    category: 'BE KIND',
    description: 'Give yourself the kindness you deserve.',
    icon: Flower2,
    instruction: 'You deserve patience, kindness and moments of rest.',
    image:
      'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800&auto=format&fit=crop&q=85',
    color: 'purple',
  },
]

const affirmations = [
  'I am allowed to take things one step at a time.',
  'My feelings deserve kindness and understanding.',
  'I do not need to be perfect to be enough.',
  'Rest is a meaningful part of my journey.',
  'I can give myself the same kindness I give others.',
]

export default function Relaxation() {
  const navigate = useNavigate()

  const [duration, setDuration] = useState(5)
  const [secondsLeft, setSecondsLeft] = useState(300)
  const [isRunning, setIsRunning] = useState(false)
  const [selectedActivity] = useState('breathing')
  const [completed, setCompleted] = useState(false)
  const [affirmationIndex, setAffirmationIndex] = useState(0)

  const totalSeconds = duration * 60

  const progress =
    totalSeconds > 0
      ? ((totalSeconds - secondsLeft) / totalSeconds) * 100
      : 0

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60

  const activeActivity =
    activities.find(
      (activity) => activity.id === selectedActivity
    ) || activities[0]

  const ActiveIcon = activeActivity.icon

  // BACK NAVIGATION

  function handleBack() {
    if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/dashboard')
    }
  }

  // TIMER

  useEffect(() => {
    if (!isRunning) return

    const timer = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          window.clearInterval(timer)
          setIsRunning(false)
          setCompleted(true)
          return 0
        }

        return current - 1
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [isRunning])

  // DURATION

  function handleDurationChange(value) {
    setDuration(value)
    setSecondsLeft(value * 60)
    setIsRunning(false)
    setCompleted(false)
  }

  // START / PAUSE

  function handleStartPause() {
    if (completed) {
      setSecondsLeft(totalSeconds)
      setCompleted(false)
    }

    setIsRunning((current) => !current)
  }

  // RESET

  function handleReset() {
    setIsRunning(false)
    setSecondsLeft(totalSeconds)
    setCompleted(false)
  }

  // AFFIRMATION

  function handleAffirmationChange() {
    setAffirmationIndex(
      (current) => (current + 1) % affirmations.length
    )
  }

  // OPEN ACTIVITY SESSION

  function openActivity(activityId) {
    const sessionIdMap = {
      stretch: 'stretching',
      selflove: 'self-love',
    }

    const sessionId = sessionIdMap[activityId] || activityId

    navigate(`/activity/${sessionId}`)
  }

  return (
    <main className="relaxation-page">

      {/* HEADER */}

      <header className="relaxation-header">
        <button
          className="relax-back-button"
          onClick={handleBack}
          type="button"
          aria-label="Go back"
          title="Go back"
        >
          <ArrowLeft size={19} />
        </button>

        <div className="relax-header-label">
          <Sparkles size={17} />
          <span>YOUR PERSONAL WELLNESS SPACE</span>
        </div>
      </header>

      <section className="relaxation-content">

        {/* INTRO */}

        <div className="relaxation-intro">
          <div className="relax-eyebrow">
            <Heart size={16} />
            A LITTLE TIME FOR YOU
          </div>

          <h1>
            Find your
            <span> calm moment.</span>
          </h1>

          <p>
            Pause the rush, release the pressure, and give yourself
            permission to simply be here.
          </p>
        </div>

        {/* HERO VISUAL */}

        <section className="relax-visual-banner">
          <img
            src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1600&auto=format&fit=crop&q=90"
            alt="Peaceful nature landscape at sunrise"
          />

          <div className="relax-visual-overlay">
            <span>YOUR MOMENT OF STILLNESS</span>

            <h2>
              Slow down.
              <br />
              Breathe. Begin again.
            </h2>

            <p>
              You deserve a little space to recharge.
            </p>
          </div>

          <div className="relax-visual-decoration">
            <Sparkles size={28} />
          </div>
        </section>

        {/* SESSION AND ACTIVITIES */}

        <div className="relaxation-main-grid">

          {/* SESSION TIMER */}

          <section className="relax-session-card">

            <div className="relax-card-heading">
              <div>
                <span className="relax-section-label">
                  YOUR SESSION
                </span>

                <h2>A moment of peace</h2>
              </div>

              <div className="relax-live-badge">
                <span />
                {isRunning ? 'IN SESSION' : 'READY WHEN YOU ARE'}
              </div>
            </div>

            <div
              className={`relax-orb-area ${
                isRunning && selectedActivity === 'breathing'
                  ? 'orb-active'
                  : ''
              }`}
            >
              <div
                className="relax-progress-ring"
                style={{
                  background: `conic-gradient(var(--relax-primary) ${progress}%, var(--relax-ring-bg) ${progress}%)`,
                }}
              >
                <div className="relax-progress-inner">

                  <div className="relax-orb">
                    <div className="relax-orb-glow" />
                    <ActiveIcon size={43} strokeWidth={1.5} />
                  </div>

                  <span className="relax-timer">
                    {String(minutes).padStart(2, '0')}:
                    {String(seconds).padStart(2, '0')}
                  </span>

                  <span className="relax-timer-caption">
                    {completed ? 'SESSION COMPLETE' : 'TIME REMAINING'}
                  </span>
                </div>
              </div>
            </div>

            <div className="relax-session-message">
              <span className="relax-message-icon">
                <Sparkles size={17} />
              </span>

              <p>
                {completed
                  ? 'Beautiful work. You made time for yourself today.'
                  : activeActivity.instruction}
              </p>
            </div>

            {/* DURATION */}

            <div className="relax-duration-section">
              <span className="relax-section-label">
                CHOOSE YOUR DURATION
              </span>

              <div className="relax-duration-options">
                {durations.map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={duration === value ? 'selected' : ''}
                    onClick={() => handleDurationChange(value)}
                    disabled={isRunning}
                  >
                    <strong>{value}</strong>
                    <span>min</span>
                  </button>
                ))}
              </div>
            </div>

            {/* CONTROLS */}

            <div className="relax-controls">
              <button
                type="button"
                className="relax-reset-button"
                onClick={handleReset}
                aria-label="Reset session"
              >
                <RotateCcw size={19} />
              </button>

              <button
                type="button"
                className="relax-start-button"
                onClick={handleStartPause}
              >
                {isRunning ? <Pause size={19} /> : <Play size={19} />}

                {isRunning
                  ? 'Pause Session'
                  : completed
                    ? 'Start Again'
                    : secondsLeft !== totalSeconds
                      ? 'Resume Session'
                      : 'Begin Session'}
              </button>
            </div>

            <p className="relax-gentle-note">
              <Heart size={14} />
              Go at your own pace. There is no perfect way to relax.
            </p>

          </section>

          {/* SELECTED ACTIVITY */}

          <aside className="relaxation-side">

            <section className="relax-activities-card">
              <span className="relax-section-label">
                YOUR CURRENT EXPERIENCE
              </span>

              <h2>{activeActivity.title}</h2>

              <p className="relax-side-description">
                {activeActivity.description}
              </p>

              <div className="relax-selected-activity-image">
                <img
                  src={activeActivity.image}
                  alt={activeActivity.title}
                />

                <span>
                  <ActiveIcon size={16} />
                  {activeActivity.category}
                </span>
              </div>

              <div className="relax-selected-description">
                <Sparkles size={16} />
                <p>{activeActivity.instruction}</p>
              </div>

              <div className="relax-selected-status">
                <CheckCircle2 size={17} />
                <span>Your activity is ready.</span>
              </div>
            </section>

            {/* AFFIRMATION CARD */}

            <section className="relax-affirmation-card">
              <div className="relax-affirmation-icon">
                <Quote size={22} />
              </div>

              <span className="relax-section-label">
                A THOUGHT FOR YOU
              </span>

              <h3>
                {affirmations[affirmationIndex]}
              </h3>

              <button
                type="button"
                onClick={handleAffirmationChange}
                className="relax-affirmation-button"
              >
                Another gentle reminder
                <Sparkles size={15} />
              </button>
            </section>

          </aside>
        </div>

        {/* EXPLORE ACTIVITIES */}

        <section className="relax-explore-section">

          <div className="relax-explore-heading">
            <div>
              <span className="relax-section-label">
                EXPLORE YOUR WELLNESS
              </span>

              <h2>Find what feels right.</h2>

              <p>
                Every little pause is a beautiful way to care for yourself.
              </p>
            </div>

            <div className="relax-explore-decoration">
              <Flower2 size={31} />
            </div>
          </div>

          <div className="relax-activity-grid">

            {activities.map((activity) => {
              const Icon = activity.icon
              const isSelected = selectedActivity === activity.id

              return (
                <button
                  type="button"
                  key={activity.id}
                  className={`relax-explore-card ${
                    isSelected ? 'active' : ''
                  }`}
                  onClick={() => openActivity(activity.id)}
                >
                  <div className="relax-explore-image">
                    <img
                      src={activity.image}
                      alt={activity.title}
                      loading="lazy"
                    />

                    <span className="relax-explore-image-icon">
                      <Icon size={19} />
                    </span>

                    {isSelected && (
                      <span className="relax-explore-selected">
                        <CheckCircle2 size={16} />
                        SELECTED
                      </span>
                    )}
                  </div>

                  <div className="relax-explore-card-content">
                    <span>{activity.category}</span>

                    <h3>{activity.title}</h3>

                    <p>{activity.description}</p>

                    <div className="relax-explore-action">
                      Explore activity

                      <ArrowLeft
                        size={15}
                        className="relax-explore-arrow"
                      />
                    </div>
                  </div>
                </button>
              )
            })}

          </div>
        </section>

        {/* WELLNESS REMINDER */}

        <section className="relax-reminder-card">
          <div className="relax-reminder-icon">
            <Heart size={22} />
          </div>

          <span className="relax-section-label">
            A GENTLE REMINDER
          </span>

          <h3>You don't have to do it all today.</h3>

          <p>
            Small pauses matter. Taking a moment for yourself is
            something to be proud of.
          </p>

          <div className="relax-reminder-footer">
            <Star size={15} />
            One moment at a time.
          </div>
        </section>

        {/* FOOTER */}

        <footer className="relaxation-footer">
          <Clock3 size={16} />
          <span>Your time. Your pace. Your peaceful space.</span>
          <Sun size={16} />
        </footer>

      </section>
    </main>
  )
}