import SharedFooter from '@/components/SharedFooter';

export const metadata = {
  title: 'Ochrana osobních údajů — L9 AI Studios',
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

export default function GDPR() {
  return (
    <>
      <main style={{ backgroundColor: '#050505', minHeight: '100vh' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto', padding: '120px 32px 80px' }}>

          <h1 style={h1Style}>Ochrana osobních údajů</h1>
          <p style={{ ...pStyle, color: 'rgba(255,255,255,0.3)', fontSize: '13px', marginBottom: '40px' }}>
            Zásady zpracování osobních údajů dle nařízení GDPR
          </p>

          <h2 style={h2Style}>1. Správce údajů</h2>
          <p style={pStyle}>
            Správcem osobních údajů je L9 AI Studios se sídlem v Praze, Česká republika.<br />
            Kontaktní e-mail: info@L9studios.ai
          </p>

          <h2 style={h2Style}>2. Jaké údaje zpracováváme</h2>
          <p style={pStyle}>
            <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Údaje klientů:</strong> jméno a příjmení,
            e-mailová adresa, telefonní číslo, fakturační údaje (IČO, adresa).
          </p>
          <p style={pStyle}>
            <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Údaje zákazníků klientů</strong> (zpracovávané
            v rámci poskytované služby): uživatelské jméno nebo jméno ze sociální sítě, obsah konverzací
            vedených prostřednictvím AI asistenta, informace o rezervacích a dotazech.
          </p>

          <h2 style={h2Style}>3. Účel zpracování</h2>
          <p style={pStyle}>
            Osobní údaje zpracováváme za účelem:
          </p>
          <ul style={{ ...pStyle, paddingLeft: '20px', marginTop: 0 }}>
            <li style={{ marginBottom: '6px' }}>Poskytování služby AI asistenta dle uzavřené smlouvy</li>
            <li style={{ marginBottom: '6px' }}>Správy rezervací a automatizované komunikace se zákazníky</li>
            <li style={{ marginBottom: '6px' }}>Fakturace a vedení účetní evidence</li>
            <li style={{ marginBottom: '6px' }}>Technické podpory a komunikace s klientem</li>
          </ul>

          <h2 style={h2Style}>4. Právní základ</h2>
          <p style={pStyle}>
            Zpracování osobních údajů provádíme na základě:
          </p>
          <ul style={{ ...pStyle, paddingLeft: '20px', marginTop: 0 }}>
            <li style={{ marginBottom: '6px' }}>Plnění smlouvy — čl. 6 odst. 1 písm. b) GDPR</li>
            <li style={{ marginBottom: '6px' }}>Oprávněného zájmu — čl. 6 odst. 1 písm. f) GDPR (provoz a zlepšování služby)</li>
            <li style={{ marginBottom: '6px' }}>Plnění právní povinnosti — čl. 6 odst. 1 písm. c) GDPR (účetní evidence)</li>
          </ul>

          <h2 style={h2Style}>5. Doba uchování</h2>
          <p style={pStyle}>
            Osobní údaje klientů uchováváme po dobu trvání smluvního vztahu a 3 roky po jeho ukončení pro
            případ uplatnění nároků ze smlouvy.
          </p>
          <p style={pStyle}>
            Účetní doklady a fakturační údaje uchováváme po dobu 10 let dle požadavků zákona o účetnictví.
          </p>

          <h2 style={h2Style}>6. Příjemci údajů</h2>
          <p style={pStyle}>
            Za účelem poskytování služby mohou být osobní údaje předány následujícím zpracovatelům:
          </p>
          <ul style={{ ...pStyle, paddingLeft: '20px', marginTop: 0 }}>
            <li style={{ marginBottom: '6px' }}>Google Cloud Platform — cloudová infrastruktura a datové úložiště</li>
            <li style={{ marginBottom: '6px' }}>Twilio — zasílání zpráv a SMS komunikace</li>
            <li style={{ marginBottom: '6px' }}>Anthropic (Claude AI) — zpracování přirozené jazykové komunikace</li>
          </ul>
          <p style={pStyle}>
            Osobní údaje nejsou prodávány ani předávány třetím stranám pro komerční účely.
          </p>

          <h2 style={h2Style}>7. Práva subjektů údajů</h2>
          <p style={pStyle}>
            Jako subjekt údajů máte následující práva:
          </p>
          <ul style={{ ...pStyle, paddingLeft: '20px', marginTop: 0 }}>
            <li style={{ marginBottom: '6px' }}><strong style={{ color: 'rgba(255,255,255,0.8)' }}>Právo na přístup</strong> — získat potvrzení, zda zpracováváme vaše údaje, a kopii těchto údajů</li>
            <li style={{ marginBottom: '6px' }}><strong style={{ color: 'rgba(255,255,255,0.8)' }}>Právo na opravu</strong> — požádat o opravu nepřesných nebo neúplných údajů</li>
            <li style={{ marginBottom: '6px' }}><strong style={{ color: 'rgba(255,255,255,0.8)' }}>Právo na výmaz</strong> — požádat o smazání údajů za podmínek dle GDPR</li>
            <li style={{ marginBottom: '6px' }}><strong style={{ color: 'rgba(255,255,255,0.8)' }}>Právo na omezení zpracování</strong> — požádat o dočasné omezení zpracování</li>
            <li style={{ marginBottom: '6px' }}><strong style={{ color: 'rgba(255,255,255,0.8)' }}>Právo na přenositelnost</strong> — obdržet údaje ve strukturovaném, strojově čitelném formátu</li>
            <li style={{ marginBottom: '6px' }}><strong style={{ color: 'rgba(255,255,255,0.8)' }}>Právo vznést námitku</strong> — proti zpracování na základě oprávněného zájmu</li>
          </ul>
          <p style={pStyle}>
            Svá práva můžete uplatnit e-mailem na adrese info@L9studios.ai. Máte také právo podat stížnost
            u Úřadu pro ochranu osobních údajů (ÚOOÚ), Pplk. Sochora 27, 170 00 Praha 7,
            www.uoou.cz.
          </p>

          <h2 style={h2Style}>8. Zabezpečení</h2>
          <p style={pStyle}>
            K ochraně vašich osobních údajů přijímáme tato technická a organizační opatření:
          </p>
          <ul style={{ ...pStyle, paddingLeft: '20px', marginTop: 0 }}>
            <li style={{ marginBottom: '6px' }}>Šifrovaná komunikace prostřednictvím protokolu HTTPS/TLS</li>
            <li style={{ marginBottom: '6px' }}>Přístup k osobním údajům pouze pro oprávněné osoby</li>
            <li style={{ marginBottom: '6px' }}>Pravidelná aktualizace bezpečnostních opatření a záplat</li>
          </ul>

          <h2 style={h2Style}>9. Cookies</h2>
          <p style={pStyle}>
            Naše webové stránky využívají pouze technicky nezbytné cookies, které jsou nutné pro správné
            fungování stránky. Nepoužíváme žádné reklamní, analytické ani sledovací cookies třetích stran.
          </p>

        </div>
      </main>
      <SharedFooter />
    </>
  );
}
