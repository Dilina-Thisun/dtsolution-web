import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bot,
  MessageCircle,
  Send,
  X,
  RotateCcw,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'
import { SITE, waLink } from '../data/site.js'
import { QUICK_REPLIES, getLocalReply } from '../utils/chatbotEngine.js'

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: `Hi! I'm the **${SITE.name}** Assistant. Ask me anything about our websites, POS & billing software, custom systems, IoT builds, or LKR pricing — in English, Sinhala, or Singlish.`,
  links: [
    { label: 'View Pricing', to: '/pricing' },
    { label: 'Our Work', to: '/projects' },
  ],
}

// Safe React renderer for **bold** and *italic* without dangerouslySetInnerHTML
function renderFormattedLine(line, lineIdx) {
  const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return (
    <span key={lineIdx} className="dt-chat__line">
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>
        }
        if (part.startsWith('*') && part.endsWith('*')) {
          return <em key={idx}>{part.slice(1, -1)}</em>
        }
        return part
      })}
    </span>
  )
}

function buildWhatsAppSummary(messages) {
  const userMessages = messages.filter((m) => m.role === 'user').slice(-4)
  if (!userMessages.length) {
    return waLink('Hi DT SOLUTION, I would like to discuss a project.')
  }
  const summary = userMessages.map((m) => `- ${m.text}`).join('\n')
  return waLink(`Hi DT SOLUTION, I chatted with your website assistant about:\n${summary}`)
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([INITIAL_MESSAGE])
  const [aiMode, setAiMode] = useState(
    import.meta.env.BASE_URL === '/' ? 'auto' : 'local'
  )

  const listRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const timer = setTimeout(() => inputRef.current?.focus(), 120)
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    if (!open || !listRef.current) return
    listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, loading, open])

  const sendMessage = async (rawText) => {
    const trimmed = (rawText || '').trim()
    if (!trimmed || loading) return

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    }

    const historyForApi = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }))

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      if (aiMode !== 'local') {
        const controller = new AbortController()
        const timeout = setTimeout(() => controller.abort(), 12000)

        try {
          const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: trimmed, history: historyForApi }),
            signal: controller.signal,
          })

          const contentType = response.headers.get('content-type') || ''
          if (response.ok && contentType.includes('application/json')) {
            const data = await response.json()
            if (data?.reply) {
              setAiMode('gemini')
              setMessages((prev) => [
                ...prev,
                {
                  id: `a-${Date.now()}`,
                  role: 'assistant',
                  text: data.reply,
                  links: [
                    { label: 'WhatsApp Us', href: waLink(`Hi DT SOLUTION, following up on: ${trimmed}`) },
                  ],
                },
              ])
              return
            }
          }

          // Server explicitly signaled missing key/endpoint or returned HTML
          if (
            response.status === 404 ||
            response.status === 405 ||
            response.status === 503 ||
            !contentType.includes('application/json')
          ) {
            setAiMode('local')
          }
        } finally {
          clearTimeout(timeout)
        }
      }

      // Smooth local fallback (zero errors, instant response)
      const local = getLocalReply(trimmed)
      await new Promise((resolve) => setTimeout(resolve, 260))
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: local.text,
          links: local.links,
        },
      ])
    } catch {
      setAiMode('local')
      const local = getLocalReply(trimmed)
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: local.text,
          links: local.links,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
  }

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE])
    setInput('')
    inputRef.current?.focus()
  }

  const handleLinkClick = () => {
    if (window.innerWidth <= 640) setOpen(false)
  }

  const hasUserMessages = messages.some((m) => m.role === 'user')

  return (
    <div className="dt-chat-root">
      {open && (
        <section
          className="dt-chat"
          role="dialog"
          aria-modal="false"
          aria-label="DT SOLUTION AI Assistant"
        >
          <header className="dt-chat__head">
            <div className="dt-chat__identity">
              <div className="dt-chat__avatar" aria-hidden="true">
                <Bot size={20} />
              </div>
              <div>
                <h3>DT Assistant</h3>
                <span className="dt-chat__status">
                  <span className="dt-chat__status-dot" aria-hidden="true" />
                  {aiMode === 'gemini' ? 'AI Online · Gemini' : 'Online · Instant Replies'}
                </span>
              </div>
            </div>

            <div className="dt-chat__head-actions">
              <a
                href={buildWhatsAppSummary(messages)}
                target="_blank"
                rel="noreferrer"
                className="dt-chat__icon-btn dt-chat__icon-btn--wa"
                title="Open WhatsApp"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle size={17} />
              </a>
              <button
                type="button"
                className="dt-chat__icon-btn"
                onClick={handleReset}
                title="Clear chat"
                aria-label="Clear conversation"
              >
                <RotateCcw size={16} />
              </button>
              <button
                type="button"
                className="dt-chat__icon-btn"
                onClick={() => setOpen(false)}
                title="Close chat"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>
          </header>

          <div className="dt-chat__body" ref={listRef}>
            {messages.map((msg) => (
              <div key={msg.id} className={`dt-msg dt-msg--${msg.role}`}>
                <div className="dt-msg__bubble">
                  {msg.text.split('\n').map((line, i) => renderFormattedLine(line, i))}
                </div>

                {msg.links?.length > 0 && (
                  <div className="dt-msg__links">
                    {msg.links.map((lnk) =>
                      lnk.to ? (
                        <Link
                          key={lnk.label}
                          to={lnk.to}
                          className="dt-msg__link"
                          onClick={handleLinkClick}
                        >
                          {lnk.label}
                        </Link>
                      ) : (
                        <a
                          key={lnk.label}
                          href={lnk.href}
                          target="_blank"
                          rel="noreferrer"
                          className="dt-msg__link dt-msg__link--ext"
                        >
                          {lnk.label}
                          <ArrowUpRight size={13} />
                        </a>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="dt-msg dt-msg--assistant" aria-live="polite" aria-label="Assistant is typing">
                <div className="dt-msg__bubble dt-typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </div>

          <div className="dt-chat__chips" aria-label="Suggested questions">
            {QUICK_REPLIES.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="dt-chip"
                onClick={() => sendMessage(prompt)}
                disabled={loading}
              >
                {prompt}
              </button>
            ))}
          </div>

          {hasUserMessages && (
            <a
              className="dt-chat__handoff"
              href={buildWhatsAppSummary(messages)}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} />
              <span>Send summary to WhatsApp</span>
              <ArrowUpRight size={14} />
            </a>
          )}

          <form className="dt-chat__form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about pricing, systems, IoT..."
              maxLength={700}
              aria-label="Type your message"
              disabled={loading}
            />
            <button
              type="submit"
              className="dt-chat__send"
              disabled={!input.trim() || loading}
              aria-label="Send message"
            >
              <Send size={17} />
            </button>
          </form>
        </section>
      )}

      <div className="dt-fab-group">
        {!open && (
          <a
            className="dt-fab-wa"
            href={waLink('Hi DT SOLUTION, I would like to discuss a project.')}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
          >
            <MessageCircle size={20} />
          </a>
        )}
        <button
          type="button"
          className={`dt-fab-ai${open ? ' is-open' : ''}`}
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Close DT Assistant' : 'Open DT AI Assistant'}
        >
          {open ? (
            <X size={21} />
          ) : (
            <>
              <Sparkles size={18} />
              <span>Ask DT AI</span>
              <span className="dt-fab-dot" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </div>
  )
}
