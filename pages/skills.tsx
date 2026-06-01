// pages/skills.tsx
// Demonstrates: getStaticProps, CSS Modules, IntersectionObserver for bars
import type { GetStaticProps, NextPage } from 'next';
import { useEffect, useRef } from 'react';
import Layout from '@/components/Layout';
import ScrollReveal from '@/components/ScrollReveal';
import { skills, skillBars, type Skill, type SkillBar } from '@/lib/data';
import styles from '@/styles/Skills.module.css';

interface SkillsProps {
  skills: Skill[];
  skillBars: SkillBar[];
}

const tagClass: Record<string, string> = {
  cyan:   'tagCyan',
  green:  'tagGreen',
  purple: 'tagPurple',
};

const Skills: NextPage<SkillsProps> = ({ skills: skillData, skillBars: barData }) => {
  /* Animate bars when they enter viewport */
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = barsRef.current;
    if (!container) return;
    const fills = container.querySelectorAll<HTMLElement>('[data-width]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el    = entry.target as HTMLElement;
            const width = el.dataset.width || '0';
            el.style.width = `${width}%`;
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );
    fills.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <Layout
      title="Skills — Yassine KLT"
      description="Technical skills in Next.js, React, Angular, Node.js, Network Engineering, and Cybersecurity."
    >
      <section className="section" style={{ paddingTop: '8rem' }}>
        <ScrollReveal>
          <div className="sectionHeader">
            <span className="sectionNum">01.</span>
            <h1 className="sectionTitle">Technical Skills</h1>
            <div className="sectionLine" />
          </div>
        </ScrollReveal>

        {/* ── Skill cards ── */}
        <ScrollReveal delay={100}>
          <div className={styles.grid}>
            {skillData.map((skill) => (
              <div key={skill.name} className={styles.card}>
                <div className={styles.icon}>{skill.icon}</div>
                <div className={styles.name}>{skill.name}</div>
                <p className={styles.desc}>{skill.desc}</p>
                <div className={styles.tags}>
                  {skill.tags.map((t) => (
                    <span key={t.label} className={`tag ${tagClass[t.color]}`}>
                      {t.label}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* ── Proficiency bars ── */}
        <div ref={barsRef} className={styles.barsGrid}>
          {barData.map((bar) => (
            <div key={bar.name} className={styles.barGroup}>
              <div className={styles.barTop}>
                <span className={styles.barName}>{bar.name}</span>
                <span className={styles.barPct}>{bar.pct}%</span>
              </div>
              <div className={styles.barTrack}>
                <div
                  className={styles.barFill}
                  data-width={bar.pct}
                  style={{ width: 0 }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

// ── getStaticProps ──────────────────────────────────
export const getStaticProps: GetStaticProps<SkillsProps> = async () => {
  return {
    props: { skills, skillBars },
  };
};

export default Skills;
