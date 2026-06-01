// pages/projects.tsx
// Demonstrates: getStaticProps, client-side filter, dynamic routing preparation
import type { GetStaticProps, NextPage } from 'next';
import { useState } from 'react';
import Layout from '@/components/Layout';
import ScrollReveal from '@/components/ScrollReveal';
import { projects, type Project } from '@/lib/data';
import styles from '@/styles/Projects.module.css';

interface ProjectsProps {
  projects: Project[];
}

const FILTERS = ['all', 'nextjs', 'react', 'angular', 'security'] as const;
type Filter = typeof FILTERS[number];

const Projects: NextPage<ProjectsProps> = ({ projects: projectData }) => {
  const [active, setActive] = useState<Filter>('all');

  const filtered = active === 'all'
    ? projectData
    : projectData.filter(p => p.category.includes(active));

  return (
    <Layout
      title="Projects — Yassine KLT"
      description="Featured projects in Next.js, React, Angular, and Cybersecurity."
    >
      <section className="section" style={{ paddingTop: '8rem' }}>
        <ScrollReveal>
          <div className="sectionHeader">
            <span className="sectionNum">03.</span>
            <h1 className="sectionTitle">Featured Projects</h1>
            <div className="sectionLine" />
          </div>
        </ScrollReveal>

        {/* Filter buttons */}
        <div className={styles.filterBar}>
          {FILTERS.map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${active === f ? styles.filterActive : ''}`}
              onClick={() => setActive(f)}
            >
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className={styles.grid}>
          {filtered.map((p) => (
            <div key={p.name} className={styles.card}>
              <div className={styles.type}>{p.type}</div>
              <div className={styles.name}>{p.name}</div>
              <p className={styles.desc}>{p.desc}</p>
              <div className={styles.techRow}>
                {p.tags.map(t => (
                  <span key={t} className="tag tagCyan">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p style={{ fontFamily: 'var(--mono)', color: 'var(--muted)', marginTop: '2rem' }}>
            // No projects found for this filter.
          </p>
        )}
      </section>
    </Layout>
  );
};

// ── getStaticProps ──────────────────────────────────
export const getStaticProps: GetStaticProps<ProjectsProps> = async () => {
  return {
    props: { projects },
  };
};

export default Projects;
