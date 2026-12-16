import { site } from '@/shared/config/site';

/** The 1200x630 picture shown when a link is shared. Inline styles only: it renders through next/og. */
export function OgCard({ title, text, label }: { title: string; text: string; label?: string }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: '#ffffff',
        color: '#0f1115',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, fontWeight: 600 }}>
        <div style={{ width: 48, height: 48, borderRadius: 12, background: '#0f1115', display: 'flex' }} />
        {site.name}
        {label && <span style={{ marginLeft: 16, color: '#5c6370', fontWeight: 400 }}>{label}</span>}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{title}</div>
        <div style={{ fontSize: 34, lineHeight: 1.4, color: '#363b45', maxWidth: 1000 }}>{text}</div>
      </div>
      <div style={{ display: 'flex', height: 8, width: 160, borderRadius: 4, background: '#1a66d6' }} />
    </div>
  );
}
