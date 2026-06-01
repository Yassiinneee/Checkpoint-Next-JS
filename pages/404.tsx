// pages/404.tsx
import Link from 'next/link';
import Layout from '@/components/Layout';

export default function NotFound() {
  return (
    <Layout title="404 — Yassine KLT">
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        position: 'relative',
        zIndex: 1,
        padding: '2rem',
      }}>
        <p style={{ fontFamily: 'var(--mono)', color: 'var(--accent)', letterSpacing: '0.2em', marginBottom: '1rem' }}>
          ERROR_404
        </p>
        <h1 style={{ fontFamily: 'var(--display)', fontSize: 'clamp(4rem,12vw,10rem)', fontWeight: 800, lineHeight: 1,
          background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          404
        </h1>
        <p style={{ fontFamily: 'var(--mono)', color: 'var(--muted)', margin: '1rem 0 2rem', fontSize: '0.9rem' }}>
          // Page not found. Route does not exist in this network.
        </p>
        <Link href="/" className="btnPrimary">← Back to Home</Link>
      </div>
    </Layout>
  );
}
