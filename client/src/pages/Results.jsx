import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from '../components/AnimatedCounter';

export default function Results() {
  const [results, setResults] = useState([]);
  const [states, setStates] = useState([]);
  const [level, setLevel] = useState('national');
  const [selectedState, setSelectedState] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStates();
  }, []);

  useEffect(() => {
    fetchResults();
  }, [level, selectedState]);

  const fetchStates = async () => {
    try {
      const res = await fetch('/api/results/states');
      const data = await res.json();
      setStates(data);
    } catch (err) {
      console.error('Failed to fetch states:', err);
    }
  };

  const fetchResults = async () => {
    setLoading(true);
    try {
      let url = `/api/results?level=${level}`;
      if (level === 'state' && selectedState) url += `&state=${encodeURIComponent(selectedState)}`;
      const res = await fetch(url);
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error('Failed to fetch results:', err);
    }
    setLoading(false);
  };

  const maxSeats = results.length > 0 ? Math.max(...results.map(r => r.seats_won)) : 1;
  const totalSeats = results.reduce((sum, r) => sum + r.seats_won, 0);

  const ndaSeats = results.filter(r => r.alliance === 'NDA').reduce((s, r) => s + r.seats_won, 0);
  const indiaSeats = results.filter(r => r.alliance === 'INDIA').reduce((s, r) => s + r.seats_won, 0);
  const otherSeats = results.filter(r => r.alliance === 'Others').reduce((s, r) => s + r.seats_won, 0);

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <h2>📊 Election Results</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: 4 }}>
          2024 Lok Sabha Election
        </p>
      </div>

      {/* Level Tabs */}
      <div className="tabs" id="result-tabs">
        {['national', 'state'].map(l => (
          <button
            key={l}
            className={`tab ${level === l ? 'active' : ''}`}
            onClick={() => { setLevel(l); if (l === 'national') setSelectedState(''); }}
          >
            {l === 'national' ? '🇮🇳 National' : '📍 State'}
          </button>
        ))}
      </div>

      {/* State Selector */}
      {level === 'state' && (
        <div style={{ marginBottom: 16 }}>
          <select
            className="input"
            value={selectedState}
            onChange={e => setSelectedState(e.target.value)}
            style={{ width: '100%' }}
            id="select-result-state"
          >
            <option value="">Select a state...</option>
            {states.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      )}

      {/* Alliance Summary (National) */}
      {level === 'national' && results.length > 0 && (
        <motion.div
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 24 }}
        >
          {[
            { name: 'NDA', seats: ndaSeats, color: '#FF6B00' },
            { name: 'INDIA', seats: indiaSeats, color: '#00BFFF' },
            { name: 'Others', seats: otherSeats, color: '#808080' },
          ].map(a => (
            <div className="card" key={a.name} style={{ textAlign: 'center', padding: 16 }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4 }}>{a.name}</div>
              <AnimatedCounter value={a.seats} />
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 2 }}>seats</div>
              <div style={{
                width: '100%', height: 4, borderRadius: 2, marginTop: 8,
                background: 'var(--border)',
              }}>
                <div style={{
                  width: `${(a.seats / 543) * 100}%`, height: '100%',
                  borderRadius: 2, background: a.color,
                  transition: 'width 1s var(--ease)',
                }} />
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {/* Majority Line */}
      {level === 'national' && (
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <span className="badge badge-warning">Majority mark: 272 seats</span>
        </div>
      )}

      {/* Bar Chart */}
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 16, fontSize: '0.95rem' }}>Party-wise Results</h3>
        {results.map((r, i) => (
          <motion.div
            key={r.party_short + i}
            className="result-bar-container"
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <div className="result-bar-header">
              <span className="result-bar-label">{r.party_short || r.party_name}</span>
              <span className="result-bar-value">{r.seats_won} seats</span>
            </div>
            <div className="result-bar">
              <div
                className="result-bar-fill"
                style={{
                  width: `${(r.seats_won / maxSeats) * 100}%`,
                  background: r.party_color,
                }}
              >
                {r.vote_share > 2 && `${r.vote_share}%`}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Parliament Visualization */}
      {level === 'national' && results.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 12, fontSize: '0.95rem' }}>Parliament Composition</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center', padding: 12, background: 'var(--bg-card)', borderRadius: 'var(--radius)' }}>
            {results.flatMap(r =>
              Array.from({ length: Math.min(r.seats_won, r.seats_won) }, (_, i) => (
                <motion.div
                  key={`${r.party_short}-${i}`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: Math.random() * 0.8 }}
                  title={`${r.party_short || r.party_name}`}
                  style={{
                    width: 6, height: 6, borderRadius: '50%',
                    background: r.party_color,
                  }}
                />
              ))
            )}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 12, justifyContent: 'center' }}>
            {results.filter(r => r.seats_won >= 5).map(r => (
              <div key={r.party_short} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: r.party_color }} />
                {r.party_short}
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
