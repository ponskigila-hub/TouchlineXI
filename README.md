# TacticalXI ML — Premier League Coach & Analyst Predictor

Interactive Premier League match prediction and tactical what-if studio powered by a leak-free **Multinomial Logistic Regression + Poisson Expected Goals (GLM)** pipeline trained on real match data from `football-data.co.uk` (Seasons 2023/24 – 2026/27).

## Deploy to Vercel (via GitHub)

1. Unzip this folder and push it to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: TacticalXI ML"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Open [Vercel](https://vercel.com/new) and import your GitHub repository.
3. Keep **Framework Preset: Other**, leave **Build Command** empty, and keep **Output Directory** as `.` (root).
4. Click **Deploy** — Vercel serves `index.html` immediately.

## Retrain with Fresh Matchweek Data

Run locally anytime after new Premier League fixtures:
```bash
pip install -r requirements.txt
python3 ml/train_pl_model.py
```

Or enable **GitHub Actions** (`Weekly Premier League ML Retrain` in `.github/workflows/weekly-retrain.yml`) to automatically download the latest `2627/E0.csv`, retrain the model, rebuild `index.html`, and trigger an automatic Vercel redeploy every Monday.
# TouchlineXI
