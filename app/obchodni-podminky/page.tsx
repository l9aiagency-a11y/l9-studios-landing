import SharedFooter from '@/components/SharedFooter';

export const metadata = {
  title: 'Obchodní podmínky — L9 AI Studios',
};

const h1Style: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
  fontSize: '32px',
  fontWeight: 700,
  color: '#FFFFFF',
  letterSpacing: '-1px',
  marginBottom: '8px',
};

const h2Style: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
  fontSize: '20px',
  fontWeight: 600,
  color: '#FFFFFF',
  marginTop: '40px',
  marginBottom: '16px',
};

const pStyle: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
  fontSize: '15px',
  lineHeight: 1.7,
  color: 'rgba(255,255,255,0.6)',
  marginBottom: '12px',
};

export default function ObchodniPodminky() {
  return (
    <>
      <main style={{ backgroundColor: '#050505', minHeight: '100vh' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto', padding: '120px 32px 80px' }}>

          <h1 style={h1Style}>Obchodní podmínky</h1>
          <p style={{ ...pStyle, color: 'rgba(255,255,255,0.3)', fontSize: '13px', marginBottom: '40px' }}>
            Účinné od 1. 1. 2025
          </p>

          <h2 style={h2Style}>1. Úvodní ustanovení</h2>
          <p style={pStyle}>
            Tyto obchodní podmínky upravují práva a povinnosti mezi provozovatelem služby L9 AI Studios
            (dále jen „Poskytovatel") a klientem při využívání služeb AI asistentů.
          </p>
          <p style={pStyle}>
            Provozovatel: L9 AI Studios<br />
            IČO: [doplnit]<br />
            Sídlo: Praha, Česká republika<br />
            E-mail: info@L9studios.ai
          </p>

          <h2 style={h2Style}>2. Předmět služby</h2>
          <p style={pStyle}>
            Předmětem služby je nastavení a provoz AI asistenta pro automatizovanou komunikaci se zákazníky
            klienta prostřednictvím platformy Instagram, Facebook Messenger a dalších komunikačních kanálů.
          </p>
          <p style={pStyle}>
            Služba zahrnuje jednorázové nastavení AI asistenta dle zvoleného plánu a následný měsíční provoz
            včetně základní údržby a technické podpory.
          </p>

          <h2 style={h2Style}>3. Objednávka a uzavření smlouvy</h2>
          <p style={pStyle}>
            Smlouva mezi Poskytovatelem a klientem je uzavřena okamžikem uhrazení jednorázového poplatku za
            nastavení. Odesláním objednávky klient potvrzuje, že se seznámil s těmito podmínkami a souhlasí
            s nimi.
          </p>

          <h2 style={h2Style}>4. Ceny a platby</h2>
          <p style={pStyle}>
            Ceny za jednotlivé plány jsou uvedeny na webových stránkách poskytovatele a zahrnují jednorázový
            poplatek za nastavení a měsíční poplatek za provoz. Ceny jsou uvedeny včetně DPH, je-li
            Poskytovatel plátcem DPH.
          </p>
          <p style={pStyle}>
            Platba probíhá předem, převodem na bankovní účet nebo online platební kartou. Měsíční poplatky
            jsou splatné vždy k prvnímu dni daného měsíce.
          </p>

          <h2 style={h2Style}>5. Práva a povinnosti klienta</h2>
          <p style={pStyle}>
            Klient je povinen poskytnout Poskytovateli přístup k potřebným účtům a platformám (Instagram,
            Google Calendar a dalším) nezbytným pro nastavení a provoz AI asistenta.
          </p>
          <p style={pStyle}>
            Klient odpovídá za správnost a aktuálnost informací poskytnutých Poskytovateli pro účely
            konfigurace AI asistenta. Klient se zavazuje nepoužívat službu v rozporu s platnými právními
            předpisy nebo podmínkami třetích stran.
          </p>

          <h2 style={h2Style}>6. Práva a povinnosti poskytovatele</h2>
          <p style={pStyle}>
            Poskytovatel se zavazuje nastavit AI asistenta do 24 hodin od obdržení všech potřebných přístupů
            a podkladů od klienta. Poskytovatel zajistí běžnou údržbu, aktualizace a technickou podporu
            v rámci zvoleného plánu.
          </p>
          <p style={pStyle}>
            Poskytovatel si vyhrazuje právo dočasně přerušit provoz služby za účelem nutné údržby, a to
            s předchozím upozorněním klienta.
          </p>

          <h2 style={h2Style}>7. Odstoupení a zrušení</h2>
          <p style={pStyle}>
            Klient může službu zrušit kdykoliv bez udání důvodu, a to zasláním písemné výpovědi na adresu
            info@L9studios.ai. Smlouva zaniká ke konci aktuálního fakturačního období.
          </p>
          <p style={pStyle}>
            Při zrušení se nevracejí již zaplacené měsíční poplatky za probíhající období. Jednorázový
            poplatek za nastavení je nevratný.
          </p>

          <h2 style={h2Style}>8. Odpovědnost</h2>
          <p style={pStyle}>
            Poskytovatel neodpovídá za výpadky nebo omezení způsobená třetími stranami (Instagram, Meta,
            Google a dalšími platformami), jež jsou mimo kontrolu Poskytovatele.
          </p>
          <p style={pStyle}>
            Poskytovatel neodpovídá za obsah generovaný AI asistenta v situacích, které přesahují rámec
            natrénovaných a schválených dat klientem. Celková odpovědnost Poskytovatele je omezena na výši
            zaplacených poplatků za poslední tři měsíce.
          </p>

          <h2 style={h2Style}>9. Závěrečná ustanovení</h2>
          <p style={pStyle}>
            Tyto podmínky se řídí právním řádem České republiky. Případné spory budou řešeny přednostně
            dohodou, jinak u příslušného soudu v České republice.
          </p>
          <p style={pStyle}>
            Poskytovatel si vyhrazuje právo tyto podmínky změnit. O změnách bude klient informován e-mailem
            s alespoň 14denním předstihem.
          </p>

        </div>
      </main>
      <SharedFooter />
    </>
  );
}
