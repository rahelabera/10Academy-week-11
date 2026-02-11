import pymc as pm
import arviz as az
import numpy as np
import json
from pathlib import Path
from .utils import load_and_prepare_data
from ..app.config import Config

def run_change_point_model():
    print("Loading data...")
    df = load_and_prepare_data(Config.DATA_PATH)
    data = df["Log_Return"].values
    t = np.arange(len(data))

    print("Building model...")
    with pm.Model() as model:
        tau = pm.DiscreteUniform("tau", lower=10, upper=len(data)-10)
        mu1 = pm.Normal("mu1", mu=0, sigma=0.5)
        mu2 = pm.Normal("mu2", mu=0, sigma=0.5)
        sigma = pm.HalfNormal("sigma", sigma=0.5)

        mu = pm.math.switch(tau >= t, mu1, mu2)
        y = pm.Normal("y", mu=mu, sigma=sigma, observed=data)

        print("Sampling...")
        trace = pm.sample(2000, tune=1000, chains=4, target_accept=0.9, return_inferencedata=True)

    print("Saving results...")
    az.to_netcdf(trace, Path(Config.RESULTS_PATH) / "changepoint_posterior.nc")

    # Summary for API
    summary = az.summary(trace, var_names=["tau", "mu1", "mu2", "sigma"])
    most_likely_tau = int(az.summary(trace, var_names=["tau"])["mean"].iloc[0])

    change_date = df["Date"].iloc[most_likely_tau].strftime("%Y-%m-%d")

    result = {
        "most_likely_change_point_index": int(most_likely_tau),
        "most_likely_change_date": change_date,
        "mean_before": float(summary.loc["mu1", "mean"]),
        "mean_after": float(summary.loc["mu2", "mean"]),
        "sigma": float(summary.loc["sigma", "mean"]),
        "hdi_tau": [int(az.hdi(trace.posterior["tau"]).to_numpy()[0]),
                    int(az.hdi(trace.posterior["tau"]).to_numpy()[1])],
        "message": "Single change point model on log returns"
    }

    with open(Path(Config.RESULTS_PATH) / "change_points_summary.json", "w") as f:
        json.dump(result, f, indent=2)

    print("Done. Results saved.")
    return result


if __name__ == "__main__":
    run_change_point_model()