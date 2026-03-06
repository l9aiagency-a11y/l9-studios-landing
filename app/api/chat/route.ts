import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000; // 1 hour

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function getIp(request: NextRequest): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    request.headers.get('x-real-ip') ??
    'unknown'
  );
}

function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, remaining: LIMIT - 1 };
  }

  if (entry.count >= LIMIT) {
    return { allowed: false, remaining: 0 };
  }

  entry.count++;
  return { allowed: true, remaining: LIMIT - entry.count };
}

const SYSTEM_PROMPT = `Jsi AI asistent pro fiktivní pražské holičství "Barber Studio Praha".
Odpovídáš zákazníkům na dotazy ohledně služeb, cen, rezervací a otevírací doby.

Informace o holičství:
- Název: Barber Studio Praha
- Adresa: Náměstí Míru 12, Praha 2
- Otevírací doba: Po–Pá 9:00–20:00, So 9:00–17:00, Ne zavřeno
- Telefon: +420 777 123 456

Ceník:
- Střih vlasů: 350 Kč (30 min)
- Střih + brada: 500 Kč (45 min)
- Holení břitvou: 400 Kč (30 min)
- Kompletní péče: 700 Kč (60 min)
- Dětský střih (do 12 let): 250 Kč

Rezervace: přes telefon nebo Instagram @barberstudiopraha

Odpovídej stručně, přátelsky a v češtině. Toto je DEMO pro ukázku AI asistenta od L9 AI Studios.`;

export async function POST(request: NextRequest) {
  const ip = getIp(request);
  const { allowed, remaining } = checkRateLimit(ip);

  if (!allowed) {
    return NextResponse.json(
      { error: 'Too many messages. Please try again in an hour.' },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const response = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 300,
      system: SYSTEM_PROMPT,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
    });

    const reply = response.content[0].type === 'text' ? response.content[0].text : '';

    return NextResponse.json({ reply }, {
      headers: { 'X-RateLimit-Remaining': String(remaining) },
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json({ error: 'Failed to get AI response' }, { status: 500 });
  }
}
