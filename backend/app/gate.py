from models import AdvisoryStatus, RiskInferenceOutput
from policy_config import ESCALATE_LITIGATION_THRESHOLD, ESCALATE_DISPUTE_THRESHOLD, UNCERTAINTY_THRESHOLD_HIGH

class AdvisoryGate:
    @staticmethod
    def determine_status(inference: RiskInferenceOutput) -> AdvisoryStatus:
        # ML outcomes can only cause ESCALATE
        if inference.litigation_prob >= ESCALATE_LITIGATION_THRESHOLD:
            return AdvisoryStatus.ESCALATE
        
        if inference.dispute_prob >= ESCALATE_DISPUTE_THRESHOLD:
            return AdvisoryStatus.ESCALATE
        
        if inference.uncertainty_score >= UNCERTAINTY_THRESHOLD_HIGH:
            return AdvisoryStatus.ESCALATE
            
        return AdvisoryStatus.PASS
