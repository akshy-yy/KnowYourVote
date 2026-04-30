import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { journeySteps } from '../data/journeySteps';

export default function Profile() {
  const { state, dispatch, resetProgress } = useApp();
  const { user, journeySteps: progress, simulationCount, accessibility, onboardingComplete } = state;
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  if (!onboardingComplete) {
    return (
      <div className="page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: 16 }}>👤</div>
        <h2>Create Your Profile</h2>
        <p style={{ color: 'var(--text-secondary)', margin: '12px 0 24px' }}>Complete onboarding to set up your profile</p>
        <button className="btn btn-primary" onClick={() => navigate('/onboarding')}>🚀 Get Started</button>
      </div>
    );
  }

  const completedCount = progress.filter(s => s.completed).length;
  const totalSteps = journeySteps.length;
  const progressPct = Math.round((completedCount / totalSteps) * 100);

  const reminders = [];
  const stepMap = {};
  progress.forEach(p => stepMap[p.step_id] = p.completed);
  if (!stepMap['register']) reminders.push({ icon: '📝', text: "You haven't started registration yet. Begin now!" });
  if (stepMap['register'] && !stepMap['verify']) reminders.push({ icon: '🔍', text: 'Track your registration application status.' });
  if (stepMap['verify'] && !stepMap['voter_list']) reminders.push({ icon: '📋', text: 'Check if your name is in the voter list before polling day.' });
  if (simulationCount === 0) reminders.push({ icon: '🎮', text: 'Try the voting simulation to prepare for election day!' });

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const dashoffset = circumference - (progressPct / 100) * circumference;

  const handleReset = () => {
    resetProgress();
    navigate('/');
  };

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {/* Profile Header */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div className="profile-avatar">👤</div>
        <h2>{user?.name || 'Voter'}</h2>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 8 }}>
          <span className="badge badge-success">Age: {user?.age}</span>
          <span className="badge badge-warning">{user?.state}</span>
        </div>
        <div style={{ marginTop: 8 }}>
          <span className="badge" style={{
            background: user?.registration_status === 'registered' ? 'var(--success-bg)' : 'var(--warning-bg)',
            color: user?.registration_status === 'registered' ? 'var(--success)' : 'var(--warning)',
          }}>
            {user?.registration_status === 'registered' ? '✅ Registered' :
             user?.registration_status === 'applied' ? '⏳ Applied' : '❌ Not Registered'}
          </span>
        </div>
      </div>

      {/* Progress Ring */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, fontSize: '0.95rem' }}>Journey Progress</h3>
        <div className="progress-ring">
          <svg width="100" height="100" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r={radius} fill="none" stroke="var(--border)" strokeWidth="6" />
            <circle
              className="progress-ring-circle"
              cx="50" cy="50" r={radius} fill="none"
              stroke="url(#progressGradient)" strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashoffset}
            />
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--primary-light)" />
                <stop offset="100%" stopColor="var(--accent)" />
              </linearGradient>
            </defs>
            <text x="50" y="46" textAnchor="middle" fill="var(--text)" fontSize="18" fontWeight="800">
              {progressPct}%
            </text>
            <text x="50" y="62" textAnchor="middle" fill="var(--text-muted)" fontSize="8">
              {completedCount}/{totalSteps} steps
            </text>
          </svg>
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 8 }}>
          Simulations completed: {simulationCount}
        </div>
      </div>

      {/* Reminders */}
      {reminders.length > 0 && (
        <div style={{ marginBottom: 32 }}>
          <h3 style={{ marginBottom: 12, fontSize: '0.95rem' }}>💡 Reminders</h3>
          {reminders.map((r, i) => (
            <motion.div
              key={i}
              className="reminder"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="reminder-icon">{r.icon}</span>
              <span style={{ fontSize: '0.9rem' }}>{r.text}</span>
            </motion.div>
          ))}
        </div>
      )}

      {/* Accessibility */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 12, fontSize: '0.95rem' }}>♿ Accessibility</h3>
        <div className="card">
          <div className="toggle-row">
            <div>
              <div style={{ fontWeight: 500 }}>🔤 Large Text</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Increase text size by 20%</div>
            </div>
            <button
              className={`toggle ${accessibility.largeText ? 'on' : ''}`}
              onClick={() => dispatch({ type: 'TOGGLE_LARGE_TEXT' })}
              id="toggle-large-text"
            />
          </div>
          <div className="toggle-row" style={{ borderBottom: 'none' }}>
            <div>
              <div style={{ fontWeight: 500 }}>🎨 High Contrast</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Increase contrast for readability</div>
            </div>
            <button
              className={`toggle ${accessibility.highContrast ? 'on' : ''}`}
              onClick={() => dispatch({ type: 'TOGGLE_HIGH_CONTRAST' })}
              id="toggle-high-contrast"
            />
          </div>
        </div>
      </div>

      {/* Reset */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        {!showConfirm ? (
          <button className="btn btn-outline btn-sm" onClick={() => setShowConfirm(true)} id="btn-reset">
            🔄 Reset Progress
          </button>
        ) : (
          <div className="card" style={{ padding: 20 }}>
            <p style={{ marginBottom: 12, fontSize: '0.9rem' }}>Are you sure? This will clear all your progress.</p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-outline btn-sm" onClick={() => setShowConfirm(false)} style={{ flex: 1 }}>Cancel</button>
              <button className="btn btn-sm" onClick={handleReset}
                style={{ flex: 1, background: 'var(--error)', color: 'white' }}>
                Yes, Reset
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
