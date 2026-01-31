from typing import List, Optional, Tuple
from models import Signal, ParcelInput
from policy_config import DETERMINISTIC_FAIL_KEYWORDS

class RulesEngine:
    @staticmethod
    def evaluate(parcel: ParcelInput) -> Tuple[bool, Optional[str]]:
        """
        Evaluates the parcel against deterministic legal rules.
        Returns (is_violated, reason).
        """
        # Check signal descriptions
        for signal in parcel.signals:
            for keyword in DETERMINISTIC_FAIL_KEYWORDS:
                if keyword.lower() in signal.description.lower():
                    return True, f"Deterministic Violation: '{keyword}' found in signal source '{signal.source.value}'"
                
        # Check legal summary text
        if parcel.legal_summary_text:
            for keyword in DETERMINISTIC_FAIL_KEYWORDS:
                if keyword.lower() in parcel.legal_summary_text.lower():
                    return True, f"Deterministic Violation: '{keyword}' found in legal summary text"

        # Check for specific authority level violations (Example: Govt land in Revenue records)
        # This can be expanded based on specific legal constraints
        
        return False, None
