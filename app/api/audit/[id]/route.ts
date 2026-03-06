import { NextRequest, NextResponse } from 'next/server';
import { getAuditById } from '../kvStore';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const audit = await getAuditById(id);
  if (!audit) {
    return NextResponse.json({ error: true, message: 'Audit nenalezen.' }, { status: 404 });
  }

  return NextResponse.json(audit);
}
