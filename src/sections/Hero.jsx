import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo, statistics, aboutData } from '../data/portfolioData';

// Build terminal lines dynamically from portfolioData
const terminalFileName = `${personalInfo.fullName.toLowerCase().replace(/\s+/g, '_')}.js`;
const statsLine = statistics.map(s => `${s.value}${s.suffix} ${s.label.toLowerCase()}`).join(' · ');
const stackItems = aboutData.currentFocus.slice(0, 4).map(s => `"${s}"`).join(', ');

const LINES = [
  { delay: 0,    content: [{ t: 'comment', v: `// ${terminalFileName} — ${personalInfo.role}` }] },
  { delay: 0.3,  content: [] },
  { delay: 0.5,  content: [{ t: 'key', v: 'const' }, { t: 'white', v: ' developer' }, { t: 'white', v: ' = {' }] },
  { delay: 0.8,  content: [{ t: 'white', v: '  name:     ' }, { t: 'string', v: `"${personalInfo.fullName}"` }] },
  { delay: 1.1,  content: [{ t: 'white', v: '  role:     ' }, { t: 'string', v: `"${personalInfo.role}"` }] },
  { delay: 1.4,  content: [{ t: 'white', v: '  location: ' }, { t: 'string', v: `"${personalInfo.location}"` }] },
  { delay: 1.7,  content: [{ t: 'white', v: '  stack:    ' }, { t: 'value', v: `[${stackItems}]` }] },
  { delay: 2.0,  content: [{ t: 'white', v: '  goal:     ' }, { t: 'string', v: '"Build things people love"' }] },
  { delay: 2.3,  content: [{ t: 'white', v: '  open:     ' }, { t: 'green', v: 'true' }, { t: 'white', v: '  ' }, { t: 'comment', v: '// open to opportunities' }] },
  { delay: 2.6,  content: [{ t: 'white', v: '};' }] },
  { delay: 2.9,  content: [] },
  { delay: 3.1,  content: [{ t: 'comment', v: `// ${statsLine}` }] },
];

function TerminalLine({ tokens, visible }) {
  if (!visible) return null;
  if (tokens.length === 0) return <div style={{ height: '1.4rem' }} />;
  return (
    <div>
      {tokens.map((tok, i) => (
        <span key={i} className={`t-${tok.t}`}>{tok.v}</span>
      ))}
    </div>
  );
}

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const timers = LINES.map((line, i) =>
      setTimeout(() => setVisibleLines(v => Math.max(v, i + 1)), line.delay * 1000)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <div style={{ maxWidth: '72rem', margin: '0 auto', width: '100%' }}>

        {/* Top row: available badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2.5rem' }}
        >
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#3FB950', display: 'inline-block', boxShadow: '0 0 8px #3FB95088' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#3FB950', letterSpacing: '0.05em' }}>Available for opportunities</span>
        </motion.div>

        {/* Two-column layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'center' }}>

          {/* Left: headline + CTAs */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              style={{ fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.25rem', letterSpacing: '-0.02em' }}
            >
              Hi, I'm{' '}
              <span style={{ color: '#00D9FF' }}>{personalInfo.name}</span>
              <br />
              <span style={{ color: '#8B949E', fontWeight: 500, fontSize: '0.65em' }}>{personalInfo.heroTagline}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              style={{ color: '#8B949E', fontSize: '1rem', lineHeight: 1.75, maxWidth: '480px', marginBottom: '2rem' }}
            >
              {personalInfo.shortBio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2.5rem' }}
            >
              <a href={personalInfo.resumeUrl} download className="btn-primary">
                <FaDownload size={13} /> Download resume
              </a>
              <button onClick={() => scrollTo('contact')} className="btn-outline">
                <FaEnvelope size={13} /> Contact me
              </button>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}
            >
              <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer"
                style={{ color: '#8B949E', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#E6EDF3'}
                onMouseLeave={e => e.currentTarget.style.color = '#8B949E'}
              >
                <FaGithub size={20} />
              </a>
              <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer"
                style={{ color: '#8B949E', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#E6EDF3'}
                onMouseLeave={e => e.currentTarget.style.color = '#8B949E'}
              >
                <FaLinkedin size={20} />
              </a>
              <span style={{ width: 1, height: 16, background: 'rgba(240,246,252,0.1)' }} />
              <a href={`mailto:${personalInfo.email}`} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#484F58', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#8B949E'}
                onMouseLeave={e => e.currentTarget.style.color = '#484F58'}
              >
                {personalInfo.email}
              </a>
            </motion.div>
          </div>

          {/* Right: terminal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="terminal">
              <div className="terminal-bar">
                <div className="terminal-dot" style={{ background: '#FF5F57' }} />
                <div className="terminal-dot" style={{ background: '#FFBD2E' }} />
                <div className="terminal-dot" style={{ background: '#28CA41' }} />
                <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#484F58' }}>{terminalFileName}</span>
              </div>
              <div className="terminal-body">
                {LINES.map((line, i) => (
                  <TerminalLine key={i} tokens={line.content} visible={i < visibleLines} />
                ))}
                {visibleLines >= LINES.length && <span className="cursor" />}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="hero-stats-grid"
        >
          {statistics.map((stat) => (
            <div key={stat.label} style={{ background: '#161B22', padding: '1.25rem', textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.75rem', fontWeight: 700, color: '#00D9FF' }}>
                {stat.value}{stat.suffix}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#8B949E', marginTop: '4px' }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
