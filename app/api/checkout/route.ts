import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import PDFDocument from 'pdfkit';
import { google } from 'googleapis';
import path from 'path';
import fs from 'fs';

export const runtime = 'nodejs';

/* ─── helpers ────────────────────────────────────────────────────────────── */

function invoiceNumber(): string {
  const d = new Date();
  const date = `${d.getFullYear().toString().slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `L9-${date}-${rand}`;
}

function czIban(account: string): string {
  // Czech IBAN: CZ + 2 check digits + 4-digit bank code + 16-digit account
  // 360088720/0300 → bank 0300, account 000000360088720 (padded to 16)
  const [acc, bank] = account.split('/');
  const paddedAcc = acc.padStart(16, '0');
  const bban = `${bank}${paddedAcc}`;
  // mod97 check — manual without BigInt for TS compat
  const rearranged = bban + '1235' + '00'; // CZ = 12 35
  let remainder = 0;
  for (const ch of rearranged) {
    remainder = (remainder * 10 + parseInt(ch, 10)) % 97;
  }
  const check = String(98 - remainder).padStart(2, '0');
  return `CZ${check}${bban}`;
}

function addDays(d: Date, n: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}

function fmt(d: Date): string {
  return `${d.getDate().toString().padStart(2, '0')}.${(d.getMonth() + 1).toString().padStart(2, '0')}.${d.getFullYear()}`;
}

/* ─── PDF generator ─────────────────────────────────────────────────────── */

async function generateInvoicePDF(data: {
  invoiceNum: string;
  businessName: string;
  clientName: string;
  email: string;
  planName: string;
  setupPrice: number;
  setupLabel: string;
  billing: 'yearly' | 'monthly';
  total: number;
}): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const chunks: Buffer[] = [];
    doc.on('data', (c: Buffer) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const today = new Date();
    const due = addDays(today, 7);
    const ACCOUNT = '360088720/0300';
    const IBAN = czIban(ACCOUNT);
    const VS = data.invoiceNum.replace(/\D/g, '');
    const monthlyFee = data.billing === 'yearly' ? 690 : 890;
    const monthlyTotal = data.billing === 'yearly' ? 8280 : 890;
    const monthlyLabel = data.billing === 'yearly'
      ? `Roční předplatné správy AI asistenta (12× 690 Kč)`
      : `Měsíční správa AI asistenta (první měsíc)`;

    // ── logo (try to load, fallback to text) ──
    const logoPath = path.join(process.cwd(), 'public', 'cerne logo.png');
    try {
      if (fs.existsSync(logoPath)) {
        doc.image(logoPath, 50, 40, { height: 40 });
      }
    } catch { /* no logo, continue */ }

    // ── header ──
    doc.moveDown(3);
    doc.fontSize(28).font('Helvetica-Bold').fillColor('#111111').text('FAKTURA', { align: 'right' });
    doc.fontSize(11).font('Helvetica').fillColor('#555555').text(data.invoiceNum, { align: 'right' });
    doc.moveDown(0.3);

    // ── meta table ──
    doc.fontSize(10).fillColor('#333333');
    const metaY = doc.y + 8;
    doc.text(`Datum vystavení: ${fmt(today)}`, 50, metaY);
    doc.text(`Datum splatnosti: ${fmt(due)}`, 50, doc.y + 2);

    // ── divider ──
    doc.moveDown(1.2);
    doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#DDDDDD').stroke();
    doc.moveDown(1);

    // ── parties ──
    const partyY = doc.y;
    // Dodavatel
    doc.fontSize(9).fillColor('#888888').text('DODAVATEL', 50, partyY);
    doc.fontSize(11).font('Helvetica-Bold').fillColor('#111111').text('L9 AI Studios', 50, partyY + 14);
    doc.fontSize(10).font('Helvetica').fillColor('#444444');
    doc.text('info@L9studios.ai', 50, doc.y + 2);
    doc.text('Praha, Česká republika', 50, doc.y + 2);

    // Odběratel
    doc.fontSize(9).fillColor('#888888').text('ODBĚRATEL', 300, partyY);
    doc.fontSize(11).font('Helvetica-Bold').fillColor('#111111').text(data.businessName, 300, partyY + 14);
    doc.fontSize(10).font('Helvetica').fillColor('#444444');
    doc.text(data.clientName, 300, doc.y + 2);
    doc.text(data.email, 300, doc.y + 2);

    // ── items table ──
    doc.moveDown(3.5);
    doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#DDDDDD').stroke();

    // Header row
    const tableY = doc.y + 8;
    doc.fontSize(9).font('Helvetica-Bold').fillColor('#888888');
    doc.text('POPIS', 50, tableY);
    doc.text('ČÁSTKA', 450, tableY, { width: 95, align: 'right' });

    doc.moveTo(50, doc.y + 10).lineTo(545, doc.y + 10).strokeColor('#EEEEEE').stroke();

    // Row 1 — setup
    const r1Y = doc.y + 18;
    doc.fontSize(10).font('Helvetica').fillColor('#222222');
    doc.text(`Jednorázové nastavení AI asistenta (${data.planName})`, 50, r1Y, { width: 380 });
    doc.fontSize(10).font('Helvetica-Bold').fillColor('#111111');
    doc.text(`${data.setupPrice.toLocaleString('cs-CZ')} Kč`, 450, r1Y, { width: 95, align: 'right' });

    doc.moveTo(50, doc.y + 10).lineTo(545, doc.y + 10).strokeColor('#F5F5F5').stroke();

    // Row 2 — monthly/yearly
    const r2Y = doc.y + 18;
    doc.fontSize(10).font('Helvetica').fillColor('#222222');
    doc.text(monthlyLabel, 50, r2Y, { width: 380 });
    doc.fontSize(10).font('Helvetica-Bold').fillColor('#111111');
    doc.text(`${monthlyTotal.toLocaleString('cs-CZ')} Kč`, 450, r2Y, { width: 95, align: 'right' });

    // Total row
    doc.moveDown(1.5);
    doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#DDDDDD').stroke();
    const totalY = doc.y + 12;
    doc.fontSize(12).font('Helvetica-Bold').fillColor('#111111');
    doc.text('CELKEM K ÚHRADĚ', 50, totalY);
    doc.fontSize(14).font('Helvetica-Bold').fillColor('#0055CC');
    doc.text(`${data.total.toLocaleString('cs-CZ')} Kč`, 450, totalY, { width: 95, align: 'right' });

    doc.moveTo(50, doc.y + 10).lineTo(545, doc.y + 10).strokeColor('#DDDDDD').stroke();

    // ── payment info ──
    doc.moveDown(2);
    doc.fontSize(11).font('Helvetica-Bold').fillColor('#111111').text('Platební údaje');
    doc.moveDown(0.4);
    doc.fontSize(10).font('Helvetica').fillColor('#333333');
    doc.text(`Číslo účtu: ${ACCOUNT} (ČSOB)`);
    doc.text(`IBAN: ${IBAN}`);
    doc.text(`Variabilní symbol: ${VS}`);
    doc.text(`Částka: ${data.total.toLocaleString('cs-CZ')} Kč`);

    // ── QR platba ──
    doc.moveDown(0.8);
    const spdStr = `SPD*1.0*ACC:${IBAN.replace(/\s/g, '')}*AM:${data.total}.00*CC:CZK*X-VS:${VS}*MSG:L9 AI Studios faktura`;
    doc.fontSize(9).fillColor('#888888').text('QR kód pro rychlou platbu:');
    doc.moveDown(0.3);
    doc.fontSize(8).fillColor('#AAAAAA').text(spdStr, { width: 495 });

    // ── footer ──
    doc.moveDown(3);
    doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#EEEEEE').stroke();
    doc.moveDown(0.6);
    doc.fontSize(10).font('Helvetica').fillColor('#888888')
       .text('Děkujeme za důvěru! — L9 AI Studios', { align: 'center' });

    doc.end();
  });
}

/* ─── Google Sheets ─────────────────────────────────────────────────────── */

async function saveToSheets(row: string[]): Promise<void> {
  const key = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!key || !sheetId) return; // skip if not configured

  try {
    const credentials = JSON.parse(key);
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    const sheets = google.sheets({ version: 'v4', auth });
    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: 'A:J',
      valueInputOption: 'USER_ENTERED',
      requestBody: { values: [row] },
    });
  } catch (err) {
    console.error('Sheets error (non-fatal):', err);
  }
}

/* ─── email HTML ─────────────────────────────────────────────────────────── */

function row(label: string, value: string, mono = false, last = false): string {
  return `
  <tr>
    <td style="padding:10px 0;border-bottom:${last ? 'none' : '1px solid #222222'};font-size:13px;color:#888888;font-family:Helvetica,Arial,sans-serif;">${label}</td>
    <td style="padding:10px 0;border-bottom:${last ? 'none' : '1px solid #222222'};font-size:13px;color:#FFFFFF;font-weight:600;text-align:right;font-family:${mono ? 'monospace,Courier New' : 'Helvetica,Arial,sans-serif'};">${value}</td>
  </tr>`;
}

function clientEmailHtml(d: {
  name: string;
  businessName: string;
  planName: string;
  billing: 'yearly' | 'monthly';
  setupLabel: string;
  monthlyFee: number;
  total: number;
  invoiceNum: string;
  email: string;
}): string {
  const VS = d.invoiceNum.replace(/\D/g, '');
  const ACCOUNT = '360088720/0300';
  const billingLabel = d.billing === 'yearly' ? 'Ročně' : 'Měsíčně';
  const year = new Date().getFullYear();

  return `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Vaše objednávka — L9 AI Studios</title>
</head>
<body style="margin:0;padding:0;background-color:#0A0A0A;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#0A0A0A;">
  <tr>
    <td align="center" style="padding:40px 16px;">

      <!-- Wrapper -->
      <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;">

        <!-- ── LOGO ── -->
        <tr>
          <td align="center" style="padding-bottom:36px;">
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="background-color:#0077FF;border-radius:12px;padding:10px 22px;">
                  <img src="https://l9studios.ai/bile%20logo%20bez%20pozadi.png" alt="L9 AI Studios" height="32" style="display:block;height:32px;border:0;" />
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- ── HERO ── -->
        <tr>
          <td style="padding-bottom:8px;">
            <p style="margin:0;font-size:26px;font-weight:700;color:#FFFFFF;letter-spacing:-0.5px;font-family:Helvetica,Arial,sans-serif;">Ahoj ${d.name}! 👋</p>
          </td>
        </tr>
        <tr>
          <td style="padding-bottom:32px;">
            <p style="margin:0;font-size:15px;color:#888888;line-height:1.6;font-family:Helvetica,Arial,sans-serif;">
              Děkujeme za objednávku <span style="color:#4DA6FF;font-weight:600;">${d.planName}</span> pro <span style="color:#FFFFFF;font-weight:600;">${d.businessName}</span>.<br>
              Tady je shrnutí a další kroky.
            </p>
          </td>
        </tr>

        <!-- ── ORDER SUMMARY ── -->
        <tr>
          <td style="background-color:#111111;border-radius:16px;padding:24px;margin-bottom:20px;">
            <p style="margin:0 0 16px;font-size:10px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#555555;font-family:Helvetica,Arial,sans-serif;">📋 &nbsp;VAŠE OBJEDNÁVKA</p>
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              ${row('Plán', d.planName)}
              ${row('Fakturace', billingLabel)}
              ${row('Jednorázové nastavení', d.setupLabel)}
              ${row('Měsíční správa', `${d.monthlyFee}&nbsp;Kč/měsíc`)}
              <tr>
                <td style="padding-top:14px;font-size:14px;font-weight:700;color:#FFFFFF;font-family:Helvetica,Arial,sans-serif;">Celkem k úhradě</td>
                <td style="padding-top:14px;font-size:20px;font-weight:700;color:#0077FF;text-align:right;font-family:Helvetica,Arial,sans-serif;">${d.total.toLocaleString('cs-CZ')}&nbsp;Kč</td>
              </tr>
            </table>
          </td>
        </tr>

        <tr><td style="height:16px;"></td></tr>

        <!-- ── STEPS ── -->
        <tr>
          <td style="background-color:#0D1A2E;border:1px solid #1a3a5c;border-radius:16px;padding:24px;">
            <p style="margin:0 0 20px;font-size:10px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#3D7ECC;font-family:Helvetica,Arial,sans-serif;">🚀 &nbsp;JAK TO BUDE PROBÍHAT</p>
            ${[
              'Uhraďte fakturu v příloze — bankovním převodem nebo QR kódem',
              'Po přijetí platby začneme okamžitě pracovat na vašem AI asistentovi',
              'Do 24 hodin od platby bude váš asistent živý a připravený odpovídat',
              'Pošleme vám přístup do dashboardu kde uvidíte vše v reálném čase',
            ].map((step, i) => `
            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:12px;">
              <tr>
                <td width="32" valign="top">
                  <table cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td style="width:24px;height:24px;background-color:#1a3a5c;border-radius:50%;text-align:center;vertical-align:middle;font-size:11px;font-weight:700;color:#4DA6FF;font-family:Helvetica,Arial,sans-serif;">${i + 1}</td>
                    </tr>
                  </table>
                </td>
                <td style="font-size:13px;color:#AAAAAA;line-height:1.55;padding-top:3px;font-family:Helvetica,Arial,sans-serif;">${step}</td>
              </tr>
            </table>`).join('')}
          </td>
        </tr>

        <tr><td style="height:16px;"></td></tr>

        <!-- ── PAYMENT ── -->
        <tr>
          <td style="background-color:#111111;border-radius:16px;padding:24px;">
            <p style="margin:0 0 16px;font-size:10px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#555555;font-family:Helvetica,Arial,sans-serif;">💳 &nbsp;PLATEBNÍ ÚDAJE</p>
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              ${row('Číslo účtu', `${ACCOUNT}&nbsp;(ČSOB)`, true)}
              ${row('Variabilní symbol', VS, true)}
              ${row('Částka', `${d.total.toLocaleString('cs-CZ')}&nbsp;Kč`, false, true)}
            </table>
            <p style="margin:14px 0 0;font-size:11px;color:#555555;font-family:Helvetica,Arial,sans-serif;">Kompletní faktura s QR kódem pro platbu je v příloze tohoto emailu.</p>
          </td>
        </tr>

        <tr><td style="height:32px;"></td></tr>

        <!-- ── SIGN-OFF ── -->
        <tr>
          <td>
            <p style="margin:0 0 6px;font-size:14px;color:#666666;line-height:1.7;font-family:Helvetica,Arial,sans-serif;">
              Na všem začneme pracovat ihned po připsání platby.<br>
              Dotazy? <a href="mailto:info@l9studios.ai" style="color:#4DA6FF;text-decoration:none;">info@l9studios.ai</a>
            </p>
            <p style="margin:0;font-size:14px;color:#AAAAAA;line-height:1.7;font-family:Helvetica,Arial,sans-serif;">
              S pozdravem,<br>
              <strong style="color:#FFFFFF;">Lukáš — L9 AI Studios</strong>
            </p>
          </td>
        </tr>

        <tr><td style="height:32px;border-top:1px solid #1A1A1A;margin-top:32px;"></td></tr>

        <!-- ── FOOTER ── -->
        <tr>
          <td align="center" style="padding-top:20px;">
            <p style="margin:0;font-size:11px;color:#333333;font-family:Helvetica,Arial,sans-serif;">
              © ${year} L9 AI Studios &nbsp;·&nbsp; Praha &nbsp;·&nbsp; <a href="mailto:info@l9studios.ai" style="color:#333333;text-decoration:none;">info@l9studios.ai</a>
            </p>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

/* ─── route handler ─────────────────────────────────────────────────────── */

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      business, name, email, phone, instagram,
      plan, billing,
    } = body as {
      business: string; name: string; email: string;
      phone: string; instagram: string;
      plan: 'basic' | 'pro'; billing: 'yearly' | 'monthly';
    };

    // Plan config
    const planConfig = {
      basic: { name: 'Základní plán', setupPrice: 4290, setupLabel: '4 290 Kč / 169 €' },
      pro:   { name: 'Pro plán',      setupPrice: 5790, setupLabel: '5 790 Kč / 229 €' },
    }[plan] ?? { name: 'Základní plán', setupPrice: 4290, setupLabel: '4 290 Kč / 169 €' };

    const monthlyFee = billing === 'yearly' ? 690 : 890;
    const monthlyTotal = billing === 'yearly' ? 8280 : 890;
    const total = planConfig.setupPrice + monthlyTotal;
    const invoiceNum = invoiceNumber();

    // ── A) Generate PDF ──
    const pdfBuffer = await generateInvoicePDF({
      invoiceNum,
      businessName: business,
      clientName: name,
      email,
      planName: planConfig.name,
      setupPrice: planConfig.setupPrice,
      setupLabel: planConfig.setupLabel,
      billing,
      total,
    });
    const pdfBase64 = pdfBuffer.toString('base64');

    // ── B+C) Send emails via Resend (non-fatal) ──
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resend = new Resend(resendKey);

      const sharedAttachment = [{
        filename: `faktura-${invoiceNum}.pdf`,
        content: pdfBase64,
      }];

      // Client email
      try {
        await resend.emails.send({
          from: 'L9 AI Studios <noreply@l9studios.ai>',
          to: email,
          subject: `Vaše objednávka — L9 AI Studios ✅`,
          html: clientEmailHtml({
            name,
            businessName: business,
            planName: planConfig.name,
            billing,
            setupLabel: planConfig.setupLabel,
            monthlyFee,
            total,
            invoiceNum,
            email,
          }),
          attachments: sharedAttachment,
        });
      } catch (emailErr) {
        console.error('Client email error (non-fatal):', emailErr);
      }

      // Owner notification
      try {
        await resend.emails.send({
          from: 'L9 AI Studios <noreply@l9studios.ai>',
          to: 'info@L9studios.ai',
          subject: `🔔 Nová objednávka: ${planConfig.name} — ${business}`,
          html: `
            <h2>Nová objednávka</h2>
            <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
              ${[
                ['Datum', new Date().toLocaleString('cs-CZ')],
                ['Plán', planConfig.name],
                ['Fakturace', billing === 'yearly' ? 'Ročně' : 'Měsíčně'],
                ['Jméno podniku', business],
                ['Jméno', name],
                ['Email', email],
                ['Telefon', phone],
                ['Instagram', instagram ? `@${instagram}` : '—'],
                ['Celkem', `${total.toLocaleString('cs-CZ')} Kč`],
                ['Číslo faktury', invoiceNum],
              ].map(([k, v]) => `
                <tr>
                  <td style="padding:6px 16px 6px 0;color:#666;font-weight:600;">${k}</td>
                  <td style="padding:6px 0;color:#111;">${v}</td>
                </tr>`).join('')}
            </table>`,
          attachments: sharedAttachment,
        });
      } catch (emailErr) {
        console.error('Owner email error (non-fatal):', emailErr);
      }
    }

    // ── D) Google Sheets ──
    await saveToSheets([
      new Date().toLocaleString('cs-CZ'),
      planConfig.name,
      billing === 'yearly' ? 'Ročně' : 'Měsíčně',
      business, name, email, phone,
      instagram ? `@${instagram}` : '',
      `${total} Kč`,
      'Čeká na platbu',
    ]);

    return NextResponse.json({ ok: true, invoiceNum, email });

  } catch (err) {
    console.error('Checkout error:', err);
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
