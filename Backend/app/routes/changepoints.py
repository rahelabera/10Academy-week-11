from flask import Blueprint, jsonify
import json
from pathlib import Path
from ...app.config import Config

changepoints_bp = Blueprint("changepoints", __name__)

SUMMARY_FILE = Path(Config.RESULTS_PATH) / "change_points_summary.json"

@changepoints_bp.route("/changepoints", methods=["GET"])
def get_changepoints():
    if not SUMMARY_FILE.exists():
        return jsonify({
            "error": "Change point results not found. Run the model first.",
            "status": "not_ready"
        }), 404

    try:
        with open(SUMMARY_FILE, "r") as f:
            data = json.load(f)
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500