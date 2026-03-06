'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useState } from 'react';

const PLANS = {
  basic: {
    name: 'Základní plán',
    description: 'Vše potřebné pro začátek',
    setupCzk: 4290,
    setupLabel: '4 290 Kč / 169 €',
    features: [
      'AI asistent natrénovaný na váš podnik',
      '1 kanál (Instagram nebo Facebook Messenger)',
      'Kompletní historie konverzací',
      'Váš vlastní dashboard',
      'Nastavení do 24 hodin',
    ],
    proFeatures: null as null | string[],
  },
  pro: {
    name: 'Pro plán',
    description: 'Pro podniky připravené na růst',
    setupCzk: 5790,
    setupLabel: '5 790 Kč / 229 €',
    features: [
      'AI asistent natrénovaný na váš podnik',
      '1 kanál (Instagram nebo Facebook Messenger)',
      'Kompletní historie konverzací',
      'Váš vlastní dashboard',
      'Nastavení do 24 hodin',
    ],
    proFeatures: [
      'Více kanálů (Instagram + Facebook Messenger + další)',
      'Plný dashboard — sledujte všechny konverzace a konfigurujte AI',
      'Automatické follow-upy a připomínky',
      'Push na Google recenze',
      'Prioritní podpora',
    ],
  },
};

function Sep() {
  return <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.06)', margin: '20px 0' }} />;
}

function CheckIcon({ pro }: { pro?: boolean }) {
  return (
    <div style={{
      width: '17px', height: '17px', borderRadius: '50%',
      backgroundColor: pro ? 'rgba(0,119,255,0.15)' : 'rgba(0,119,255,0.08)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    }}>
      <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
        <path d="M2 6l3 3 5-5" stroke={pro ? '#0077FF' : 'rgba(0,119,255,0.5)'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const planKey = (searchParams.get('plan') ?? 'basic') as keyof typeof PLANS;
  const plan = PLANS[planKey] ?? PLANS.basic;
  const isPro = planKey === 'pro';

  const [yearly, setYearly] = useState(true);
  const [form, setForm] = useState({ business: '', name: '', email: '', phone: '', instagram: '' });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const monthlyFee = yearly ? 690 : 890;
  const totalToday = plan.setupCzk + (yearly ? 8280 : monthlyFee);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(f => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors(er => ({ ...er, [k]: '' }));
  };

  const validate = (): boolean => {
    const e: Partial<typeof form> = {};
    if (!form.business.trim()) e.business = 'Povinné pole';
    if (!form.name.trim()) e.name = 'Povinné pole';
    if (!form.email.trim()) e.email = 'Povinné pole';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Neplatný email';
    if (!form.phone.trim()) e.phone = 'Povinné pole';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setApiError('');
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          plan: planKey,
          billing: yearly ? 'yearly' : 'monthly',
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? 'Unknown error');
      router.push(`/checkout/success?email=${encodeURIComponent(form.email)}`);
    } catch (err) {
      console.error(err);
      setApiError('Něco se pokazilo. Kontaktujte nás na info@L9studios.ai');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main id="main-content" className="checkout-main" style={{
      backgroundColor: '#050505',
      minHeight: '100vh',
      fontFamily: "'Inter', sans-serif",
      padding: '80px 32px',
      position: 'relative',
    }}>
      {/* bg glow */}
      <div style={{
        position: 'fixed', top: '40%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: '900px', height: '700px',
        background: 'radial-gradient(ellipse, rgba(0,119,255,0.07) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div className="checkout-wrap" style={{
        maxWidth: '1100px', margin: '0 auto',
        display: 'flex', gap: '48px', alignItems: 'flex-start',
        position: 'relative',
      }}>

        {/* ── LEFT ── */}
        <div className="checkout-left" style={{ flex: '0 0 60%', minWidth: 0 }}>
          {/* Back */}
          <a
            href="/"
            className="checkout-back"
            style={{
              display: 'inline-block', fontSize: '14px',
              color: 'rgba(255,255,255,0.4)', textDecoration: 'none',
              marginBottom: '28px', transition: 'color 0.2s',
            }}
          >
            ← Zpět na přehled
          </a>

          <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.5px', marginBottom: '6px' }}>
            {plan.name}
          </h1>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)', marginBottom: '28px' }}>
            {plan.description}
          </p>

          {/* Price card */}
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '16px',
            padding: '24px',
          }}>
            {/* Setup fee row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '10px' }}>
              <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.45)' }}>Jednorázové nastavení</span>
              <span style={{ fontSize: '15px', fontWeight: 700, color: '#FFFFFF' }}>{plan.setupLabel}</span>
            </div>
            {/* Monthly row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.45)' }}>Měsíční správa</span>
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#0077FF' }}>+ 690 Kč / 28 € měsíčně</span>
            </div>

            <Sep />

            {/* Billing toggle */}
            <div className="checkout-billing-toggle" style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <button
                onClick={() => setYearly(false)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                  fontSize: '13px', fontFamily: "'Inter', sans-serif",
                  color: !yearly ? '#FFFFFF' : 'rgba(255,255,255,0.35)',
                  fontWeight: !yearly ? 600 : 400,
                  transition: 'color 0.2s',
                }}
              >
                Měsíčně 890 Kč
              </button>

              {/* Toggle switch */}
              <div
                onClick={() => setYearly(y => !y)}
                style={{
                  width: '40px', height: '22px', borderRadius: '100px',
                  backgroundColor: yearly ? '#0077FF' : 'rgba(255,255,255,0.1)',
                  position: 'relative', cursor: 'pointer', flexShrink: 0,
                  transition: 'background-color 0.2s',
                }}
              >
                <div style={{
                  position: 'absolute', top: '3px',
                  left: yearly ? '21px' : '3px',
                  width: '16px', height: '16px', borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  transition: 'left 0.2s',
                }} />
              </div>

              <button
                onClick={() => setYearly(true)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                  fontSize: '13px', fontFamily: "'Inter', sans-serif",
                  color: yearly ? '#FFFFFF' : 'rgba(255,255,255,0.35)',
                  fontWeight: yearly ? 600 : 400,
                  transition: 'color 0.2s',
                  display: 'flex', alignItems: 'center', gap: '6px',
                }}
              >
                Ročně 690 Kč/měsíc
                <span style={{
                  fontSize: '10px', fontWeight: 700,
                  backgroundColor: 'rgba(0,119,255,0.15)',
                  color: '#4DA6FF',
                  border: '1px solid rgba(0,119,255,0.25)',
                  borderRadius: '100px', padding: '2px 7px',
                }}>
                  ušetříte 24 %
                </span>
              </button>
            </div>

            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px', color: 'rgba(255,255,255,0.25)',
              marginTop: '10px',
            }}>
              {yearly ? 'Fakturováno ročně · 8 280 Kč/rok' : 'Bez závazku · Zrušení kdykoliv'}
            </p>

            <Sep />

            {/* Features */}
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {plan.features.map((f, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckIcon pro={false} />
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>{f}</span>
                </li>
              ))}

              {plan.proFeatures && (
                <>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '4px 0' }}>
                    <div style={{ flex: 1, height: '1px', backgroundColor: 'rgba(0,119,255,0.2)' }} />
                    <span style={{
                      fontSize: '10px', fontWeight: 700, letterSpacing: '0.8px',
                      textTransform: 'uppercase', color: '#0077FF', flexShrink: 0,
                    }}>PRO</span>
                    <div style={{ flex: 1, height: '1px', backgroundColor: 'rgba(0,119,255,0.2)' }} />
                  </li>
                  {plan.proFeatures.map((f, i) => (
                    <li key={`pro-${i}`} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <CheckIcon pro={true} />
                      <span style={{ fontSize: '13px', color: '#FFFFFF' }}>{f}</span>
                    </li>
                  ))}
                </>
              )}
            </ul>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="checkout-right" style={{ flex: '0 0 40%', minWidth: 0 }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#FFFFFF', marginBottom: '24px', letterSpacing: '-0.3px' }}>
            Dokončit objednávku
          </h2>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Fields */}
              {([
                { key: 'business', label: 'Jméno podniku', placeholder: 'Název vaší firmy', type: 'text' },
                { key: 'name', label: 'Vaše jméno', placeholder: 'Jméno a příjmení', type: 'text' },
                { key: 'email', label: 'Email', placeholder: 'vas@email.cz', type: 'email' },
                { key: 'phone', label: 'Telefon', placeholder: '+420 123 456 789', type: 'tel' },
              ] as const).map(({ key, label, placeholder, type }) => (
                <div key={key}>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: 'rgba(255,255,255,0.5)', marginBottom: '6px' }}>
                    {label} <span style={{ color: 'rgba(255,80,80,0.8)' }}>*</span>
                  </label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={set(key)}
                    className="checkout-input"
                    style={{
                      width: '100%', boxSizing: 'border-box',
                      backgroundColor: 'rgba(255,255,255,0.04)',
                      border: `1px solid ${errors[key] ? 'rgba(255,80,80,0.5)' : 'rgba(255,255,255,0.08)'}`,
                      borderRadius: '12px',
                      padding: '14px 18px',
                      fontSize: '14px', color: '#FFFFFF',
                      fontFamily: "'Inter', sans-serif",
                      outline: 'none', transition: 'border-color 0.2s',
                    }}
                  />
                  {errors[key] && (
                    <p style={{ fontSize: '11px', color: 'rgba(255,80,80,0.8)', margin: '4px 0 0 4px' }}>
                      {errors[key]}
                    </p>
                  )}
                </div>
              ))}

              {/* Instagram with @ prefix */}
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: 'rgba(255,255,255,0.5)', marginBottom: '6px' }}>
                  Instagram handle vašeho podniku
                </label>
                <div style={{ position: 'relative' }}>
                  <span style={{
                    position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                    fontSize: '14px', color: 'rgba(255,255,255,0.3)', pointerEvents: 'none',
                  }}>@</span>
                  <input
                    type="text"
                    placeholder="vas.podnik"
                    value={form.instagram}
                    onChange={set('instagram')}
                    className="checkout-input"
                    style={{
                      width: '100%', boxSizing: 'border-box',
                      backgroundColor: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '12px',
                      padding: '14px 18px 14px 30px',
                      fontSize: '14px', color: '#FFFFFF',
                      fontFamily: "'Inter', sans-serif",
                      outline: 'none', transition: 'border-color 0.2s',
                    }}
                  />
                </div>
              </div>

              <Sep />

              {/* Order summary */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div className="checkout-summary-row" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2px 8px' }}>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)' }}>Nastavení:</span>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>{plan.setupLabel}</span>
                </div>
                <div className="checkout-summary-row" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2px 8px' }}>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)' }}>Měsíční správa:</span>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>
                    {yearly ? '690 Kč/měsíc (ročně)' : '890 Kč/měsíc'}
                  </span>
                </div>
                <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.06)' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF' }}>Celkem dnes:</span>
                  <span style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.5px' }}>
                    {totalToday.toLocaleString('cs-CZ')} Kč
                  </span>
                </div>
                <p style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10px', color: 'rgba(255,255,255,0.2)', margin: 0,
                }}>
                  {yearly
                    ? `Nastavení ${plan.setupCzk.toLocaleString('cs-CZ')} Kč + roční správa 8 280 Kč`
                    : `Nastavení ${plan.setupCzk.toLocaleString('cs-CZ')} Kč + první měsíc 890 Kč`}
                </p>
              </div>

              {/* API error */}
              {apiError && (
                <div style={{
                  backgroundColor: 'rgba(255,60,60,0.08)',
                  border: '1px solid rgba(255,60,60,0.25)',
                  borderRadius: '12px', padding: '14px 16px',
                  fontSize: '13px', color: 'rgba(255,120,120,0.9)',
                }}>
                  ⚠️ {apiError}
                </div>
              )}

              {/* CTA — glass button */}
              <div className={`glass-button-wrap${isPro ? ' glass-button-wrap--primary' : ''}`} style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                <button
                  type="submit"
                  disabled={loading}
                  className={`glass-button ${isPro ? 'glass-button--primary' : 'glass-button--default'}`}
                  style={{
                    width: '100%', borderRadius: '12px', padding: '16px',
                    boxSizing: 'border-box', textAlign: 'center', display: 'block',
                    opacity: loading ? 0.6 : 1, cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'opacity 0.2s',
                  }}
                >
                  <span className="glass-button-text" style={{ fontSize: '15px', fontWeight: 600 }}>
                    {loading ? 'Odesílám…' : 'Odeslat objednávku'}
                  </span>
                </button>
                {!loading && <div className="glass-button-shadow" />}
              </div>

              <p style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px', color: 'rgba(255,255,255,0.2)',
                textAlign: 'center', margin: 0,
              }}>
                🔒 Zabezpečená platba · Zrušení kdykoliv
              </p>

              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.15)', textAlign: 'center', margin: 0 }}>
                Kontakt: info@L9studios.ai
              </p>
            </form>
        </div>
      </div>

      <style>{`
        .checkout-back:hover { color: #FFFFFF !important; }
        .checkout-input:focus { border-color: #0077FF !important; box-shadow: 0 0 0 2px rgba(0,119,255,0.15); }
        .checkout-input::placeholder { color: rgba(255,255,255,0.25); }
        @media (max-width: 768px) {
          .checkout-wrap { flex-direction: column !important; }
          .checkout-left { flex: none !important; width: 100% !important; }
          .checkout-right { flex: none !important; width: 100% !important; }
        }
        @media (max-width: 640px) {
          .checkout-main { padding: 60px 16px !important; }
          .checkout-billing-toggle { gap: 10px !important; }
        }
        @media (max-width: 374px) {
          .checkout-billing-toggle { justify-content: center !important; }
        }
      `}</style>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense>
      <CheckoutContent />
    </Suspense>
  );
}
