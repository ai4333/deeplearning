from models import AuthoritySource, AuthorityLevel

# Base authority level weights
AUTHORITY_WEIGHTS = {
    AuthorityLevel.STATE: 1.0,
    AuthorityLevel.REVENUE: 0.8,
    AuthorityLevel.MUNICIPAL: 0.5
}

# Source-specific multipliers
SOURCE_MULTIPLIERS = {
    AuthoritySource.GAZETTE: 1.2,
    AuthoritySource.BHOOMI: 1.0,
    AuthoritySource.KAVERI: 0.9,
    AuthoritySource.KHATA: 0.8
}

# Temporal decay settings (in days)
STALENESS_THRESHOLD_DAYS = 365 * 2  # 2 years
STALENESS_PENALTY_FACTOR = 0.5

# Advisory Gate Thresholds
ESCALATE_LITIGATION_THRESHOLD = 0.4
ESCALATE_DISPUTE_THRESHOLD = 0.5
UNCERTAINTY_THRESHOLD_HIGH = 0.6

# Deterministic keywords/flags that trigger FAIL
DETERMINISTIC_FAIL_KEYWORDS = [
    "ACQUISITION NOTIFICATION",
    "COURT STAY ORDER",
    "GOVERNMENT LAND CLASSIFICATION",
    "PROHIBITED FOR REGISTRATION"
]
