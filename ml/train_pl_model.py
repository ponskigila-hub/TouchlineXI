"""
TacticalXI ML — Standalone Premier League Training & Build Pipeline
Downloads the latest Premier League CSVs from football-data.co.uk (2023/24 – 2026/27),
trains L2-regularized Multinomial Logistic Regression + Poisson Expected Goals (GLM),
exports ml/model_bundle.json, and rebuilds root index.html for Vercel deployment.
"""

import json
import os
import urllib.request
from collections import defaultdict

import numpy as np
import pandas as pd
from scipy.optimize import minimize

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT_DIR, "data")
ML_DIR = os.path.join(ROOT_DIR, "ml")
os.makedirs(DATA_DIR, exist_ok=True)
os.makedirs(ML_DIR, exist_ok=True)

SEASONS = ["2324", "2425", "2526", "2627"]
UA = "Mozilla/5.0 (compatible; TacticalXI-ML/1.0)"

FEATURE_NAMES = [
    "elo_diff",
    "ppg_5_diff",
    "gf_5_diff",
    "ga_5_diff",
    "sot_5_diff",
    "sot_conc_5_diff",
    "shots_5_diff",
    "corners_5_diff",
    "fouls_5_diff",
    "venue_ppg_diff",
]
FEATURE_LABELS = {
    "elo_diff": "Elo Rating Differential",
    "ppg_5_diff": "5-Match Form (PPG Diff)",
    "gf_5_diff": "5-Match Goals Scored Diff",
    "ga_5_diff": "5-Match Defensive Solidity",
    "sot_5_diff": "Shots on Target Diff",
    "sot_conc_5_diff": "SOT Allowed Solidity",
    "shots_5_diff": "Shot Volume Diff",
    "corners_5_diff": "Set-Piece / Corner Edge",
    "fouls_5_diff": "Pressing / Foul Intensity",
    "venue_ppg_diff": "Home vs Away Venue Split",
}



def download_data(refresh_current=True):
    for s in SEASONS:
        path = os.path.join(DATA_DIR, f"E0_{s}.csv")
        if os.path.exists(path) and not (refresh_current and s == SEASONS[-1]):
            continue
        url = f"https://www.football-data.co.uk/mmz4281/{s}/E0.csv"
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=30) as r:
            with open(path, "wb") as f:
                f.write(r.read())
        print(f"Downloaded {url} -> {path}")

def load_matches():
    download_data()
    frames = []
    for s in SEASONS:
        path = os.path.join(DATA_DIR, f"E0_{s}.csv")
        df = pd.read_csv(path)
        df = df.dropna(subset=["Date", "HomeTeam", "AwayTeam", "FTHG", "FTAG", "FTR"]).copy()
        df["Season"] = f"20{s[:2]}/{s[2:]}"
        df["DateParsed"] = pd.to_datetime(df["Date"], dayfirst=True, errors="coerce")
        df = df.dropna(subset=["DateParsed"])
        for col in ["FTHG", "FTAG", "HS", "AS", "HST", "AST", "HF", "AF", "HC", "AC", "HY", "AY"]:
            df[col] = pd.to_numeric(df[col], errors="coerce").fillna(0.0)
        for col in ["HxG", "AxG"]:
            if col in df.columns:
                df[col] = pd.to_numeric(df[col], errors="coerce")
            else:
                df[col] = np.nan
        frames.append(df)
    full = pd.concat(frames, ignore_index=True)
    full = full.sort_values(["DateParsed", "HomeTeam"]).reset_index(drop=True)
    return full


def rolling_mean(history, key, window=5, default=0.0):
    if not history:
        return default
    return float(np.mean([m[key] for m in history[-window:]]))


def engineer_features(df):
    elo = defaultdict(lambda: 1500.0)
    team_hist = defaultdict(list)
    home_hist = defaultdict(list)
    away_hist = defaultdict(list)
    h2h_records = defaultdict(list)

    prev_season = None
    rows = []

    for idx, r in df.iterrows():
        season = r["Season"]
        if prev_season is not None and season != prev_season:
            for t in list(elo.keys()):
                elo[t] = 1500.0 + 0.80 * (elo[t] - 1500.0)
        prev_season = season

        h, a = r["HomeTeam"], r["AwayTeam"]
        eh, ea = elo[h], elo[a]
        h_hist, a_hist = team_hist[h], team_hist[a]

        rows.append(
            {
                "idx": idx,
                "Season": season,
                "Date": r["DateParsed"].strftime("%Y-%m-%d"),
                "HomeTeam": h,
                "AwayTeam": a,
                "FTHG": int(r["FTHG"]),
                "FTAG": int(r["FTAG"]),
                "FTR": r["FTR"],
                "elo_diff": eh - ea,
                "ppg_5_diff": rolling_mean(h_hist, "pts", 5, 1.35) - rolling_mean(a_hist, "pts", 5, 1.35),
                "gf_5_diff": rolling_mean(h_hist, "gf", 5, 1.4) - rolling_mean(a_hist, "gf", 5, 1.4),
                "ga_5_diff": rolling_mean(a_hist, "ga", 5, 1.4) - rolling_mean(h_hist, "ga", 5, 1.4),
                "sot_5_diff": rolling_mean(h_hist, "sot", 5, 4.5) - rolling_mean(a_hist, "sot", 5, 4.5),
                "sot_conc_5_diff": rolling_mean(a_hist, "sot_c", 5, 4.5) - rolling_mean(h_hist, "sot_c", 5, 4.5),
                "shots_5_diff": rolling_mean(h_hist, "shots", 5, 13.0) - rolling_mean(a_hist, "shots", 5, 13.0),
                "corners_5_diff": rolling_mean(h_hist, "corners", 5, 5.2) - rolling_mean(a_hist, "corners", 5, 5.2),
                "fouls_5_diff": rolling_mean(h_hist, "fouls", 5, 11.0) - rolling_mean(a_hist, "fouls", 5, 11.0),
                "venue_ppg_diff": rolling_mean(home_hist[h], "pts", 8, 1.55) - rolling_mean(away_hist[a], "pts", 8, 1.15),
            }
        )

        # Strictly post-match updates (zero data leakage)
        hg, ag = int(r["FTHG"]), int(r["FTAG"])
        h_pts = 3 if hg > ag else (1 if hg == ag else 0)
        a_pts = 3 if ag > hg else (1 if hg == ag else 0)
        h_res = "W" if hg > ag else ("D" if hg == ag else "L")
        a_res = "W" if ag > hg else ("D" if hg == ag else "L")

        h_entry = {
            "date": r["DateParsed"].strftime("%Y-%m-%d"),
            "season": season,
            "opp": a,
            "venue": "H",
            "gf": hg,
            "ga": ag,
            "pts": h_pts,
            "res": h_res,
            "shots": float(r["HS"]),
            "shots_c": float(r["AS"]),
            "sot": float(r["HST"]),
            "sot_c": float(r["AST"]),
            "corners": float(r["HC"]),
            "corners_c": float(r["AC"]),
            "fouls": float(r["HF"]),
            "yellows": float(r["HY"]),
            "xg": None if pd.isna(r["HxG"]) else float(r["HxG"]),
            "xga": None if pd.isna(r["AxG"]) else float(r["AxG"]),
        }
        a_entry = {
            "date": r["DateParsed"].strftime("%Y-%m-%d"),
            "season": season,
            "opp": h,
            "venue": "A",
            "gf": ag,
            "ga": hg,
            "pts": a_pts,
            "res": a_res,
            "shots": float(r["AS"]),
            "shots_c": float(r["HS"]),
            "sot": float(r["AST"]),
            "sot_c": float(r["HST"]),
            "corners": float(r["AC"]),
            "corners_c": float(r["HC"]),
            "fouls": float(r["AF"]),
            "yellows": float(r["AY"]),
            "xg": None if pd.isna(r["AxG"]) else float(r["AxG"]),
            "xga": None if pd.isna(r["HxG"]) else float(r["HxG"]),
        }
        team_hist[h].append(h_entry)
        team_hist[a].append(a_entry)
        home_hist[h].append(h_entry)
        away_hist[a].append(a_entry)

        pair_key = "|".join(sorted([h, a]))
        h2h_records[pair_key].append(
            {
                "date": r["DateParsed"].strftime("%Y-%m-%d"),
                "season": season,
                "home": h,
                "away": a,
                "hg": hg,
                "ag": ag,
                "ftr": r["FTR"],
            }
        )

        exp_h = 1.0 / (1.0 + 10.0 ** ((ea - (eh + 65.0)) / 400.0))
        act_h = 1.0 if hg > ag else (0.5 if hg == ag else 0.0)
        gd = abs(hg - ag)
        mult = 1.0 if gd <= 1 else (1.5 if gd == 2 else (1.75 + (gd - 3) / 8.0))
        delta = 20.0 * mult * (act_h - exp_h)
        elo[h] += delta
        elo[a] -= delta

    return pd.DataFrame(rows), elo, team_hist, home_hist, away_hist, h2h_records


def softmax(logits):
    z = logits - np.max(logits, axis=1, keepdims=True)
    e = np.exp(z)
    return e / np.sum(e, axis=1, keepdims=True)


def fit_multinomial_logreg(X, y, l2_reg=2.5, n_classes=3):
    n, d = X.shape
    y_oh = np.eye(n_classes)[y]

    def loss_and_grad(params):
        W = params[: n_classes * d].reshape(n_classes, d)
        b = params[n_classes * d :]
        logits = X @ W.T + b
        probs = softmax(logits)
        eps = 1e-12
        nll = -np.mean(np.sum(y_oh * np.log(np.clip(probs, eps, 1.0)), axis=1))
        reg = 0.5 * (l2_reg / n) * np.sum(W * W)
        diff = (probs - y_oh) / n
        grad_W = diff.T @ X + (l2_reg / n) * W
        grad_b = np.sum(diff, axis=0)
        return nll + reg, np.concatenate([grad_W.ravel(), grad_b])

    init = np.zeros(n_classes * d + n_classes)
    res = minimize(loss_and_grad, init, jac=True, method="L-BFGS-B")
    W = res.x[: n_classes * d].reshape(n_classes, d)
    b = res.x[n_classes * d :]
    return W, b


def predict_proba_logreg(X, W, b):
    return softmax(X @ W.T + b)


def fit_poisson_glm(X, y, l2_reg=10.0):
    n, d = X.shape

    def loss_and_grad(params):
        w = params[:d]
        b = params[d]
        eta = np.clip(X @ w + b, -5.0, 5.0)
        mu = np.exp(eta)
        loss = np.mean(mu - y * eta) + 0.5 * (l2_reg / n) * np.sum(w * w)
        diff = (mu - y) / n
        grad_w = X.T @ diff + (l2_reg / n) * w
        grad_b = np.sum(diff)
        return loss, np.concatenate([grad_w, [grad_b]])

    init = np.zeros(d + 1)
    init[d] = np.log(max(np.mean(y), 0.1))
    res = minimize(loss_and_grad, init, jac=True, method="L-BFGS-B")
    return res.x[:d], float(res.x[d])


def eval_metrics(y_true, probs):
    n_classes = 3
    y_oh = np.eye(n_classes)[y_true]
    preds = probs.argmax(axis=1)
    acc = float(np.mean(preds == y_true))
    ll = float(-np.mean(np.sum(y_oh * np.log(np.clip(probs, 1e-12, 1.0)), axis=1)))
    brier = float(np.mean(np.sum((probs - y_oh) ** 2, axis=1)))
    cm = np.zeros((3, 3), dtype=int)
    for yt, yp in zip(y_true, preds):
        cm[yt, yp] += 1
    f1s = []
    for c in range(3):
        tp = cm[c, c]
        fp = cm[:, c].sum() - tp
        fn = cm[c, :].sum() - tp
        f1s.append((2 * tp) / max(2 * tp + fp + fn, 1))
    return {
        "accuracy": round(acc, 4),
        "log_loss": round(ll, 4),
        "brier": round(brier, 4),
        "macro_f1": round(float(np.mean(f1s)), 4),
        "confusion_matrix": cm.tolist(),
    }


def main():
    df = load_matches()
    feat_df, elo, team_hist, home_hist, away_hist, h2h_records = engineer_features(df)

    train_df = feat_df[(feat_df["Season"] != "2026/27") & (feat_df["idx"] >= 50)].copy()
    test_df = feat_df[feat_df["Season"] == "2026/27"].copy()

    label_map = {"H": 0, "D": 1, "A": 2}
    y_train = train_df["FTR"].map(label_map).values
    y_test = test_df["FTR"].map(label_map).values

    X_train = train_df[FEATURE_NAMES].values
    X_test = test_df[FEATURE_NAMES].values

    mean_tr = X_train.mean(axis=0)
    std_tr = np.where(X_train.std(axis=0) == 0, 1.0, X_train.std(axis=0))
    X_train_s = (X_train - mean_tr) / std_tr
    X_test_s = (X_test - mean_tr) / std_tr

    # Full 10-feature Multinomial Logistic Regression
    W_tr, b_tr = fit_multinomial_logreg(X_train_s, y_train, l2_reg=25.0)
    probs_test = predict_proba_logreg(X_test_s, W_tr, b_tr)
    logreg_metrics = eval_metrics(y_test, probs_test)

    # Elo-Only Benchmark
    W_elo, b_elo = fit_multinomial_logreg(X_train_s[:, :1], y_train, l2_reg=5.0)
    elo_probs = predict_proba_logreg(X_test_s[:, :1], W_elo, b_elo)
    elo_metrics = eval_metrics(y_test, elo_probs)

    # Home-Always / Class Prior Baseline
    priors = np.bincount(y_train, minlength=3) / len(y_train)
    prior_probs = np.tile(priors, (len(y_test), 1))
    prior_metrics = eval_metrics(y_test, prior_probs)

    # Fit Production Models on ALL available data (post warm-up) for live 2026/27 inference
    all_valid = feat_df[feat_df["idx"] >= 50].copy()
    X_all = all_valid[FEATURE_NAMES].values
    y_all = all_valid["FTR"].map(label_map).values
    mean_all = X_all.mean(axis=0)
    std_all = np.where(X_all.std(axis=0) == 0, 1.0, X_all.std(axis=0))
    X_all_s = (X_all - mean_all) / std_all

    W_full, b_full = fit_multinomial_logreg(X_all_s, y_all, l2_reg=25.0)
    pw_h, pb_h = fit_poisson_glm(X_all_s, all_valid["FTHG"].values, l2_reg=30.0)
    pw_a, pb_a = fit_poisson_glm(X_all_s, all_valid["FTAG"].values, l2_reg=30.0)

    # Build 2026/27 Team Profiles
    teams_2627 = sorted(test_df["HomeTeam"].unique().tolist())
    team_profiles = {}
    standings = []
    # The starting XIs are not in the match CSVs: carry them over, otherwise every retrain would delete all players from the app.
    old_path = os.path.join(ML_DIR, "model_bundle.json")
    old_teams = json.load(open(old_path, encoding="utf-8"))["teams"] if os.path.exists(old_path) else {}

    for t in teams_2627:
        hist_all = team_hist[t]
        hist_26 = [m for m in hist_all if m["season"] == "2026/27"]
        p = len(hist_26)
        w = sum(1 for m in hist_26 if m["res"] == "W")
        d = sum(1 for m in hist_26 if m["res"] == "D")
        l = sum(1 for m in hist_26 if m["res"] == "L")
        gf = sum(m["gf"] for m in hist_26)
        ga = sum(m["ga"] for m in hist_26)
        pts = w * 3 + d

        xg_vals = [m["xg"] for m in hist_26 if m["xg"] is not None]
        xga_vals = [m["xga"] for m in hist_26 if m["xga"] is not None]
        xg_pg = float(np.mean(xg_vals)) if xg_vals else gf / max(p, 1)
        xga_pg = float(np.mean(xga_vals)) if xga_vals else ga / max(p, 1)

        shots_pg = float(np.mean([m["shots"] for m in hist_26]))
        sot_pg = float(np.mean([m["sot"] for m in hist_26]))
        sot_c_pg = float(np.mean([m["sot_c"] for m in hist_26]))
        corners_pg = float(np.mean([m["corners"] for m in hist_26]))
        fouls_pg = float(np.mean([m["fouls"] for m in hist_26]))
        yellows_pg = float(np.mean([m["yellows"] for m in hist_26]))

        team_profiles[t] = {
            "name": t,
            "elo": round(float(elo[t]), 1),
            "season2627": {
                "played": p,
                "w": w,
                "d": d,
                "l": l,
                "gf": gf,
                "ga": ga,
                "gd": gf - ga,
                "pts": pts,
                "ppg": round(pts / max(p, 1), 2),
                "xg_pg": round(xg_pg, 2),
                "xga_pg": round(xga_pg, 2),
                "shots_pg": round(shots_pg, 2),
                "sot_pg": round(sot_pg, 2),
                "sot_c_pg": round(sot_c_pg, 2),
                "shot_acc": round(100.0 * sot_pg / max(shots_pg, 0.1), 1),
                "corners_pg": round(corners_pg, 2),
                "fouls_pg": round(fouls_pg, 2),
                "yellows_pg": round(yellows_pg, 2),
            },
            "features": {
                "elo": round(float(elo[t]), 2),
                "ppg_5": round(rolling_mean(hist_all, "pts", 5, 1.35), 3),
                "gf_5": round(rolling_mean(hist_all, "gf", 5, 1.4), 3),
                "ga_5": round(rolling_mean(hist_all, "ga", 5, 1.4), 3),
                "sot_5": round(rolling_mean(hist_all, "sot", 5, 4.5), 3),
                "sot_conc_5": round(rolling_mean(hist_all, "sot_c", 5, 4.5), 3),
                "shots_5": round(rolling_mean(hist_all, "shots", 5, 13.0), 3),
                "corners_5": round(rolling_mean(hist_all, "corners", 5, 5.2), 3),
                "fouls_5": round(rolling_mean(hist_all, "fouls", 5, 11.0), 3),
                "home_ppg": round(rolling_mean(home_hist[t], "pts", 8, 1.55), 3),
                "away_ppg": round(rolling_mean(away_hist[t], "pts", 8, 1.15), 3),
            },
            "last5": [
                {
                    "date": m["date"],
                    "opp": m["opp"],
                    "venue": m["venue"],
                    "gf": m["gf"],
                    "ga": m["ga"],
                    "res": m["res"],
                    "xg": m["xg"],
                    "xga": m["xga"],
                }
                for m in hist_all[-5:]
            ],
        }
        if old_teams.get(t, {}).get("squad"):
            team_profiles[t]["squad"] = old_teams[t]["squad"]
        else:
            print(f"WARNING: no squad for {t}; the pitch and the 3D match need one in model_bundle.json")
        standings.append({"team": t, "pts": pts, "gd": gf - ga, "gf": gf})

    standings.sort(key=lambda x: (-x["pts"], -x["gd"], -x["gf"], x["team"]))
    for rank, s_item in enumerate(standings, 1):
        team_profiles[s_item["team"]]["season2627"]["pos"] = rank

    h2h_export = {}
    team_set = set(teams_2627)
    for k, recs in h2h_records.items():
        t1, t2 = k.split("|")
        if t1 in team_set and t2 in team_set:
            h2h_export[k] = recs[-6:]

    bundle = {
        "meta": {
            "source": "football-data.co.uk (English Premier League E0)",
            "seasons": ["2023/24", "2024/25", "2025/26", "2026/27"],
            "total_matches": int(len(df)),
            "train_matches": int(len(train_df)),
            "test_matches": int(len(test_df)),
            "latest_match_date": df["DateParsed"].max().strftime("%Y-%m-%d"),
            "feature_names": FEATURE_NAMES,
            "feature_labels": FEATURE_LABELS,
        },
        "metrics": {
            "logreg_test": logreg_metrics,
            "elo_only_test": elo_metrics,
            "baseline_test": prior_metrics,
        },
        "model": {
            "scaler_mean": [round(float(x), 6) for x in mean_all],
            "scaler_scale": [round(float(x), 6) for x in std_all],
            "clf_coef": [[round(float(v), 6) for v in row] for row in W_full],
            "clf_intercept": [round(float(v), 6) for v in b_full],
            "pois_home_coef": [round(float(v), 6) for v in pw_h],
            "pois_home_intercept": round(float(pb_h), 6),
            "pois_away_coef": [round(float(v), 6) for v in pw_a],
            "pois_away_intercept": round(float(pb_a), 6),
        },
        "teams": team_profiles,
        "standings_order": [s_item["team"] for s_item in standings],
        "h2h": h2h_export,
    }

    out_json = os.path.join(ML_DIR, "model_bundle.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(bundle, f, indent=2)

    tpl_path = os.path.join(ML_DIR, "template.html")
    if os.path.exists(tpl_path):
        tpl = open(tpl_path, "r", encoding="utf-8").read()
        if "__MODEL_BUNDLE_JSON__" in tpl:
            out_html = os.path.join(ROOT_DIR, "index.html")
            with open(out_html, "w", encoding="utf-8") as f:
                f.write(tpl.replace("__MODEL_BUNDLE_JSON__", json.dumps(bundle)))
            print("Rebuilt root index.html for Vercel deployment.")

    print(f"Total matches: {len(df)} | Train: {len(train_df)} | Test (26/27): {len(test_df)}")
    print(f"Latest match date: {bundle['meta']['latest_match_date']}")
    print("Full LogReg (26/27 Test):", logreg_metrics)
    print("Elo-Only    (26/27 Test):", elo_metrics)
    print("Class Prior (26/27 Test):", prior_metrics)
    print("Top 5 Standings:", [(s["team"], s["pts"], s["gd"]) for s in standings[:5]])


if __name__ == "__main__":
    main()
