import React from 'react';
import { motion } from 'framer-motion';
import { Signal } from '../types';
import { Layers } from 'lucide-react';

interface ConflictViewProps {
    signals: Signal[];
}

const ConflictView: React.FC<ConflictViewProps> = ({ signals }) => {
    const domains = Array.from(new Set(signals.map(s => s.risk_domain)));

    return (
        <div className="conflict-view glass-panel">
            <div className="panel-header">
                <Layers size={18} />
                <h3>Authority Conflict Comparison</h3>
            </div>

            <div className="conflict-grid">
                {domains.map((domain, dIdx) => {
                    const domainSignals = signals.filter(s => s.risk_domain === domain);
                    if (domainSignals.length < 2) return null;

                    return (
                        <motion.div
                            key={domain}
                            className="domain-comparison"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8 + dIdx * 0.1 }}
                        >
                            <h4 className="label-sub">{domain}</h4>
                            <div className="comparison-cards">
                                {domainSignals.map((sig, idx) => (
                                    <div key={idx} className="comparison-card glass-panel small">
                                        <div className="card-header">
                                            <span className="source-tag">{sig.source}</span>
                                            <span className="level-tag">{sig.authority_level}</span>
                                        </div>
                                        <div className="card-body">
                                            <div className="weight-display">Weight: {sig.legal_weight}</div>
                                            <p>{sig.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="conflict-indicator">
                                {Math.max(...domainSignals.map(s => s.legal_weight)) - Math.min(...domainSignals.map(s => s.legal_weight)) > 0.4 ? (
                                    <motion.div
                                        className="conflict-tag high"
                                        animate={{ scale: [1, 1.05, 1] }}
                                        transition={{ repeat: Infinity, duration: 2 }}
                                    >
                                        ⚠️ High Contradiction Detected
                                    </motion.div>
                                ) : (
                                    <div className="conflict-tag low">✅ Consistent Alignment</div>
                                )}
                            </div>
                        </motion.div>
                    );
                })}
                {domains.every(d => signals.filter(s => s.risk_domain === d).length < 2) && (
                    <p className="empty-state">No multi-authority signals found for side-by-side comparison.</p>
                )}
            </div>

            <style>{`
        .conflict-view { padding: 32px; height: 100%; }
        .panel-header { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; color: var(--accent-blue); }
        .conflict-grid { display: flex; flex-direction: column; gap: 32px; }
        .domain-comparison { border-left: 2px solid var(--border-subtle); padding-left: 24px; }
        .comparison-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-top: 16px; }
        .comparison-card.small { padding: 16px; background: rgba(255,255,255,0.01); border-radius: 12px; }
        .source-tag { background: var(--accent-blue); color: var(--bg-deep); padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: 800; margin-right: 8px; }
        .level-tag { color: var(--text-dim); font-size: 10px; font-weight: 600; text-transform: uppercase; }
        .weight-display { font-family: 'JetBrains Mono'; font-size: 12px; color: var(--accent-amber); margin: 8px 0; font-weight: 700; }
        .card-body p { font-size: 12px; color: var(--text-secondary); line-height: 1.4; }
        .conflict-tag { margin-top: 16px; font-size: 11px; font-weight: 800; padding: 6px 16px; border-radius: 100px; display: inline-block; text-transform: uppercase; letter-spacing: 0.05em; }
        .conflict-tag.high { background: rgba(248, 81, 73, 0.1); color: var(--accent-red); border: 1px solid var(--accent-red); }
        .conflict-tag.low { background: rgba(63, 185, 80, 0.1); color: var(--accent-green); border: 1px solid var(--accent-green); }
        .empty-state { text-align: center; color: var(--text-dim); font-size: 13px; font-style: italic; padding: 40px 0; }
      `}</style>
        </div>
    );
};

export default ConflictView;
