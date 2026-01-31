import subprocess
import time
import os
import sys

def run():
    root_dir = os.path.dirname(os.path.abspath(__file__))
    backend_dir = os.path.join(root_dir, "backend", "app")
    frontend_dir = os.path.join(root_dir, "frontend")

    print("🚀 Starting Land Authority Conflict Risk Platform...")

    # Start Backend
    print("Starting Backend (FastAPI)...")
    backend_process = subprocess.Popen(
        [sys.executable, "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"],
        cwd=backend_dir
    )

    # Start Frontend
    print("Starting Frontend (Vite)...")
    # Note: Assumes npm is installed and dependencies are met
    # For this environment, we just show the intention
    frontend_process = subprocess.Popen(
        ["npm", "run", "dev"],
        cwd=frontend_dir,
        shell=True
    )

    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\nShutting down...")
        backend_process.terminate()
        frontend_process.terminate()

if __name__ == "__main__":
    run()
