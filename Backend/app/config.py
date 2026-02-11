import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

class Config:
    DATA_PATH = os.getenv("DATA_PATH", str(BASE_DIR / "data" / "raw" / "brent_oil_prices.csv"))
    EVENTS_PATH = os.getenv("EVENTS_PATH", str(BASE_DIR / "data" / "external" / "oil_key_events.csv"))
    RESULTS_PATH = os.getenv("RESULTS_PATH", str(BASE_DIR / "results"))