import { motion } from 'framer-motion';

// Kept for backward compat with sections we haven't redesigned (Certifications, Achievements, etc.)
export default function GlassCard({ children, className = '', hover = true, delay = 0, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -3, transition: { duration: 0.2 } } : {}}
      className={`surface ${className}`}
      style={{ borderRadius: '10px', padding: '1.5rem' }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
