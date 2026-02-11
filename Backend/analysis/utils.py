import pandas as pd
import numpy as np

def load_and_prepare_data(path):
    df = pd.read_csv(path)
    df["Date"] = pd.to_datetime(df["Date"])
    df = df.sort_values("Date").reset_index(drop=True)
    df["Log_Price"] = np.log(df["Price"])
    df["Log_Return"] = df["Log_Price"].diff()
    return df.dropna(subset=["Log_Return"])