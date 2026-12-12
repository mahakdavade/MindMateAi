  import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  ArrowLeft,
  ArrowUp,
  Bot,
  Check,
  Clock3,
  MessageCircle,
  Plus,
  Search,
  Send,
  Sparkles,
  Trash2,
  User,
  X,
  Menu,
  Heart,
  ShieldCheck,
} from 'lucide-react'

import './AICompanion.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function getAuthHeaders(token) {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
}

async function getResponse(response) {
  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.')
  }

  return data
}

function formatDate(date) {
  if (!date) return ''

  const today = new Date()
  const messageDate = new Date(date)

  if (Number.isNaN(messageDate.getTime())) return ''

  if (messageDate.toDateString() === today.toDateString()) {
    return 'Today'
  }

  const yesterday = new Date()
  yesterday.setDate(today.getDate() - 1)

  if (messageDate.toDateString() === yesterday.toDateString()) {
    return 'Yesterday'
  }

  return messageDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  })
}

const suggestions = [
  {
    icon: Heart,
    title: 'I need some encouragement',
    description: 'A little support for today',
    prompt: 'I could use some encouragement today. Can you help me feel more positive?',
  },
  {
    icon: Sparkles,
    title: 'Help me understand my feelings',
    description: 'Explore what is on your mind',
    prompt: 'I have been experiencing different emotions lately. Can you help me understand them?',
  },
  {
    icon: Clock3,
    title: 'I feel overwhelmed',
    description: 'Take things one step at a time',
    prompt: 'I am feeling overwhelmed. Can you help me organize my thoughts?',
  },
  {
    icon: MessageCircle,
    title: 'Let’s have a conversation',
    description: 'Talk about anything on your mind',
    prompt: 'I want to talk about how my day has been.',
  },
]

export default function AICompanion() {
  const navigate = useNavigate()

  const token = sessionStorage.getItem('mindmate_token')

  const [conversations, setConversations] = useState([])
  const [activeConversationId, setActiveConversationId] = useState(null)
  const [messages, setMessages] = useState([])

  const [input, setInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const [loadingHistory, setLoadingHistory] = useState(true)
  const [loadingMessages, setLoadingMessages] = useState(false)
  const [sending, setSending] = useState(false)

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [error, setError] = useState('')

  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const temporaryIdRef = useRef(0)

  // BACK NAVIGATION
  function handleBack() {
    if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/dashboard')
    }
  }

  // AUTHENTICATION
  useEffect(() => {
    if (!token) {
      navigate('/login', { replace: true })
    }
  }, [token, navigate])

  // LOAD CONVERSATIONS
  useEffect(() => {
    if (!token) return

    let cancelled = false

    async function loadConversations() {
      try {
        setLoadingHistory(true)
        setError('')

        const response = await fetch(`${API_URL}/chat`, {
          method: 'GET',
          headers: getAuthHeaders(token),
        })

        const data = await getResponse(response)

        if (cancelled) return

        const list = Array.isArray(data.conversations)
          ? data.conversations
          : []

        setConversations(list)

        if (list.length > 0) {
          setActiveConversationId(list[0].id)
        }
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoadingHistory(false)
      }
    }

    loadConversations()

    return () => {
      cancelled = true
    }
  }, [token])

  // LOAD SELECTED CONVERSATION
  useEffect(() => {
    if (!token || !activeConversationId) return

    let cancelled = false

    async function loadMessages() {
      try {
        setLoadingMessages(true)
        setError('')

        const response = await fetch(
          `${API_URL}/chat/${activeConversationId}`,
          {
            method: 'GET',
            headers: getAuthHeaders(token),
          }
        )

        const data = await getResponse(response)

        if (cancelled) return

        setMessages(
          Array.isArray(data.messages) ? data.messages : []
        )
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoadingMessages(false)
      }
    }

    loadMessages()

    return () => {
      cancelled = true
    }
  }, [activeConversationId, token])

  // AUTO SCROLL
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    })
  }, [messages, sending])

  // NEW CHAT
  function handleNewChat() {
    setActiveConversationId(null)
    setMessages([])
    setInput('')
    setError('')
    setSidebarOpen(false)

    inputRef.current?.focus()
  }

  // SELECT CHAT
  function handleSelectConversation(id) {
    if (sending) return

    setMessages([])
    setActiveConversationId(id)
    setError('')
    setSidebarOpen(false)
  }

  // SEND MESSAGE
  async function handleSendMessage(customMessage) {
    const message = (customMessage ?? input).trim()

    if (!message || sending || !token) return

    setInput('')
    setError('')
    setSending(true)

    temporaryIdRef.current += 1

    const temporaryId = `temp-${temporaryIdRef.current}`

    const temporaryMessage = {
      id: temporaryId,
      role: 'USER',
      content: message,
    }

    setMessages((previous) => [
      ...previous,
      temporaryMessage,
    ])

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: getAuthHeaders(token),
        body: JSON.stringify({
          message,
          ...(activeConversationId
            ? { conversationId: activeConversationId }
            : {}),
        }),
      })

      const data = await getResponse(response)

      if (!data.conversationId || !data.message) {
        throw new Error('Invalid response received from the server.')
      }

      setActiveConversationId(data.conversationId)

      setMessages((previous) => [
        ...previous.filter((item) => item.id !== temporaryId),
        data.message,
      ])

      const historyResponse = await fetch(`${API_URL}/chat`, {
        method: 'GET',
        headers: getAuthHeaders(token),
      })

      const historyData = await getResponse(historyResponse)

      setConversations(
        Array.isArray(historyData.conversations)
          ? historyData.conversations
          : []
      )
    } catch (err) {
      setMessages((previous) =>
        previous.filter((item) => item.id !== temporaryId)
      )

      setInput(message)
      setError(err.message)
    } finally {
      setSending(false)
      inputRef.current?.focus()
    }
  }

  // DELETE CONVERSATION
  async function handleDeleteConversation(id) {
    if (sending) return

    const confirmed = window.confirm(
      'Are you sure you want to delete this conversation?'
    )

    if (!confirmed) return

    try {
      setError('')

      const response = await fetch(`${API_URL}/chat/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(token),
      })

      await getResponse(response)

      const updated = conversations.filter(
        (conversation) => conversation.id !== id
      )

      setConversations(updated)

      if (activeConversationId === id) {
        setMessages([])
        setActiveConversationId(updated[0]?.id || null)
      }
    } catch (err) {
      setError(err.message)
    }
  }

  const filteredConversations = conversations.filter((conversation) =>
    (conversation.title || 'New conversation')
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  )

  const groupedConversations = filteredConversations.reduce(
    (groups, conversation) => {
      const date = formatDate(conversation.updatedAt)

      if (!groups[date]) groups[date] = []

      groups[date].push(conversation)

      return groups
    },
    {}
  )

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <main className="companion-page">

      {sidebarOpen && (
        <button
          className="companion-overlay"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`companion-sidebar ${
          sidebarOpen ? 'sidebar-open' : ''
        }`}
      >

        <div className="companion-sidebar-top">

          <button
            className="companion-brand"
            onClick={() => navigate('/dashboard')}
          >
            <span className="companion-brand-icon">
              <Heart size={21} />
            </span>

            <span>
              <strong>MindMate</strong>
              <small>YOUR WELLNESS SPACE</small>
            </span>
          </button>

          <button
            className="companion-close-sidebar"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>

        </div>

        <button
          className="companion-new-chat"
          onClick={handleNewChat}
        >
          <Plus size={19} />
          <span>New conversation</span>
        </button>

        <div className="companion-search">
          <Search size={17} />

          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </div>

        <div className="companion-history">

          <div className="companion-history-heading">
            <span>YOUR CONVERSATIONS</span>
            <span>{conversations.length}</span>
          </div>

          {loadingHistory ? (
            <div className="companion-history-empty">
              Loading conversations...
            </div>
          ) : filteredConversations.length === 0 ? (
            <div className="companion-history-empty">
              <MessageCircle size={22} />

              <p>
                {searchQuery
                  ? 'No matching conversations.'
                  : 'Your conversations will appear here.'}
              </p>
            </div>
          ) : (
            Object.entries(groupedConversations).map(
              ([date, items]) => (
                <div
                  className="companion-history-group"
                  key={date}
                >
                  <p className="companion-history-date">
                    {date || 'Earlier'}
                  </p>

                  {items.map((conversation) => (
                    <div
                      className={`companion-history-item ${
                        activeConversationId === conversation.id
                          ? 'active'
                          : ''
                      }`}
                      key={conversation.id}
                    >
                      <button
                        className="companion-history-select"
                        onClick={() =>
                          handleSelectConversation(conversation.id)
                        }
                      >
                        <MessageCircle size={16} />

                        <span>
                          {conversation.title || 'New conversation'}
                        </span>
                      </button>

                      <button
                        className="companion-delete"
                        onClick={() =>
                          handleDeleteConversation(conversation.id)
                        }
                        aria-label="Delete conversation"
                        title="Delete conversation"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              )
            )
          )}

        </div>

        <div className="companion-sidebar-bottom">

          <div className="companion-privacy">
            <ShieldCheck size={19} />

            <div>
              <strong>Your space, your privacy</strong>
              <span>Your conversations are account-specific.</span>
            </div>
          </div>

        </div>

      </aside>

      {/* MAIN WORKSPACE */}
      <section className="companion-workspace">

        <header className="companion-topbar">

          <div className="companion-topbar-left">

            {/* TOP LEFT BACK ARROW */}
            <button
              className="companion-topbar-back"
              onClick={handleBack}
              type="button"
              aria-label="Go back"
              title="Go back"
            >
              <ArrowLeft size={22} />
            </button>

            <button
              className="companion-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            <div className="companion-page-title">
              <span className="companion-online-dot" />

              <div>
                <h2>AI Companion</h2>
                <span>Your supportive space to talk</span>
              </div>
            </div>

          </div>

          <div className="companion-topbar-right">

            <div className="companion-status">
              <span />
              AI Companion
            </div>

            <button
              className="companion-topbar-new"
              onClick={handleNewChat}
            >
              <Plus size={17} />
              New chat
            </button>

          </div>

        </header>

        <div className="companion-chat-area">

          <div className="companion-chat-content">

            {loadingMessages ? (
              <div className="companion-loading">
                <div className="companion-loading-icon">
                  <Sparkles size={25} />
                </div>

                <p>Preparing your conversation...</p>
              </div>
            ) : messages.length === 0 ? (

              <div className="companion-welcome">

                <div className="companion-welcome-icon">
                  <div className="companion-welcome-glow" />
                  <Bot size={43} />
                  <Sparkles
                    className="companion-welcome-sparkle"
                    size={19}
                  />
                </div>

                <span className="companion-eyebrow">
                  A LITTLE SPACE FOR YOU
                </span>

                <h1>
                  Your thoughts
                  <br />
                  <span>matter here.</span>
                </h1>

                <p className="companion-welcome-description">
                  Whatever is on your mind, you can start here.
                  Share your thoughts, explore your feelings,
                  or simply have a conversation.
                </p>

                <div className="companion-suggestions">

                  <div className="companion-suggestions-heading">
                    <Sparkles size={17} />
                    <span>HERE ARE A FEW WAYS TO BEGIN</span>
                  </div>

                  <div className="companion-suggestions-grid">

                    {suggestions.map((suggestion) => {
                      const Icon = suggestion.icon

                      return (
                        <button
                          className="companion-suggestion-card"
                          key={suggestion.title}
                          onClick={() =>
                            handleSendMessage(suggestion.prompt)
                          }
                          disabled={sending}
                        >
                          <span className="companion-suggestion-icon">
                            <Icon size={20} />
                          </span>

                          <strong>{suggestion.title}</strong>

                          <small>{suggestion.description}</small>

                          <ArrowUp
                            className="companion-suggestion-arrow"
                            size={17}
                          />
                        </button>
                      )
                    })}

                  </div>

                </div>

              </div>

            ) : (

              <div className="companion-messages">

                <div className="companion-chat-date">
                  <span>YOUR CONVERSATION</span>
                </div>

                {messages.map((message, index) => {
                  const isUser =
                    message.role === 'USER' ||
                    message.role === 'user'

                  return (
                    <div
                      className={`companion-message-row ${
                        isUser ? 'user-message' : 'ai-message'
                      }`}
                      key={message.id || index}
                    >

                      <div className="companion-message-avatar">
                        {isUser ? (
                          <User size={18} />
                        ) : (
                          <Sparkles size={18} />
                        )}
                      </div>

                      <div className="companion-message-body">

                        <div className="companion-message-author">
                          {isUser ? 'You' : 'MindMate'}

                          {!isUser && (
                            <span>
                              <Check size={12} />
                              AI Companion
                            </span>
                          )}
                        </div>

                        <div className="companion-message-bubble">
                          {message.content}
                        </div>

                      </div>

                    </div>
                  )
                })}

                {sending && (
                  <div className="companion-message-row ai-message">

                    <div className="companion-message-avatar">
                      <Sparkles size={18} />
                    </div>

                    <div className="companion-message-body">

                      <div className="companion-message-author">
                        MindMate
                      </div>

                      <div className="companion-typing">
                        <span />
                        <span />
                        <span />
                        <small>Thinking...</small>
                      </div>

                    </div>

                  </div>
                )}

                <div ref={messagesEndRef} />

              </div>
            )}

            {error && (
              <div className="companion-error" role="alert">
                <span>{error}</span>

                <button
                  onClick={() => setError('')}
                  aria-label="Dismiss error"
                >
                  <X size={16} />
                </button>
              </div>
            )}

          </div>

        </div>

        <footer className="companion-composer-area">

          <div className="companion-composer">

            <textarea
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Share what's on your mind..."
              rows={1}
              maxLength={3000}
              disabled={sending}
            />

            <div className="companion-composer-bottom">

              <span className="companion-composer-hint">
                <ShieldCheck size={14} />
                A supportive space, without judgment.
              </span>

              <div className="companion-composer-actions">

                <span className="companion-character-count">
                  {input.length}/3000
                </span>

                <button
                  className="companion-send-button"
                  onClick={() => handleSendMessage()}
                  disabled={!input.trim() || sending}
                  aria-label="Send message"
                  title="Send message"
                >
                  <Send size={18} />
                </button>

              </div>

            </div>

          </div>

          <p className="companion-disclaimer">
            MindMate is an AI wellness companion, not a replacement
            for professional or trusted human support.
          </p>

        </footer>

      </section>

    </main>
  )
}