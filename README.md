# TouchlineXI

**Premier League Match Prediction & Tactical Analytics Studio for Coaches and Analysts**

TouchlineXI is an applied machine learning web application built for football coaches, opposition analysts, and data practitioners. Trained on four seasons of real English Premier League match data (2023/24–2026/27), it pairs interpretable **Multinomial Logistic Regression** and **Poisson Expected Goals (GLM)** models with an interactive tactical pitch, real-time "what-if" game-plan simulation, and rest-of-season Monte Carlo forecasting.

---

## Core Capabilities

- **Match Lab & Tactical Pitch**: Select any Home and Away matchup across all 20 current Premier League clubs, compare formations (`4-3-3`, `4-2-3-1`, `3-4-2-1`, `4-4-2`, `3-5-2`), and inspect club zone strength indices (`xG/90`, `xGA/90`, Shot Accuracy %, Set-Piece Corners/90).
- **Coach Tactical What-If Lab**: Adjust pre-match tactical levers—attacking tempo (shot volume), clinical finishing, defensive block solidity (shots on target allowed), and set-piece focus—to quantify exact percentage-point shifts in Win / Draw / Loss probabilities relative to the model baseline.
- **Poisson Exact Scoreline Matrix**: Computes expected goals ($\lambda_H, \lambda_A$) via dual Poisson GLMs to render a 5×5 exact scoreline probability grid, most likely scoreline, Over/Under 2.5 Goals, and Both Teams to Score (BTTS) probabilities.
- **Explainable ML Attribution**: Breaks down every match prediction into standardized Home-vs-Away log-odds feature contributions so coaching staff can see *why* the model favors a side rather than trusting a black-box output.
- **Rest-of-Season Monte Carlo Simulator**: Runs 1,000 simulations of a selected club's remaining fixtures to estimate projected final points (mean and P10–P90 range), title pace, Top 4 likelihood, and relegation risk alongside the 2026/27 league table and Elo rankings.
- **Scouting Exports**: Download matchup scouting briefs (`JSON`) or full 2026/27 club metrics (`CSV`) directly from the browser.

---

## Dataset & Feature Engineering

All models are trained on historical English Premier League match records (`E0`) from [football-data.co.uk](https://www.google.com/search?q=https%3A%2F%2Fwww.football-data.co.uk%2Fenglandm.php), spanning **1,280 matches** from **August 11, 2023 to December 6, 2026**:

| Season | Matches | Date Range | Role in Validation |
| :--- | :---: | :--- | :--- |
| 2023/24 | 380 | Aug 11, 2023 – May 19, 2024 | Training (after 50-match warm-up) |
| 2024/25 | 380 | Aug 16, 2024 – May 25, 2025 | Training |
| 2025/26 | 380 | Aug 15, 2025 – May 24, 2026 | Training |
| 2026/27 | 140 | Aug 21, 2026 – Dec 6, 2026 | Chronological Holdout Test (MW 1–14) |

### Leak-Free Tactical Features

Every feature is computed strictly from matches played **prior** to kickoff, eliminating temporal leakage:

1. **Dynamic Elo Differential (`elo_diff`)**: Updated post-match with a +65 Home advantage, $K = 20$, goal-difference multiplier, and 20% seasonal regression to the mean.
2. **5-Match Rolling Form (`ppg_5_diff`, `gf_5_diff`, `ga_5_diff`)**: Recent points per game, goals scored, and defensive goals-conceded differentials.
3. **Chance Quality & Volume (`sot_5_diff`, `sot_conc_5_diff`, `shots_5_diff`)**: Rolling shots on target generated, shots on target conceded, and total shot volume differentials.
4. **Set-Piece & Pressing Signals (`corners_5_diff`, `fouls_5_diff`)**: Rolling corner-kick pressure and foul/pressing intensity differentials.
5. **Venue Split (`venue_ppg_diff`)**: Rolling 8-match home PPG for the home club minus rolling 8-match away PPG for the visiting club.

---

## Model Architecture & Holdout Evaluation

The training pipeline (`ml/train_pl_model.py`) uses `NumPy` and `SciPy` (`L-BFGS-B`) to fit:

- **Outcome Classifier**: L2-regularized 3-class Multinomial Logistic Regression ($\lambda = 25.0$) outputting calibrated `[P(Home), P(Draw), P(Away)]`.
- **Goal Expectancy Models**: Dual L2-regularized Poisson GLMs ($\lambda = 30.0$) predicting expected Home and Away goals ($\lambda_H, \lambda_A$).

### Chronological Out-of-Sample Results (2026/27 Holdout, $n = 140$)

| Model | Accuracy | Log-Loss ↓ | Brier Score ↓ | Macro F1 ↑ |
| :--- | :---: | :---: | :---: | :---: |
| **TouchlineXI Multinomial LogReg (10 Features)** | 42.1% | **1.0404** | 0.6276 | **0.3458** |
| Elo-Only Logistic Benchmark | 44.3% | 1.0406 | **0.6272** | 0.3270 |
| Class Prior / Home-Always Baseline | 42.1% | 1.0895 | 0.6594 | 0.1977 |

> **Why calibration matters more than raw accuracy:** Draws account for **30.0% (42/140)** of matches in the 2026/27 holdout window. TouchlineXI improves Multi-Class Log-Loss over the class-prior baseline (`1.0404` vs `1.0895`) and lifts Macro F1 across all three outcomes (`0.3458` vs `0.1977`), producing well-calibrated probabilities suited for tactical risk analysis. Live predictions in the app use weights refit on all 1,230 post-warm-up matches.

---

## Architecture & Repository Structure

TouchlineXI uses a **train-offline, infer-in-browser** architecture: Python trains and serializes the exact standardized scaler parameters, regression weights, and club profiles into `ml/model_bundle.json`, which is embedded into `index.html` so inference runs with zero latency and no backend server.

```text
TouchlineXI/
├── index.html                          # Self-contained interactive web app (Tailwind + Chart.js + JS ML engine)
├── vercel.json                         # Static hosting headers and configuration
├── .vercelignore                       # Excludes offline ML pipeline from static deployment
├── ml/
│   ├── train_pl_model.py               # Chronological feature engineering, L-BFGS-B training, and HTML build script
│   ├── model_bundle.json               # Serialized model weights, validation metrics, and 2026/27 club profiles
│   ├── template.html                   # Source frontend template compiled into index.html
│   └── requirements.txt                # Python dependencies (numpy, pandas, scipy)
└── .github/workflows/
    └── weekly-retrain.yml              # Scheduled weekly data refresh and automated retraining workflow
```

---

## Tech Stack

- **Machine Learning & Data**: Python 3.11, NumPy, pandas, SciPy (`L-BFGS-B` optimization)
- **Frontend & Visualization**: Vanilla JavaScript (in-browser ML inference), Tailwind CSS, Chart.js, inline SVG tactical pitch
- **Automation**: GitHub Actions (scheduled weekly model refresh)

---

## Disclaimer

TouchlineXI is designed for football analytics, coaching workflow exploration, and machine learning research. Match probabilities reflect historical statistical patterns and tactical parameter inputs, and are not intended for betting or financial advice.
