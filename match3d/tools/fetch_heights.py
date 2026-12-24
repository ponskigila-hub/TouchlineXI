"""Player heights from Wikidata (CC0): match on exact birth date, then on name."""
import csv, json, sys, time, unicodedata, urllib.parse, urllib.request, difflib
src, out = sys.argv[1:3]
LG = {"Premier League", "LALIGA EA SPORTS", "Serie A Enilive", "Bundesliga"}
rows = [r for r in csv.DictReader(open(src, encoding="utf-8-sig")) if r["gender"].startswith("Men") and r["league"] in LG]
norm = lambda s: "".join(c for c in unicodedata.normalize("NFKD", s.lower().replace("ø", "o").replace("ł", "l").replace("ı", "i").replace("đ", "d").replace("ß", "ss")) if c.isalnum() or c == " ")
dobs = sorted({r["birthdate"] for r in rows}); found = {}
for i in range(0, len(dobs), 120):
    vals = " ".join(f'"{d}T00:00:00Z"^^xsd:dateTime' for d in dobs[i:i + 120])
    q = f'SELECT ?d ?h ?l WHERE {{ VALUES ?d {{ {vals} }} ?p wdt:P569 ?d; wdt:P106 wd:Q937857; p:P2048/psn:P2048/wikibase:quantityAmount ?h; rdfs:label ?l. FILTER(LANG(?l) IN ("en","mul")) }}'
    req = urllib.request.Request("https://query.wikidata.org/sparql", data=urllib.parse.urlencode({"query": q, "format": "json"}).encode(), headers={"User-Agent": "TouchlineXI/1.0 (student football project)"})
    for a in range(4):
        try: res = json.load(urllib.request.urlopen(req, timeout=70)); break
        except Exception as e: print("retry", e); time.sleep(5 * (a + 1))
    for b in res["results"]["bindings"]: found.setdefault(b["d"]["value"][:10], []).append((norm(b["l"]["value"]), float(b["h"]["value"])))
    time.sleep(.6)
H = {}
for r in rows:
    names = [norm(f'{r["first_name"]} {r["last_name"]}'), norm(r["common_name"])]
    best = (0, None)
    for l, h in found.get(r["birthdate"], []):
        sc = max(max(difflib.SequenceMatcher(None, n, l).ratio(), .9 * len(set(n.split()) & set(l.split())) / max(1, min(len(n.split()), len(l.split())))) for n in names if n)
        if sc > best[0] and 1.55 < h < 2.1: best = (sc, h)
    if best[0] > .6: H[r["player_id"]] = round(best[1] * 100)
json.dump(H, open(out, "w")); print(len(rows), "players,", len(H), "heights")
