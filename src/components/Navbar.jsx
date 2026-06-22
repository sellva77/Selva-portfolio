import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { navLinks, personalInfo } from '../data/portfolioData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = navLinks.map(link => document.getElementById(link.href));
      const scrollPos = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].href);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) { el.scrollIntoView({ behavior: 'smooth' }); setIsOpen(false); }
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        background: scrolled ? 'rgba(13,17,23,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(240,246,252,0.07)' : '1px solid transparent',
        transition: 'all 0.35s ease',
      }}
    >
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4rem' }}>
          {/* Logo */}
          <button
            onClick={() => scrollTo('home')}
            style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 700, color: '#E6EDF3', cursor: 'pointer', background: 'none', border: 'none', letterSpacing: '-0.01em' }}
          >
            <span style={{ color: '#00D9FF' }}>&lt;</span>
            {personalInfo.name}
            <span style={{ color: '#00D9FF' }}> /&gt;</span>
          </button>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }} className="hidden md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  style={{
                    position: 'relative',
                    padding: '0.4rem 0.875rem',
                    fontSize: '0.8rem',
                    fontWeight: isActive ? 600 : 400,
                    borderRadius: '6px',
                    transition: 'all 0.2s',
                    cursor: 'pointer',
                    border: 'none',
                    background: isActive ? 'rgba(0,217,255,0.08)' : 'transparent',
                    color: isActive ? '#00D9FF' : '#8B949E',
                    letterSpacing: '0.01em',
                  }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = '#E6EDF3'; }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = '#8B949E'; }}
                >
                  {link.name}
                  {isActive && (
                    <span style={{ position: 'absolute', bottom: 4, left: '50%', transform: 'translateX(-50%)', width: 3, height: 3, borderRadius: '50%', background: '#00D9FF' }} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden"
            style={{ color: '#8B949E', cursor: 'pointer', background: 'none', border: 'none', padding: '0.4rem' }}
          >
            {isOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden"
            style={{ background: 'rgba(13,17,23,0.97)', borderTop: '1px solid rgba(240,246,252,0.07)' }}
          >
            <div style={{ padding: '0.75rem 1rem' }}>
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => scrollTo(link.href)}
                  style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    padding: '0.625rem 0.875rem', borderRadius: '6px',
                    fontSize: '0.875rem', fontWeight: 400, cursor: 'pointer',
                    border: 'none', marginBottom: '2px',
                    background: activeSection === link.href ? 'rgba(0,217,255,0.08)' : 'transparent',
                    color: activeSection === link.href ? '#00D9FF' : '#8B949E',
                  }}
                >
                  {link.name}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
