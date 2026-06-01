// components/Footer.tsx
import styles from '@/styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} — Yassine KLT. Built with <span>precision</span>.</p>
      <p className={styles.stack}>Next.js · React · Angular · Cisco CyberOps</p>
    </footer>
  );
}
