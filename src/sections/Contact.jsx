import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import SectionWrapper from '../components/SectionWrapper';
import { personalInfo } from '../data/portfolioData';

const contactItems = [
  { icon: FaEnvelope, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: FaPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, '')}` },
  { icon: FaMapMarkerAlt, label: 'Location', value: personalInfo.location, href: null },
  { icon: FaLinkedin, label: 'LinkedIn', value: personalInfo.social.linkedin.replace('https://', ''), href: personalInfo.social.linkedin },
  { icon: FaGithub, label: 'GitHub', value: personalInfo.social.github.replace('https://', ''), href: personalInfo.social.github },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    const formData = new FormData(e.target);
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();
      
      if (data.success) {
        setStatus('success');
        setTimeout(() => setStatus(null), 3000);
        setForm({ name: '', email: '', message: '' });
      } else {
        console.error("Form submission failed", data);
        setStatus('error');
        setTimeout(() => setStatus(null), 3000);
      }
    } catch (error) {
      console.error("Form submission error", error);
      setStatus('error');
      setTimeout(() => setStatus(null), 3000);
    }
  };

  return (
    <SectionWrapper id="contact" eyebrow="Contact" title="Get in touch" subtitle="Open to roles, freelance work, and interesting projects.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', maxWidth: '64rem' }}>

        {/* Left: contact info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="surface" style={{ padding: '1.75rem' }}>
            <p style={{ color: '#8B949E', fontSize: '0.875rem', lineHeight: 1.75, marginBottom: '1.75rem' }}>
              The best way to reach me is by email. I typically reply within a day.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {contactItems.map((item) => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(0,217,255,0.06)', border: '1px solid rgba(0,217,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <item.icon size={14} style={{ color: '#00D9FF' }} />
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#484F58', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                        style={{ fontSize: '0.85rem', color: '#8B949E', textDecoration: 'none', transition: 'color 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.color = '#E6EDF3'}
                        onMouseLeave={e => e.currentTarget.style.color = '#8B949E'}
                      >{item.value}</a>
                    ) : (
                      <span style={{ fontSize: '0.85rem', color: '#8B949E' }}>{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="surface" style={{ padding: '1.75rem' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {/* Honeypot Spam Protection */}
              <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
              
              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#484F58', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>Name</label>
                <input type="text" name="name" required className="form-input" placeholder="Your name"
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#484F58', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>Email</label>
                <input type="email" name="email" required className="form-input" placeholder="your@email.com"
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#484F58', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>Message</label>
                <textarea name="message" required className="form-input" placeholder="What's on your mind?"
                  value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </div>
              <button type="submit" className="btn-primary" disabled={status === 'sending'} style={{ justifyContent: 'center', marginTop: '0.25rem' }}>
                {status === 'sending' ? 'Sending...' : status === 'success' ? <><FaCheckCircle size={13} /> Sent</> : status === 'error' ? 'Error! Try again' : <><FaPaperPlane size={13} /> Send message</>}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
