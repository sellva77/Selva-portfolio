import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import SectionWrapper from '../components/SectionWrapper';
import { personalInfo } from '../data/portfolioData';

export default function GitHubStats() {
  const username = personalInfo.social.github.split('/').pop() || 'sellva77';

  return (
    <SectionWrapper id="github" eyebrow="GitHub" title="Activity">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}
      >
        <img
          src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=github_dark&hide_border=true&bg_color=161B22&text_color=8B949E&title_color=00D9FF&icon_color=00D9FF`}
          alt="GitHub Stats"
          style={{ maxWidth: '100%', borderRadius: 10, border: '1px solid rgba(240,246,252,0.08)' }}
          loading="lazy"
        />
        <img
          src={`https://github-readme-streak-stats.herokuapp.com?user=${username}&theme=github-dark-blue&hide_border=true&background=161B22&ring=00D9FF&fire=F0883E&currStreakLabel=00D9FF`}
          alt="GitHub Streak"
          style={{ maxWidth: '100%', borderRadius: 10, border: '1px solid rgba(240,246,252,0.08)' }}
          loading="lazy"
        />
        <a
          href={personalInfo.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
          style={{ marginTop: '0.5rem' }}
        >
          <FaGithub size={14} /> View profile
        </a>
      </motion.div>
    </SectionWrapper>
  );
}
