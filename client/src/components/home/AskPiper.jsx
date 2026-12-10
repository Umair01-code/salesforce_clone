import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { api } from '../../lib/api.js';
import { useTranslation } from '../../lib/i18n.js';

const PIPER_SESSION_KEY = 'sf-clone-piper-session';

const PROACTIVE_CALLOUT =
  'Salesforce unifies data across sales, service, and marketing to automate workflows and deliver smarter experiences. What’s your biggest integration challenge?';

const OPENING =
  'Salesforce unifies data across sales, service, and marketing to automate workflows and deliver smarter experiences. What’s your biggest integration challenge?';

function AskPiper() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [calloutVisible, setCalloutVisible] = useState(true);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([{ from: 'piper', text: OPENING }]);
  const [sending, setSending] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [sessionId, setSessionId] = useState(() => {
    try {
      return localStorage.getItem(PIPER_SESSION_KEY) || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    if (!open || !sessionId) return undefined;
    let active = true;
    api
      .get(`/api/chat/${encodeURIComponent(sessionId)}`)
      .then((res) => {
        if (active && Array.isArray(res?.data?.messages) && res.data.messages.length > 0) {
          setMessages(res.data.messages);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [open, sessionId]);

  async function sendMessage(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || sending) return;
    setDraft('');
    setMessages((current) => [...current, { from: 'visitor', text }]);
    setSending(true);

    try {
      const res = await api.post('/api/chat/message', {
        sessionId: sessionId || undefined,
        message: text,
        pagePath: pathname,
      });
      if (res?.data?.sessionId) {
        setSessionId(res.data.sessionId);
        try {
          localStorage.setItem(PIPER_SESSION_KEY, res.data.sessionId);
        } catch {
          // ignore storage quota errors
        }
      }
      if (Array.isArray(res?.data?.messages)) {
        setMessages(res.data.messages);
      } else if (res?.data?.reply) {
        setMessages((current) => [...current, res.data.reply]);
      }
    } catch {
      setMessages((current) => [
        ...current,
        {
          from: 'piper',
          text: 'I can walk you through how Salesforce brings your agents, data, and teams together. A sales specialist can also pick this up with you at /contact.',
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      {open ? null : (
        <div
          className="flex flex-col items-end gap-3"
          style={{
            position: 'fixed',
            top: 'auto',
            right: '1.5rem',
            bottom: '1.5rem',
            left: 'auto',
            zIndex: 40,
          }}
        >
          {calloutVisible ? (
            <div className="piper-bubble-in relative hidden max-w-[260px] rounded-xl bg-white p-3.5 text-left shadow-[0_8px_28px_rgba(3,45,96,0.22)] ring-1 ring-[#032D60]/10 sm:block">
              <button
                type="button"
                aria-label="Dismiss Piper prompt"
                onClick={() => setCalloutVisible(false)}
                className="absolute -top-2 -right-2 grid h-6 w-6 cursor-pointer place-items-center rounded-full bg-white text-[#5c6b73] shadow ring-1 ring-[#d8dee6] hover:bg-[#f4f6f9] hover:text-[#032D60]"
              >
                <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true">
                  <path
                    d="M4 4l8 8M12 4l-8 8"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCalloutVisible(false);
                  setOpen(true);
                }}
                className="block w-full cursor-pointer text-left text-[13px] leading-[1.45] text-[#181818]"
              >
                {PROACTIVE_CALLOUT}
              </button>
            </div>
          ) : null}

          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-[#0540D4] px-5 py-2.5 font-display text-sm font-medium shadow-[0_8px_24px_rgba(2,42,192,0.35)] backdrop-blur-md transition-colors duration-200 hover:bg-[#066AFE]"
            style={{ color: '#ffffff' }}
            onClick={() => {
              setCalloutVisible(false);
              setOpen(true);
            }}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#04E1CB]" fill="currentColor" aria-hidden="true">
              <path d="M10.5 3L12.6 8.4L18 10.5L12.6 12.6L10.5 18L8.4 12.6L3 10.5L8.4 8.4L10.5 3Z" />
              <path d="M18.5 14L19.6 16.9L22.5 18L19.6 19.1L18.5 22L17.4 19.1L14.5 18L17.4 16.9L18.5 14Z" />
            </svg>
            {t.home.askPiper}
          </button>
        </div>
      )}

      {open ? (
        <aside
          className="fixed top-0 right-0 flex h-dvh w-[min(100%,23rem)] flex-col bg-white shadow-[-12px_0_40px_rgb(3_45_96/0.16)]"
          style={{ zIndex: 60 }}
          aria-label="Piper"
        >
          <header className="flex items-start justify-between px-5 pt-4 pb-2">
            <div>
              <p className="font-display text-lg font-semibold" style={{ color: '#032d60' }}>
                Piper
              </p>
              <p className="text-sm text-[#5c6b73]">AI SDR Agent</p>
            </div>
            <button
              type="button"
              className="grid h-8 w-8 place-items-center rounded-full text-[#032d60] hover:bg-[#eef3f8]"
              aria-label="Close Piper"
              onClick={() => setOpen(false)}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </button>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6">
            <div className="relative overflow-hidden rounded-2xl bg-[#d7ecff]">
              <img
                src="/assets/piper/piper-avatar.jpg"
                alt=""
                className={`piper-idle h-auto w-full object-cover ${speaking ? 'piper-speaking' : ''}`}
              />
              <button
                type="button"
                className="absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#0b5fff] px-4 py-2 text-sm font-semibold shadow-md"
                style={{ color: '#ffffff' }}
                aria-pressed={speaking}
                onClick={() => setSpeaking((value) => !value)}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                Speak with Piper
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {messages.map((message, index) => (
                <p
                  key={`${message.from}-${index}`}
                  className={
                    message.from === 'visitor'
                      ? 'ml-8 rounded-2xl bg-[#e7f3fe] px-3 py-2 text-sm leading-6 text-[#032d60]'
                      : 'text-sm leading-6 text-[#032d60]'
                  }
                >
                  {message.text}
                </p>
              ))}
              {sending ? (
                <p className="text-xs text-[#5c6b73]" role="status">
                  Thinking...
                </p>
              ) : null}
            </div>

            <Link
              to="/contact"
              className="mt-5 inline-flex rounded-full bg-[#0b5fff] px-4 py-2 text-sm font-semibold no-underline"
              style={{ color: '#ffffff' }}
              onClick={() => setOpen(false)}
            >
              Connect me with a sales rep
            </Link>
          </div>

          <form className="border-t border-[#e6edf5] px-5 py-3" onSubmit={sendMessage}>
            <label className="flex items-center gap-2 rounded-full border border-[#d5deea] px-4 py-2">
              <span className="sr-only">Ask Piper a question</span>
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Ask Piper a question"
                className="min-w-0 flex-1 border-0 bg-transparent text-sm text-[#032d60] outline-none"
              />
              <span className="text-[#5c6b73]" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-4 w-4">
                  <path
                    d="M12 4a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path d="M6 11a6 6 0 0 0 12 0M12 17v3" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
              <button type="submit" className="text-[#0b5fff]" aria-label="Send question">
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                  <path d="M5 12h12M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </button>
            </label>
            <p className="mt-2 text-[11px] leading-4 text-[#5c6b73]">
              Piper is an AI and can make mistakes. Please note, by continuing, you agree to the terms of our{' '}
              <Link to="/company/privacy" className="underline" style={{ color: '#0b5fff' }}>
                privacy policy
              </Link>
              . This conversation will be recorded.
            </p>
          </form>
        </aside>
      ) : null}
    </>
  );
}

export default AskPiper;
