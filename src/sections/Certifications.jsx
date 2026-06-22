import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import SectionWrapper from '../components/SectionWrapper';
import { certificationsData } from '../data/portfolioData';

export default function Certifications() {
  return (
    <SectionWrapper id="certifications" eyebrow="Certifications" title="Credentials">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.25rem' }}>
        {certificationsData.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="surface"
            style={{ 
              padding: '1.5rem', 
              cursor: cert.link ? 'pointer' : 'default',
              position: 'relative'
            }}
            onClick={() => cert.link && window.open(cert.link, '_blank', 'noopener,noreferrer')}
          >
            <div style={{ width: 44, height: 44, borderRadius: 10, background: `${cert.color}14`, border: `1px solid ${cert.color}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.875rem' }}>
              <cert.icon size={18} style={{ color: cert.color }} />
            </div>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#E6EDF3', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {cert.title}
              {cert.link && <FaExternalLinkAlt size={16} style={{ color: '#8B949E' }} />}
            </h3>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#8B949E', display: 'block', marginBottom: '0.75rem' }}>
              {cert.issuer} · {cert.date}
            </span>
            <p style={{ fontSize: '0.825rem', color: '#8B949E', lineHeight: 1.65 }}>{cert.description}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
