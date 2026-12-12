# TouchlineXI — Premier League Coach & Analyst ML Studio

Interactive Premier League match prediction and tactical what-if studio powered by a leak-free **Multinomial Logistic Regression + Poisson Expected Goals (GLM)** model trained on real match data from `football-data.co.uk` (2023/24 – 2026/27).

## Deploy to Vercel

1. Push these files to your GitHub repository (`main` branch).
2. In Vercel → **Settings → Build and Deployment**, ensure **Framework Preset** is **Other** (and **Output Directory** is `.`).
3. Deploy — `.vercelignore` excludes `ml/` so Vercel serves `index.html` cleanly as a static site.

## Retrain Locally

```bash
pip install -r ml/requirements.txt
python3 ml/train_pl_model.py
```
