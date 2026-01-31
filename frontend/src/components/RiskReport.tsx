import React from 'react';
import { motion } from 'framer-motion';
import { RiskResponse, Signal } from '../types';
import ConflictView from './ConflictView';
import { Shield, AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface RiskReportProps {
    response: RiskResponse;
    signals: Signal[];
    onReset: () => void;
}

const RiskReport: React.FC<RiskReportProps> = ({ response, signals, onReset }) => {
    const { advisory_status, inference_results, deterministic_violation } = response;

    const getStatusConfig = () => {
        if (advisory_status === 'PASS') return { color: 'var(--accent-green)', icon: <CheckCircle /> };
        if (advisory_status === 'ESCALATE') return { color: 'var(--accent-amber)', icon: <AlertTriangle /> };
        return { color: 'var(--accent-red)', icon: <Shield /> };
    };

    const { color, icon } = getStatusConfig();

    return (
        <div className="risk-report">
            <div className="report-header">
                <motion.div
                    className="glass-panel status-card"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 100 }}
                >
                    <div className="status-icon" style={{ color }}>{icon}</div>
                    <div className="status-info">
                        <div className="label-sub">Advisory Status</div>
                        <h2 style={{ color }}>{advisory_status}</h2>
                    </div>
                </motion.div>

                {deterministic_violation && (
                    <motion.div
                        className="violation-panel"
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                    >
                        <strong>CRITICAL VIOLATION</strong>
                        <p>{deterministic_violation}</p>
                    </motion.div>
                )}
            </div>

            <div className="report-main">
                {inference_results && (
                    <div className="metrics-section">
                        <div className="metrics-grid">
                            <MetricCard label="Litigation Risk" value={inference_results.litigation_prob} delay={0.2} />
                            <MetricCard label="Authority Conflict" value={inference_results.dispute_prob} delay={0.3} />
                            <MetricCard label="Uncertainty" value={inference_results.uncertainty_score} delay={0.4} />
                        </div>
                    </div>
                )}

                <div className="details-grid">
                    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
                        <ConflictView signals={signals} />
                    </motion.div>

                    {inference_results && (
                        <motion.section
                            className="glass-panel explanations-panel"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            <div className="panel-header">
                                <Info size={18} />
                                <h3>Signal Attribution</h3>
                            </div>
                            <div className="explanation-list">
                                {inference_results.explanations.map((exp, idx) => (
                                    <motion.div
                                        key={idx}
                                        className="explanation-item"
                                        initial={{ x: -10, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: 0.7 + idx * 0.1 }}
                                    >
                                        <div className="exp-score">{(exp.contribution_score * 100).toFixed(0)}%</div>
                                        <div className="exp-text">{exp.description}</div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}
                </div>
            </div>

            <div className="report-footer">
                <p className="disclaimer">⚠️ {response.disclaimer}</p>
                <button className="button-secondary" onClick={onReset}>Enter New Data</button>
            </div>

            <style>{`
        .risk-report { display: flex; flex-direction: column; gap: 32px; }
        .report-header { display: grid; grid-template-columns: 1fr 1.5fr; gap: 24px; align-items: stretch; }
        .status-card { padding: 32px; display: flex; align-items: center; gap: 24px; border-left: 6px solid; }
        .status-icon svg { width: 48px; height: 48px; }
        .status-info h2 { font-size: 36px; margin: 0; }
        .violation-panel { background: rgba(248, 81, 73, 0.1); border: 1px solid var(--accent-red); padding: 24px; border-radius: 16px; color: var(--accent-red); }
        .violation-panel strong { display: block; font-size: 13px; margin-bottom: 8px; letter-spacing: 0.1em; }
        .metrics-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        .explanations-panel { padding: 32px; }
        .panel-header { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; color: var(--accent-blue); }
        .explanation-list { display: flex; flex-direction: column; gap: 12px; }
        .explanation-item { display: flex; gap: 16px; align-items: center; background: rgba(255,255,255,0.03); padding: 16px; border-radius: 12px; border: 1px solid var(--border-subtle); }
        .exp-score { font-family: 'JetBrains Mono'; font-weight: 700; color: var(--accent-blue); min-width: 60px; font-size: 18px; }
        .exp-text { font-size: 14px; color: var(--text-secondary); line-height: 1.5; }
        .report-footer { margin-top: 24px; display: flex; justify-content: space-between; align-items: center; }
        .disclaimer { font-size: 12px; color: var(--text-dim); font-style: italic; max-width: 600px; }
      `}</style>
        </div>
    );
};

const MetricCard: React.FC<{ label: string, value: number, delay: number }> = ({ label, value, delay }) => (
    <motion.div
        className="glass-panel metric-card"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay }}
    >
        <div className="metric-header">
            <span className="label-sub">{label}</span>
            <div className="metric-value">{(value * 100).toFixed(0)}<span className="unit">%</span></div>
        </div>
        <div className="metric-visual">
            <div className="metric-bar">
                <motion.div
                    className="metric-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${value * 100}%` }}
                    transition={{ duration: 1.2, delay: delay + 0.2, ease: "circOut" }}
                    style={{ backgroundColor: value > 0.6 ? 'var(--accent-red)' : value > 0.3 ? 'var(--accent-amber)' : 'var(--accent-blue)' }}
                ></motion.div>
            </div>
            <div className="metric-glow" style={{ boxShadow: `0 0 20px ${value > 0.6 ? 'var(--accent-red)' : value > 0.3 ? 'var(--accent-amber)' : 'var(--accent-blue)'}33` }}></div>
        </div>
        <style>{`
      .metric-card { padding: 32px; overflow: hidden; position: relative; }
      .metric-header { display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px; }
      .metric-value { font-size: 40px; font-weight: 800; font-family: 'Outfit'; }
      .metric-value .unit { font-size: 18px; color: var(--text-secondary); margin-left: 4px; }
      .metric-visual { position: relative; height: 8px; }
      .metric-bar { height: 100%; background: var(--border-subtle); border-radius: 4px; overflow: hidden; }
      .metric-fill { height: 100%; }
      .metric-glow { position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; }
    `}</style>
    </motion.div>
);

export default RiskReport;
