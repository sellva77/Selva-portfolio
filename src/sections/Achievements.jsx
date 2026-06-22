import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { achievementsData } from '../data/portfolioData';

export default function Achievements() {
  return (
    <SectionWrapper id="achievements" eyebrow="Achievements" title="Highlights">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.25rem' }}>
        {achievementsData.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="surface"
            style={{ padding: '1.5rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <item.icon size={20} style={{ color: '#00D9FF' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 700, color: '#00D9FF' }}>{item.metric}</span>
            </div>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#E6EDF3', marginBottom: '0.4rem' }}>{item.title}</h3>
            <p style={{ fontSize: '0.8rem', color: '#8B949E', lineHeight: 1.65 }}>{item.description}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
