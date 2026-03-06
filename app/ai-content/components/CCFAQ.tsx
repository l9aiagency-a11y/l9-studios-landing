'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Jak realisticky vypadá AI avatar?',
    a: 'Používáme HeyGen — aktuálně nejpokročilejší technologii digitálních dvojčat na trhu. Avatar má přirozená gesta, mikro-výrazy a dokonalou synchronizaci rtů. Výsledek je prakticky nerozeznatelný od profesionálně natočeného videa.',
  },
  {
    q: 'Mohu klonovat svou vlastní tvář a hlas?',
    a: 'Ano, v tarifu Pro a Agency. Nahrajete krátké kalibrovační video (cca 5 minut) a vzorek hlasu. AI z toho vytvoří vaše digitální dvojče, které mluví vaším hlasem — a to i v jazycích, kterými sami nemluvíte.',
  },
  {
    q: 'Kolik videí zvládnu měsíčně vytvořit?',
    a: 'Záleží na tarifu: Starter = 15 videí, Pro = 60 videí, Agency = 200 videí měsíčně. Pokud limit vyčerpáte, můžete jednoduše dokoupit balíček za $15/10 videí. Žádné propadající kredity.',
  },
  {
    q: 'V jakých jazycích to funguje?',
    a: 'One-Click Studio podporuje přes 30 jazyků díky ElevenLabs. Čeština, slovenština, angličtina, němčina, španělština a desítky dalších. Váš klon může přirozeně mluvit jazykem, kterým jste nikdy nemluvili.',
  },
  {
    q: 'Jak dlouho trvá vygenerovat jedno video?',
    a: 'Průměrně 8–12 minut od zadání tématu po hotové video připravené k publikaci. Žádné hodiny ve střižně, žádné čekání na agenturu.',
  },
  {
    q: 'Mohu video před publikací upravit?',
    a: 'Samozřejmě. Každé video projde vaším schválením. Můžete upravit scénář, změnit avatara, přegenerovat hlas nebo nechat AI vytvořit úplně novou variantu. Vy máte vždy poslední slovo.',
  },
  {
    q: 'Funguje to i pro e-shopy s velkým katalogem?',
    a: 'Ano, přesně na to je postavený tarif Agency. Obsahuje API webhooky pro napojení na váš produktový feed — můžete hromadně generovat videa pro stovky produktů automaticky, bez ručního zadávání.',
  },
  {
    q: 'Mohu zrušit předplatné kdykoliv?',
    a: 'Ano, bez jakýchkoliv závazků. Zrušit můžete jedním klikem v nastavení účtu. Žádné skryté poplatky, žádné storno podmínky, žádné volání na zákaznickou linku.',
  },
];

export default function CCFAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section style={{ padding: '96px 24px', background: 'rgba(255,255,255,0.01)' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase', color: '#71717A', textAlign: 'center', marginBottom: '16px' }}
        >
          Časté dotazy
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 'clamp(24px, 3.5vw, 32px)', color: '#FAFAFA', textAlign: 'center', marginBottom: '48px', letterSpacing: '-0.5px' }}
        >
          Máte otázky? Máme odpovědi.
        </motion.h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              style={{
                background: '#18181B',
                border: `1px solid ${open === i ? 'rgba(0,232,123,0.15)' : 'rgba(255,255,255,0.06)'}`,
                borderRadius: '14px',
                overflow: 'hidden',
                transition: 'border-color 0.3s ease',
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '20px 24px', cursor: 'pointer',
                  background: 'transparent', border: 'none', textAlign: 'left',
                }}
              >
                <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '15px', color: '#FAFAFA', paddingRight: '16px' }}>
                  {faq.q}
                </span>
                <ChevronDown
                  size={20}
                  color={open === i ? '#00E87B' : '#71717A'}
                  style={{ flexShrink: 0, transform: open === i ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease, color 0.3s ease' }}
                />
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '14px', lineHeight: 1.7, color: '#A1A1AA', padding: '0 24px 20px' }}>
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
