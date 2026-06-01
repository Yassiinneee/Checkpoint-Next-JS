// components/Navbar.tsx
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import styles from '@/styles/Navbar.module.css';
import { meta } from '@/lib/data';

const navLinks = [
  { href: '/',          label: 'Home'     },
  { href: '/skills',    label: 'Skills'   },
  { href: '/security',  label: 'Security' },
  { href: '/projects',  label: 'Projects' },
  { href: '/contact',   label: 'Contact'  },
];

export default function Navbar() {
  const router   = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [router.pathname]);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}>
      <Link href="/" className={styles.logo}>
        <span>&gt;_</span> yassine.klt
      </Link>

      <button
        className={styles.toggle}
        onClick={() => setMenuOpen(o => !o)}
        aria-label="Toggle menu"
      >
        ☰
      </button>

      <ul className={`${styles.menu} ${menuOpen ? styles.menuOpen : ''}`}>
        {navLinks.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className={`${styles.link} ${router.pathname === href ? styles.linkActive : ''}`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
