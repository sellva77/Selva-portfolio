import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaCalendarAlt, FaCheckCircle } from 'react-icons/fa';
import SectionWrapper from '../components/SectionWrapper';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <SectionWrapper id="experience" eyebrow="Experience" title="Work history" subtitle="Where I've worked and what I've built.">
      <div style={{ maxWidth: '56rem' }}>
        {experienceData.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="surface"
            style={{ padding: '1.75rem', marginBottom: '1.5rem', borderLeft: '3px solid #00D9FF' }}
          >
            {/* Header */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#E6EDF3', marginBottom: '0.25rem' }}>{exp.role}</h3>
                <span style={{ fontSize: '0.875rem', color: '#00D9FF', fontWeight: 500 }}>{exp.company}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', alignItems: 'flex-end', textAlign: 'right' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#8B949E', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <FaCalendarAlt size={10} /> {exp.duration}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#8B949E', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <FaMapMarkerAlt size={10} /> {exp.location}
                </span>
              </div>
            </div>

            {/* Responsibilities */}
            <ul style={{ marginBottom: '1.25rem', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {exp.responsibilities.map((r, j) => (
                <li key={j} style={{ color: '#8B949E', fontSize: '0.875rem', lineHeight: 1.65, listStyleType: 'none', position: 'relative', paddingLeft: '1rem' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#00D9FF' }}>›</span>
                  {r}
                </li>
              ))}
            </ul>

            {/* Key wins */}
            {exp.contributions && exp.contributions.length > 0 && (
              <div style={{ padding: '1rem', background: 'rgba(0,217,255,0.04)', borderRadius: 8, border: '1px solid rgba(0,217,255,0.1)', marginBottom: '1.25rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#00D9FF', display: 'block', marginBottom: '0.5rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Key wins</span>
                {exp.contributions.map((c, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 6, fontSize: '0.825rem', color: '#8B949E', lineHeight: 1.6, marginBottom: j < exp.contributions.length - 1 ? '0.3rem' : 0 }}>
                    <FaCheckCircle size={12} style={{ color: '#3FB950', marginTop: 2, flexShrink: 0 }} /><span>{c}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Tech tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
              {exp.technologies.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
