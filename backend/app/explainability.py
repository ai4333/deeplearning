from typing import List
from models import Signal, Explanation

class ExplainabilityEngine:
    @staticmethod
    def generate_explanations(signals: List[Signal], litigation_prob: float, dispute_prob: float) -> List[Explanation]:
        explanations = []
        
        # Simple attribution based on signal weight and confidence
        # In Phase 1, we use a heuristic approach
        for signal in signals:
            # Impact is proportional to legal_weight * confidence_score
            impact = (signal.legal_weight * signal.confidence_score)
            
            # Normalize impact (mock logic for Phase 1)
            contribution = round(impact / len(signals) if signals else 0, 2)
            
            summary = f"Source {signal.source.value} ({signal.authority_level.value}) indicates {signal.risk_domain.value} risk. " \
                      f"Confidence: {signal.confidence_score}. "
            
            if signal.legal_weight > 0.7:
                summary += "This signal has high legal weight."
            
            explanations.append(Explanation(
                signal_id=str(hash(signal.description)), # Simple ID generation
                contribution_score=contribution,
                description=summary
            ))
            
        return explanations
