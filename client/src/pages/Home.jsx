import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import AnimatedCounter from '../components/AnimatedCounter';

const particles = ['🗳️', '🇮🇳', '✅', '📋', '🏛️', '⭐'];

export default function Home() {
  const navigate = useNavigate();
  const { state } = useApp();
  const { user, onboardingComplete, journeySteps } = state;

  const completedCount = journeySteps.filter(s => s.completed).length;
  const totalSteps = journeySteps.length || 6;

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Hero */}
      <div className="hero" id="hero-section">
        <div className="hero-particles">
          {particles.map((p, i) => (
            <span key={i} className="hero-particle" style={{
              left: `${10 + i * 15}%`, top: `${15 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.6}s`, animationDuration: `${3 + i * 0.5}s`
            }}>{p}</span>
          ))}
        </div>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
          <h1 style={{ marginBottom: 8, position: 'relative' }}>
            {onboardingComplete ? `Welcome back${user?.name ? ', ' + user.name : ''}! 👋` : 'KnowYourVote 🗳️'}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 24, fontSize: '0.95rem' }}>
            {onboardingComplete
              ? `You've completed ${completedCount}/${totalSteps} steps`
              : 'Your interactive guide to Indian elections'}
          </p>
          <button
            className="btn btn-accent btn-lg"
            onClick={() => navigate(onboardingComplete ? '/journey' : '/onboarding')}
            id="btn-start-journey"
          >
            {onboardingComplete ? '📊 Continue Journey' : '🚀 Start Your Voting Journey'}
          </button>
        </motion.div>
      </div>

      {/* Progress (if onboarded) */}
      {onboardingComplete && (
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
          style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span className="label">Your Progress</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary-light)' }}>
              {Math.round((completedCount / totalSteps) * 100)}%
            </span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(completedCount / totalSteps) * 100}%` }} />
          </div>
        </motion.div>
      )}

      {/* Quick Actions */}
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 16 }}>Quick Actions</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { icon: '📊', title: 'Check My Status', desc: 'See your journey progress', path: '/journey', color: '#6366f1' },
            { icon: '🎮', title: 'Voting Day Guide', desc: 'Try the voting simulation', path: '/simulation', color: '#f97316' },
            { icon: '🔍', title: 'Explore Scenarios', desc: 'What-if decision flows', path: '/scenarios', color: '#10b981' },
            { icon: '📈', title: 'Election Results', desc: '2024 Lok Sabha results', path: '/results', color: '#8b5cf6' },
          ].map((item, i) => (
            <motion.div
              key={item.path}
              className="card card-interactive"
              onClick={() => navigate(item.path)}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              style={{ display: 'flex', alignItems: 'center', gap: 16 }}
              id={`card-${item.title.toLowerCase().replace(/\s/g, '-')}`}
            >
              <div style={{
                width: 48, height: 48, borderRadius: 14, display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem',
                background: `${item.color}20`, flexShrink: 0,
              }}>
                {item.icon}
              </div>
              <div>
                <div style={{ fontWeight: 600, marginBottom: 2 }}>{item.title}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.desc}</div>
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)"
                strokeWidth="2" strokeLinecap="round" style={{ marginLeft: 'auto', flexShrink: 0 }}>
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }}>
        <h3 style={{ marginBottom: 16 }}>India Election Facts</h3>
        <div className="stats-row">
          <div className="card stat-card">
            <AnimatedCounter value={968} suffix="M+" />
            <div className="stat-label">Registered Voters</div>
          </div>
          <div className="card stat-card">
            <AnimatedCounter value={543} />
            <div className="stat-label">Lok Sabha Seats</div>
          </div>
          <div className="card stat-card">
            <AnimatedCounter value={1040000} prefix="" suffix="+" />
            <div className="stat-label">Polling Booths</div>
          </div>
          <div className="card stat-card">
            <AnimatedCounter value={642} suffix="+" />
            <div className="stat-label">District Offices</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
