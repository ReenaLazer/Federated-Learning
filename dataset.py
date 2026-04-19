import yfinance as yf

ko = yf.download("KO", start="2018-01-01", end="2025-01-01")
ko.to_csv("KO.csv")

