import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import SectionWrapper from '../components/SectionWrapper';
import { projectsData, projectFilters } from '../data/portfolioData';

function ProjectCard({ project, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay }}
      className="project-card"
      style={{ display: 'flex', flexDirection: 'column' }}
    >
      {/* Header band */}
      <div style={{ padding: '1.5rem 1.5rem 1rem', borderBottom: '1px solid rgba(240,246,252,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.75rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#E6EDF3' }}>{project.title}</h3>
          <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0, alignItems: 'center' }}>
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                title={project.githubUrlServer ? 'Client repo' : 'GitHub repo'}
                style={{ color: '#8B949E', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '0.25rem', textDecoration: 'none', fontSize: '0.7rem' }}
                onMouseEnter={e => e.currentTarget.style.color = '#E6EDF3'}
                onMouseLeave={e => e.currentTarget.style.color = '#8B949E'}
              >
                <FaGithub size={16} />
                {project.githubUrlServer && <span style={{ fontFamily: 'var(--font-mono)' }}>Client</span>}
              </a>
            )}
            {project.githubUrlServer && (
              <a href={project.githubUrlServer} target="_blank" rel="noopener noreferrer"
                title="Server repo"
                style={{ color: '#8B949E', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '0.25rem', textDecoration: 'none', fontSize: '0.7rem' }}
                onMouseEnter={e => e.currentTarget.style.color = '#E6EDF3'}
                onMouseLeave={e => e.currentTarget.style.color = '#8B949E'}
              >
                <FaGithub size={16} />
                <span style={{ fontFamily: 'var(--font-mono)' }}>Server</span>
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                style={{ color: '#8B949E', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#00D9FF'}
                onMouseLeave={e => e.currentTarget.style.color = '#8B949E'}
              >
                <FaExternalLinkAlt size={14} />
              </a>
            )}
          </div>
        </div>
        {project.featured && (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#F0883E', background: 'rgba(240,136,62,0.1)', border: '1px solid rgba(240,136,62,0.2)', padding: '2px 7px', borderRadius: 4 }}>Featured</span>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: '1rem 1.5rem 1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <p style={{ color: '#8B949E', fontSize: '0.85rem', lineHeight: 1.7, flex: 1, marginBottom: '1.25rem' }}>
          {project.description}
        </p>
        {/* Tech stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
          {project.techStack.map((tech) => (
            <span key={tech} className="tag-neutral">{tech}</span>
          ))}
        </div>
      </div>

      {/* Accent bottom line that appears on hover via CSS */}
      <div style={{ height: 2, background: `linear-gradient(90deg, ${project.accentColor}88, transparent)` }} />
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filtered = activeFilter === 'All' ? projectsData : projectsData.filter(p => p.category.includes(activeFilter));

  return (
    <SectionWrapper id="projects" eyebrow="Work" title="Projects" subtitle="A selection of things I've built.">
      {/* Filter */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem' }}>
        {projectFilters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            style={{
              padding: '0.35rem 0.875rem', borderRadius: 6, fontSize: '0.8rem',
              fontWeight: 500, cursor: 'pointer',
              border: activeFilter === f ? '1px solid rgba(0,217,255,0.4)' : '1px solid rgba(240,246,252,0.08)',
              background: activeFilter === f ? 'rgba(0,217,255,0.08)' : 'transparent',
              color: activeFilter === f ? '#00D9FF' : '#8B949E',
              transition: 'all 0.2s',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}
        >
          {filtered.map((project, i) => (
            <ProjectCard key={project.title} project={project} delay={i * 0.08} />
          ))}
        </motion.div>
      </AnimatePresence>
    </SectionWrapper>
  );
}
