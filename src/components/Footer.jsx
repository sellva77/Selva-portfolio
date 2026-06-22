import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';
import { personalInfo, footerLinks } from '../data/portfolioData';

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ borderTop: '1px solid rgba(240,246,252,0.07)', padding: '3rem 1.5rem', background: '#0D1117' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto' }}>
        <div className="footer-row" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '2rem', marginBottom: '2.5rem' }}>
          {/* Brand */}
          <button onClick={() => scrollTo('home')} style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 700, color: '#E6EDF3', cursor: 'pointer', background: 'none', border: 'none' }}>
            <span style={{ color: '#00D9FF' }}>&lt;</span>{personalInfo.name}<span style={{ color: '#00D9FF' }}> /&gt;</span>
          </button>

          {/* Nav links */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
            {footerLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                style={{ fontSize: '0.8rem', color: '#484F58', cursor: 'pointer', background: 'none', border: 'none', padding: '0.25rem 0.625rem', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#8B949E'}
                onMouseLeave={e => e.currentTarget.style.color = '#484F58'}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Socials */}
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {[
              { icon: FaGithub, href: personalInfo.social.github, label: 'GitHub' },
              { icon: FaLinkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
              { icon: FaEnvelope, href: personalInfo.social.email, label: 'Email' },
            ].map((item) => (
              <a key={item.label} href={item.href} target={item.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer" aria-label={item.label}
                style={{ width: 36, height: 36, borderRadius: 8, border: '1px solid rgba(240,246,252,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8B949E', textDecoration: 'none', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,217,255,0.3)'; e.currentTarget.style.color = '#00D9FF'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(240,246,252,0.08)'; e.currentTarget.style.color = '#8B949E'; }}
              >
                <item.icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(240,246,252,0.05)', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#484F58', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            © {new Date().getFullYear()} {personalInfo.fullName} · Built with <FaHeart size={10} style={{ color: '#F0883E' }} /> and React
          </p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#484F58', cursor: 'pointer', background: 'none', border: 'none', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#00D9FF'}
            onMouseLeave={e => e.currentTarget.style.color = '#484F58'}
          >
            ↑ back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
