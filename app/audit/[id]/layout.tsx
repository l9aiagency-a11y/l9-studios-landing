export default function AuditLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: '#FFFFFF', color: '#1a1a2e', minHeight: '100vh' }}>
      {children}
    </div>
  );
}
