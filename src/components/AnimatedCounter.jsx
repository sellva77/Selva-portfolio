import { useCountUp } from '../hooks/useCountUp';

export default function AnimatedCounter({ target, suffix = '', label, duration = 2000 }) {
  const { count, ref } = useCountUp(target, duration);

  return (
    <div ref={ref} style={{ textAlign: 'center' }}>
      <div className="gradient-text" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 700 }}>
        {count}{suffix}
      </div>
      <div style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '0.5rem' }}>{label}</div>
    </div>
  );
}
