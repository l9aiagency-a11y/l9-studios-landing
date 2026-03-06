import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { google } from 'googleapis';

export const runtime = 'nodejs';

/* ─── rate limiting (in-memory) ──────────────────────────────────────────── */

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(email: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(email);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(email, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return false;
  }
  entry.count++;
  return entry.count > 3;
}

/* ─── sanitize ───────────────────────────────────────────────────────────── */

function sanitize(str: string): string {
  return str.trim().replace(/<[^>]*>/g, '');
}

/* ─── CET datetime ───────────────────────────────────────────────────────── */

function cetDateTime(): string {
  return new Date().toLocaleString('cs-CZ', {
    timeZone: 'Europe/Prague',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/* ─── Google Sheets ──────────────────────────────────────────────────────── */

async function ensureSheetExists(
  sheets: ReturnType<typeof google.sheets>,
  spreadsheetId: string,
  sheetName: string,
): Promise<void> {
  const res = await sheets.spreadsheets.get({ spreadsheetId });
  const exists = res.data.sheets?.some(
    (s) => s.properties?.title === sheetName,
  );
  if (!exists) {
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [
          {
            addSheet: {
              properties: { title: sheetName },
            },
          },
        ],
      },
    });
    // Add header row
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${sheetName}!A1:F1`,
      valueInputOption: 'RAW',
      requestBody: {
        values: [['Datum', 'Jméno', 'Email', 'Web', 'Zpráva', 'Status']],
      },
    });
  }
}

async function saveToSheets(row: string[]): Promise<void> {
  const key = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!key || !sheetId) return;

  try {
    const credentials = JSON.parse(key);
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    const sheets = google.sheets({ version: 'v4', auth });

    const sheetName = 'Poptávky';
    await ensureSheetExists(sheets, sheetId, sheetName);

    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: `${sheetName}!A:F`,
      valueInputOption: 'USER_ENTERED',
      requestBody: { values: [row] },
    });
  } catch (err) {
    console.error('Sheets error (non-fatal):', err);
  }
}

/* ─── client confirmation email HTML ─────────────────────────────────────── */

function clientEmailHtml(name: string): string {
  const year = new Date().getFullYear();

  return `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Děkujeme za váš zájem — L9 AI Studios</title>
</head>
<body style="margin:0;padding:0;background-color:#0A0A0F;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#0A0A0F;">
  <tr>
    <td align="center" style="padding:40px 16px;">

      <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;">

        <!-- Top bar -->
        <tr>
          <td style="height:4px;background:linear-gradient(90deg,#0077FF,#4DA6FF);border-radius:4px 4px 0 0;"></td>
        </tr>

        <!-- Card -->
        <tr>
          <td style="background-color:#111118;border-radius:0 0 16px 16px;padding:40px 32px 32px;">

            <!-- Logo -->
            <p style="margin:0 0 32px;font-family:'Courier New',monospace;font-size:12px;font-weight:700;letter-spacing:0.15em;color:#0077FF;">L9 AI STUDIOS</p>

            <!-- Divider -->
            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:28px;">
              <tr><td style="height:1px;background-color:#222230;"></td></tr>
            </table>

            <!-- Greeting -->
            <p style="margin:0 0 20px;font-size:16px;color:#E8E8ED;line-height:1.7;font-family:system-ui,sans-serif;">
              Dobrý den, <strong>${name}</strong>,
            </p>
            <p style="margin:0 0 28px;font-size:15px;color:#8A8A9A;line-height:1.7;font-family:system-ui,sans-serif;">
              děkujeme za Váš zájem o spolupráci s L9 AI Studios. Vaši poptávku jsme přijali a budeme se Vám věnovat co nejdříve.
            </p>

            <!-- Steps heading -->
            <p style="margin:0 0 20px;font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#0077FF;font-family:system-ui,sans-serif;">CO SE BUDE DÍT DÁL</p>

            <!-- Steps -->
            ${[
              'Do 24 hodin se Vám ozveme s odpovědí na Vaši zprávu.',
              'Domluvíme si krátkou nezávaznou konzultaci (online nebo telefonicky).',
              'Na základě Vašich potřeb navrhneme konkrétní řešení a cenovou nabídku.',
            ].map((step, i) => `
            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:14px;">
              <tr>
                <td width="32" valign="top">
                  <table cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td style="width:24px;height:24px;background-color:#0D1A2E;border:1px solid #1a3a5c;border-radius:50%;text-align:center;vertical-align:middle;font-size:11px;font-weight:700;color:#4DA6FF;font-family:system-ui,sans-serif;">${i + 1}</td>
                    </tr>
                  </table>
                </td>
                <td style="font-size:14px;color:#8A8A9A;line-height:1.6;padding-top:3px;font-family:system-ui,sans-serif;">${step}</td>
              </tr>
            </table>`).join('')}

            <!-- Contact info -->
            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 24px;">
              <tr><td style="height:1px;background-color:#222230;"></td></tr>
            </table>
            <p style="margin:0 0 12px;font-size:14px;color:#8A8A9A;line-height:1.7;font-family:system-ui,sans-serif;">
              Pokud nechcete čekat, klidně nám napište rovnou:
            </p>
            <p style="margin:0 0 4px;font-size:14px;color:#E8E8ED;line-height:1.8;font-family:system-ui,sans-serif;">
              📧 <a href="mailto:info@l9studios.ai" style="color:#4DA6FF;text-decoration:none;">info@l9studios.ai</a>
            </p>
            <p style="margin:0 0 4px;font-size:14px;color:#E8E8ED;line-height:1.8;font-family:system-ui,sans-serif;">
              💬 WhatsApp: +420 777 636 956
            </p>
            <p style="margin:0 0 0;font-size:14px;color:#E8E8ED;line-height:1.8;font-family:system-ui,sans-serif;">
              🌐 <a href="https://l9studios.ai" style="color:#4DA6FF;text-decoration:none;">l9studios.ai</a>
            </p>

            <!-- Sign off -->
            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 0;">
              <tr><td style="height:1px;background-color:#222230;"></td></tr>
            </table>
            <p style="margin:20px 0 0;font-size:14px;color:#8A8A9A;line-height:1.7;font-family:system-ui,sans-serif;">
              Těšíme se na spolupráci!
            </p>
            <p style="margin:8px 0 0;font-size:14px;color:#8A8A9A;line-height:1.7;font-family:system-ui,sans-serif;">
              S pozdravem,<br>
              <strong style="color:#E8E8ED;">Lukáš Rataj</strong><br>
              <span style="color:#555560;">L9 AI Studios</span>
            </p>

          </td>
        </tr>

        <!-- Bottom bar -->
        <tr>
          <td style="height:3px;background:linear-gradient(90deg,#0077FF,#4DA6FF);border-radius:0 0 4px 4px;margin-top:2px;"></td>
        </tr>

        <!-- Footer -->
        <tr>
          <td align="center" style="padding-top:24px;">
            <p style="margin:0;font-size:11px;color:#333340;font-family:system-ui,sans-serif;">
              Praha, Česká republika &nbsp;·&nbsp; <a href="https://l9studios.ai" style="color:#333340;text-decoration:none;">l9studios.ai</a>
            </p>
            <p style="margin:6px 0 0;font-size:10px;color:#222230;font-family:system-ui,sans-serif;">
              © ${year} L9 AI Studios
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

/* ─── owner notification email HTML ──────────────────────────────────────── */

function ownerEmailHtml(data: {
  name: string;
  email: string;
  currentWeb: string;
  annoyance: string;
  datetime: string;
}): string {
  return `<!DOCTYPE html>
<html lang="cs">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;font-family:system-ui,sans-serif;background:#f5f5f5;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f5f5f5;">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table width="560" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:12px;border:1px solid #e5e7eb;">
        <tr>
          <td style="padding:28px 32px;">
            <h2 style="margin:0 0 20px;font-size:18px;color:#111;">Nová poptávka z webu</h2>
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              ${[
                ['Jméno', data.name],
                ['Email', `<a href="mailto:${data.email}" style="color:#0077FF;">${data.email}</a>`],
                ['Aktuální web', data.currentWeb || 'neuvedeno'],
                ['Zpráva', data.annoyance],
                ['Čas', data.datetime],
              ].map(([k, v]) => `
              <tr>
                <td style="padding:8px 16px 8px 0;color:#666;font-weight:600;font-size:13px;vertical-align:top;white-space:nowrap;">${k}</td>
                <td style="padding:8px 0;color:#111;font-size:13px;">${v}</td>
              </tr>`).join('')}
            </table>
            <p style="margin:20px 0 0;font-size:13px;">
              <a href="mailto:${data.email}?subject=Re: Poptávka z webu L9 AI Studios" style="color:#0077FF;text-decoration:none;font-weight:600;">↩ Odpovědět klientovi</a>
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

/* ─── route handler ──────────────────────────────────────────────────────── */

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Sanitize
    const name = sanitize(body.name || '');
    const email = sanitize(body.email || '');
    const currentWeb = sanitize(body.currentWeb || '');
    const annoyance = sanitize(body.annoyance || '');

    // Validate
    if (!name || !email || !annoyance) {
      return NextResponse.json(
        { success: false, message: 'Vyplňte prosím všechna povinná pole.' },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Zadejte prosím platnou e-mailovou adresu.' },
        { status: 400 },
      );
    }

    // Rate limit
    if (isRateLimited(email)) {
      return NextResponse.json(
        { success: false, message: 'Příliš mnoho požadavků. Zkuste to prosím za chvíli.' },
        { status: 429 },
      );
    }

    const datetime = cetDateTime();
    const resendKey = process.env.RESEND_API_KEY;

    // A) Client confirmation email
    if (resendKey) {
      const resend = new Resend(resendKey);

      try {
        await resend.emails.send({
          from: 'L9 AI Studios <noreply@l9studios.ai>',
          to: email,
          subject: 'Děkujeme za váš zájem — L9 AI Studios',
          html: clientEmailHtml(name),
        });
      } catch (err) {
        console.error('Client email error (non-fatal):', err);
      }

      // B) Owner notification email
      try {
        await resend.emails.send({
          from: 'L9 AI Studios <noreply@l9studios.ai>',
          to: 'info@l9studios.ai',
          subject: `Nová poptávka z webu — ${name}`,
          html: ownerEmailHtml({ name, email, currentWeb, annoyance, datetime }),
        });
      } catch (err) {
        console.error('Owner email error (non-fatal):', err);
      }
    }

    // C) Google Sheets
    await saveToSheets([datetime, name, email, currentWeb || '', annoyance, 'Nová']);

    return NextResponse.json({
      success: true,
      message: 'Děkujeme za Vaši zprávu!',
    });
  } catch (err) {
    console.error('Contact form error:', err);
    return NextResponse.json(
      { success: false, message: 'Něco se pokazilo. Zkuste to prosím znovu.' },
      { status: 500 },
    );
  }
}
