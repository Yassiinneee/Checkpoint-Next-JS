// pages/contact.tsx
// Demonstrates: getStaticProps, controlled form, client-side validation
import type { GetStaticProps, NextPage } from 'next';
import { useState } from 'react';
import Layout from '@/components/Layout';
import ScrollReveal from '@/components/ScrollReveal';
import { meta } from '@/lib/data';
import styles from '@/styles/Contact.module.css';

interface ContactProps {
  email: string;
  github: string;
  linkedin: string;
  location: string;
}

const Contact: NextPage<ContactProps> = ({ email, github, linkedin, location }) => {
  const [name,     setName]     = useState('');
  const [mail,     setMail]     = useState('');
  const [msg,      setMsg]      = useState('');
  const [errors,   setErrors]   = useState<Record<string, boolean>>({});
  const [feedback, setFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [sending,  setSending]  = useState(false);

  const validate = () => {
    const e: Record<string, boolean> = {};
    if (!name.trim()) e.name = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) e.mail = true;
    if (!msg.trim()) e.msg = true;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    setFeedback(null);
    if (!validate()) {
      setFeedback({ text: '// Please fill in all fields correctly.', type: 'error' });
      return;
    }
    setSending(true);
    // Simulate API call — replace with your email service / API route
    await new Promise(r => setTimeout(r, 1400));
    setSending(false);
    setFeedback({ text: "// Message sent! I'll get back to you soon.", type: 'success' });
    setName(''); setMail(''); setMsg('');
  };

  return (
    <Layout
      title="Contact — Yassine KLT"
      description="Get in touch with Yassine KLT for freelance, full-time, or consulting opportunities."
    >
      <section className="section" style={{ paddingTop: '8rem' }}>
        <ScrollReveal>
          <div className="sectionHeader">
            <span className="sectionNum">05.</span>
            <h1 className="sectionTitle">Get In Touch</h1>
            <div className="sectionLine" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className={styles.grid}>
            {/* Left — info */}
            <div>
              <h2 className={styles.infoTitle}>
                Let&apos;s build something <span>extraordinary.</span>
              </h2>
              <p className={styles.infoDesc}>
                Available for freelance projects, full-time positions, and consulting
                work in network engineering, software development, and cybersecurity architecture.
              </p>

              <div className={styles.links}>
                <a href={`mailto:${email}`} className={styles.link}>
                  <span className={styles.linkIcon}>@</span>
                  <span>{email}</span>
                </a>
                <a href={linkedin} target="_blank" rel="noreferrer" className={styles.link}>
                  <span className={styles.linkIcon}>in</span>
                  <span>{linkedin.replace('https://', '')}</span>
                </a>
                <a href={github} target="_blank" rel="noreferrer" className={styles.link}>
                  <span className={styles.linkIcon}>gh</span>
                  <span>{github.replace('https://', '')}</span>
                </a>
                <span className={styles.link}>
                  <span className={styles.linkIcon}>⊙</span>
                  <span>{location} — Remote Available</span>
                </span>
              </div>
            </div>

            {/* Right — form */}
            <div className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className={errors.name ? styles.inputError : ''}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={mail}
                  onChange={e => setMail(e.target.value)}
                  className={errors.mail ? styles.inputError : ''}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="msg">Message</label>
                <textarea
                  id="msg"
                  placeholder="Tell me about your project..."
                  value={msg}
                  onChange={e => setMsg(e.target.value)}
                  className={errors.msg ? styles.inputError : ''}
                />
              </div>

              <button
                className="btnPrimary"
                onClick={handleSubmit}
                disabled={sending}
                style={{ alignSelf: 'flex-start' }}
              >
                {sending ? 'Sending…' : 'Send Message →'}
              </button>

              {feedback && (
                <p className={`${styles.feedback} ${
                  feedback.type === 'success' ? styles.feedbackSuccess : styles.feedbackError
                }`}>
                  {feedback.text}
                </p>
              )}
            </div>
          </div>
        </ScrollReveal>
      </section>
    </Layout>
  );
};

// ── getStaticProps ──────────────────────────────────
export const getStaticProps: GetStaticProps<ContactProps> = async () => {
  return {
    props: {
      email:    meta.email,
      github:   meta.github,
      linkedin: meta.linkedin,
      location: meta.location,
    },
  };
};

export default Contact;
