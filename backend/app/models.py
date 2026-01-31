from typing import List, Optional
from pydantic import BaseModel, Field
from enum import Enum
from datetime import date

class AuthoritySource(str, Enum):
    BHOOMI = "Bhoomi"
    KAVERI = "Kaveri"
    GAZETTE = "Gazette"
    KHATA = "Khata"

class AuthorityLevel(str, Enum):
    MUNICIPAL = "Municipal"
    REVENUE = "Revenue"
    STATE = "State"

class RiskDomain(str, Enum):
    TITLE_CONTINUITY = "Title Continuity"
    ACQUISITION = "Acquisition"
    ZONING = "Zoning"
    LITIGATION = "Litigation"
    ENCUMBRANCE = "Encumbrance"

class Signal(BaseModel):
    source: AuthoritySource
    authority_level: AuthorityLevel
    legal_weight: float = Field(..., ge=0, le=1)
    risk_domain: RiskDomain
    observation_date: date
    is_active: bool = True
    confidence_score: float = Field(..., ge=0, le=1)
    description: str
    metadata: Optional[dict] = None

class ParcelInput(BaseModel):
    parcel_id: str
    signals: List[Signal]
    legal_summary_text: Optional[str] = None

class AdvisoryStatus(str, Enum):
    PASS = "PASS"
    ESCALATE = "ESCALATE"
    FAIL = "FAIL"

class Explanation(BaseModel):
    signal_id: str
    contribution_score: float
    description: str

class RiskInferenceOutput(BaseModel):
    litigation_prob: float = Field(..., ge=0, le=1)
    dispute_prob: float = Field(..., ge=0, le=1)
    uncertainty_score: float = Field(..., ge=0, le=1)
    explanations: List[Explanation]

class RiskResponse(BaseModel):
    parcel_id: str
    advisory_status: AdvisoryStatus
    deterministic_violation: Optional[str] = None
    inference_results: Optional[RiskInferenceOutput] = None
    disclaimer: str = "This system is advisory only and does not certify ownership or title."
