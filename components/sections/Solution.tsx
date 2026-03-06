'use client';

import { motion } from 'framer-motion';
import FadeUp from '@/components/ui/FadeUp';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/lib/i18n';

function ChatMockup() {
  const { t } = useLanguage();

  const conversation = [
    { from: 'client', text: t('solution.chat_user1') },
    { from: 'ai', text: t('solution.chat_ai1') },
    { from: 'client', text: t('solution.chat_user2') },
    { from: 'ai', text: t('solution.chat_ai2') },
  ];

  const [visibleMessages, setVisibleMessages] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [visibleMessages, isTyping]);

  useEffect(() => {
    const run = async () => {
      await new Promise(r => setTimeout(r, 800));
      for (let i = 0; i < conversation.length; i++) {
        if (conversation[i].from === 'ai') {
          setIsTyping(true);
          await new Promise(r => setTimeout(r, 1200));
          setIsTyping(false);
        }
        setVisibleMessages(i + 1);
        await new Promise(r => setTimeout(r, 800));
      }
      // Reset after full loop
      await new Promise(r => setTimeout(r, 3000));
      setVisibleMessages(0);
      setIsTyping(false);
    };

    const loop = () => {
      run().then(loop);
    };
    loop();
  }, []);

  return (
    <div
      style={{
        backgroundColor: '#0E0E0E',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '20px',
        overflow: 'hidden',
        maxWidth: '360px',
        width: '100%',
        boxShadow: '0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '16px 20px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          backgroundColor: '#0A0A0A',
        }}
      >
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #0077FF, #4DA6FF)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
          </svg>
        </div>
        <div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 600, color: '#FFFFFF' }}>L9 AI Assistant</p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '10px', color: '#0077FF', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00C853', display: 'inline-block' }} />
            Online · Replies instantly
          </p>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B6B6B" strokeWidth="2">
            <circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>
          </svg>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} style={{ padding: '16px', height: '240px', display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto', scrollBehavior: 'smooth' }}>
        {conversation.slice(0, visibleMessages).map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'flex',
              justifyContent: msg.from === 'client' ? 'flex-end' : 'flex-start',
            }}
          >
            <div
              style={{
                maxWidth: '80%',
                padding: '10px 14px',
                borderRadius: msg.from === 'client' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                backgroundColor: msg.from === 'client' ? 'rgba(0,119,255,0.15)' : '#1A1A1A',
                border: msg.from === 'client' ? '1px solid rgba(0,119,255,0.2)' : '1px solid rgba(255,255,255,0.06)',
                fontSize: '13px',
                lineHeight: 1.5,
                color: msg.from === 'client' ? '#E0E0E0' : '#FFFFFF',
              }}
            >
              {msg.text}
            </div>
          </motion.div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', justifyContent: 'flex-start' }}
          >
            <div
              style={{
                padding: '12px 16px',
                borderRadius: '16px 16px 16px 4px',
                backgroundColor: '#1A1A1A',
                border: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                gap: '4px',
                alignItems: 'center',
              }}
            >
              {[0, 1, 2].map(j => (
                <span
                  key={j}
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: '#0077FF',
                    animation: `typing-dot 1.2s ease-in-out ${j * 0.2}s infinite`,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Input bar */}
      <div
        style={{
          padding: '12px 16px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
          backgroundColor: '#0A0A0A',
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: '#1A1A1A',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '100px',
            padding: '10px 16px',
            fontSize: '12px',
            color: '#6B6B6B',
          }}
        >
          Message...
        </div>
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: '#0077FF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
            <path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function Solution() {
  const { t } = useLanguage();

  const heading = t('solution.heading');
  const gradientWord = t('solution.headingGradient');
  const headingParts = heading.split(gradientWord);

  const cards = [
    { icon: '🧠', title: t('solution.card1_title'), desc: t('solution.card1_desc') },
    { icon: '💬', title: t('solution.card2_title'), desc: t('solution.card2_desc') },
    { icon: '⚡', title: t('solution.card3_title'), desc: t('solution.card3_desc') },
  ];

  return (
    <section
      id="solution"
      style={{
        padding: '96px 24px',
        backgroundColor: '#0A0A0A',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <style>{`
        @keyframes typing-dot {
          0%, 100% { opacity: 0.3; transform: translateY(0); }
          50% { opacity: 1; transform: translateY(-3px); }
        }
        @keyframes pulseDotGreen {
          0%, 100% { opacity: 1; box-shadow: 0 0 8px #2ed573; }
          50% { opacity: 0.6; box-shadow: 0 0 16px #2ed573; }
        }
      `}</style>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '80px',
            alignItems: 'center',
          }}
        >
          {/* Left: text */}
          <div>
            <FadeUp>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2ed573', boxShadow: '0 0 12px #2ed573, 0 0 24px rgba(46,213,115,0.3)', animation: 'pulseDotGreen 2s ease-in-out infinite', flexShrink: 0 }} />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 500, letterSpacing: '3px', textTransform: 'uppercase', color: '#2ed573' }}>
                  {t('solution.label')}
                </span>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h2
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: 'clamp(30px, 4vw, 48px)',
                  lineHeight: 1.15,
                  letterSpacing: '-1.5px',
                  marginBottom: '20px',
                  color: '#FFFFFF',
                }}
              >
                {headingParts[0]}
                <span style={{
                  background: 'linear-gradient(135deg, #2ed573, #7bed9f)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  display: 'inline-block',
                }}>
                  {gradientWord}
                </span>
                {headingParts[1]}
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p style={{ fontSize: '16px', color: '#A0A0A0', lineHeight: 1.7, marginBottom: '32px', maxWidth: '480px' }}>
                {t('solution.desc')}
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {cards.map((card, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '18px 20px',
                      backgroundColor: 'rgba(46,213,115,0.04)',
                      border: '1px solid rgba(46,213,115,0.12)',
                      borderRadius: '14px',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    {/* Left green accent bar */}
                    <div style={{
                      position: 'absolute', left: 0, top: 0, bottom: 0, width: '3px',
                      background: 'linear-gradient(180deg, #2ed573, #7bed9f)',
                      borderRadius: '0 2px 2px 0',
                      boxShadow: '0 0 10px rgba(46,213,115,0.5)',
                    }} />
                    {/* Icon bubble */}
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '10px', flexShrink: 0,
                      backgroundColor: 'rgba(46,213,115,0.08)',
                      border: '1px solid rgba(46,213,115,0.15)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '18px', lineHeight: 1,
                    }}>
                      {card.icon}
                    </div>
                    <div>
                      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 600, color: '#ffffff', marginBottom: '3px', letterSpacing: '-0.2px' }}>{card.title}</p>
                      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#6a6a7a', lineHeight: 1.5 }}>{card.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Right: chat mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            viewport={{ once: true }}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <ChatMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
