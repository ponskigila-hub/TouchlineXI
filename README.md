# TouchlineXI

**Premier League Match Prediction & Tactical Analytics Studio for Coaches and Analysts**

TouchlineXI is an applied machine learning web application built for football coaches, opposition analysts, and data practitioners. Trained on four seasons of real English Premier League match data (2023/24–2026/27), it pairs interpretable **Multinomial Logistic Regression** and **Poisson Expected Goals (GLM)** models with an interactive tactical pitch, real-time "what-if" game-plan simulation, and rest-of-season Monte Carlo forecasting.

## Run it

Download or clone the repository and double-click `index.html`. Nothing to install and no server. Chrome or Edge with hardware acceleration is recommended for the 3D match.

## 3D match and Draft XI

* **Help and settings** (top right): how the site works, a picture of the keyboard controls, and the settings (controls, camera, graphics, sound, map, buttons and tips, commentary, replays, tour, glow and blur). It opens by itself on the first visit.
* **Play**: 22 real players with their own pace, strong and weak foot, play styles and build. Watch, or take control with keyboard or gamepad. Goals come from the ball crossing the line, not from a pre-drawn result.

  The round buttons on the screen always show what each key does at that moment. **Easy** needs four keys and is the standard:

  | | You have the ball | They have the ball |
  |---|---|---|
  | Arrow keys or `W A S D` | move | move |
  | `J` | pass | hold: run to the ball and win it |
  | `K` or `Space` | shoot | slide |
  | `L` | through ball | change player |
  | `Shift` | sprint | sprint |

  **All moves** (Help, Controls) adds the long ball, placed shot, skill move, stay close, tackle and call help. Hold a pass or shot key longer for more power. In the first match short tips appear when they are useful, and the match slows down while one is shown. `Tab` or **Statistics** opens the numbers during the match.
* **Who has the ball**: his name stands above his head, your own player has a marker, and while you aim an arrow and a second name show where the ball will go. It can be switched off in the settings.
* **Smoothness**: the match aims for 50 frames per second or more. If a computer cannot keep up, it gives up glow and blur, shadow detail and sharpness step by step and remembers the level for next time. The number is shown at the bottom right during a match.
* **Weather**: clear, cloudy, light rain, heavy rain, or changing by itself, before the match or while it is being played. The light also moves on from afternoon to sunset, or from sunset to night. Rain makes the grass wet, so it mirrors the sky and the floodlights.
* **Television**: a tour of the stadium before kick-off, a replay of every goal from two sides, and a page with the main numbers and the player of the match after the final whistle. Any key skips them.
* **Sound**: crowd, songs, drums, clapping, rain, thunder, ball and whistle are made by code in `match3d/src/sound.js`. There are no recordings.
* **Cards**: reckless fouls and fouls that stop an attack are yellow, a clear chance taken away or a wild slide from behind is red, and two yellows are a red. The team plays on with ten. The live percentages then change by a rough estimate, not by a trained model.
* **Goals**: a card shows the scorer with his rating, his match rating and who gave the assist.
* **Ratings you can see**: speed, finishing, passing, dribbling and defending are stretched, so a 95 plays clearly better than a 70. A top finisher aims closer to the posts and hides his shot better.
* **Goalkeepers**: positioning and the play styles Rush Out and Footwork decide how far a keeper stands off his line, how early he runs out to a through ball, and whether he dives at the feet of an attacker.
* **Player overview**: click a player in the line-ups. A 3D view, strong and weak points, all ratings against the average for his position in his league, play styles, a comparison with any other player, and a tab to swap positions.
* **Statistics**: about 50 numbers per player (passing by type, dribbles, tackles tried and won, duels, pressures, fouls, running, goalkeeping), a pass map, a map of shots and defending, a heat map, passing networks, and a CSV download.
* **Match report**: shot map, expected goals over time, player ratings, heatmaps, and a plain-language summary. "Play it 30 more times" shows whether the result was typical.
* **Draft**: spin a club, pick a player, fill eleven places, play a 38-game season (34 in Germany), then open any fixture in 3D. Clubs from England, Spain, Italy and Germany.

**How players move and defend.** Running strides are built from published sprint and jogging measurements (ground contact time, stride length, joint angles); walking, side-stepping and backpedalling are strides cut from the CMU motion-capture database. The engine picks the frame from the distance covered, a planted foot stays where it is, and the ball is touched when a foot comes through. A pass is let through to the foot, head or hands before it changes direction, and the leg reaches for it. The nearest defender runs to a point on the carrier's path, holds him up and chooses the moment to tackle while a second one covers. `npm test` fails if players can run through a whole team, jump from one place to another, or take a corner away from the flag.

**How players decide.** Forward, sideways and backward passes, passes to the own keeper and pass success were compared per zone and per pressure with 95 real Premier League matches (season 2015/16, StatsBomb open data) and set to come close to them. A player who faces the wrong way turns with the ball before he passes, or uses his heel.

**How the 3D match agrees with the model.** The match model gives expected goals for both teams. `match3d/src/tune.js` turns them into a finishing level so that the engine averages about the same number of goals. Check it with `node match3d/tools/calibrate.mjs 400`.

**What is estimated.** Shirt numbers follow the position (1 to 11), not the real squad number. Heights come from Wikidata; 181 cm is used when unknown. Hair, beard and skin shade are hand-set for most Premier League starters, varied at random for others, with a neutral skin shade, and can be changed on the player card. Draft XI uses a steeper rating effect (0.055 per point) than the one measured on this season's data (0.033), so that an elite team can reach 90 points or more.

### Changing the 3D match

```
cd match3d
npm install
npm run build     # writes ../assets/match3d.js and ../assets/app.css
npm test          # plays full matches and checks collisions, rules and tables
```

After editing `ml/template.html`, run `python ml/train_pl_model.py` to rebuild `index.html`. `python ml/build_players.py` rebuilds `assets/players.js`.

### Credits

| Part | Source | Licence |
| --- | --- | --- |
| Player ratings, feet, play styles | [EA SPORTS FC 27 Player Ratings](https://www.kaggle.com/datasets/mikedpad/ea-sports-fc27-player-ratings), snapshot 12 September 2026 | Unofficial, non-commercial and educational use. Ratings belong to Electronic Arts |
| Bodies, kit, hair, skin | [MakeHuman](http://www.makehumancommunity.org) | CC0 |
| Standing, sliding, jumping | [Quaternius Universal Animation Library](https://quaternius.com) | CC0 |
| Walking, side-stepping, kicking | [CMU motion capture database](http://mocap.cs.cmu.edu) | Free to use |
| Real match events, used only as averages | [StatsBomb Open Data](https://github.com/statsbomb/open-data) | Free for research with credit to StatsBomb |
| Heights | [Wikidata](https://www.wikidata.org) | CC0 |
| 3D library | [three.js](https://threejs.org) | MIT |
| Fonts | [Sofia Sans](https://github.com/lettersoup/Sofia-Sans) | SIL Open Font License, see `match3d/src/fonts/OFL.txt` |

No club badges, sponsors or player photos are used. The project is not affiliated with any club, league, player or game publisher.

## Core Capabilities

* **Predict**: Pick any two of the 20 current Premier League clubs, compare formations (`4-3-3`, `4-2-3-1`, `3-4-2-1`, `4-4-2`, `3-5-2`), swap players by dragging, and compare the clubs per match (xG, shots, corners).

* **Coach Tactical What-If Lab**: Adjust pre-match tactical levers—attacking tempo (shot volume), clinical finishing, defensive block solidity (shots on target allowed), and set-piece focus—to quantify exact percentage-point shifts in Win / Draw / Loss probabilities relative to the model baseline.

* **Poisson Exact Scoreline Matrix**: Computes expected goals ($\lambda_H, \lambda_A$) via dual Poisson GLMs to render a 5×5 exact scoreline probability grid, most likely scoreline, Over/Under 2.5 Goals, and Both Teams to Score (BTTS) probabilities.

* **Explainable ML Attribution**: Breaks down every match prediction into standardized Home-vs-Away log-odds feature contributions so coaching staff can see *why* the model favors a side rather than trusting a black-box output.

* **The model**: Follows one match through the prediction step by step with the real numbers: the ten facts, their weights, the three percentages, the expected goals, and the honest test result.

* **Rest-of-Season Monte Carlo Simulator**: Plays every fixture that is left, for all 20 clubs together, 2,000 times. Champions, top four and relegated are real finishing positions (points, then current goal difference), shown alongside the 2026/27 league table and Elo rankings.

* **Scouting Exports**: Download a match report (text) or full 2026/27 club metrics (`CSV`) directly from the browser.

## Dataset & Feature Engineering

All models are trained on historical English Premier League match records (`E0`) from [football-data.co.uk](https://www.google.com/search?q=https%3A%2F%2Fwww.football-data.co.uk%2Fenglandm.php), spanning **1,280 matches** from **August 11, 2023 to December 6, 2026**:

| Season | Matches | Date Range | Role in Validation | 
| ----- | ----- | ----- | ----- | 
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

## Model Architecture & Holdout Evaluation

The training pipeline (`ml/train_pl_model.py`) uses `NumPy` and `SciPy` (`L-BFGS-B`) to fit:

* **Outcome Classifier**: L2-regularized 3-class Multinomial Logistic Regression ($\lambda = 25.0$) outputting calibrated `[P(Home), P(Draw), P(Away)]`.

* **Goal Expectancy Models**: Dual L2-regularized Poisson GLMs ($\lambda = 30.0$) predicting expected Home and Away goals ($\lambda_H, \lambda_A$).

### Chronological Out-of-Sample Results (2026/27 Holdout, $n = 140$)

| Model | Accuracy | Log-Loss ↓ | Brier Score ↓ | Macro F1 ↑ | 
| ----- | ----- | ----- | ----- | ----- | 
| **TouchlineXI Multinomial LogReg (10 Features)** | 42.1% | **1.0404** | 0.6276 | **0.3458** | 
| Elo-Only Logistic Benchmark | 44.3% | 1.0406 | **0.6272** | 0.3270 | 
| Class Prior / Home-Always Baseline | 42.1% | 1.0895 | 0.6594 | 0.1977 | 

> **Why calibration matters more than raw accuracy:** Draws account for **30.0% (42/140)** of matches in the 2026/27 holdout window. TouchlineXI improves Multi-Class Log-Loss over the class-prior baseline (`1.0404` vs `1.0895`) and lifts Macro F1 across all three outcomes (`0.3458` vs `0.1977`), producing well-calibrated probabilities suited for tactical risk analysis. Live predictions in the app use weights refit on all 1,230 post-warm-up matches.

## Architecture & Repository Structure

TouchlineXI uses a **train-offline, infer-in-browser** architecture: Python trains and serializes the exact standardized scaler parameters, regression weights, and club profiles into `ml/model_bundle.json`, which is embedded into `index.html` so inference runs with zero latency and no backend server.

```
TouchlineXI/
├── index.html                          # Interactive web app (built from ml/template.html)
├── assets/                             # Players, 3D match bundle, body and motion data, page style with fonts
├── match3d/                            # Source, tests and asset tools of the 3D match
├── vercel.json                         # Static hosting headers and configuration
├── .vercelignore                       # Excludes offline ML pipeline from static deployment
├── ml/
│   ├── train_pl_model.py               # Chronological feature engineering, L-BFGS-B training, and HTML build script
│   ├── build_players.py                # Joins the real XIs with player attributes -> assets/players.js
│   ├── model_bundle.json               # Serialized model weights, validation metrics, and 2026/27 club profiles
│   ├── template.html                   # Source frontend template compiled into index.html
│   └── requirements.txt                # Python dependencies (numpy, pandas, scipy)
└── .github/workflows/
    └── weekly-retrain.yml              # Scheduled weekly data refresh and automated retraining workflow

```

## Tech Stack

* **Machine Learning & Data**: Python 3.11, NumPy, pandas, SciPy (`L-BFGS-B` optimization)

* **Frontend & Visualization**: Vanilla JavaScript (in-browser ML inference), plain CSS, inline SVG tactical pitch, three.js

* **Automation**: GitHub Actions (scheduled weekly model refresh)

## Disclaimer

TouchlineXI is designed for football analytics, coaching workflow exploration, and machine learning research. Match probabilities reflect historical statistical patterns and tactical parameter inputs, and are not intended for betting or financial advice.