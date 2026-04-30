import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { indianStates } from '../data/indianStates';

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
};

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [age, setAge] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [regStatus, setRegStatus] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { createUser } = useApp();

  const next = () => {
    setError('');
    if (step === 0) {
      if (!age || parseInt(age) < 18) { setError('You must be at least 18 years old to vote'); return; }
    }
    if (step === 1 && !selectedState) { setError('Please select your state'); return; }
    if (step === 2 && !regStatus) { setError('Please select your registration status'); return; }

    if (step === 2) {
      createUser({ age: parseInt(age), state: selectedState, registration_status: regStatus });
      navigate('/journey');
      return;
    }
    setDirection(1);
    setStep(s => s + 1);
  };

  const back = () => {
    setError('');
    setDirection(-1);
    setStep(s => s - 1);
  };

  return (
    <div className="page" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', padding: '40px 16px' }}>
      {/* Step indicator */}
      <div className="step-indicator">
        {[0, 1, 2].map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
            <div className={`step-dot ${step === s ? 'active' : step > s ? 'done' : ''}`} />
            {i < 2 && <div className={`step-line ${step > s ? 'done' : ''}`} />}
          </div>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{ width: '100%', maxWidth: 400 }}
          >
            {step === 0 && (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: 20 }}>🎂</div>
                <h2 style={{ marginBottom: 8 }}>How old are you?</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: '0.9rem' }}>
                  You need to be 18+ to vote in India
                </p>
                <div className="input-group">
                  <input
                    type="number"
                    className="input"
                    placeholder="Enter your age"
                    value={age}
                    onChange={e => setAge(e.target.value)}
                    min={18}
                    max={120}
                    style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 700 }}
                    id="input-age"
                    autoFocus
                  />
                </div>
              </div>
            )}

            {step === 1 && (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: 20 }}>📍</div>
                <h2 style={{ marginBottom: 8 }}>Where do you live?</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: '0.9rem' }}>
                  Select your state or union territory
                </p>
                <div className="input-group">
                  <select
                    className="input"
                    value={selectedState}
                    onChange={e => setSelectedState(e.target.value)}
                    id="select-state"
                  >
                    <option value="">Select state...</option>
                    {indianStates.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: 20 }}>🪪</div>
                <h2 style={{ marginBottom: 8 }}>Registration status?</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: '0.9rem' }}>
                  Where are you in the registration process?
                </p>
                <div className="radio-cards">
                  {[
                    { value: 'not_registered', label: 'Not registered yet', icon: '❌' },
                    { value: 'applied', label: 'Applied, waiting', icon: '⏳' },
                    { value: 'registered', label: 'Already registered', icon: '✅' },
                  ].map(opt => (
                    <div
                      key={opt.value}
                      className={`radio-card ${regStatus === opt.value ? 'selected' : ''}`}
                      onClick={() => setRegStatus(opt.value)}
                      id={`radio-${opt.value}`}
                    >
                      <div className="radio-dot" />
                      <span style={{ fontSize: '1.2rem' }}>{opt.icon}</span>
                      <span style={{ fontWeight: 500 }}>{opt.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Error */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: 'center', color: 'var(--error)', fontSize: '0.85rem', marginBottom: 12 }}
        >
          {error}
        </motion.div>
      )}

      {/* Navigation */}
      <div style={{ display: 'flex', gap: 12, paddingBottom: 20 }}>
        {step > 0 && (
          <button className="btn btn-outline" onClick={back} style={{ flex: 1 }} id="btn-back">
            ← Back
          </button>
        )}
        <button className="btn btn-primary" onClick={next} style={{ flex: 2 }} id="btn-next">
          {step === 2 ? '🚀 Start My Journey' : 'Continue →'}
        </button>
      </div>
    </div>
  );
}
