import { motion, AnimatePresence } from 'framer-motion';

export default function StepModal({ isOpen, onClose, step, onComplete, isCompleted }) {
  if (!isOpen || !step) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={e => e.stopPropagation()}
          >
            <div className="modal-handle" />
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
              <div style={{ fontSize: '3rem', marginBottom: 12 }}>{step.icon}</div>
              <h2>{step.title}</h2>
              <p style={{ color: 'var(--text-secondary)', marginTop: 8, fontSize: '0.95rem' }}>
                {step.description}
              </p>
            </div>

            <div style={{ marginBottom: 20 }}>
              <h3 style={{ marginBottom: 12, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                📋 What you need to do
              </h3>
              <ul className="checklist">
                {step.checklist.map((item, i) => (
                  <li key={i} className={`checklist-item ${isCompleted ? 'checked' : ''}`}>
                    <div className="check-circle">
                      {isCompleted && (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                          stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      )}
                    </div>
                    <span style={{ fontSize: '0.9rem' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              {!isCompleted && (
                <button className="btn btn-primary btn-block" onClick={onComplete} id="btn-mark-complete">
                  ✅ Mark as Complete
                </button>
              )}
              {isCompleted && (
                <div className="badge badge-success" style={{ margin: '0 auto', padding: '10px 24px', fontSize: '0.9rem' }}>
                  ✅ Completed
                </div>
              )}
            </div>

            {step.learnMore && (
              <a href={step.learnMore} target="_blank" rel="noopener noreferrer"
                style={{ display: 'block', textAlign: 'center', marginTop: 16, fontSize: '0.85rem' }}>
                Learn more on official site →
              </a>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
