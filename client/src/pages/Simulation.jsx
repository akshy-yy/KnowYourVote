import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';

const parties = [
  { number: 1, name: 'Party A', symbol: '🌸', color: '#FF6B00' },
  { number: 2, name: 'Party B', symbol: '✋', color: '#00BFFF' },
  { number: 3, name: 'Party C', symbol: '🧹', color: '#0077B6' },
  { number: 4, name: 'Party D', symbol: '🌻', color: '#E60000' },
  { number: 5, name: 'Party E', symbol: '🌿', color: '#20C646' },
  { number: 6, name: 'NOTA', symbol: '❌', color: '#808080' },
];

const steps = [
  {
    id: 'enter',
    title: 'Enter Polling Booth',
    description: 'You arrive at your assigned polling station. Tap to enter.',
    emoji: '🏛️',
    action: 'Tap to Enter Booth',
  },
  {
    id: 'id',
    title: 'Show Your ID',
    description: 'Present your voter ID or approved photo ID to the polling officer.',
    emoji: '🪪',
    action: 'Present ID Card',
  },
  {
    id: 'ink',
    title: 'Ink Marking',
    description: 'The officer applies indelible ink on your left index finger.',
    emoji: '✋',
    action: 'Tap to Apply Ink',
  },
  {
    id: 'evm',
    title: 'Cast Your Vote',
    description: 'Press the blue button next to your preferred candidate on the EVM.',
    emoji: '🗳️',
    action: null,
  },
  {
    id: 'confirm',
    title: 'VVPAT Confirmation',
    description: 'Check the VVPAT slip to verify your vote was recorded correctly.',
    emoji: '✅',
    action: 'View VVPAT Slip',
  },
];

export default function Simulation() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [selectedParty, setSelectedParty] = useState(null);
  const [showInk, setShowInk] = useState(false);
  const [evmPressed, setEvmPressed] = useState(null);
  const [showVVPAT, setShowVVPAT] = useState(false);
  const { recordSimulation } = useApp();

  const handleAction = () => {
    const step = steps[currentStep];
    if (step.id === 'ink') {
      setShowInk(true);
      setTimeout(() => setCurrentStep(c => c + 1), 1200);
      return;
    }
    if (step.id === 'confirm') {
      setShowVVPAT(true);
      setTimeout(() => {
        setCompleted(true);
        recordSimulation(selectedParty?.name || 'Unknown');
        confetti({ particleCount: 200, spread: 90, origin: { y: 0.5 }, colors: ['#FF6B00', '#138808', '#FFFFFF', '#000080'] });
      }, 2000);
      return;
    }
    setCurrentStep(c => c + 1);
  };

  const handleEVMPress = (party) => {
    setEvmPressed(party.number);
    setSelectedParty(party);
    setTimeout(() => {
      setEvmPressed(null);
      setCurrentStep(c => c + 1);
    }, 800);
  };

  const restart = () => {
    setCurrentStep(0);
    setCompleted(false);
    setSelectedParty(null);
    setShowInk(false);
    setEvmPressed(null);
    setShowVVPAT(false);
  };

  if (completed) {
    return (
      <motion.div className="page sim-screen" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <div style={{ fontSize: '5rem', marginBottom: 16 }}>🎉</div>
        <h1 style={{ marginBottom: 8 }}>You Voted!</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>
          You successfully cast your vote in the simulation.
        </p>
        <div className="badge badge-success" style={{ padding: '8px 20px', fontSize: '0.9rem', marginBottom: 32 }}>
          Vote recorded for: {selectedParty?.symbol} {selectedParty?.name}
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: 24, maxWidth: 300 }}>
          Remember: Your actual vote is secret! This was just a simulation to help you understand the process.
        </p>
        <button className="btn btn-primary" onClick={restart} id="btn-restart-sim">🔄 Try Again</button>
      </motion.div>
    );
  }

  const step = steps[currentStep];

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {/* Progress */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span className="label">Voting Simulation</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Step {currentStep + 1}/5</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${((currentStep + 1) / 5) * 100}%` }} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -50, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="sim-screen"
          style={{ minHeight: 'auto', paddingTop: 0 }}
        >
          {/* Visual */}
          {step.id !== 'evm' && (
            <div className={`sim-visual ${(step.id === 'ink' && showInk) ? 'glow-green' : ''}`}>
              {step.id === 'ink' && showInk ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <span style={{ fontSize: '3rem' }}>☝️</span>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 }}
                    style={{
                      position: 'absolute', width: 30, height: 30,
                      borderRadius: '50%', background: '#4B0082',
                      top: '35%', left: '52%',
                    }}
                  />
                </motion.div>
              ) : step.emoji}
            </div>
          )}

          <h2 style={{ marginBottom: 8 }}>{step.title}</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 300, fontSize: '0.95rem' }}>
            {step.description}
          </p>

          {/* EVM */}
          {step.id === 'evm' && (
            <div className="evm-container" id="evm-machine">
              <div className="evm-header">BALLOT UNIT — Electronic Voting Machine</div>
              {parties.map(p => (
                <div className="evm-row" key={p.number}>
                  <span className="evm-number">{p.number}</span>
                  <span className="evm-party">{p.name}</span>
                  <span className="evm-symbol">{p.symbol}</span>
                  <button
                    className={`evm-button ${evmPressed === p.number ? 'pressed' : ''}`}
                    onClick={() => !evmPressed && handleEVMPress(p)}
                    disabled={!!evmPressed}
                  >
                    VOTE
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* VVPAT */}
          {step.id === 'confirm' && showVVPAT && selectedParty && (
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              style={{
                background: 'white', color: '#333', padding: 20, borderRadius: 8,
                width: 200, margin: '16px auto', textAlign: 'center',
                border: '2px dashed #ccc', fontFamily: 'monospace',
              }}
            >
              <div style={{ fontSize: '0.7rem', marginBottom: 8, color: '#888' }}>VVPAT SLIP</div>
              <div style={{ fontSize: '2rem', marginBottom: 4 }}>{selectedParty.symbol}</div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{selectedParty.name}</div>
              <div style={{ fontSize: '0.75rem', color: '#888', marginTop: 4 }}>Candidate No. {selectedParty.number}</div>
            </motion.div>
          )}

          {/* Action Button */}
          {step.action && !(step.id === 'ink' && showInk) && !(step.id === 'confirm' && showVVPAT) && (
            <button className="btn btn-accent btn-lg" onClick={handleAction} id="btn-sim-action"
              style={{ marginTop: 16 }}>
              👆 {step.action}
            </button>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
