export type AuthoritySource = 'Bhoomi' | 'Kaveri' | 'Gazette' | 'Khata';
export type AuthorityLevel = 'Municipal' | 'Revenue' | 'State';
export type RiskDomain = 'Title Continuity' | 'Acquisition' | 'Zoning' | 'Litigation' | 'Encumbrance';
export type AdvisoryStatus = 'PASS' | 'ESCALATE' | 'FAIL';

export interface Signal {
    source: AuthoritySource;
    authority_level: AuthorityLevel;
    legal_weight: number;
    risk_domain: RiskDomain;
    observation_date: string;
    is_active: boolean;
    confidence_score: number;
    description: string;
}

export interface Explanation {
    signal_id: string;
    contribution_score: number;
    description: string;
}

export interface RiskInferenceOutput {
    litigation_prob: number;
    dispute_prob: number;
    uncertainty_score: number;
    explanations: Explanation[];
}

export interface RiskResponse {
    parcel_id: string;
    advisory_status: AdvisoryStatus;
    deterministic_violation?: string;
    inference_results?: RiskInferenceOutput;
    disclaimer: string;
}
