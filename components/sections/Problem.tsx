'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/lib/i18n';

// ─── Phone Mockup panel ────────────────────────────────────────────────────────
function PhonePanel({ cs, de }: { cs: boolean; de: boolean }) {
  const [unreadCount, setUnreadCount] = useState(4);

  // increment unread count as messages arrive
  useEffect(() => {
    const steps = [
      { count: 7,  at: 1200 },
      { count: 11, at: 2000 },
      { count: 14, at: 2800 },
    ];
    const timers = steps.map(s => setTimeout(() => setUnreadCount(s.count), s.at));
    return () => timers.forEach(clearTimeout);
  }, []);

  const messages = [
    { text: cs ? 'Čau, měl bys zítra volno kolem 3? 🙏' : de ? 'Hey, hast du morgen um 3 Zeit? 🙏' : 'Hey, free tomorrow around 3? 🙏', time: '14:12', delay: 0.3 },
    { text: cs ? 'Zdravím, objednání na fade + bradu?' : de ? 'Hi, Termin für Fade + Bart?' : 'Hi, booking for fade + beard?', time: '15:47', delay: 0.9 },
    { text: cs ? 'Tak jo nebo ne? 😅' : de ? 'Also ja oder nein? 😅' : 'So yes or no? 😅', time: '17:30', delay: 1.5 },
    { text: cs ? 'Jdu jinam, mohl ses ozvat...' : de ? 'Gehe woanders hin, hättest dich melden können...' : "Going elsewhere, could've replied...", time: '18:55', delay: 2.1 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', position: 'relative' }}>
      {/* Ambient glow */}
      <div style={{
        position: 'absolute', width: '340px', height: '520px',
        background: 'radial-gradient(ellipse at 50% 55%, rgba(255,71,87,0.07), transparent 65%)',
        pointerEvents: 'none', filter: 'blur(50px)',
      }} />

      <p style={{
        fontFamily: "'Inter', sans-serif", fontSize: '10px', letterSpacing: '2.5px',
        textTransform: 'uppercase', color: 'rgba(255,71,87,0.45)', position: 'relative',
      }}>
        {cs ? 'Typický pracovní den' : de ? 'Typischer Arbeitstag' : 'Typical workday'}
      </p>

      {/* Phone shell */}
      <div style={{
        width: '248px',
        background: '#000',
        borderRadius: '44px',
        padding: '3px',
        boxShadow: '0 0 0 0.5px rgba(255,255,255,0.08), inset 0 0 0 0.5px rgba(255,255,255,0.04), 0 40px 100px rgba(0,0,0,0.8), 0 0 80px rgba(255,71,87,0.05)',
        flexShrink: 0,
        position: 'relative',
      }}>
        {/* Side buttons */}
        <div style={{ position: 'absolute', left: '-3px', top: '80px', width: '3px', height: '28px', background: '#1a1a1a', borderRadius: '2px 0 0 2px' }} />
        <div style={{ position: 'absolute', left: '-3px', top: '118px', width: '3px', height: '44px', background: '#1a1a1a', borderRadius: '2px 0 0 2px' }} />
        <div style={{ position: 'absolute', left: '-3px', top: '172px', width: '3px', height: '44px', background: '#1a1a1a', borderRadius: '2px 0 0 2px' }} />
        <div style={{ position: 'absolute', right: '-3px', top: '130px', width: '3px', height: '60px', background: '#1a1a1a', borderRadius: '0 2px 2px 0' }} />

        {/* Screen */}
        <div style={{
          width: '100%',
          height: '490px',
          background: '#0e0e0e',
          borderRadius: '41px',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex', flexDirection: 'column',
        }}>
          {/* Dynamic island */}
          <div style={{
            position: 'absolute', top: '10px', left: '50%', transform: 'translateX(-50%)',
            width: '88px', height: '26px', background: '#000',
            borderRadius: '20px', zIndex: 20,
          }} />

          {/* Status bar */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '14px 20px 0',
            position: 'relative', zIndex: 10, flexShrink: 0,
          }}>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 600, color: '#fff', letterSpacing: '-0.2px' }}>9:41</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              {/* signal */}
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                {[0,1,2,3].map(i => (
                  <rect key={i} x={i*3.5} y={9-(i+1)*2.2} width="2.5" height={(i+1)*2.2} rx="0.6" fill={i < 3 ? 'white' : 'rgba(255,255,255,0.3)'} />
                ))}
              </svg>
              {/* wifi */}
              <svg width="13" height="10" viewBox="0 0 13 10" fill="white">
                <path d="M6.5 7.5a1 1 0 100 2 1 1 0 000-2z"/>
                <path d="M4.2 5.8a3.2 3.2 0 014.6 0" stroke="white" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
                <path d="M2 3.5a6 6 0 019 0" stroke="white" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
              </svg>
              {/* battery */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1px' }}>
                <div style={{ width: '20px', height: '10px', border: '1.2px solid rgba(255,255,255,0.5)', borderRadius: '2.5px', padding: '1.5px', display: 'flex', alignItems: 'stretch' }}>
                  <div style={{ width: '70%', background: 'white', borderRadius: '1px' }} />
                </div>
                <div style={{ width: '2px', height: '5px', background: 'rgba(255,255,255,0.5)', borderRadius: '0 1px 1px 0' }} />
              </div>
            </div>
          </div>

          {/* Chat header */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '10px 16px 10px',
            borderBottom: '1px solid rgba(255,255,255,0.04)',
            flexShrink: 0,
          }}>
            {/* back arrow */}
            <svg width="8" height="13" viewBox="0 0 8 13" fill="none">
              <path d="M7 1L1.5 6.5L7 12" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <motion.div
              animate={{ boxShadow: ['0 0 0px rgba(255,71,87,0)', '0 0 12px rgba(255,71,87,0.5)', '0 0 0px rgba(255,71,87,0)'] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'linear-gradient(135deg, #1c1c1e, #2c2c2e)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', flexShrink: 0 }}
            >✂️</motion.div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 600, color: '#fff', letterSpacing: '-0.2px' }}>
                {cs ? 'Barber_Praha' : de ? 'Barber_Praha' : 'Barber_Shop'}
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '9.5px', color: 'rgba(255,255,255,0.3)', marginTop: '1px' }}>
                {cs ? 'Instagram' : 'Instagram'}
              </div>
            </div>
            {/* unread badge */}
            <motion.div
              key={unreadCount}
              initial={{ scale: 1.4 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              style={{
                minWidth: '20px', height: '20px', borderRadius: '10px',
                background: '#ff3b30', display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '0 5px',
                fontFamily: "'Inter', sans-serif", fontSize: '10px', fontWeight: 700, color: '#fff',
                boxShadow: '0 0 10px rgba(255,59,48,0.5)',
              }}
            >
              {unreadCount}
            </motion.div>
          </div>

          {/* Messages area */}
          <div style={{ flex: 1, padding: '10px 12px 8px', display: 'flex', flexDirection: 'column', gap: '6px', overflow: 'hidden' }}>

            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: msg.delay, duration: 0.3 }}
                style={{ alignSelf: 'flex-start', maxWidth: '82%' }}
              >
                <div style={{
                  padding: '8px 11px',
                  background: i === 3 ? 'rgba(255,59,48,0.12)' : 'rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  borderBottomLeftRadius: '4px',
                  fontSize: '10px', lineHeight: 1.5,
                  color: i === 3 ? '#ff8a84' : 'rgba(255,255,255,0.85)',
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: '-0.1px',
                }}>
                  {msg.text}
                  <div style={{ fontSize: '8px', color: i === 3 ? 'rgba(255,100,90,0.4)' : 'rgba(255,255,255,0.2)', marginTop: '2px', textAlign: 'right' }}>{msg.time}</div>
                </div>
              </motion.div>
            ))}

            {/* Time gap */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.9, duration: 0.4 }}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '1px 0' }}
            >
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,59,48,0.12)' }} />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '8px', color: 'rgba(255,80,70,0.4)', whiteSpace: 'nowrap' }}>
                {cs ? '4h 43m bez odpovědi' : de ? '4h 43m ohne Antwort' : '4h 43m no reply'}
              </span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,59,48,0.12)' }} />
            </motion.div>

            {/* Typing */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.4 }} style={{ alignSelf: 'flex-end' }}>
              <div style={{ display: 'flex', gap: '3px', padding: '9px 12px', background: 'rgba(0,119,255,0.18)', borderRadius: '16px', borderBottomRightRadius: '4px' }}>
                {[0, 0.18, 0.36].map((d, i) => (
                  <div key={i} style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#4DA6FF', animation: `typingBounce 1.4s ease-in-out ${d}s infinite` }} />
                ))}
              </div>
            </motion.div>

            {/* Late reply */}
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 4.1, duration: 0.3 }} style={{ alignSelf: 'flex-end', maxWidth: '82%' }}>
              <div style={{
                padding: '8px 11px',
                background: 'linear-gradient(135deg, #0077FF, #0055cc)',
                borderRadius: '16px', borderBottomRightRadius: '4px',
                fontSize: '10px', lineHeight: 1.5, color: 'white',
                boxShadow: '0 4px 20px rgba(0,119,255,0.35)',
                fontFamily: "'Inter', sans-serif", letterSpacing: '-0.1px',
              }}>
                {cs ? 'Ahoj, omlouvám se za pozdní odpověď...' : de ? 'Hallo, Entschuldigung für die späte Antwort...' : 'Hi, sorry for the late reply...'}
                <div style={{ fontSize: '8px', color: 'rgba(255,255,255,0.4)', marginTop: '2px', textAlign: 'right' }}>23:38</div>
              </div>
            </motion.div>
          </div>

          {/* Input bar */}
          <div style={{
            padding: '8px 12px 16px',
            display: 'flex', alignItems: 'center', gap: '8px',
            borderTop: '1px solid rgba(255,255,255,0.04)',
          }}>
            <div style={{
              flex: 1, height: '30px', background: 'rgba(255,255,255,0.05)',
              borderRadius: '15px', border: '1px solid rgba(255,255,255,0.07)',
            }} />
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(0,119,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <path d="M1 5.5h9M5.5 1l4.5 4.5-4.5 4.5" stroke="#4DA6FF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Stat Ring panel ───────────────────────────────────────────────────────────
function StatPanel({ cs, de }: { cs: boolean; de: boolean }) {
  return (
    <div className="problem-panel" style={{
      width: '100%',
      height: '260px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      backgroundColor: 'rgba(255,255,255,0.02)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '20px', padding: '40px',
      backdropFilter: 'blur(20px)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Top accent */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,71,87,0.4), transparent)' }} />
      {/* Glow */}
      <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(255,71,87,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '36px', flexWrap: 'wrap' }}>
        {/* Ring */}
        <div style={{ flexShrink: 0, position: 'relative', width: '120px', height: '120px' }}>
          <div style={{ position: 'absolute', inset: '-8px', background: 'radial-gradient(circle, rgba(255,71,87,0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
          <svg viewBox="0 0 100 100" width="120" height="120" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,71,87,0.08)" strokeWidth="7" />
            <motion.circle
              cx="50" cy="50" r="42"
              fill="none" stroke="url(#redGrad2)" strokeWidth="7" strokeLinecap="round"
              strokeDasharray="263.9"
              initial={{ strokeDashoffset: 263.9 }}
              animate={{ strokeDashoffset: 105.6 }}
              transition={{ delay: 0.3, duration: 1.8, ease: 'easeOut' }}
            />
            <defs>
              <linearGradient id="redGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff4757" />
                <stop offset="100%" stopColor="#ff6b6b" />
              </linearGradient>
            </defs>
          </svg>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', fontFamily: "'Inter', sans-serif", fontSize: '26px', fontWeight: 700, color: '#ff4757', textShadow: '0 0 20px rgba(255,71,87,0.4)' }}>60%</div>
        </div>

        <div style={{ flex: 1, minWidth: '180px' }}>
          <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '20px', fontWeight: 700, marginBottom: '10px', letterSpacing: '-0.5px', color: '#ffffff', lineHeight: 1.2 }}>
            {cs ? 'Zákazníci nečekají' : de ? 'Kunden warten nicht' : "Customers don't wait"}
          </h3>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#8a8a9a', lineHeight: 1.65, maxWidth: '320px' }}>
            {cs
              ? <>Většina klientů odejde ke konkurenci, pokud nedostane odpověď do 30 minut. Ne do zítřka — do <strong style={{ color: '#e8e8ed' }}>30 minut</strong>.</>
              : de
              ? <>Die meisten Kunden wechseln zur Konkurrenz, wenn sie keine Antwort innerhalb von 30 Minuten erhalten. Nicht morgen — innerhalb von <strong style={{ color: '#e8e8ed' }}>30 Minuten</strong>.</>
              : <>Most clients leave if they don&apos;t get a reply within 30 minutes. Not tomorrow — within <strong style={{ color: '#e8e8ed' }}>30 minutes</strong>.</>}
          </p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#ff4757', marginTop: '16px', letterSpacing: '0.5px', padding: '6px 12px', background: 'rgba(255,71,87,0.08)', border: '1px solid rgba(255,71,87,0.15)', borderRadius: '8px' }}>
            ⌀ {cs ? 'doba odpovědi malých podniků: 5+ hodin' : de ? 'Durchschn. Reaktionszeit kleiner Betriebe: 5+ Stunden' : 'avg. response time for small businesses: 5+ hours'}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Time Bars panel ───────────────────────────────────────────────────────────
function TimePanel({ cs, de }: { cs: boolean; de: boolean }) {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const bars = cs
    ? [
        { label: 'DM zprávy', width: 75, color: '#ffa502', glow: 'rgba(255,165,2,0.35)', hours: '~6h / týden' },
        { label: 'Plánování', width: 60, color: '#ff4757', glow: 'rgba(255,71,87,0.35)', hours: '~4h / týden' },
        { label: 'Remindery', width: 45, color: '#ff6348', glow: 'rgba(255,99,72,0.28)', hours: '~3h / týden' },
      ]
    : de
    ? [
        { label: 'DM-Nachr.', width: 75, color: '#ffa502', glow: 'rgba(255,165,2,0.35)', hours: '~6h / Woche' },
        { label: 'Terminpl.', width: 60, color: '#ff4757', glow: 'rgba(255,71,87,0.35)', hours: '~4h / Woche' },
        { label: 'Erinnerungen', width: 45, color: '#ff6348', glow: 'rgba(255,99,72,0.28)', hours: '~3h / Woche' },
      ]
    : [
        { label: 'DM replies', width: 75, color: '#ffa502', glow: 'rgba(255,165,2,0.35)', hours: '~6h / week' },
        { label: 'Scheduling', width: 60, color: '#ff4757', glow: 'rgba(255,71,87,0.35)', hours: '~4h / week' },
        { label: 'Reminders', width: 45, color: '#ff6348', glow: 'rgba(255,99,72,0.28)', hours: '~3h / week' },
      ];

  return (
    <div className="problem-panel" style={{
      width: '100%',
      height: '260px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      backgroundColor: 'rgba(255,255,255,0.02)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '20px', padding: '40px',
      backdropFilter: 'blur(20px)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Top accent */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,165,2,0.4), transparent)' }} />
      <div style={{ position: 'absolute', top: '-60px', left: '-60px', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(255,165,2,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 700, marginBottom: '6px', color: '#ffffff', letterSpacing: '-0.3px' }}>
        {cs ? 'Kam odchází váš čas' : de ? 'Wohin geht Ihre Zeit' : 'Where your time goes'}
      </h3>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#5a5a6a', lineHeight: 1.5, marginBottom: '28px' }}>
        {cs ? 'Hodiny strávené mimo práci každý týden' : de ? 'Stunden weg vom Job jede Woche' : 'Hours away from work each week'}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {bars.map((bar, i) => (
          <div
            key={i}
            onMouseEnter={() => setHoveredBar(i)}
            onMouseLeave={() => setHoveredBar(null)}
            style={{ display: 'flex', alignItems: 'center', gap: '14px', cursor: 'default' }}
          >
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: hoveredBar === i ? '#c0c0d0' : '#5a5a6a', width: '72px', textAlign: 'right', flexShrink: 0, transition: 'color 0.2s' }}>
              {bar.label}
            </span>
            <div style={{ flex: 1, height: '8px', background: 'rgba(255,255,255,0.04)', borderRadius: '4px', overflow: 'hidden', position: 'relative' }}>
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${bar.width}%` }}
                transition={{ delay: 0.2 + i * 0.15, duration: 1.0, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  background: `linear-gradient(90deg, ${bar.color}99, ${bar.color})`,
                  borderRadius: '4px',
                  boxShadow: hoveredBar === i ? `0 0 16px ${bar.glow}` : `0 0 8px ${bar.glow}55`,
                  transition: 'box-shadow 0.2s',
                }}
              />
            </div>
            <div style={{ position: 'relative', width: '80px', flexShrink: 0, height: '16px' }}>
              <span style={{
                position: 'absolute', inset: 0,
                fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#5a5a6a',
                opacity: hoveredBar === i ? 0 : 1, transition: 'opacity 0.2s ease',
              }}>
                {bar.width}%
              </span>
              <span style={{
                position: 'absolute', inset: 0,
                fontFamily: "'Inter', sans-serif", fontSize: '11px', color: bar.color,
                opacity: hoveredBar === i ? 1 : 0, transition: 'opacity 0.2s ease',
                whiteSpace: 'nowrap',
              }}>
                {bar.hours}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#3a3a4a', marginTop: '24px', fontStyle: 'italic' }}>
        {cs ? '↑ Přejeď přes bar pro detail' : de ? '↑ Fahre über den Balken für Details' : '↑ Hover a bar for detail'}
      </p>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function Problem() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [active, setActive] = useState(0);
  const { lang } = useLanguage();
  const cs = lang === 'cs';
  const de = lang === 'de';

  const problems = [
    {
      title: cs ? 'Nestíháš odpovídat' : de ? 'Sie kommen nicht nach' : "You can't keep up",
      desc: cs ? 'Zprávy přicházejí celý den. Zákazníci čekají, ty máš ruce plné práce.' : de ? 'Nachrichten kommen den ganzen Tag. Kunden warten, während Sie arbeiten.' : 'Messages come all day. Customers wait while you work.',
    },
    {
      title: cs ? 'Zákazníci nečekají' : de ? 'Kunden warten nicht' : "Customers don't wait",
      desc: cs ? '60 % klientů odejde ke konkurenci, pokud nedostane odpověď do 30 minut.' : de ? '60 % der Kunden wechseln zur Konkurrenz, wenn sie keine Antwort innerhalb von 30 Minuten erhalten.' : "60% of clients leave if they don't get a reply within 30 minutes.",
    },
    {
      title: cs ? 'Čas odchází jinam' : de ? 'Zeit geht verloren' : 'Time goes elsewhere',
      desc: cs ? 'Hodiny každý týden věnuješ DM zprávám, plánování a reminderům.' : de ? 'Stunden jede Woche gehen für DMs, Terminplanung und Erinnerungen verloren.' : 'Hours every week go to DMs, scheduling, and reminders.',
    },
  ];

  return (
    <section
      id="problem"
      ref={sectionRef}
      style={{ padding: '120px 24px', backgroundColor: '#050505', position: 'relative', overflow: 'hidden' }}
    >
      <style>{`
        @keyframes pulseDot {
          0%, 100% { opacity: 1; box-shadow: 0 0 8px currentColor; }
          50% { opacity: 0.6; box-shadow: 0 0 16px currentColor; }
        }
        @keyframes typingBounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-4px); }
        }
        @media (max-width: 640px) {
          .problem-panel {
            padding: 24px !important;
            height: auto !important;
            min-height: 0 !important;
          }
          .problem-right-col {
            min-height: auto !important;
          }
        }
      `}</style>

      {/* Background: grid overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
      }} />
      {/* Glow orbs */}
      <div style={{ position: 'absolute', top: '10%', left: '-10%', width: '700px', height: '700px', background: 'radial-gradient(circle, rgba(0,119,255,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '40%', right: '0%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(255,71,87,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}
        >
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff4757', boxShadow: '0 0 12px #ff4757, 0 0 24px rgba(255,71,87,0.3)', animation: 'pulseDot 2s ease-in-out infinite', flexShrink: 0 }} />
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 500, letterSpacing: '3px', textTransform: 'uppercase', color: '#ff4757' }}>
            {cs ? 'Problém' : de ? 'Das Problem' : 'Problem'}
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 700, lineHeight: 1.15, letterSpacing: '-1.5px', marginBottom: '16px', color: '#ffffff' }}
        >
          {cs ? (
            <>Tohle vás stojí{' '}
              <span style={{ background: 'linear-gradient(135deg, #ff4757, #ff6b81)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline-block' }}>zákazníky</span>
            </>
          ) : de ? (
            <>Das kostet Sie{' '}
              <span style={{ background: 'linear-gradient(135deg, #ff4757, #ff6b81)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline-block' }}>Kunden</span>
            </>
          ) : (
            <>This is costing you{' '}
              <span style={{ background: 'linear-gradient(135deg, #ff4757, #ff6b81)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline-block' }}>customers</span>
            </>
          )}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ fontFamily: "'Inter', sans-serif", fontSize: '17px', color: '#8a8a9a', maxWidth: '480px', lineHeight: 1.65, marginBottom: '64px' }}
        >
          {cs
            ? 'Zatímco stříháte, DM zprávy čekají. A vaši zákazníci ne.'
            : de
            ? 'Während Sie arbeiten, stapeln sich DMs. Und Ihre Kunden warten nicht.'
            : "While you cut, DMs pile up. And your customers don't wait."}
        </motion.p>

        {/* Main layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16" style={{ alignItems: 'center' }}>

          {/* Left: interactive problem tabs */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.55 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            {problems.map((p, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  display: 'flex', alignItems: 'flex-start', gap: '0px',
                  padding: '24px 28px',
                  backgroundColor: active === i ? 'rgba(255,71,87,0.04)' : 'rgba(255,255,255,0.015)',
                  border: active === i ? '1px solid rgba(255,71,87,0.2)' : '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '16px',
                  cursor: 'pointer', textAlign: 'left',
                  transition: 'background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
                  position: 'relative', overflow: 'hidden',
                  boxShadow: active === i ? '0 0 30px rgba(255,71,87,0.08)' : 'none',
                }}
              >
                {/* Active left accent line — always rendered, fades in/out */}
                <div style={{
                  position: 'absolute', left: 0, top: 0, bottom: 0, width: '3px',
                  background: 'linear-gradient(180deg, #ff4757, #ff6b81)',
                  borderRadius: '0 2px 2px 0',
                  boxShadow: '0 0 12px rgba(255,71,87,0.6)',
                  opacity: active === i ? 1 : 0,
                  transition: 'opacity 0.25s ease',
                }} />

                <div>
                  <p style={{
                    fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 600,
                    color: active === i ? '#ffffff' : '#6a6a7a',
                    marginBottom: '6px', letterSpacing: '-0.2px',
                    transition: 'color 0.25s',
                  }}>
                    {p.title}
                  </p>
                  <p style={{
                    fontFamily: "'Inter', sans-serif", fontSize: '13px',
                    color: active === i ? '#8a8a9a' : '#4a4a5a',
                    lineHeight: 1.55,
                    transition: 'color 0.25s',
                  }}>
                    {p.desc}
                  </p>
                </div>
              </button>
            ))}
          </motion.div>

          {/* Right: animated content panel */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="problem-right-col"
            style={{ minHeight: '560px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                {active === 0 && <PhonePanel cs={cs} de={de} />}
                {active === 1 && <StatPanel cs={cs} de={de} />}
                {active === 2 && <TimePanel cs={cs} de={de} />}
              </motion.div>
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
