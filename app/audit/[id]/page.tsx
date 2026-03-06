import { notFound } from 'next/navigation';
import { getAuditById } from '@/app/api/audit/kvStore';
import type { Metadata } from 'next';
import AuditPageClient from './AuditPageClient';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const audit = await getAuditById(id);
  if (!audit) return { title: 'Audit nenalezen | L9 Studios' };

  const hostname = (() => {
    try { return new URL(audit.url).hostname.replace(/^www\./, ''); }
    catch { return audit.url.replace(/^https?:\/\//, ''); }
  })();

  return {
    title: `Audit webu — ${hostname} | L9 Studios`,
    description: audit.audit.summary,
    openGraph: {
      title: `Audit webu — ${hostname} | L9 Studios`,
      description: audit.audit.summary,
    },
  };
}

export default async function AuditPage({ params }: Props) {
  const { id } = await params;
  const audit = await getAuditById(id);
  if (!audit) notFound();

  const hostname = (() => {
    try { return new URL(audit.url).hostname.replace(/^www\./, ''); }
    catch { return audit.url.replace(/^https?:\/\//, ''); }
  })();

  const icons: Record<string, string> = {
    design: '🎨', ux: '🧭', mobile: '📱', seo: '🔍',
    content: '✍️', cta: '🎯', speed: '⚡',
  };

  const auditData = {
    url: hostname,
    overall: audit.audit.overall,
    summary: audit.audit.summary,
    categories: audit.audit.categories.map((c) => ({
      ...c,
      icon: icons[c.key] || '📊',
    })),
  };

  return <AuditPageClient data={auditData} />;
}
