import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { journeyTimeline, futureGoals } from '../data/portfolioData';

export default function TechJourney() {
  const all = [
    ...journeyTimeline,
    ...futureGoals.map(g => ({ year: g.year, title: g.title, icon: g.icon, description: '', isFuture: true })),
  ];

  return (
    <SectionWrapper id="journey" eyebrow="Tech Journey" title="The path so far">
      <div className="timeline-wrap" style={{ maxWidth: '48rem' }}>
        <div className="timeline-line" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          {all.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem', position: 'relative' }}
            >
              <div className="timeline-dot timeline-dot-pos" style={{ opacity: item.isFuture ? 0.4 : 1, borderStyle: item.isFuture ? 'dashed' : 'solid' }}>
                <item.icon size={18} style={{ color: item.isFuture ? '#F0883E' : '#00D9FF' }} />
              </div>
              <div className="surface" style={{ padding: '1rem 1.25rem', flex: 1, opacity: item.isFuture ? 0.6 : 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: item.description ? '0.4rem' : 0 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: item.isFuture ? '#F0883E' : '#00D9FF', background: item.isFuture ? 'rgba(240,136,62,0.08)' : 'rgba(0,217,255,0.08)', border: `1px solid ${item.isFuture ? 'rgba(240,136,62,0.2)' : 'rgba(0,217,255,0.2)'}`, padding: '2px 8px', borderRadius: 4 }}>
                    {item.year}
                  </span>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#E6EDF3' }}>{item.title}</h4>
                </div>
                {item.description && <p style={{ fontSize: '0.825rem', color: '#8B949E', lineHeight: 1.65 }}>{item.description}</p>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
