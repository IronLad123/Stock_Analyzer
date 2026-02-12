import argparse
import time

import pandas as pd
from ta.trend import EMAIndicator
from ta.volatility import AverageTrueRange

class Trade:
    def __init__(self, csv_path: str):
        self.df = pd.read_csv(csv_path)
        self.df['Signal'] = 0

    def calculate_indicators(self):
        atr = AverageTrueRange(high=self.df['High'], low=self.df['Low'], close=self.df['Close'], window=10)
        self.df['ATR'] = atr.average_true_range()
        self.df['ATRL'] = self.df['Close'] - 3 * self.df['ATR']
        self.df['ATRH'] = self.df['Close'] + 3 * self.df['ATR']
        ema = EMAIndicator(close=self.df['Close'], window=100)
        self.df['EMA100'] = ema.ema_indicator()

    def generate_signals(self):
        for i in range(1, len(self.df)):
            if self.df.loc[i - 1, 'Close'] < self.df.loc[i, 'ATRL'] and self.df.loc[i, 'Close'] < self.df.loc[i, 'EMA100']:
                self.df.loc[i, 'Signal'] = 1
            elif self.df.loc[i - 1, 'Close'] > self.df.loc[i, 'ATRH'] and self.df.loc[i, 'Close'] > self.df.loc[i, 'EMA100']:
                self.df.loc[i, 'Signal'] = -1
            else:
                self.df.loc[i, 'Signal'] = 0

    def execute_trade(self):
        if self.df['Signal'].iloc[-1] == 1:
            print("Placing a buy order...")
        elif self.df['Signal'].iloc[-1] == -1:
            print("Placing a sell order...")
        else:
            print("No order placed.")

    def run_strategy(self):
        self.calculate_indicators()
        self.generate_signals()
        self.execute_trade()

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Simple trading signal runner.")
    parser.add_argument(
        "--csv",
        required=True,
        help="Path to a CSV file with columns: High, Low, Close",
    )
    parser.add_argument(
        "--sleep",
        type=int,
        default=60,
        help="Seconds between runs (default: 60).",
    )
    args = parser.parse_args()

    trade_bot = Trade(args.csv)
    while True:
        trade_bot.run_strategy()
        time.sleep(args.sleep)
