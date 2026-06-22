import { motion } from 'framer-motion';

export default function SectionWrapper({ children, id, className = '', eyebrow, title, subtitle }) {
  return (
    <section id={id} className={`section-wrap ${className}`}>
      <div style={{ maxWidth: '72rem', margin: '0 auto' }}>
        {(title || eyebrow) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '3rem' }}
          >
            {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
            {title && <h2 className="section-title">{title}</h2>}
            {subtitle && (
              <p style={{ color: '#8B949E', fontSize: '0.95rem', marginTop: '0.75rem', maxWidth: '520px' }}>
                {subtitle}
              </p>
            )}
            <span className="teal-line" style={{ marginTop: '1.25rem' }} />
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
