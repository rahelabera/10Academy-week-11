from flask import Blueprint, jsonify
import pandas as pd
from ...app.config import Config

data_bp = Blueprint("data", __name__)

@data_bp.route("/prices", methods=["GET"])
def get_prices():
    try:
        df = pd.read_csv(Config.DATA_PATH)
        # Make sure date is string for JSON
        if "Date" in df.columns:
            df["Date"] = pd.to_datetime(df["Date"]).dt.strftime("%Y-%m-%d")
        data = df.to_dict(orient="records")
        return jsonify({"data": data, "count": len(data)})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@data_bp.route("/events", methods=["GET"])
def get_events():
    try:
        df = pd.read_csv(Config.EVENTS_PATH)
        data = df.to_dict(orient="records")
        return jsonify({"events": data, "count": len(data)})
    except Exception as e:
        return jsonify({"error": str(e)}), 500