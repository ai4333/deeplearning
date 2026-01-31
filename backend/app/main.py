from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import ParcelInput, RiskResponse, AdvisoryStatus, RiskInferenceOutput
from policy_config import DETERMINISTIC_FAIL_KEYWORDS

app = FastAPI(title="Land Authority Conflict Risk Platform API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

from rules import RulesEngine
from inference_engine import InferenceEngine
from gate import AdvisoryGate

# ... CORS middleware ...

@app.post("/submit-parcel", response_model=RiskResponse)
async def submit_parcel(parcel: ParcelInput):
    # 1. Deterministic Rules Engine
    is_violated, reason = RulesEngine.evaluate(parcel)
    if is_violated:
        return RiskResponse(
            parcel_id=parcel.parcel_id,
            advisory_status=AdvisoryStatus.FAIL,
            deterministic_violation=reason
        )

    # 2. Probabilistic Risk Inference
    inference_results = InferenceEngine.run_inference(parcel)
    
    # 3. Advisory Gate
    status = AdvisoryGate.determine_status(inference_results)

    return RiskResponse(
        parcel_id=parcel.parcel_id,
        advisory_status=status,
        inference_results=inference_results
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
