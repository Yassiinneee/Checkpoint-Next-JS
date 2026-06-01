// pages/security.tsx
// Demonstrates: getServerSideProps (SSR on every request)
import type { GetServerSideProps, NextPage } from 'next';
import Layout from '@/components/Layout';
import ScrollReveal from '@/components/ScrollReveal';
import { cyberPanels, certs, type CyberPanel, type Cert } from '@/lib/data';
import styles from '@/styles/Security.module.css';

interface SecurityProps {
  panels: CyberPanel[];
  certs: Cert[];
  renderedAt: string;
}

const Security: NextPage<SecurityProps> = ({ panels, certs: certData, renderedAt }) => {
  const certBadgeClass: Record<string, string> = {
    cisco:    styles.certBadgeCisco,
    security: styles.certBadgeSecurity,
    aws:      styles.certBadgeAws,
  };

  return (
    <Layout
      title="Cybersecurity — Yassine KLT"
      description="Cisco-certified cybersecurity expertise: network security, threat response, application security."
    >
      <section className={`section sectionAlt`} style={{ paddingTop: '8rem' }}>
        <ScrollReveal>
          <div className="sectionHeader">
            <span className="sectionNum">02.</span>
            <h1 className="sectionTitle">Cybersecurity Expertise</h1>
            <div className="sectionLine" />
          </div>
        </ScrollReveal>

        {/* Cyber panels */}
        <ScrollReveal delay={100}>
          <div className={styles.cyberGrid}>
            {panels.map((panel) => (
              <div key={panel.title} className={styles.panel}>
                <h3 className={styles.panelTitle}>
                  <span className={styles.dot} /> {panel.title}
                </h3>
                <ul className={styles.list}>
                  {panel.items.map((item) => (
                    <li key={item} className={styles.listItem}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Certifications */}
        <ScrollReveal delay={200}>
          <div className="sectionHeader" style={{ marginTop: '5rem' }}>
            <span className="sectionNum">04.</span>
            <h2 className="sectionTitle">Certifications</h2>
            <div className="sectionLine" />
          </div>

          <div className={styles.certsGrid}>
            {certData.map((cert) => (
              <div key={cert.name} className={styles.certCard}>
                <div className={`${styles.certBadge} ${certBadgeClass[cert.variant]}`}>
                  {cert.icon}
                </div>
                <div className={styles.certName}>{cert.name}</div>
                <div className={styles.certIssuer}>{cert.issuer}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* SSR timestamp — demonstrates getServerSideProps */}
        <p style={{
          fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'var(--muted)',
          marginTop: '3rem', position: 'relative', zIndex: 1,
        }}>
          // Server-side rendered at request time: {renderedAt}
        </p>
      </section>
    </Layout>
  );
};

// ── getServerSideProps — SSR ────────────────────────
// This page is re-rendered on every request (useful for dynamic cert data,
// real-time Credly API fetch, etc.)
export const getServerSideProps: GetServerSideProps<SecurityProps> = async () => {
  return {
    props: {
      panels: cyberPanels,
      certs,
      renderedAt: new Date().toISOString(),
    },
  };
};

export default Security;
