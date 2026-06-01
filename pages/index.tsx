// pages/index.tsx
// Demonstrates: getStaticProps (SSG), Next/Image, typed hero, sphere canvas
import type { GetStaticProps, NextPage } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Layout from '@/components/Layout';
import { meta, stats, typedTitles } from '@/lib/data';
import styles from '@/styles/Home.module.css';

interface HomeProps {
  stats: typeof stats;
  builtAt: string;
}

const Home: NextPage<HomeProps> = ({ stats: statData, builtAt }) => {
  /* ── Typed title ──────────────────────────────────── */
  const [displayed, setDisplayed] = useState('');
  const [titleIdx, setTitleIdx]   = useState(0);
  const [charIdx, setCharIdx]     = useState(0);
  const [deleting, setDeleting]   = useState(false);

  useEffect(() => {
    const current = typedTitles[titleIdx];
    const speed   = deleting ? 45 : 90;
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplayed(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1800);
        } else {
          setCharIdx(c => c + 1);
        }
      } else {
        setDisplayed(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setTitleIdx(i => (i + 1) % typedTitles.length);
          setCharIdx(0);
        } else {
          setCharIdx(c => c - 1);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [displayed, titleIdx, charIdx, deleting]);

  /* ── Particle canvas (background stars) ──────────── */
  const particleRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = particleRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let W = canvas.width  = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    interface Star { x: number; y: number; r: number; a: number; da: number; }
    const stars: Star[] = Array.from({ length: 180 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.4 + 0.2, a: Math.random(), da: (Math.random() - 0.5) * 0.004,
    }));
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      stars.forEach(s => {
        s.a += s.da;
        if (s.a < 0) s.da = Math.abs(s.da);
        if (s.a > 1) s.da = -Math.abs(s.da);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(160,210,255,${s.a * 0.5})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    window.addEventListener('resize', onResize);
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);

  /* ── Sphere canvas ────────────────────────────────── */
  const sphereRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = sphereRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const NODES = 90;
    const RFRAC = 0.36;
    let W: number, H: number, R: number, angle = 0;
    interface Node { phi: number; theta: number; }
    let nodes: Node[] = [];
    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      W = canvas.width = rect.width; H = canvas.height = rect.height;
      R = Math.min(W, H) * RFRAC;
    };
    const genNodes = () => {
      nodes = Array.from({ length: NODES }, (_, i) => ({
        phi:   Math.acos(1 - 2 * (i + 0.5) / NODES),
        theta: Math.PI * (1 + Math.sqrt(5)) * i,
      }));
    };
    const project = (phi: number, theta: number, rot: number) => {
      const x3 = R * Math.sin(phi) * Math.cos(theta + rot);
      const y3 = R * Math.cos(phi);
      const z3 = R * Math.sin(phi) * Math.sin(theta + rot);
      const scale = (R + z3 * 0.3) / (R * 1.3);
      return { x: W / 2 + x3 * scale, y: H / 2 - y3 * scale, z: z3 };
    };
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      angle += 0.003;
      const pts = nodes.map(n => project(n.phi, n.theta, angle));
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const max  = R * 0.55;
          if (dist < max) {
            const da = (pts[i].z + R) / (2 * R), db = (pts[j].z + R) / (2 * R);
            const alpha = (1 - dist / max) * 0.6 * (da + db) / 2;
            const bright = Math.floor(100 + da * 155);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${bright},${Math.floor(bright * 1.3)},255,${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }
      pts.forEach((p) => {
        const depth = (p.z + R) / (2 * R);
        const bright = Math.floor(100 + depth * 155);
        const size   = 1.5 + depth * 2;
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size * 3);
        grd.addColorStop(0, `rgba(${bright},${Math.floor(bright * 1.3)},255,${depth * 0.7})`);
        grd.addColorStop(1, 'rgba(0,100,255,0)');
        ctx.beginPath(); ctx.arc(p.x, p.y, size * 3, 0, Math.PI * 2);
        ctx.fillStyle = grd; ctx.fill();
        ctx.beginPath(); ctx.arc(p.x, p.y, size * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${bright},${Math.floor(bright * 1.4)},255,${depth * 0.9})`; ctx.fill();
      });
      const pg = ctx.createRadialGradient(W / 2, H * 0.78, 0, W / 2, H * 0.78, R * 0.7);
      pg.addColorStop(0, 'rgba(0,150,255,0.25)'); pg.addColorStop(0.5, 'rgba(0,100,255,0.08)'); pg.addColorStop(1, 'rgba(0,50,200,0)');
      ctx.beginPath(); ctx.ellipse(W / 2, H * 0.78, R * 0.7, R * 0.12, 0, 0, Math.PI * 2);
      ctx.fillStyle = pg; ctx.fill();
      raf = requestAnimationFrame(draw);
    };
    const onResize2 = () => { resize(); genNodes(); };
    window.addEventListener('resize', onResize2);
    resize(); genNodes(); draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize2); };
  }, []);

  return (
    <Layout>
      {/* Background star canvas */}
      <canvas ref={particleRef} className={styles.particleCanvas} />

      {/* ── HERO ── */}
      <section className={styles.hero}>
        {/* LEFT */}
        <div className={styles.heroLeft}>
          <div className={styles.heroTag}>
            <span className={styles.tagDot} /> Available for new projects
          </div>

          <div className={styles.nameRow}>
            <div className={styles.nameText}>
              <span className={styles.firstName}>Yassine</span>
              <span className={styles.lastName}>Klt</span>
            </div>
            <div className={styles.avatarWrap}>
              <Image
                src="/yassine.jpg"
                alt="Yassine KLT"
                width={130}
                height={130}
                className={styles.avatar}
                priority
              />
              <div className={styles.avatarRing} />
            </div>
          </div>

          <div className={styles.typedLine}>
            {displayed}<span className="cursorBlink" />
          </div>

          <p className={styles.heroDesc}>
            Software &amp; Network Engineering expert designing scalable systems,
            secure architectures, and high-performance networks. I bridge
            cybersecurity, web development and innovative tech to solve real-world problems.
          </p>

          <div className={styles.heroCta}>
            <Link href="/projects" className="btnPrimary">View Projects →</Link>
            <Link href="/contact"  className="btnGhost">✉ Get In Touch</Link>
          </div>

          <div className={styles.aiHint}>
            ✲ Try the AI assistant at the bottom-right — ask anything about me.
          </div>
        </div>

        {/* RIGHT — Sphere */}
        <div className={styles.heroRight}>
          <div className={styles.sphereCard}>
            <div className={`${styles.terminal} ${styles.terminalTop}`}>
              <span className={styles.termPrompt}>$</span> uptime<br />
              <span className={styles.termValue}>99.99% secured</span>
            </div>
            <canvas ref={sphereRef} className={styles.sphereCanvas} />
            <div className={`${styles.terminal} ${styles.terminalBottom}`}>
              <span className={styles.termPath}>~/networks</span><br />
              <span className={styles.termValue}>scaling globally</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      {/* Built at build time via getStaticProps */}
      <div className={styles.statsBar}>
        {statData.map((s) => (
          <div key={s.label} className={styles.statItem}>
            <div className={styles.statNum}>{s.num}</div>
            <div className={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* SSG timestamp (demonstrates getStaticProps) */}
      <p style={{
        fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'var(--muted)',
        textAlign: 'center', padding: '1rem', position: 'relative', zIndex: 1,
      }}>
        // Page statically generated at build time: {builtAt}
      </p>
    </Layout>
  );
};

// ── getStaticProps — SSG ────────────────────────────
export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  // In a real app you could fetch GitHub stats, blog posts, etc. here
  return {
    props: {
      stats,
      builtAt: new Date().toISOString(),
    },
    revalidate: 3600, // ISR: regenerate every hour
  };
};

export default Home;
