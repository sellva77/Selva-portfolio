import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { aboutData, journeyTimeline } from '../data/portfolioData';

export default function About() {
  return (
    <SectionWrapper id="about" eyebrow="About me" title="Who I am" subtitle="A developer who cares about craft, code quality, and user experience.">

      {/* Summary & Objective */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
        {[
          { label: 'Background', body: aboutData.summary },
          { label: 'Career objective', body: aboutData.careerObjective },
        ].map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="surface"
            style={{ padding: '1.5rem' }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#00D9FF', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: '0.75rem' }}>
              {card.label}
            </span>
            <p style={{ color: '#8B949E', lineHeight: 1.75, fontSize: '0.9rem' }}>{card.body}</p>
          </motion.div>
        ))}
      </div>

      {/* Currently learning */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        style={{ marginBottom: '4rem', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#484F58' }}>// currently_learning →</span>
        {aboutData.currentFocus.map((tech) => (
          <span key={tech} className="tag">{tech}</span>
        ))}
      </motion.div>

      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#00D9FF', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: '2rem' }}>
          Journey
        </span>
        <div className="timeline-wrap">
          <div className="timeline-line" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {journeyTimeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem', position: 'relative' }}
              >
                {/* Dot */}
                <div className="timeline-dot timeline-dot-pos">
                  <item.icon size={18} style={{ color: item.color }} />
                </div>

                {/* Card */}
                <div className="surface-raised" style={{ padding: '1.25rem', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#00D9FF', background: 'rgba(0,217,255,0.08)', border: '1px solid rgba(0,217,255,0.2)', padding: '2px 8px', borderRadius: 4 }}>{item.year}</span>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#E6EDF3' }}>{item.title}</h4>
                  </div>
                  <p style={{ color: '#8B949E', fontSize: '0.85rem', lineHeight: 1.65 }}>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
