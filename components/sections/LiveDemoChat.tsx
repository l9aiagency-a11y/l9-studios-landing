'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FadeUp from '@/components/ui/FadeUp';
import { useLanguage } from '@/lib/i18n';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', gap: '4px', alignItems: 'center', padding: '12px 16px' }}>
      {[0, 1, 2].map((i) => (
        <span key={i} style={{
          width: '6px', height: '6px', borderRadius: '50%',
          backgroundColor: '#0077FF', display: 'block',
          animation: `typing-dot 1.2s ease-in-out ${i * 0.2}s infinite`,
        }} />
      ))}
    </div>
  );
}

const leftBadges = [
  { icon: '📅', text: '847 rezervací', delay: 0,   dur: '3.2s', mt: '0px'  },
  { icon: '⭐', text: '4.9 Google',    delay: 0.6, dur: '3.8s', mt: '36px' },
  { icon: '🕐', text: '24/7 online',   delay: 1.2, dur: '2.9s', mt: '24px' },
];
const rightBadges = [
  { icon: '💬', text: '4s odpověď',    delay: 0.3, dur: '3.5s', mt: '52px' },
  { icon: '🔔', text: '0 zmeškaných', delay: 0.9, dur: '4.0s', mt: '20px' },
  { icon: '📱', text: 'IG + Messenger',delay: 1.5, dur: '3.3s', mt: '30px' },
];

export default function LiveDemoChat() {
  const { t } = useLanguage();

  const QUICK_REPLIES = [t('liveDemo.q1'), t('liveDemo.q2'), t('liveDemo.q3')];

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isWelcoming, setIsWelcoming] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [remaining, setRemaining] = useState<number>(5);
  const [quickRepliesUsed, setQuickRepliesUsed] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMessages([{ role: 'assistant', content: t('liveDemo.initialMsg') }]);
      setIsWelcoming(false);
    }, 1400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isFirstRender.current) { isFirstRender.current = false; return; }
    const el = messagesContainerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isLoading]);

  async function sendMessage(text: string) {
    if (!text.trim() || isLoading || isWelcoming) return;
    setQuickRepliesUsed(true);
    const userMessage: Message = { role: 'user', content: text };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });
      if (response.status === 429) { setRemaining(0); setError('Demo limit: 5 zpráv za hodinu.'); return; }
      if (!response.ok) throw new Error('API error');
      const rem = response.headers.get('X-RateLimit-Remaining');
      if (rem !== null) setRemaining(Number(rem));
      const { reply } = await response.json();
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch {
      setError('Něco se pokazilo. Zkuste to znovu.');
    } finally {
      setIsLoading(false);
    }
  }

  const liveHeading = t('liveDemo.heading');
  const liveGradient = t('liveDemo.headingGradient');
  const liveParts = liveHeading.split(liveGradient);

  return (
    <section id="demo" style={{ padding: '80px 24px', backgroundColor: '#0A0A0A', position: 'relative', overflow: 'hidden' }}>
      <style>{`
        @keyframes typing-dot {
          0%, 100% { opacity: 0.3; transform: translateY(0); }
          50% { opacity: 1; transform: translateY(-3px); }
        }
        @keyframes badge-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes pulse-dot-blue {
          0%, 100% { opacity: 1; box-shadow: 0 0 6px #0077FF; }
          50% { opacity: 0.5; box-shadow: 0 0 14px #0077FF; }
        }
        .side-badges { display: flex; }
        @media (max-width: 860px) { .side-badges { display: none !important; } }
        @keyframes livePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.3); }
        }
        .quick-pill:hover { border-color: rgba(0,119,255,0.3) !important; color: #4DA6FF !important; }
        .send-btn:hover { background: rgba(0,119,255,0.1) !important; }
      `}</style>

      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '55%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '1000px', height: '800px',
        background: 'radial-gradient(circle at 50% 50%, rgba(0,119,255,0.05), transparent 50%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
        {/* Visual intro */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            viewport={{ once: true }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'rgba(0,200,83,0.06)', border: '1px solid rgba(0,200,83,0.2)',
              borderRadius: '100px', padding: '6px 16px', marginBottom: '16px',
            }}
          >
            <span style={{
              width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#00C853',
              display: 'inline-block', flexShrink: 0,
              animation: 'livePulse 2s ease-in-out infinite',
            }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 500, color: '#00C853', letterSpacing: '0.5px' }}>
              Živá ukázka
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
            viewport={{ once: true }}
            style={{
              fontFamily: "'Inter', sans-serif", fontWeight: 700,
              fontSize: '30px', color: '#FFFFFF', marginBottom: '12px',
              letterSpacing: '-0.5px',
            }}
          >
            Zkuste si to sami
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
            viewport={{ once: true }}
            style={{
              fontFamily: "'Inter', sans-serif", fontSize: '15px',
              color: 'rgba(255,255,255,0.6)', lineHeight: 1.7,
              maxWidth: '500px', margin: '0 auto',
            }}
          >
            Napište cokoli — AI asistent pro Barber Studio Praha odpoví do 3 sekund.
          </motion.p>
        </div>

        {/* Chat + badges layout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
          viewport={{ once: true }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '32px' }}
        >
          {/* Left badges — minimal, no box */}
          <div className="side-badges" style={{ flexDirection: 'column', flexShrink: 0, width: '140px' }}>
            {leftBadges.map((b, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.5 + b.delay }}
                viewport={{ once: true }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '7px',
                  marginTop: b.mt,
                  animation: `badge-float ${b.dur} ease-in-out ${b.delay}s infinite`,
                }}
              >
                <span style={{ fontSize: '14px', flexShrink: 0 }}>{b.icon}</span>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.2)', lineHeight: 1.3 }}>{b.text}</span>
              </motion.div>
            ))}
          </div>

          {/* Chat window */}
          <div style={{ flex: '0 0 min(860px, 100%)', maxWidth: '860px', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '20px' }}>
            {/* Status line */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              marginBottom: '16px', paddingLeft: '4px',
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00C853', display: 'inline-block', flexShrink: 0 }} />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>
                {t('liveDemo.chatHeader')} · Online
              </span>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '10px',
                color: '#4DA6FF', letterSpacing: '1px',
                backgroundColor: 'rgba(0,119,255,0.08)',
                border: '1px solid rgba(0,119,255,0.15)',
                borderRadius: '100px', padding: '3px 10px',
                marginLeft: '4px',
              }}>
                DEMO
              </span>
            </div>

            {/* Messages area */}
            <div ref={messagesContainerRef} role="log" aria-live="polite" aria-label="Chat zprávy" style={{
              padding: '8px 0', maxHeight: '400px',
              overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px',
            }}>
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    style={{ display: 'flex', flexDirection: 'column', alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start', gap: '3px' }}
                  >
                    <div style={{
                      maxWidth: '65%', padding: '12px 18px',
                      borderRadius: '18px',
                      background: msg.role === 'user'
                        ? 'linear-gradient(135deg, #0077FF, #005cc5)'
                        : 'rgba(255,255,255,0.04)',
                      border: msg.role === 'user' ? 'none' : '1px solid rgba(255,255,255,0.06)',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px', lineHeight: 1.65, color: '#fff', whiteSpace: 'pre-wrap',
                    }}>
                      {msg.content}
                    </div>
                    {msg.role === 'assistant' && (
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', color: 'rgba(255,255,255,0.15)', paddingLeft: '4px' }}>
                        právě teď
                      </span>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {(isWelcoming || (isLoading && messages[messages.length - 1]?.role !== 'assistant')) && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  style={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <div style={{
                    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '18px',
                  }}>
                    <TypingIndicator />
                  </div>
                </motion.div>
              )}

              {/* Quick reply pills */}
              {!isWelcoming && !quickRepliesUsed && messages.length > 0 && messages[messages.length - 1]?.role === 'assistant' && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.3 }}
                  style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '4px' }}
                >
                  {QUICK_REPLIES.map((reply) => (
                    <button
                      key={reply}
                      className="quick-pill"
                      onClick={() => sendMessage(reply)}
                      disabled={isLoading}
                      style={{
                        fontFamily: "'Inter', sans-serif", fontSize: '13px',
                        color: 'rgba(255,255,255,0.5)',
                        background: 'transparent',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '100px', padding: '8px 16px',
                        cursor: 'pointer', transition: 'border-color 0.2s, color 0.2s',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {reply}
                    </button>
                  ))}
                </motion.div>
              )}

              {error && (
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#FF4444', textAlign: 'center' }}>{error}</p>
              )}
            </div>

            {/* Input */}
            <div style={{ marginTop: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ flex: 1, position: 'relative' }}>
                <input
                  type="text"
                  aria-label="Napište zprávu"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
                  placeholder={t('liveDemo.placeholder')}
                  disabled={isLoading || isWelcoming}
                  style={{
                    width: '100%', boxSizing: 'border-box',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '16px',
                    padding: '16px 56px 16px 24px',
                    fontFamily: "'Inter', sans-serif", fontSize: '14px',
                    color: '#fff', outline: 'none', transition: 'border-color 0.2s',
                  }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(0,119,255,0.35)'; e.currentTarget.style.boxShadow = '0 0 0 2px rgba(0,119,255,0.15)'; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}
                />
                <span style={{
                  position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)',
                  fontFamily: "'Inter', sans-serif", fontSize: '11px',
                  color: remaining <= 3 ? '#FF6B6B' : '#3a3a4a', pointerEvents: 'none',
                }}>{remaining}/5</span>
              </div>
              <button
                className="send-btn"
                aria-label="Odeslat zprávu"
                onClick={() => sendMessage(input)}
                disabled={isLoading || !input.trim()}
                style={{
                  width: '48px', height: '48px', borderRadius: '12px', flexShrink: 0,
                  background: 'transparent',
                  border: `1px solid ${input.trim() && !isLoading ? 'rgba(0,119,255,0.3)' : 'rgba(255,255,255,0.08)'}`,
                  cursor: input.trim() && !isLoading ? 'pointer' : 'not-allowed',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill={input.trim() && !isLoading ? '#0077FF' : '#3a3a4a'}>
                  <path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/>
                </svg>
              </button>
            {/* Hint below input */}
            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px', color: 'rgba(255,255,255,0.18)',
              letterSpacing: '1px', marginTop: '10px', textAlign: 'center',
            }}>
              Napište cokoliv — AI odpoví do 5 sekund.
            </p>
            </div>
          </div>

          {/* Right badges — minimal, no box */}
          <div className="side-badges" style={{ flexDirection: 'column', flexShrink: 0, width: '140px' }}>
            {rightBadges.map((b, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.5 + b.delay }}
                viewport={{ once: true }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '7px',
                  marginTop: b.mt,
                  animation: `badge-float ${b.dur} ease-in-out ${b.delay}s infinite`,
                }}
              >
                <span style={{ fontSize: '14px', flexShrink: 0 }}>{b.icon}</span>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.2)', lineHeight: 1.3 }}>{b.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <p style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px', color: 'rgba(255,255,255,0.12)',
          textAlign: 'center', marginTop: '24px',
        }}>
          Toto je demo · Vytvořeno L9 Studios
        </p>
      </div>
    </section>
  );
}
