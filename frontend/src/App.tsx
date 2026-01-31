import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DataEntry from './components/DataEntry';
import RiskReport from './components/RiskReport';
import Scene3D from './components/Scene3D';
import { Signal, RiskResponse } from './types';
import './index.css';

const App: React.FC = () => {
  const [response, setResponse] = useState<RiskResponse | null>(null);
  const [signals, setSignals] = useState<Signal[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (parcelId: string, inputSignals: Signal[], summary: string) => {
    setIsLoading(true);
    setError(null);
    setSignals(inputSignals);
    try {
      const res = await fetch('http://localhost:8000/submit-parcel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ parcel_id: parcelId, signals: inputSignals, legal_summary_text: summary }),
      });
      if (!res.ok) throw new Error('API request failed');
      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Scene3D />

      <header className="main-header">
        <motion.div
          className="logo"
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="logo-icon">🛡️</span>
          <h1>Land Authority Conflict Risk Platform</h1>
        </motion.div>
        <motion.div
          className="system-badge"
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          PHASE-1 RESEARCH SYSTEM
        </motion.div>
      </header>

      <main className="main-content">
        <AnimatePresence mode="wait">
          {!response ? (
            <motion.div
              key="input"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <DataEntry onSubmit={handleSubmit} isLoading={isLoading} />
            </motion.div>
          ) : (
            <motion.div
              key="output"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <RiskReport response={response} signals={signals} onReset={() => setResponse(null)} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {error && (
            <motion.div
              className="error-toast"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="main-footer">
        <p>© 2026 GovTech Legal Intelligence. Institutional Use Only.</p>
      </footer>

      <style>{`
        .app-container {
          min-height: 100vh;
          padding: 40px;
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
          color: var(--text-primary);
        }
        .main-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 60px;
          position: relative;
          z-index: 10;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .logo h1 {
          font-size: 28px;
          font-weight: 800;
          letter-spacing: -0.02em;
          background: linear-gradient(135deg, #ffffff 0%, #8b949e 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .system-badge {
          background: rgba(8)8, 166, 255, 0.1);
          padding: 6px 16px;
          border-radius: 100px;
          font-size: 13px;
          font-weight: 700;
          color: var(--accent-blue);
          border: 1px solid rgba(8)8, 166, 255, 0.3);
          backdrop-filter: blur(10px);
        }
        .main-content {
            position: relative;
            z-index: 5;
        }
        .error-toast {
          position: fixed;
          bottom: 30px;
          right: 30px;
          background: var(--accent-red);
          color: white;
          padding: 16px 28px;
          border-radius: 12px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
          font-weight: 600;
          z-index: 100;
        }
        .main-footer {
            margin-top: 60px;
            text-align: center;
            opacity: 0.5;
            font-size: 12px;
            letter-spacing: 0.05em;
        }
      `}</style>
    </div>
  );
};

export default App;
