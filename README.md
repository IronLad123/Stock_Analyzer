# Stock Analyzer
https://stock-analyzer-pied.vercel.app/index.html
A clean stock analysis demo with financial statements, sentiment snapshots, and strategy inputs.

## Features
- Financial statements viewer (CSV-based)
- News sentiment feed (CSV-based)
- Strategy configuration UI (demo)
- Consistent UI and navigation across pages

## Pages
- `index.html` — home
- `analysis.html` — financial statements
- `sentiment.html` — sentiment feed
- `trading_bot.html` — strategy inputs
- `about.html` — project overview
- `contact.html` — contact form
- `term.html` — terms

## Project structure
- `assets/styles.css` — shared styling
- `assets/app.js` — shared interactions
- `data/` — CSV datasets and sample files
- `main.py` — indicator demo script
- `newsapi.py` — sentiment export script

## Run locally
Serve locally (recommended)
```bash
cd /Users/omsrivastava/Desktop/Stock_Analyzer
python3 -m http.server 8000 --bind 127.0.0.1
```

## Python scripts
Install requirements:
```bash
python3 -m pip install -r requirements.txt
```

Run trading signal script:
```bash
python3 main.py --csv data/sample_prices.csv
```

Run news sentiment export:
```bash
export NEWS_API_KEY="your_key_here"
python3 newsapi.py
```

## Notes
- Demo data is static.
- This project is for learning and portfolio use only. Not financial advice.

## Author
Om Srivastava
