  import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BookHeart,
  Plus,
  Trash2,
  ArrowLeft,
  RefreshCw,
} from 'lucide-react'
import './Journal.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export default function Journal() {
  const navigate = useNavigate()
  const token = sessionStorage.getItem('mindmate_token')

  const [entries, setEntries] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/dashboard')
    }
  }

  // Load entries when Journal page opens
  useEffect(() => {
    let cancelled = false

    const fetchInitialEntries = async () => {
      if (!token) {
        navigate('/login')
        return
      }

      try {
        const response = await fetch(`${API_URL}/journal`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await response.json()

        if (response.status === 401) {
          sessionStorage.removeItem('mindmate_token')
          sessionStorage.removeItem('mindmate_user')
          navigate('/login')
          return
        }

        if (!response.ok) {
          throw new Error(
            data.message || 'Unable to load journal entries'
          )
        }

        if (!cancelled) {
          setEntries(data.entries || [])
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.message || 'Unable to load journal entries.'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchInitialEntries()

    return () => {
      cancelled = true
    }
  }, [token, navigate])

  // Refresh journal entries
  const loadEntries = useCallback(async () => {
    if (!token) {
      navigate('/login')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_URL}/journal`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (response.status === 401) {
        sessionStorage.removeItem('mindmate_token')
        sessionStorage.removeItem('mindmate_user')
        navigate('/login')
        return
      }

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to load journal entries'
        )
      }

      setEntries(data.entries || [])
    } catch (err) {
      setError(err.message || 'Unable to refresh entries.')
    } finally {
      setLoading(false)
    }
  }, [token, navigate])

  // Save journal entry
  const saveEntry = async (event) => {
    event.preventDefault()

    if (!title.trim() || !content.trim()) {
      setError('Please enter both title and content.')
      return
    }

    if (!token) {
      navigate('/login')
      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const response = await fetch(`${API_URL}/journal`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: title.trim(),
          content: content.trim(),
        }),
      })

      const data = await response.json()

      if (response.status === 401) {
        sessionStorage.removeItem('mindmate_token')
        sessionStorage.removeItem('mindmate_user')
        navigate('/login')
        return
      }

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to save journal entry'
        )
      }

      setEntries((previousEntries) => [
        data.entry,
        ...previousEntries,
      ])

      setTitle('')
      setContent('')
      setSuccess('Your journal entry has been saved!')
    } catch (err) {
      setError(err.message || 'Unable to save your entry.')
    } finally {
      setSaving(false)
    }
  }

  // Delete journal entry
  const deleteEntry = async (id) => {
    if (!token) {
      navigate('/login')
      return
    }

    const confirmed = window.confirm(
      'Are you sure you want to delete this journal entry?'
    )

    if (!confirmed) return

    setError('')
    setSuccess('')

    try {
      const response = await fetch(`${API_URL}/journal/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (response.status === 401) {
        sessionStorage.removeItem('mindmate_token')
        sessionStorage.removeItem('mindmate_user')
        navigate('/login')
        return
      }

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to delete journal entry'
        )
      }

      setEntries((previousEntries) =>
        previousEntries.filter((entry) => entry.id !== id)
      )

      setSuccess('Journal entry deleted successfully.')
    } catch (err) {
      setError(err.message || 'Unable to delete entry.')
    }
  }

  // Format date
  const formatDate = (date) => {
    if (!date) return ''

    return new Date(date).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="journal-page">

      <button
        className="journal-back-btn"
        onClick={handleBack}
        type="button"
        aria-label="Go back"
        title="Go back"
      >
        <ArrowLeft size={22} />
      </button>

      <header className="journal-header">

        <div className="journal-heading">
          <div className="journal-icon">
            <BookHeart size={30} />
          </div>

          <div>
            <h1>My Journal</h1>
            <p>A safe space for your thoughts and feelings.</p>
          </div>
        </div>

        <button
          className="journal-refresh-btn"
          onClick={loadEntries}
          disabled={loading}
          type="button"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </header>

      <main className="journal-container">

        <section className="journal-form-section">
          <h2>Write Your Thoughts</h2>

          <p className="journal-subtitle">
            Take a moment to express what is on your mind today.
          </p>

          <form onSubmit={saveEntry} className="journal-form">

            <input
              type="text"
              placeholder="Give your entry a title..."
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={150}
              required
            />

            <textarea
              placeholder="Start writing your thoughts here..."
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows={7}
              required
            />

            <button
              type="submit"
              className="journal-save-btn"
              disabled={saving}
            >
              <Plus size={18} />
              {saving ? 'Saving...' : 'Save Entry'}
            </button>

          </form>
        </section>

        {error && (
          <div className="journal-error" role="alert">
            {error}
          </div>
        )}

        {success && (
          <div className="journal-success" role="status">
            {success}
          </div>
        )}

        <section className="journal-entries-section">

          <div className="journal-entries-heading">
            <div>
              <h2>Previous Entries</h2>
              <p>Your personal collection of thoughts.</p>
            </div>

            <span className="journal-entry-count">
              {entries.length}{' '}
              {entries.length === 1 ? 'Entry' : 'Entries'}
            </span>
          </div>

          {loading ? (
            <p className="journal-empty">
              Loading your journal entries...
            </p>
          ) : entries.length === 0 ? (
            <div className="journal-empty">
              <BookHeart size={38} />
              <h3>No entries yet</h3>
              <p>
                Your journal is waiting for your first entry.
              </p>
            </div>
          ) : (
            <div className="journal-entries-list">

              {entries.map((entry) => (
                <article
                  className="journal-entry-card"
                  key={entry.id}
                >
                  <div className="journal-entry-top">

                    <div>
                      <h3>{entry.title}</h3>

                      <span className="journal-entry-date">
                        {formatDate(entry.createdAt)}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="journal-delete-btn"
                      onClick={() => deleteEntry(entry.id)}
                      aria-label={`Delete ${entry.title}`}
                      title="Delete entry"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                  <p className="journal-entry-content">
                    {entry.content}
                  </p>
                </article>
              ))}

            </div>
          )}

        </section>
      </main>
    </div>
  )
}