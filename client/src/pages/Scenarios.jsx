import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { scenarios } from '../data/scenarios';

export default function Scenarios() {
  const [expandedScenario, setExpandedScenario] = useState(null);
  const [expandedSteps, setExpandedSteps] = useState({});

  const toggleScenario = (id) => {
    setExpandedScenario(expandedScenario === id ? null : id);
    setExpandedSteps({});
  };

  const revealStep = (scenarioId, stepIndex) => {
    setExpandedSteps(prev => ({
      ...prev,
      [scenarioId]: Math.max(prev[scenarioId] || 0, stepIndex + 1),
    }));
  };

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{ fontSize: '3rem', marginBottom: 8 }}>🔍</div>
        <h2>What-If Scenarios</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 4 }}>
          Explore common situations and find solutions
        </p>
      </div>

      {scenarios.map((scenario, i) => (
        <motion.div
          key={scenario.id}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: i * 0.1 }}
        >
          <div
            className="card scenario-card card-interactive"
            onClick={() => toggleScenario(scenario.id)}
            id={`scenario-${scenario.id}`}
          >
            <div className="scenario-icon" style={{ background: `${scenario.iconBg}20` }}>
              {scenario.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{scenario.title}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
                {scenario.steps.length} steps to resolve
              </div>
            </div>
            <motion.svg
              width="20" height="20" viewBox="0 0 24 24" fill="none"
              stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round"
              animate={{ rotate: expandedScenario === scenario.id ? 90 : 0 }}
            >
              <polyline points="9 18 15 12 9 6"/>
            </motion.svg>
          </div>

          <AnimatePresence>
            {expandedScenario === scenario.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ overflow: 'hidden' }}
              >
                <div className="tree-branch">
                  {scenario.steps.map((step, si) => {
                    const revealed = (expandedSteps[scenario.id] || 0) >= si;
                    const isNext = (expandedSteps[scenario.id] || 0) === si;

                    return (
                      <motion.div
                        key={step.id}
                        className="card tree-node"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: revealed ? 1 : 0.3 }}
                        transition={{ delay: si * 0.08 }}
                        onClick={() => isNext && revealStep(scenario.id, si)}
                        style={{ cursor: isNext ? 'pointer' : 'default' }}
                      >
                        <div className="tree-node-dot" style={{
                          background: revealed ? 'var(--success)' : 'var(--primary-light)',
                        }} />
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span style={{ fontSize: '1.3rem' }}>{step.icon}</span>
                          <span style={{ fontSize: '0.9rem', color: revealed ? 'var(--text)' : 'var(--text-muted)' }}>
                            {step.text}
                          </span>
                        </div>
                        {isNext && (
                          <div style={{ fontSize: '0.7rem', color: 'var(--primary-light)', marginTop: 6, marginLeft: 36 }}>
                            👆 Tap to continue
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </motion.div>
  );
}
