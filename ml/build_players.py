"""
TouchlineXI - player database builder.
Joins the real starting XIs in model_bundle.json (Fantasy Premier League ids) with public player attributes for the
top divisions of England, Spain, Italy and Germany, and writes assets/players.js for the browser.

Sources
  attributes, feet, play styles : "EA SPORTS FC 27 Player Ratings" snapshot 2026-09-12 (kaggle.com/datasets/mikedpad/ea-sports-fc27-player-ratings),
                                  unofficial, non-commercial / educational use. All ratings belong to Electronic Arts.
  birth dates and full names    : Fantasy Premier League public API
  heights                       : Wikidata (CC0), stored in ml/heights.json
"""
import csv, difflib, io, json, os, sys, unicodedata, urllib.request, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA, ML = os.path.join(ROOT, "data"), os.path.join(ROOT, "ml")
UA = {"User-Agent": "Mozilla/5.0 (compatible; TouchlineXI/2.0; student project)"}
LEAGUES = {"Premier League": "England", "LALIGA EA SPORTS": "Spain", "Serie A Enilive": "Italy", "Bundesliga": "Germany"}
CLUB = {"Spurs": "Tottenham", "Man Utd": "Man United", "Manchester City": "Man City", "Hull City": "Hull", "Coventry City": "Coventry", "Leeds United": "Leeds",
        "AFC Bournemouth": "Bournemouth", "Newcastle Utd": "Newcastle", "Milano FC": "AC Milan", "Latium": "Lazio", "Lombardia FC": "Inter", "Bergamo Calcio": "Atalanta",
        "FC Bayern München": "Bayern München", "Athletic Club": "Athletic Bilbao", "Celta": "Celta Vigo", "Frankfurt": "Eintracht Frankfurt", "Leverkusen": "Bayer Leverkusen",
        "M'gladbach": "Mönchengladbach", "D. Alavés": "Alavés", "R. Racing Club": "Racing Santander", "SSC Napoli": "Napoli", "AS Roma": "Roma"}
COLS = [("pac", "movement_sprint_speed"), ("acc", "movement_acceleration"), ("agi", "movement_agility"), ("bal", "movement_balance"), ("rea", "movement_reactions"), ("sta", "power_stamina"),
        ("str", "power_strength"), ("jmp", "power_jumping"), ("ctl", "skill_ball_control"), ("dri", "skill_dribbling"), ("pas", "attacking_short_passing"), ("lpa", "skill_long_passing"),
        ("crs", "attacking_crossing"), ("vis", "mentality_vision"), ("crv", "skill_curve"), ("fin", "attacking_finishing"), ("lng", "power_long_shots"), ("shp", "power_shot_power"),
        ("hea", "attacking_heading_accuracy"), ("pos", "mentality_positioning"), ("pen", "mentality_penalties"), ("fk", "skill_fk_accuracy"), ("com", "mentality_composure"),
        ("tck", "defending_standing_tackle"), ("int", "mentality_interceptions"), ("awr", "defending_awareness"), ("agg", "mentality_aggression"),
        ("gkDiv", "goalkeeping_diving"), ("gkHan", "goalkeeping_handling"), ("gkKic", "goalkeeping_kicking"), ("gkPos", "goalkeeping_positioning"), ("gkRef", "goalkeeping_reflexes")]
FACE = ["pace", "shooting", "passing", "dribbling", "defending", "physicality"]
CAT = {"GK": "GK", "CB": "DEF", "LB": "DEF", "RB": "DEF", "LWB": "DEF", "RWB": "DEF", "CDM": "MID", "CM": "MID", "CAM": "MID", "LM": "MID", "RM": "MID", "LW": "FWD", "RW": "FWD", "ST": "FWD", "CF": "FWD"}

# How a player is drawn: skin shade 1-5, hair (z buzz, b bald, s short, w wavy, c textured, a afro, p tied back, l long), hair colour (k black, d dark, m brown, y blond, r red, g grey), beard 0-2, optional e = second face shape.
# Written by hand from general knowledge and editable in the app. Anyone not listed gets a neutral default.
LOOKS = """
Arsenal: Raya 2sk1, Gabriel 4zk1, Calafiori 2wd1, Konsa 4zk1, White 2sd1, Ødegaard 1wm0, Rice 2sd1, Madueke 5ck0, Bruno G. 3sk1, Havertz 2wd0, Gyökeres 2sm1
Aston Villa: Suzuki 4zk0, Lindelöf 1wm1, Maatsen 4ck1, Cash 2sd1, Pau 2sd1, Kamara 4ck1, McGinn 1sm0, Buendía 2sd1, Manzambi 5ck0, N.Jackson 5ck0
Bournemouth: Petrović 2sd1, Silva 2sd0, Hill 2sm0, Truffert 2wd1, Smith 2sm1, Rayan 4ck0, Tavernier 4ck1, Adams 4ak1, Kluivert 4ck1, Evanilson 3sk1
Brentford: Kelleher 1sd1, Ajer 1pm1, Kayode 5zk0, Van den Berg 1sm1, Hickey 1sm0, Janelt 1wy0, Lewis-Potter 2sd0, Schade 1sm0, M.Sangaré 5zk0, Thiago 4zk0
Brighton: Verbruggen 1sd0, Vuskovic 2sd0, De Cuyper 1wy0, Boscagli 2sd1, Dunk 2sd2, Groß 1sm1, Gomez 2sd0, Ayari 3ck0, Kostoulas 2sd0, Georginio 5ck1
Chelsea: Martinez 2sd1, Colwill 4ck1, Acheampong 5zk0, Fofana 5zk1, Rogers 4ck1, Palmer 2sm0, Neto 3sk1, Lavia 5zk0, João Pedro 3sk1, Welbeck 5zk1
Coventry: Rushworth 2sd0, van Ewijk 4ck0, Pinnock 5zk1, Thomas 2sm0, Rudoni 2wm0, Grimes 1sm1, Sakamoto 2sk0e, Yirenkyi 5zk0, Thomas-Asante 5ck0, Awoniyi 5zk1
Crystal Palace: Henderson 1sm1, Richards 5ck1, Mitchell 5ck1, Canvot 5ck0, Khalaili 3sk0, Wharton 1sm0, Kamada 2wk0e, Yeremy 2sd1, Timber 4ck0, Strand Larsen 1wy0, Mateta 5zk1
Everton: Pickford 1sy0, Branthwaite 1sm0, Mykolenko 1sm0, Tarkowski 1sd2, O'Brien 1sm0, Dewsbury-Hall 1sm1, Garner 1sm0, Armstrong 1sm0, Röhl 1sm0, Barry 5zk0, Beto 5ck0
Fulham: Leno 2sd1, Bassey 5zk1, Robinson 4ck1, Affengruber 1sm0, Castagne 2sd1, Berge 1wm1, Charles 4ck0, Iwobi 5ck1, King 4zk0, Gonzalo 2sd0, Muniz 3zk1
Hull: Tzolakis 2sd1, Ajayi 5zk1, Egan 1sd1, Coyle 1sm1, Mendy 5zk1, Slater 1sm0, Belloumi 3ck1, Crooks 1sm1, McBurnie 1pm2, Ansah 5ck0
Ipswich: Walton 1sm1, O'Shea 1sd1, Davis 1sm1, Diop 5zk1, Enciso 3sk0, Fatawu 5zk0, Lukić 2sd1, Emersonn 4zk0, Flemming 2sm1
Leeds: Trafford 1sy0, Muharemović 2sd0, Justin 4ck1, Bogle 4ck1, Elvedi 1sm1, Ampadu 4ck1, Tanaka 2sk0e, Stach 1sm0, Okafor 4ck0, Calvert-Lewin 3ck1, Nmecha 4ck1
Liverpool: A.Becker 2sd2, Jacquet 4ck0, Virgil 4pk2, Kerkez 2sd0, Araujo 4ck1, Wirtz 1sm0, Szoboszlai 1sd1, Mac Allister 1sm2, Barcola 4ck0, Isak 4ck0, Ekitiké 4ck0
Man City: Donnarumma 2sd2, Guéhi 5zk1, Rúben 3sd1, Gvardiol 2sd1, Khusanov 2sk0, Matheus N. 3sk1, Anderson 1sm0, Ndiaye 5ck0, Enzo 2sd1, Doku 5ck0, Haaland 1py0
Man United: Lammens 1sm0, Maguire 1sm0, Dalot 3sd1, Martinez 3sd1, Shaw 2sd1, B.Fernandes 2sd1, Mbeumo 5ck1, Tielemans 3ck1, Cunha 3sd1, Zirkzee 4ak1, Šeško 1sm0
Newcastle: Horníček 1sm0, Hall 1wm0, Thiaw 4ck1, Dedić 1wm0, Burn 1sd1, Barnes 1sm1, L.Miley 1sm0, Willock 4ck1, N.Gonzalez 2sd1, Wissa 5ck1, Osula 5ck0
Nott'm Forest: Sels 1sm1, Murillo 4zk0, N.Williams 1sm1, Jair Cunha 4zk0, Muñoz 3sk1, Gibbs-White 4ck1, Schlager 1sm0, McAtee 1sm0, Ndoye 5ck1, Delap 2sm0, Igor Jesus 4zk1
Sunderland: Roefs 1sm0, Reinildo 5zk1, Mukiele 5zk1, Hume 1sm0, O'Nien 1wy1, Sadiki 5zk0, E.Le Fée 2sd1, Xhaka 2sk1, N.Angulo 5ck0, Brobbey 5zk1, Isidor 4ck1
Tottenham: Kinsky 1wm0, Van Hecke 1sy0, Van de Ven 1sm0, Robertson 1sd2, Pedro Porro 2sd1, Tonali 2wd1, Gray 4ck0, Kudus 5ck0, Fernandes 2sd0, Marmoush 3ck1, Solanke 4ck1
"""
STARS = {"Bukayo Saka": "4ck1", "William Saliba": "5zk0", "Martín Zubimendi": "2sd0", "Mohamed Salah": "3ak2", "Kylian Mbappé": "4zk0", "Vini Jr.": "5zk0", "Jude Bellingham": "4ck0", "Lamine Yamal": "4ck0", "Pedri": "2sd0", "Raphinha": "3sd0", "Harry Kane": "1sm1",
         "Jamal Musiala": "4ck0", "Michael Olise": "4ak0", "Lautaro Martínez": "3sd1", "Thibaut Courtois": "1sd0", "Rodri": "2sd0", "Phil Foden": "1sm0", "Federico Valverde": "1sm0", "Frenkie de Jong": "1wy0", "Joshua Kimmich": "1sm1", "Manuel Neuer": "1sm1", "Nicolò Barella": "2sd1", "Rafael Leão": "5ak1"}
norm = lambda s: "".join(c for c in unicodedata.normalize("NFKD", s.lower().replace("ø", "o").replace("ł", "l").replace("ı", "i").replace("đ", "d").replace("ß", "ss")) if c.isalnum() or c == " ").strip()

def fetch(url, path):
    if not os.path.exists(path):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r: blob = r.read()
        with open(path, "wb") as f: f.write(blob)
    return path

def load():
    z = fetch("https://www.kaggle.com/api/v1/datasets/download/mikedpad/ea-sports-fc27-player-ratings", f"{DATA}/fc27.zip")
    with zipfile.ZipFile(z) as f: txt = f.read("players.csv").decode("utf-8-sig")
    rows = [r for r in csv.DictReader(io.StringIO(txt)) if r["gender"].startswith("Men")]
    return rows, json.load(open(fetch("https://fantasy.premierleague.com/api/bootstrap-static/", f"{DATA}/fpl.json"), encoding="utf-8"))

def similar(a, b):
    A, B = set(a.split()), set(b.split())
    return max(difflib.SequenceMatcher(None, a, b).ratio(), 0.95 * len(A & B) / max(1, min(len(A), len(B))))

def main():
    rows, fpl = load(); H = json.load(open(f"{ML}/heights.json")); bundle = json.load(open(f"{ML}/model_bundle.json", encoding="utf-8"))
    by_dob = {}
    for r in rows: r["_n"] = [norm(f'{r["first_name"]} {r["last_name"]}'), norm(r["common_name"])]; by_dob.setdefault(r["birthdate"], []).append(r)
    el = {e["id"]: e for e in fpl["elements"]}; xi, club_of, short, estimated = {}, {}, {}, []
    looks = {}
    for l in LOOKS.strip().splitlines():
        c, ps = l.split(": ", 1)
        for p in ps.split(", "): n, k = p.rsplit(" ", 1); looks[(c, n)] = k
    look_of = {}
    for team, t in bundle["teams"].items():
        xi[team] = []
        for p in t.get("squad", []):
            e = el.get(p["id"]); hit = None
            if e:
                n = [norm(f'{e["first_name"]} {e["second_name"]}'), norm(e["web_name"])]
                c = [(max(similar(a, b) for a in n for b in r["_n"] if a and b), r) for r in by_dob.get(e["birth_date"], [])]
                c += [(similar(n[0], r["_n"][0]) - 0.25, r) for r in rows if CLUB.get(r["club"], r["club"]) == team]
                if c: s, r = max(c, key=lambda q: q[0]); hit = r if s > 0.55 else None
            key = hit["player_id"] if hit else f'f{p["id"]}'
            if hit: club_of[key] = team; short[key] = p["name"]
            else: estimated.append((team, p, e))
            if (team, p["name"]) in looks: look_of[key] = looks[(team, p["name"])]
            xi[team].append(key)
    clubs = {}; count = 0
    def add(team, league, r, key, est=0):
        full = (r["common_name"] or f'{r["first_name"]} {r["last_name"]}').strip()
        nm = short.get(key) or r["common_name"] or (r["last_name"] if len(r["last_name"]) < 16 else r["last_name"].split()[-1])
        clubs.setdefault(team, {"league": league, "players": []})["players"].append([key, nm, full, r["position"], r["alternate_positions"], r["nationality"], "L" if r["preferred_foot"] == "Left" else "R", int(r["weak_foot"]), int(r["skill_moves"]),
            r["birthdate"], H.get(key, 0), r["playstyles"], look_of.get(key) or STARS.get(full, ""), int(r["overall_rating"]), [int(r[c]) for c in FACE], [int(r[c]) for _, c in COLS], est])
    for r in rows:
        key = r["player_id"]; team = club_of.get(key)
        if team: add(team, "England", r, key); count += 1; continue
        if r["league"] in LEAGUES: add(CLUB.get(r["club"], r["club"]), LEAGUES[r["league"]], r, key); count += 1
    # players the ratings file does not have yet: median of the same position at the same club, clearly flagged as estimates
    for team, p, e in estimated:
        pool = [q for q in clubs[team]["players"] if CAT.get(q[3]) == p["pos"]] or clubs[team]["players"]; med = lambda f: sorted(f(q) for q in pool)[len(pool) // 2]
        clubs[team]["players"].append([f'f{p["id"]}', p["name"], f'{e["first_name"]} {e["second_name"]}' if e else p["name"], {"GK": "GK", "DEF": "CB", "MID": "CM", "FWD": "ST"}[p["pos"]], "", "", "R", 3, 2, (e or {}).get("birth_date") or "", 0, "", look_of.get(f'f{p["id"]}', ""),
            med(lambda q: q[13]), [med(lambda q, i=i: q[14][i]) for i in range(6)], [med(lambda q, i=i: q[15][i]) for i in range(len(COLS))], 1])
    for c in clubs.values(): c["players"].sort(key=lambda q: -q[13])
    out = {"cols": [c for c, _ in COLS], "xi": xi, "clubs": clubs, "snapshot": "2026-09-12"}
    os.makedirs(f"{ROOT}/assets", exist_ok=True)
    with open(f"{ROOT}/assets/players.js", "w", encoding="utf-8") as f:
        f.write("/* Generated by ml/build_players.py - see that file for sources and licences. */\nwindow.TXI_PLAYERS=" + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n")
    bad = {t: len(x) for t, x in xi.items() if len(x) != 11}
    print(f"{count + len(estimated)} players, {len(clubs)} clubs, XI matched {sum(len(x) for x in xi.values()) - len(estimated)}/{sum(len(x) for x in xi.values())}, estimated: {[(t, p['name']) for t, p, _ in estimated]}, bad XIs: {bad}")
    print({l: sum(c["league"] == l for c in clubs.values()) for l in LEAGUES.values()}, round(os.path.getsize(f"{ROOT}/assets/players.js") / 1e6, 2), "MB")

if __name__ == "__main__": main()
