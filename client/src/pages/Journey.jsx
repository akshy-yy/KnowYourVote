import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { journeySteps } from '../data/journeySteps';
import StepModal from '../components/StepModal';
import { useNavigate } from 'react-router-dom';

export default function Journey() {
  const { state, completeStep } = useApp();
  const { journeySteps: progress, onboardingComplete } = state;
  const [selectedStep, setSelectedStep] = useState(null);
  const navigate = useNavigate();

  if (!onboardingComplete) {
    return (
      <div className="page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: 16 }}>🧭</div>
        <h2>Start Your Journey First</h2>
        <p style={{ color: 'var(--text-secondary)', margin: '12px 0 24px' }}>Complete onboarding to unlock your personalized path</p>
        <button className="btn btn-primary" onClick={() => navigate('/onboarding')}>🚀 Begin Onboarding</button>
      </div>
    );
  }

  const completedCount = progress.filter(s => s.completed).length;
  const totalSteps = journeySteps.length;

  const getNodeState = (index) => {
    const p = progress.find(p => p.step_id === journeySteps[index].id);
    if (p?.completed) return 'completed';
    const firstIncomplete = progress.findIndex(p => !p.completed);
    if (firstIncomplete === index || (firstIncomplete === -1 && index === 0)) return 'active';
    if (index <= (firstIncomplete === -1 ? totalSteps : firstIncomplete)) return 'active';
    return 'locked';
  };

  const handleComplete = (stepId) => {
    completeStep(stepId);
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#6366f1', '#f97316', '#10b981'] });
    setSelectedStep(null);
  };

  const handleNodeClick = (index) => {
    const nodeState = getNodeState(index);
    if (nodeState !== 'locked') {
      setSelectedStep(index);
    }
  };

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <h2>My Voting Journey</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 4 }}>
          {completedCount}/{totalSteps} steps completed
        </p>
        <div className="progress-bar" style={{ marginTop: 12 }}>
          <div className="progress-fill" style={{ width: `${(completedCount / totalSteps) * 100}%` }} />
        </div>
      </div>

      {/* Journey Path */}
      <div className="journey-path" id="journey-path">
        {journeySteps.map((step, i) => {
          const nodeState = getNodeState(i);
          const connectorState = i > 0 ? (getNodeState(i - 1) === 'completed' ? (nodeState === 'completed' ? 'completed' : 'active') : '') : '';

          return (
            <div key={step.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              {i > 0 && <div className={`journey-connector ${connectorState}`} />}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.12, type: 'spring', stiffness: 300 }}
                style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
              >
                <div
                  className={`journey-node ${nodeState}`}
                  onClick={() => handleNodeClick(i)}
                  id={`node-${step.id}`}
                >
                  {nodeState === 'completed' ? (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="3" strokeLinecap="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  ) : nodeState === 'locked' ? '🔒' : step.icon}
                </div>
                <div className="journey-node-label">
                  <span>{step.title}</span>
                  <span className="label-status">
                    {nodeState === 'completed' ? '✅ Done' : nodeState === 'active' ? '🟡 Current' : '🔒 Locked'}
                  </span>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Step Modal */}
      <StepModal
        isOpen={selectedStep !== null}
        onClose={() => setSelectedStep(null)}
        step={selectedStep !== null ? journeySteps[selectedStep] : null}
        onComplete={() => handleComplete(journeySteps[selectedStep].id)}
        isCompleted={selectedStep !== null && progress.find(p => p.step_id === journeySteps[selectedStep]?.id)?.completed}
      />
    </motion.div>
  );
}
