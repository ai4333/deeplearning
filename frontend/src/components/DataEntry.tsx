import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Signal, AuthoritySource, AuthorityLevel } from '../types';
import { Plus, Trash2, Send, FileText, Database } from 'lucide-react';

interface DataEntryProps {
    onSubmit: (parcelId: string, signals: Signal[], summary: string) => void;
    isLoading: boolean;
}

const DataEntry: React.FC<DataEntryProps> = ({ onSubmit, isLoading }) => {
    const [parcelId, setParcelId] = useState('');
    const [signals, setSignals] = useState<Signal[]>([]);
    const [summary, setSummary] = useState('');

    const addSignal = () => {
        const newSignal: Signal = {
            source: AuthoritySource.BHOOMI,
            authority_level: AuthorityLevel.REVENUE,
            legal_weight: 0.5,
            risk_domain: "Title Continuity",
            observation_date: new Date().toISOString().split('T')[0],
            is_active: true,
            confidence_score: 0.8,
            description: ""
        };
        setSignals([...signals, newSignal]);
    };

    const removeSignal = (index: number) => {
        setSignals(signals.filter((_, i) => i !== index));
    };

    const updateSignal = (index: number, field: keyof Signal, value: any) => {
        const updated = [...signals];
        updated[index] = { ...updated[index], [field]: value };
        setSignals(updated);
    };

    return (
        <div className="data-entry">
            <section className="glass-panel main-form-panel">
                <div className="form-header">
                    <Database className="header-icon" />
                    <h2>Parcel Intelligence Input</h2>
                </div>

                <div className="input-group">
                    <label className="label-sub">Parcel Identifier</label>
                    <input
                        type="text"
                        placeholder="e.g. BLR-KA-560001-P1"
                        value={parcelId}
                        onChange={(e) => setParcelId(e.target.value)}
                        className="large-input"
                    />
                </div>

                <div className="signals-section">
                    <div className="signals-header">
                        <label className="label-sub">Legal Signals</label>
                        <button className="button-icon" onClick={addSignal}>
                            <Plus size={16} /> Add Signal
                        </button>
                    </div>

                    <div className="signals-list">
                        <AnimatePresence>
                            {signals.map((sig, idx) => (
                                <motion.div
                                    key={idx}
                                    className="signal-card glass-panel"
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.9, opacity: 0 }}
                                >
                                    <div className="card-top">
                                        <div className="field">
                                            <label>Source</label>
                                            <select value={sig.source} onChange={(e) => updateSignal(idx, 'source', e.target.value)}>
                                                {Object.values(AuthoritySource).map(s => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                        </div>
                                        <div className="field">
                                            <label>Authority</label>
                                            <select value={sig.authority_level} onChange={(e) => updateSignal(idx, 'authority_level', e.target.value)}>
                                                {Object.values(AuthorityLevel).map(l => <option key={l} value={l}>{l}</option>)}
                                            </select>
                                        </div>
                                        <div className="field">
                                            <label>Weight</label>
                                            <input type="number" step="0.1" min="0" max="1" value={sig.legal_weight} onChange={(e) => updateSignal(idx, 'legal_weight', parseFloat(e.target.value))} />
                                        </div>
                                        <button className="remove-btn" onClick={() => removeSignal(idx)}><Trash2 size={16} /></button>
                                    </div>
                                    <div className="card-bottom">
                                        <input
                                            placeholder="Brief description of the legal signal..."
                                            value={sig.description}
                                            onChange={(e) => updateSignal(idx, 'description', e.target.value)}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {signals.length === 0 && (
                            <p className="empty-signals">No signals added. Minimum 1 required for inference.</p>
                        )}
                    </div>
                </div>

                <div className="summary-section">
                    <div className="form-header">
                        <FileText className="header-icon" />
                        <label className="label-sub">Free-Text Legal Summary</label>
                    </div>
                    <textarea
                        rows={4}
                        placeholder="Paste summaries of court orders, sale deeds, or gazette notifications here..."
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                    ></textarea>
                </div>

                <div className="form-footer">
                    <button
                        className="button-primary submit-btn"
                        disabled={isLoading || !parcelId || signals.length === 0}
                        onClick={() => onSubmit(parcelId, signals, summary)}
                    >
                        {isLoading ? <div className="loader small"></div> : <><Send size={18} /> Forecast Risk Probabilities</>}
                    </button>
                </div>
            </section>

            <style>{`
                .data-entry { max-width: 900px; margin: 0 auto; }
                .main-form-panel { padding: 48px; }
                .form-header { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; color: var(--accent-blue); }
                .header-icon { color: var(--accent-blue); }
                .input-group { margin-bottom: 32px; }
                .large-input { width: 100%; font-size: 20px; font-weight: 600; padding: 16px; background: rgba(255,255,255,0.03); }
                .signals-section { margin-bottom: 40px; }
                .signals-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
                .button-icon { background: rgba(8)8, 166, 255, 0.1); border: 1px solid var(--accent-blue); color: var(--accent-blue); padding: 8px 16px; border-radius: 8px; font-weight: 600; display: flex; align-items: center; gap: 8px; cursor: pointer; }
                .signals-list { display: flex; flex-direction: column; gap: 16px; margin-bottom: 20px; }
                .signal-card { padding: 20px; background: rgba(255,255,255,0.02); }
                .card-top { display: flex; gap: 20px; align-items: flex-end; margin-bottom: 16px; }
                .field { display: flex; flex-direction: column; gap: 8px; flex: 1; }
                .field label { font-size: 11px; text-transform: uppercase; color: var(--text-dim); font-weight: 700; }
                .card-bottom input { width: 100%; background: transparent; border-top: none; border-left: none; border-right: none; border-radius: 0; padding: 8px 0; }
                .remove-btn { background: transparent; border: none; color: var(--text-dim); cursor: pointer; padding: 8px; transition: color 0.2s; }
                .remove-btn:hover { color: var(--accent-red); }
                .empty-signals { text-align: center; color: var(--text-dim); padding: 40px; border: 2px dashed var(--border-subtle); border-radius: 12px; }
                .summary-section textarea { width: 100%; margin-top: 12px; font-size: 15px; line-height: 1.6; padding: 20px; }
                .form-footer { display: flex; justify-content: flex-end; margin-top: 40px; }
                .submit-btn { padding: 16px 32px; font-size: 16px; box-shadow: 0 10px 20px rgba(8)8, 166, 255, 0.3); }
                .loader.small { width: 20px; height: 20px; border: 3px solid rgba(255,255,255,0.3); border-top-color: #fff; border-radius: 50%; animation: spin 0.8s linear infinite; }
                @keyframes spin { to { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
};

export default DataEntry;
