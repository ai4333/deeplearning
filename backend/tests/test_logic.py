import pytest
from datetime import date
from app.models import ParcelInput, Signal, AuthoritySource, AuthorityLevel, RiskDomain, AdvisoryStatus
from app.rules import RulesEngine
from app.inference_engine import InferenceEngine
from app.gate import AdvisoryGate

@pytest.fixture
def mock_parcel():
    return ParcelInput(
        parcel_id="TEST-001",
        signals=[
            Signal(
                source=AuthoritySource.BHOOMI,
                authority_level=AuthorityLevel.REVENUE,
                legal_weight=0.5,
                risk_domain=RiskDomain.TITLE_CONTINUITY,
                observation_date=date.today(),
                is_active=True,
                confidence_score=0.9,
                description="Normal ownership record"
            )
        ],
        legal_summary_text="Clear title seen in preliminary review."
    )

def test_deterministic_rule_violation(mock_parcel):
    # Add a violating signal
    mock_parcel.signals.append(Signal(
        source=AuthoritySource.GAZETTE,
        authority_level=AuthorityLevel.STATE,
        legal_weight=1.0,
        risk_domain=RiskDomain.ACQUISITION,
        observation_date=date.today(),
        is_active=True,
        confidence_score=1.0,
        description="ACQUISITION NOTIFICATION issued for road widening"
    ))
    
    is_violated, reason = RulesEngine.evaluate(mock_parcel)
    assert is_violated is True
    assert "ACQUISITION NOTIFICATION" in reason

def test_inference_and_gate_pass(mock_parcel):
    inference = InferenceEngine.run_inference(mock_parcel)
    status = AdvisoryGate.determine_status(inference)
    
    assert inference.litigation_prob < 0.4
    assert status == AdvisoryStatus.PASS

def test_inference_escalate_on_conflict(mock_parcel):
    # Add conflicting signal for the same domain
    mock_parcel.signals.append(Signal(
        source=AuthoritySource.KAVERI,
        authority_level=AuthorityLevel.REVENUE,
        legal_weight=0.9, # High mismatch compared to 0.5 in Bhoomi
        risk_domain=RiskDomain.TITLE_CONTINUITY,
        observation_date=date.today(),
        is_active=True,
        confidence_score=0.9,
        description="Mismatched registration record"
    ))
    
    inference = InferenceEngine.run_inference(mock_parcel)
    assert inference.dispute_prob > inference.litigation_prob
    status = AdvisoryGate.determine_status(inference)
    assert status == AdvisoryStatus.ESCALATE
