import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { skillCategories } from '../data/portfolioData';

function SkillItem({ skill, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.35 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <skill.icon size={15} style={{ color: skill.color, flexShrink: 0 }} />
          <span style={{ fontSize: '0.85rem', fontWeight: 500, color: '#E6EDF3' }}>{skill.name}</span>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#484F58' }}>{skill.level}%</span>
      </div>
      <div className="skill-bar-track">
        <motion.div
          className="skill-bar-fill"
          style={{ background: skill.color, width: `${skill.level}%` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.2, duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [active, setActive] = useState('All');
  const categoryNames = ['All', ...skillCategories.map(c => c.category)];
  const filtered = active === 'All' ? skillCategories : skillCategories.filter(c => c.category === active);

  return (
    <SectionWrapper id="skills" eyebrow="Skills" title="Technologies" subtitle="Tools and languages I work with daily.">

      {/* Filter */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem' }}>
        {categoryNames.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            style={{
              padding: '0.35rem 0.875rem',
              borderRadius: 6,
              fontSize: '0.8rem',
              fontWeight: 500,
              cursor: 'pointer',
              border: active === cat ? '1px solid rgba(0,217,255,0.4)' : '1px solid rgba(240,246,252,0.08)',
              background: active === cat ? 'rgba(0,217,255,0.08)' : 'transparent',
              color: active === cat ? '#00D9FF' : '#8B949E',
              transition: 'all 0.2s',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skill groups */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
        >
          {filtered.map((category) => (
            <div key={category.category}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <category.icon size={16} style={{ color: '#00D9FF' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#8B949E', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{category.category}</span>
                <div style={{ flex: 1, height: 1, background: 'rgba(240,246,252,0.06)' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.25rem 2rem' }}>
                {category.skills.map((skill, j) => (
                  <SkillItem key={skill.name} skill={skill} delay={j * 0.04} />
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </SectionWrapper>
  );
}
