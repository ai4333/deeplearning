from datetime import date
from typing import List
from models import Signal, ParcelInput, RiskInferenceOutput
from policy_config import AUTHORITY_WEIGHTS, SOURCE_MULTIPLIERS, STALENESS_THRESHOLD_DAYS, STALENESS_PENALTY_FACTOR
from explainability import ExplainabilityEngine

class InferenceEngine:
    @staticmethod
    def run_inference(parcel: ParcelInput) -> RiskInferenceOutput:
        signals = parcel.signals
        if not signals:
            return RiskInferenceOutput(
                litigation_prob=0,
                dispute_prob=0,
                uncertainty_score=1.0, # Complete uncertainty
                explanations=[]
            )

        total_litigation_score = 0.0
        total_dispute_score = 0.0
        total_weight = 0.0
        
        # Track authority signals for conflict detection
        authority_domain_map = {}

        for signal in signals:
            # 1. Calculate Base Weight
            base_weight = AUTHORITY_WEIGHTS.get(signal.authority_level, 0.5)
            multiplier = SOURCE_MULTIPLIERS.get(signal.source, 1.0)
            adjusted_weight = base_weight * multiplier
            
            # 2. Temporal Decay
            days_old = (date.today() - signal.observation_date).days
            if days_old > STALENESS_THRESHOLD_DAYS:
                adjusted_weight *= STALENESS_PENALTY_FACTOR
            
            # 3. Aggregate Probabilities (Heuristic)
            total_litigation_score += (signal.legal_weight * adjusted_weight * signal.confidence_score)
            total_weight += adjusted_weight
            
            # 4. Conflict Detection
            key = f"{signal.risk_domain.value}"
            if key not in authority_domain_map:
                authority_domain_map[key] = []
            authority_domain_map[key].append(signal)

        # Calculate high-level dispute probability based on conflicts
        conflict_penalty = 0.0
        for domain, domain_signals in authority_domain_map.items():
            if len(domain_signals) > 1:
                # Check for significant mismatch in legal_weight between authorities
                weights = [s.legal_weight for s in domain_signals]
                if max(weights) - min(weights) > 0.4:
                    conflict_penalty += 0.3 # Heavy penalty for authority contradiction

        # Normalize Scores
        litigation_prob = min(total_litigation_score / (total_weight if total_weight > 0 else 1), 1.0)
        dispute_prob = min(litigation_prob + conflict_penalty, 1.0)
        
        # Uncertainty Score: based on number of signals and missing domains
        # Assume professional users expect signals from at least 3 sources
        uncertainty_score = max(0.0, 1.0 - (len(signals) / 4.0))

        # Generate Explanations
        explanations = ExplainabilityEngine.generate_explanations(signals, litigation_prob, dispute_prob)

        return RiskInferenceOutput(
            litigation_prob=round(litigation_prob, 2),
            dispute_prob=round(dispute_prob, 2),
            uncertainty_score=round(uncertainty_score, 2),
            explanations=explanations
        )
