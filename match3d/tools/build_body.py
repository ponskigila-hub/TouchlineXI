"""Builds the player body, kit, hair and animation data used by the 3D match.

Sources (all free to redistribute):
  * MakeHuman base mesh, morph targets, clothes, hair, skins  - CC0
  * Quaternius Universal Animation Library 1 + 2 (Standard)   - CC0
  * CMU motion-capture database (soccer kicks, trials 10 + 11) - free to use
Usage: python build_body.py <assets dir> <output dir>
"""
import json, os, re, struct, sys, glob, subprocess
import numpy as np, cv2

A, OUT = sys.argv[1], sys.argv[2]
MH = f"{A}/makehuman/makehuman/data"; SYS = f"{A}/x/sys"
S = 0.1  # MakeHuman decimetres -> metres

# ---------------------------------------------------------------- helpers
def load_obj(p):
    v, vt, f, g, cur = [], [], [], [], ""
    for l in open(p, encoding="utf-8", errors="ignore"):
        t = l.split()
        if not t: continue
        if t[0] == "v": v.append([float(x) for x in t[1:4]])
        elif t[0] == "vt": vt.append([float(x) for x in t[1:3]])
        elif t[0] == "g": cur = t[1]
        elif t[0] == "f":
            c = [tuple(int(y) - 1 if y else -1 for y in (x + "/").split("/")[:2]) for x in t[1:]]
            for k in range(1, len(c) - 1): f.append((c[0], c[k], c[k + 1])); g.append(cur)
    f = np.array(f)
    return np.array(v), np.array(vt), f[:, :, 0], f[:, :, 1], np.array(g)

def target(name):
    d = np.zeros((NV, 3))
    for l in open(f"{MH}/targets/{name}.target"):
        t = l.split()
        if len(t) == 4 and t[0] != "#": d[int(t[0])] = [float(x) for x in t[1:]]
    return d

def load_mhclo(p, base_list):
    refs, w, off, sc, on, dele, dv = [], [], [], {}, False, [], False
    for l in open(p):
        t = l.split()
        if not t or t[0] == "#": continue
        if t[0] in ("x_scale", "y_scale", "z_scale"): sc["xyz".index(t[0][0])] = (int(t[1]), int(t[2]), float(t[3])); continue
        if t[0] == "verts": on, dv = True, False; continue
        if t[0] == "delete_verts": on, dv = False, True; continue
        if dv:
            it = iter(range(len(t)))
            i = 0
            while i < len(t):
                if i + 2 < len(t) and t[i + 1] == "-": dele += list(range(int(t[i]), int(t[i + 2]) + 1)); i += 3
                else: dele.append(int(t[i])); i += 1
            continue
        if on:
            if not re.match(r"^\d+$", t[0]): continue
            if len(t) == 1: refs.append([int(t[0])] * 3); w.append([1, 0, 0]); off.append([0, 0, 0])
            else: refs.append([int(x) for x in t[:3]]); w.append([float(x) for x in t[3:6]]); off.append([float(x) for x in t[6:9]])
    refs, w, off = np.array(refs), np.array(w), np.array(off)
    fits = []
    for b in base_list:
        s = np.array([abs(b[sc[k][0], k] - b[sc[k][1], k]) / sc[k][2] if k in sc else 1.0 for k in range(3)])
        fits.append((b[refs] * w[..., None]).sum(1) + off * s)
    return refs, w, fits, dele

# ---------------------------------------------------------------- body shapes
bv, bvt, bf, bft, bg = load_obj(f"{MH}/3dobjs/base.obj"); NV = len(bv)
m = "macrodetails/"
U = lambda mu, we: target(f"{m}universal-male-young-{mu}muscle-{we}weight")
P = lambda mu, we: target(f"{m}proportions/male-young-{mu}muscle-{we}weight-idealproportions")
avg = U("average", "average") + P("average", "average"); mx = U("max", "average") + P("max", "average")
lean = U("average", "min") + P("average", "min")
athlete = .52 * avg + .16 * mx + .32 * lean  # a footballer is light: some muscle, little weight
trim = lambda n, k: k * target(f"measure/measure-{n}-decr")
athlete += trim("shoulder-dist", 1.1) + .35 * target("torso/torso-scale-horiz-decr") + .25 * target("hip/hip-scale-horiz-decr") + trim("upperarm-circ", .7) + trim("wrist-circ", .3) + trim("neck-circ", .25) + .5 * (target("armslegs/l-leg-valgus-decr") + target("armslegs/r-leg-valgus-decr")) + .45 * (target("armslegs/l-foot-scale-decr") + target("armslegs/r-foot-scale-decr"))
athlete += sum(k * target(f"armslegs/{s}-{n}-decr") for s in "lr" for n, k in (("lowerarm-muscle", .5), ("lowerarm-scale-horiz", .35), ("lowerarm-scale-depth", .35), ("hand-scale", .4), ("upperarm-shoulder-muscle", .4)))
athlete += .4 * sum(target(f"head/head-scale-{n}-decr") for n in ("vert", "horiz", "depth"))
cau = target(m + "caucasian-male-young")
BASE = bv + athlete + cau
both = lambda d, n: target(f"{d}/l-{n}") + target(f"{d}/r-{n}")
BODY = 4  # the first four shapes change the whole body; the rest only the head, so the kit does not store them
DELTAS = {
    "afr": target(m + "african-male-young") - cau,
    "asi": target(m + "asian-male-young") - cau,
    "strong": .55 * (mx - avg) + .25 * (U("max", "max") + P("max", "max") - mx),
    "slim": .6 * (U("average", "min") + P("average", "min") - avg),
    "jaw": target("chin/chin-width-incr") * .6 + target("head/head-square") * .6 + target("chin/chin-prominent-incr") * .3,
    "oval": target("head/head-oval") * .8 + target("chin/chin-height-incr") * .4,
    "nose": target("nose/nose-scale-horiz-incr") * .6 + target("nose/nose-nostrils-width-incr") * .4,
    "nose2": target("nose/nose-hump-incr") * .6 + target("nose/nose-scale-depth-incr") * .5,
    # these change the face only
    "age": target("head/head-age-incr") * .5 + target("mouth/mouth-laugh-lines-in") * .5 + both("eyes", "eye-bag-incr") * .5,
    "round": target("head/head-round") * .7 + target("head/head-fat-incr") * .55 + both("cheek", "cheek-volume-incr") * .4,
    "gaunt": both("cheek", "cheek-volume-decr") * .7 + both("cheek", "cheek-bones-incr") * .8 + target("head/head-fat-decr") * .4,
    "lips": (target("mouth/mouth-lowerlip-volume-incr") + target("mouth/mouth-upperlip-volume-incr") + target("mouth/mouth-lowerlip-height-incr") + target("mouth/mouth-upperlip-height-incr")) * .6 + target("mouth/mouth-scale-horiz-incr") * .35,
    "eyes": both("eyes", "eye-scale-incr") * .5 + both("eyes", "eye-height2-incr") * .6 + both("eyes", "eye-trans-out") * .3,
    "brows": target("eyebrows/eyebrows-angle-up") * .8 + target("eyebrows/eyebrows-trans-up") * .6 + target("forehead/forehead-scale-vert-incr") * .4,
    "long": target("head/head-scale-vert-incr") * .6 + target("head/head-rectangular") * .5 + target("chin/chin-jaw-drop-incr") * .4,
}
SHAPES = [BASE] + [BASE + d for d in DELTAS.values()]
# ---------------------------------------------------------------- skeleton
rig = json.load(open(f"{MH}/rigs/default.mhskel"))
wt = json.load(open(f"{MH}/rigs/default_weights.mhw"))["weights"]
BONES = ["hips", "spine", "chest", "neck", "head"] + [b + s for s in "LR" for b in ("clav", "uarm", "farm", "hand", "thigh", "shin", "foot", "toe")]
PAR = {"hips": None, "spine": "hips", "chest": "spine", "neck": "chest", "head": "neck"}
for s in "LR": PAR.update({"clav" + s: "chest", "uarm" + s: "clav" + s, "farm" + s: "uarm" + s, "hand" + s: "farm" + s,
                           "thigh" + s: "hips", "shin" + s: "thigh" + s, "foot" + s: "shin" + s, "toe" + s: "foot" + s})
KEEP = {"root": "hips", "spine05": "spine", "spine02": "chest", "neck01": "neck", "head": "head"}
for s in "LR": KEEP.update({f"clavicle.{s}": "clav" + s, f"upperarm01.{s}": "uarm" + s, f"lowerarm01.{s}": "farm" + s, f"wrist.{s}": "hand" + s,
                            f"upperleg01.{s}": "thigh" + s, f"lowerleg01.{s}": "shin" + s, f"foot.{s}": "foot" + s})
def keep(b):
    if re.match(r"toe\d", b): return "toe" + b[-1]
    while b not in KEEP: b = rig["bones"][b]["parent"]
    return KEEP[b]
W = np.zeros((NV, len(BONES)))
for b, l in wt.items():
    if b not in rig["bones"]: continue
    k = BONES.index(keep(b))
    for v, w in l: W[int(v), k] += w
print("verts without weights:", int((W.sum(1) == 0).sum()), "of", NV)
def joint(n, V=BASE): return V[rig["joints"][n]].mean(0)
HEADS = {v: joint(k + "____head") for k, v in KEEP.items()}
for s in "LR": HEADS["toe" + s] = joint(f"toe2-1.{s}____head")

# relaxed fingers: curl each finger joint a little in the rest mesh
def rot(axis, a):
    x, y, z = axis / np.linalg.norm(axis); c, s_ = np.cos(a), np.sin(a); C = 1 - c
    return np.array([[c + x*x*C, x*y*C - z*s_, x*z*C + y*s_], [y*x*C + z*s_, c + y*y*C, y*z*C - x*s_], [z*x*C - y*s_, z*y*C + x*s_, c + z*z*C]])
def curl(V):
    V = V.copy()
    for s in "LR":
        wr, i1, i5, tip = (joint(n, V) for n in (f"wrist.{s}____head", f"finger2-1.{s}____head", f"finger5-1.{s}____head", f"finger3-3.{s}____tail"))
        ax = i5 - i1
        for f in range(2, 6):
            for j, ang in ((3, 18), (2, 28), (1, 14 + 5 * f)):  # an open, relaxed hand
                b = f"finger{f}-{j}.{s}"; piv = joint(b + "____head", V); R = rot(ax, np.radians(ang) * (1 if s == "L" else -1) * CURL)
                ww = np.zeros(NV)
                for q in range(j, 4):
                    for v, w in wt.get(f"finger{f}-{q}.{s}", []): ww[int(v)] += w
                V += np.minimum(ww, 1)[:, None] * ((V - piv) @ R.T + piv - V)
    return V
CURL = 1
t0 = joint("finger3-3.L____tail"); c1 = curl(BASE); t1 = joint("finger3-3.L____tail", c1)
# palms face the thighs in the rest pose, so a correct curl moves fingertips towards the body (-x) and not outwards
if t1[0] > t0[0]: CURL = -1
SHAPES = [curl(v) for v in SHAPES]
BASE = SHAPES[0]

# ---------------------------------------------------------------- generic part = rows of [pos*9 shapes, uv, weights, mask4]
NS = len(SHAPES); NB = len(BONES)
def pack(pos_list, uv, w, mask): return np.hstack([np.hstack(pos_list), uv, w, mask])
UV0 = NS * 3; W0 = UV0 + 2; M0 = W0 + NB
def corners(vals, fv, uvs, ft):  # split at uv seams
    key = fv.reshape(-1).astype(np.int64) * 1000003 + ft.reshape(-1)
    _, first, inv = np.unique(key, return_index=True, return_inverse=True)
    vi, ti = fv.reshape(-1)[first], ft.reshape(-1)[first]
    return vals[vi], uvs[ti], inv.reshape(-1, 3), vi
def clip(rows, tris, fn, keep_pos=True):  # keep fn(row)>=0, cutting triangles on the boundary
    d = fn(rows); out = []; rows = list(rows); cache = {}
    def mid(a, b):
        k = (min(a, b), max(a, b))
        if k not in cache:
            t = d[a] / (d[a] - d[b]); rows.append(rows[a] * (1 - t) + rows[b] * t); cache[k] = len(rows) - 1
        return cache[k]
    for t in tris:
        s = [d[i] >= 0 for i in t]
        if all(s): out.append(tuple(t)); continue
        if not any(s): continue
        poly = []
        for i in range(3):
            a, b = t[i], t[(i + 1) % 3]
            if d[a] >= 0: poly.append(a)
            if (d[a] >= 0) != (d[b] >= 0): poly.append(mid(a, b))
        for i in range(1, len(poly) - 1): out.append((poly[0], poly[i], poly[i + 1]))
    return compact(np.array(rows), np.array(out))
def compact(rows, tris):
    u, inv = np.unique(tris, return_inverse=True); return rows[u], inv.reshape(-1, 3)
def smooth(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

# ---------------------------------------------------------------- kit: shirt + shorts (MakeHuman male_casualsuit06), socks, boots (shoes06)
KNEE = HEADS["shinL"][1]; ANK = HEADS["footL"][1]; HIP = HEADS["thighL"][1]
HEM = KNEE + (HIP - KNEE) * .30; SOCK = KNEE - .95
KIT_V = .66   # the part of the clothes texture that holds the shirt and the shorts
def kit_uv(uv): return np.c_[uv[:, 0], (1 - uv[:, 1]) / KIT_V]  # v measured from the top
def part_from_clo(folder, name):
    v, vt, f, ft, g = load_obj(f"{SYS}/{folder}/{name}/{name}.obj")
    refs, w, fits, dele = load_mhclo(f"{SYS}/{folder}/{name}/{name}.mhclo", SHAPES)
    ww = (W[refs] * np.abs(w)[..., None]).sum(1); ww /= np.maximum(ww.sum(1, keepdims=True), 1e-9)
    return v, vt, f, ft, fits, ww, dele
v, vt, f, ft, fits, ww, dele = part_from_clo("clothes", "male_casualsuit06")
vals = np.hstack([np.hstack(fits), ww])
c, uv, tri, vi = corners(vals, f, vt, ft)
rows = np.hstack([c[:, :NS * 3], kit_uv(uv), c[:, NS * 3:], np.zeros((len(c), 4))])
is_shirt = (1 - vt[ft][:, :, 1]).mean(1) < .425
shirt = compact(rows, tri[is_shirt])
sh = clip(rows, tri[~is_shirt], lambda r: r[:, 1] - HEM)
def flare(r):  # looser towards the hem, as football shorts are
    r = r.copy(); t = smooth(HIP, HEM, r[:, 1])
    for k in range(NS):
        x = r[:, k * 3]; side = np.sign(r[:, 0]); cx = side * abs(HEADS["thighL"][0]) * .98; cz = HEADS["thighL"][2]
        dx, dz = x - cx, r[:, k * 3 + 2] - cz; n = np.maximum(np.hypot(dx, dz), 1e-6)
        inner = np.clip(side * (r[:, 0]) / .5, 0, 1)      # do not push the inner seam through the other leg
        r[:, k * 3] += dx / n * .12 * t * np.where(dx * side < 0, .35 * inner, 1); r[:, k * 3 + 2] += dz / n * .16 * t
    return r
shorts = (flare(sh[0]), sh[1])

def edge_trim(rows, tris):  # mask: x = sleeve cuff, y = collar, z = shirt hem (distance to the open edges of the cloth)
    P = rows[:, :3]; _, pid = np.unique(np.round(P * 2e3).astype(np.int64), axis=0, return_inverse=True); pid = pid.ravel()
    e = np.sort(np.vstack([pid[tris[:, [0, 1]]], pid[tris[:, [1, 2]]], pid[tris[:, [2, 0]]]]), 1); u, n = np.unique(e, axis=0, return_counts=True)
    first = np.zeros(pid.max() + 1, int); first[pid] = np.arange(len(pid)); b = P[first[np.unique(u[n == 1])]]
    cuff = b[np.abs(b[:, 0]) > 2.1]; top = b[(np.abs(b[:, 0]) <= 2.1) & (b[:, 1] > HEADS["chest"][1] + 1)]; hem = b[(np.abs(b[:, 0]) <= 2.1) & (b[:, 1] <= HEADS["chest"][1])]
    from scipy.spatial import cKDTree
    for k, (q, d) in enumerate(((cuff, .5), (top, .42), (hem, .3))):
        rows[:, M0 + k] = np.clip(1 - cKDTree(q).query(P)[0] / (2 * d), 0, 1)
    print("edges cuff/collar/hem", len(cuff), len(top), len(hem)); return rows, tris
shirt = edge_trim(*shirt)
def clear(part, gap):  # cloth closer than gap to the body is pushed out, so that no skin shows through it
    from scipy.spatial import cKDTree
    r, t = part; r = r.copy(); u = np.unique(bf[bg == "body"]); tt = bf[bg == "body"]; n = np.zeros_like(BASE); fn = np.cross(BASE[tt[:, 1]] - BASE[tt[:, 0]], BASE[tt[:, 2]] - BASE[tt[:, 0]])
    for k in range(3): np.add.at(n, tt[:, k], fn)
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9); j = u[cKDTree(BASE[u]).query(r[:, :3])[1]]; d = np.maximum(0, gap - ((r[:, :3] - BASE[j]) * n[j]).sum(1))[:, None] * n[j]
    for k in range(NS): r[:, k * 3:k * 3 + 3] += d
    return r, t
shirt, shorts = clear(shirt, .12), clear(shorts, .05)
# football boots: drawn from cross-sections along the foot (low cut, slim, pointed, with studs). The top is closed around the ankle; the sock comes out of it
BOOT = (.785, .68, .20, .30)  # cell in the kit texture: across = heel to toe, down = once around the foot, starting and ending under the sole
W1 = W / np.maximum(W.sum(1, keepdims=True), 1e-9); COLLAR = .77
def boot(s_, sg):
    from scipy.interpolate import PchipInterpolator as Pc
    idx = lambda b: BONES.index(b + s_); ft_ = np.unique(bf[bg == "body"]); ft_ = ft_[W1[ft_][:, [idx("foot"), idx("toe")]].sum(1) > .9]; F = BASE[ft_]; F = F[F[:, 1] < HEADS["foot" + s_][1] + .15]
    z0, z1 = F[:, 2].min() - .05, F[:, 2].max() + .10; y0 = F[:, 1].min() - .10; t = np.r_[0, .006, .02, .045, .08, .13, np.linspace(.19, .85, 12), .895, .93, .957, .978, .992, 1]
    w = Pc([0, .006, .02, .045, .08, .15, .25, .42, .58, .72, .83, .92, .97, 1], [0, .20, .36, .52, .63, .70, .70, .66, .76, .90, .84, .62, .38, 0])(t); top = Pc([0, .02, .06, .15, .30, .40, .50, .62, .75, .88, .96, 1], [.88, .99, 1.0, .95, .95, 1.0, .88, .70, .54, .42, .34, .24])(t)
    bot = Pc([0, .05, .2, .35, .5, .65, .85, 1], [.05, 0, 0, .045, .04, 0, 0, .10])(t); cx = Pc([0, .3, .65, .85, 1], [HEADS["foot" + s_][0], HEADS["foot" + s_][0] - sg * .01, HEADS["toe" + s_][0] + sg * .02, HEADS["toe" + s_][0] - sg * .02, HEADS["toe" + s_][0] - sg * .10])(t)
    P_, U_ = [], []; th = np.linspace(0, np.pi, 15); box = np.interp(t, [0, .3, .5, 1], [2.7, 3.2, 2.6, 2.3])
    for i in range(len(t)):
        c_, s2 = np.cos(th), np.sin(th); X = w[i] / 2 * np.sign(c_) * np.abs(c_) ** (2 / box[i]); Y = bot[i] + .11 + (top[i] - bot[i] - .11) * np.abs(s2) ** (2 / box[i])
        X = np.r_[0, w[i] * .30, w[i] * .47, X, -w[i] * .47, -w[i] * .30, 0]; Y = np.r_[[bot[i]] * 2, bot[i] + .03, Y, bot[i] + .03, [bot[i]] * 2]; V_ = np.r_[0, .04, .08, .12 + .76 * th / np.pi, .92, .96, 1]
        P_.append(np.c_[cx[i] + sg * -X, y0 + Y, np.full(len(X), z0 + t[i] * (z1 - z0))]); U_.append(np.c_[np.full(len(X), t[i]), V_])
    n_ = len(P_[0]); T_ = []
    for i in range(len(t) - 1):
        for k in range(n_ - 1): a, b, c_, d = i * n_ + k, i * n_ + k + 1, (i + 1) * n_ + k, (i + 1) * n_ + k + 1; T_ += [(a, c_, b), (b, c_, d)]
    P_, U_, T_ = np.vstack(P_), np.vstack(U_), np.array(T_)
    for tz, tx in [(.07, .16), (.07, -.16), (.20, .19), (.20, -.19), (.58, .25), (.58, -.25), (.70, .32), (.70, -.32), (.70, 0), (.83, .24), (.83, -.24)]:  # studs
        a_ = np.arange(6) * np.pi / 3; o = len(P_); q = np.array([np.interp(tz, t, cx) + sg * tx, y0 + .02, z0 + tz * (z1 - z0)]); ring = lambda r_, y_: np.c_[q[0] + r_ * np.cos(a_), np.full(6, q[1] + y_), q[2] + r_ * np.sin(a_)]
        P_ = np.vstack([P_, ring(.075, 0), ring(.045, -.13)]); U_ = np.vstack([U_, np.tile([tz, .5 if 0 else .99], (12, 1))]); T_ = np.vstack([T_, [(o + k, o + 6 + k, o + (k + 1) % 6) for k in range(6)], [(o + (k + 1) % 6, o + 6 + k, o + 6 + (k + 1) % 6) for k in range(6)], [(o + 6, o + 6 + k + 1, o + 6 + k) for k in range(1, 5)]])
    if sg < 0: T_ = T_[:, [0, 2, 1]]
    a, b, c_ = (P_[T_[:, k]] for k in range(3)); nn = np.cross(b - a, c_ - a); cen = P_.mean(0)
    if ((((a + b + c_) / 3 - cen) * nn).sum(1)).sum() < 0: T_ = T_[:, [0, 2, 1]]  # outside faces out
    we = np.zeros((len(P_), NB)); k_ = smooth(.60, .74, (P_[:, 2] - z0) / (z1 - z0)); we[:, idx("toe")] = k_; we[:, idx("foot")] = 1 - k_
    return np.hstack([np.hstack([P_ + (V[ft_] - BASE[ft_]).mean(0) for V in SHAPES]), np.c_[BOOT[0] + U_[:, 0] * BOOT[2], BOOT[1] + U_[:, 1] * BOOT[3]], we, np.zeros((len(P_), 4))]), T_, y0
_l, _r = boot("L", 1), boot("R", -1); boots = (np.vstack([_l[0], _r[0]]), np.vstack([_l[1], _r[1] + len(_l[0])])); SOLE = _l[2]; GROUND = SOLE - .05  # half of each stud is in the grass

# body, split into skin that shows and the lower legs that become socks
body = bg == "body"
nrm = []
for V in SHAPES:
    n = np.zeros_like(V); t = bf[body]; fn = np.cross(V[t[:, 1]] - V[t[:, 0]], V[t[:, 2]] - V[t[:, 0]])
    for k in range(3): np.add.at(n, t[:, k], fn)
    nrm.append(n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9))
wsum = lambda names: W1[:, [BONES.index(n) for n in names]].sum(1)
leg = wsum([b + s for s in "LR" for b in ("thigh", "shin", "foot", "toe")])
lower = wsum([b + s for s in "LR" for b in ("shin", "foot", "toe")])
hand = wsum(["handL", "handR"]); arm = wsum(["farmL", "farmR", "uarmL", "uarmR"]) + hand
# face masks
HJ = HEADS["head"]; y, z, x = BASE[:, 1], BASE[:, 2], np.abs(BASE[:, 0])
headw = wsum(["head", "neck"])
chin = BASE[(headw > .8) & (np.arange(NV) < 13380)]; top = chin[:, 1].max(); mouth = joint("oris01____head"); nosey = joint("special03____head")
eye = joint("eye.L____head")
import itertools
beard = headw * smooth(nosey[1] - .02 if False else mouth[1] + .33, mouth[1] + .10, y) * smooth(mouth[1] - 1.15, mouth[1] - .75, y)
beard *= smooth(eye[2] - 1.25, eye[2] - .75, z)                                     # stop in front of the ears
lipd = np.hypot(x / .30, (y - mouth[1]) / .13); beard *= np.where(z > mouth[2] - .45, smooth(.85, 1.25, lipd), 1)
under = smooth(mouth[1] - .60, mouth[1] - .95, y) ; beard *= 1 - .7 * under
scalp = headw * np.clip(smooth(eye[1] + .55, eye[1] + .85, y) + smooth(eye[2] - 1.0, eye[2] - 1.5, z) * smooth(eye[1] - .75, eye[1] - .35, y), 0, 1)
MASK = np.c_[beard, scalp, hand, arm]
uvb = np.c_[bvt[:, 0], 1 - bvt[:, 1]]
c, uv, tri, vi = corners(np.hstack([np.hstack(SHAPES), W1, MASK, np.arange(NV)[:, None]]), bf[body], uvb, bft[body])
rows = np.hstack([c[:, :NS * 3], uv, c[:, NS * 3:NS * 3 + NB + 4]]); orig = c[:, -1].astype(int)
dset = np.zeros(NV, bool); dset[dele] = True
fo = orig[tri]; isleg = leg[fo].mean(1) > .5; hide = dset[fo].all(1)
# the upper arm under the sleeve is never seen; leaving it in lets skin poke through the cloth when the arm bends
under = np.zeros(len(tri), bool)
for side in "LR":
    o_, d_ = HEADS["uarm" + side], HEADS["farm" + side] - HEADS["uarm" + side]; d_ = d_ / np.linalg.norm(d_); sg = np.sign(o_[0])
    P_ = shirt[0]; cuff = P_[(P_[:, M0] > .97) & (P_[:, 0] * sg > 0)][:, :3]; edge = ((cuff - o_) @ d_).min()
    under |= (((rows[tri][:, :, :3] - o_) @ d_).max(1) < edge - .12) & (rows[tri][:, :, 0].mean(1) * sg > 1.2) & (wsum(["uarm" + side, "clav" + side])[fo].mean(1) > .4)
print("arm triangles hidden by sleeves:", int((under & ~hide).sum()))
skin1 = compact(rows, tri[~isleg & ~hide & ~under])
knee = clip(rows, tri[isleg & (rows[tri][:, :, 1].mean(1) < HIP)], lambda r: HEM + .2 - r[:, 1]); knee = clip(*knee, lambda r: r[:, 1] - (SOCK - .12))
skin = (np.vstack([skin1[0], knee[0]]), np.vstack([skin1[1], knee[1] + len(skin1[0])]))
off = [(V + n * .055).copy() for V, n in zip(SHAPES, nrm)]
c, uv, tri, vi = corners(np.hstack([np.hstack(off), W1, MASK * 0]), bf[body], uvb, bft[body])
rows = np.hstack([c[:, :NS * 3], uv, c[:, NS * 3:]])
sk = clip(rows, tri[lower[vi][tri].mean(1) > .5], lambda r: SOCK - r[:, 1]); sk = clip(*sk, lambda r: r[:, 1] - (SOLE + COLLAR))  # the rest is inside the boot
r = sk[0]; ang = np.arctan2(r[:, 2] - HEADS["shinL"][2], np.abs(r[:, 0]) - abs(HEADS["shinL"][0]))
r[:, UV0] = .70 + .28 * (np.abs(ang) / np.pi); r[:, UV0 + 1] = .01 + .145 * np.clip((SOCK - r[:, 1]) / (SOCK - ANK + .25), 0, 1)
socks = (r, sk[1])

# eyes sit in the unused torso area of the skin texture
ev, evt, ef, eft, _ = load_obj(f"{MH}/eyes/low-poly/low-poly.obj")
refs, w, fits, _ = load_mhclo(f"{MH}/eyes/low-poly/low-poly.mhclo", SHAPES)
c, uv, tri, vi = corners(np.hstack(fits), ef, evt, eft); EYE = (.18, .10, .25, .25)
wh = np.zeros((len(c), NB)); wh[:, BONES.index("head")] = 1
eyes = (np.hstack([c, np.c_[EYE[0] + uv[:, 0] * EYE[2], EYE[1] + (1 - uv[:, 1]) * EYE[3]], wh, np.zeros((len(c), 4))]), tri)

# hair styles + eyebrows, atlas of 4 x 2 cells
HAIR = ["short01", "short02", "short03", "short04", "afro01", "ponytail01", "bob02"]
def hair_part(folder, name, cell):
    v, vt, f, ft, fits, ww, _ = part_from_clo(folder, name)
    c, uv, tri, vi = corners(np.hstack(fits), f, vt, ft); wh = np.zeros((len(c), NB)); wh[:, BONES.index("head")] = 1
    u = (cell % 4 + .01 + np.clip(uv[:, 0], 0, 1) * .98) / 4; vv = (cell // 4 + .01 + (1 - np.clip(uv[:, 1], 0, 1)) * .98) / 2
    return np.hstack([c, np.c_[u, vv], wh, np.zeros((len(c), 4))]), tri
brow = hair_part("eyebrows", "eyebrow012", 7)
def tex(folder, name):
    p = [l.split()[1] for l in open(glob.glob(f"{SYS}/{folder}/{name}/*.mhmat")[0]) if l.startswith("diffuseTexture")][0]
    return cv2.imread(f"{SYS}/{folder}/{name}/{p}", cv2.IMREAD_UNCHANGED)
C = 512; atlas = np.zeros((C * 2, C * 4, 4), np.uint8)
for i, (fo, n) in enumerate([("hair", h) for h in HAIR] + [("eyebrows", "eyebrow012")]):
    t = cv2.resize(tex(fo, n), (C, C), interpolation=cv2.INTER_AREA); a = t[..., 3] if t.shape[2] == 4 else np.full((C, C), 255, np.uint8)
    g = cv2.cvtColor(t[..., :3], cv2.COLOR_BGR2GRAY).astype(float); med = np.median(g[a > 128]) if (a > 128).any() else 128
    g = np.clip(128 * (g / max(med, 1)) ** .75, 20, 255).astype(np.uint8)
    g[a < 40] = 110
    y0, x0 = i // 4 * C, i % 4 * C; atlas[y0:y0 + C, x0:x0 + C] = np.dstack([g, g, g, a])
os.makedirs(OUT, exist_ok=True)
cv2.imwrite(f"{OUT}/hair.webp", atlas, [cv2.IMWRITE_WEBP_QUALITY, 82])

# skin textures: face, arms, hands and knees only; the covered torso is flat colour and carries the eye texture
eyetex = cv2.resize(cv2.imread(f"{MH}/eyes/materials/brown_eye.png")[..., :3], (256, 256), interpolation=cv2.INTER_AREA)
for i, (d, fn) in enumerate([("young_caucasian_male", "young_lightskinned_male_diffuse"), ("young_african_male", "young_darkskinned_male_diffuse"), ("young_asian_male", None)]):
    p = f"{SYS}/skins/{d}/{fn}.png" if fn else [q for q in glob.glob(f"{SYS}/skins/{d}/*.png")][0]
    t = cv2.resize(cv2.imread(p)[..., :3], (1024, 1024), interpolation=cv2.INTER_AREA)
    flat = np.median(t[250:300, 200:380].reshape(-1, 3), 0)
    t[95:760, 200:430] = flat
    t[850:, 1000:] = flat
    y0, x0 = int(EYE[1] * 1024), int(EYE[0] * 1024); t[y0:y0 + 256, x0:x0 + 256] = eyetex
    cv2.imwrite(f"{OUT}/skin{i}.jpg", t, [cv2.IMWRITE_JPEG_QUALITY, 88])
# cloth: folds as a normal map, ambient occlusion as a multiply map
H = int(2048 * KIT_V)
n = cv2.imread(f"{SYS}/clothes/male_casualsuit06/male_casualsuit06_normal.png")[..., :3]; n = cv2.resize(n, (2048, 2048), interpolation=cv2.INTER_AREA)[:H]
n[int(.425 * 2048):int(.53 * 2048)] = cv2.GaussianBlur(n, (0, 0), 14)[int(.425 * 2048):int(.53 * 2048)]   # jeans waistband and pockets
n[int(.53 * 2048):] = cv2.GaussianBlur(n, (0, 0), 5)[int(.53 * 2048):]
ao = cv2.resize(cv2.imread(f"{SYS}/clothes/male_casualsuit06/male_casualsuit06_ao.png", 0), (2048, 2048), interpolation=cv2.INTER_AREA)[:H]
ao = np.maximum(ao, 95); cut = int(.425 * 2048); ao[cut:] = np.maximum(ao[cut:], 185)
band = ao[cut:int(.535 * 2048)]; band[:] = np.maximum(band, 205)
r0 = int(.66 * H); n[r0:, int(.58 * 2048):] = (255, 128, 128); ao[r0:, int(.58 * 2048):] = 255
x0, y0, ww_, hh = int(.775 * 2048), int(.67 * H), int(.225 * 2048), int(.33 * H); ao[y0:y0 + hh, x0:x0 + ww_] = 255; n[y0:y0 + hh, x0:x0 + ww_] = (255, 128, 128)  # the boots are painted in kit.js
nf = cv2.GaussianBlur(n.astype(np.float32), (0, 0), 3.5); nf = cv2.resize(nf, (1024, 676), interpolation=cv2.INTER_AREA) + np.random.default_rng(0).normal(0, .9, (676, 1024, 3))
cv2.imwrite(f"{OUT}/cloth_n.jpg", nf.clip(0, 255).round().astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 95])
cv2.imwrite(f"{OUT}/cloth_ao.jpg", cv2.resize(ao, (1024, 676), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 86])

# ---------------------------------------------------------------- write parts
def merge(ps):
    r, t, o = [], [], 0
    for a, b in ps: r.append(a); t.append(b + o); o += len(a)
    return np.vstack(r), np.vstack(t)
parts = {"skin": merge([skin, eyes]), "kit": merge([shirt, shorts, socks, boots])}
for i, h in enumerate(HAIR): parts["hair_" + h] = merge([hair_part("hair", h, i), brow])
parts["hair_none"] = brow
raw = {"bones": BONES, "parents": [BONES.index(PAR[b]) if PAR[b] else -1 for b in BONES],
       "heads": [[round(float(q), 5) for q in ((HEADS[b] - [0, GROUND, 0]) * S)] for b in BONES], "shapes": list(DELTAS), "parts": {}}
blob = bytearray()
def put(a, dt):
    a = np.asarray(a, dt)
    while len(blob) % 4: blob.append(0)
    o = len(blob); blob.extend(a.tobytes()); return [o, int(a.size)]
for k, (r, t) in parts.items():
    pos = r[:, :3].copy(); pos[:, 1] -= GROUND; pos *= S
    d = np.stack([(r[:, 3 + 3 * i:6 + 3 * i] - r[:, :3]) * S for i in range(BODY if k == "kit" else NS - 1)], 1)     # n x shapes x 3
    w = r[:, W0:W0 + NB]; idx = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, idx, 1); ww /= ww.sum(1, keepdims=True)
    wq = np.round(ww * 255).astype(int); wq[:, 0] += 255 - wq.sum(1)
    _, pid = np.unique(np.round(pos * 2e4).astype(np.int64), axis=0, return_inverse=True)
    raw["parts"][k] = {"n": len(r), "tris": len(t), "pos": put(np.round(pos * 16000), "<i2"), "delta": put(np.round(d * 100000).clip(-32767, 32767), "<i2"),
        "uv": put(np.round(r[:, UV0:UV0 + 2].clip(0, 1) * 65535), "<u2"), "si": put(idx, "u1"), "sw": put(wq, "u1"),
        "mask": put(np.round(r[:, M0:M0 + 4].clip(0, 1) * 255), "u1"), "pid": put(pid.ravel(), "<u2"), "idx": put(t.ravel(), "<u2")}
    print(k, len(r), "verts", len(t), "tris", "max delta", round(float(np.abs(d).max()), 3))

# ---------------------------------------------------------------- animation: retarget onto the rig (rest orientation of every bone = identity)
def q2m(q):
    x, y, z, w = np.moveaxis(np.asarray(q, float), -1, 0)
    return np.stack([np.stack([1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], -1), np.stack([2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)], -1), np.stack([2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)], -1)], -2)
def m2q(m):
    from scipy.spatial.transform import Rotation as R
    return R.from_matrix(m).as_quat()
def align(a, b):
    a = a / np.linalg.norm(a); b = b / np.linalg.norm(b); c = np.cross(a, b); s_ = np.linalg.norm(c)
    return np.eye(3) if s_ < 1e-6 else rot(c, np.arctan2(s_, a @ b))
class Glb:
    def __init__(g, p):
        b = open(p, "rb").read(); n = struct.unpack("<I", b[12:16])[0]; g.j = json.loads(b[20:20 + n]); g.b = b[28 + n:]
        g.nodes = g.j["nodes"]; g.par = [-1] * len(g.nodes)
        for i, x in enumerate(g.nodes):
            for c in x.get("children", []): g.par[c] = i
        g.ix = {x.get("name"): i for i, x in enumerate(g.nodes)}
    def acc(g, i):
        a = g.j["accessors"][i]; v = g.j["bufferViews"][a["bufferView"]]; dt = {5126: "<f4", 5123: "<u2", 5122: "<i2"}[a["componentType"]]
        k = {"SCALAR": 1, "VEC3": 3, "VEC4": 4}[a["type"]]; o = v.get("byteOffset", 0) + a.get("byteOffset", 0)
        x = np.frombuffer(g.b, dt, a["count"] * k, o).reshape(-1, k).astype(float)
        return x / 32767 if dt == "<i2" else x
    def clip(g, name, fps=30):
        an = next(a for a in g.j["animations"] if a["name"] == name); T = max(g.j["accessors"][s["input"]]["max"][0] for s in an["samplers"])
        t = np.arange(0, T + 1e-4, 1 / fps); n = len(t); loc = {}
        for i, x in enumerate(g.nodes):
            loc[i] = [np.tile(x.get("translation", [0, 0, 0]), (n, 1)).astype(float), np.tile(x.get("rotation", [0, 0, 0, 1]), (n, 1)).astype(float)]
        for c in an["channels"]:
            p = c["target"]["path"]; s_ = an["samplers"][c["sampler"]]
            if p == "scale": continue
            ti, va = g.acc(s_["input"])[:, 0], g.acc(s_["output"])
            if p == "rotation":
                for k in range(1, len(va)):
                    if va[k] @ va[k - 1] < 0: va[k] *= -1
            out = np.stack([np.interp(t, ti, va[:, k]) for k in range(va.shape[1])], 1)
            if p == "rotation": out /= np.linalg.norm(out, axis=1, keepdims=True)
            loc[c["target"]["node"]][0 if p == "translation" else 1] = out
        W_ = {}
        def world(i):
            if i in W_: return W_[i]
            R_, T_ = q2m(loc[i][1]), loc[i][0]
            if g.par[i] >= 0: PR, PT = world(g.par[i]); T_ = PT + np.einsum("nij,nj->ni", PR, T_); R_ = PR @ R_
            W_[i] = (R_, T_); return W_[i]
        return {x.get("name"): world(i) for i, x in enumerate(g.nodes)}
def bvh(txt):
    L = txt.split("\n"); names, par, off, ch, st, i = [], [], [], [], [], 0; cur = -1
    while "MOTION" not in L[i]:
        t = L[i].split()
        if t and t[0] in ("ROOT", "JOINT"): names.append(t[1]); par.append(cur); off.append(None); ch.append([]); cur = len(names) - 1
        elif t and t[0] == "End": names.append(names[cur] + "_end"); par.append(cur); off.append(None); ch.append([]); cur = len(names) - 1
        elif t and t[0] == "OFFSET": off[cur] = [float(x) for x in t[1:4]]
        elif t and t[0] == "CHANNELS": ch[cur] = t[2:]
        elif t and t[0] == "}": cur = par[cur]
        i += 1
    ft_ = float(L[i + 2].split()[-1]); D = np.array([[float(x) for x in l.split()] for l in L[i + 3:] if l.strip()])
    res, k = {}, 0
    for j, nme in enumerate(names):
        T_ = np.tile(off[j], (len(D), 1)); R_ = np.tile(np.eye(3), (len(D), 1, 1))
        for c in ch[j]:
            val = D[:, k]; k += 1
            if "position" in c: T_[:, "XYZ".index(c[0])] = val + (T_[:, "XYZ".index(c[0])] if j else 0)
            else:
                a = np.radians(val); co, si, z_, o = np.cos(a), np.sin(a), a * 0, a * 0 + 1
                m_ = {"X": [[o, z_, z_], [z_, co, -si], [z_, si, co]], "Y": [[co, z_, si], [z_, o, z_], [-si, z_, co]], "Z": [[co, -si, z_], [si, co, z_], [z_, z_, o]]}[c[0]]
                R_ = R_ @ np.moveaxis(np.array(m_), -1, 0)
        if par[j] >= 0: PR, PT = res[names[par[j]]]; T_ = PT + np.einsum("nij,nj->ni", PR, T_); R_ = PR @ R_
        res[nme] = (R_, T_)
    return res, 1 / ft_
MAP1 = {"hips": "DEF-hips", "spine": "DEF-spine.001", "chest": "DEF-spine.003", "neck": "DEF-neck", "head": "DEF-head"}
MAP2 = {"hips": "pelvis", "spine": "spine_01", "chest": "spine_03", "neck": "neck_01", "head": "Head"}
MAPC = {"hips": "Hips", "spine": "LowerBack", "chest": "Spine1", "neck": "Neck1", "head": "Head"}
for s, l, c in (("L", "l", "Left"), ("R", "r", "Right")):
    for a, b1, b2, b3 in (("clav", "shoulder", "clavicle", "Shoulder"), ("uarm", "upper_arm", "upperarm", "Arm"), ("farm", "forearm", "lowerarm", "ForeArm"), ("hand", "hand", "hand", "Hand"),
                          ("thigh", "thigh", "thigh", "UpLeg"), ("shin", "shin", "calf", "Leg"), ("foot", "foot", "foot", "Foot"), ("toe", "toe", "ball", "ToeBase")):
        MAP1[a + s] = f"DEF-{b1}.{s}"; MAP2[a + s] = f"{b2}_{l}"; MAPC[a + s] = c + b3
NEXT = {b + s: n + s for s in "LR" for b, n in (("uarm", "farm"), ("farm", "hand"), ("thigh", "shin"), ("shin", "foot"))}
LEG = HEADS["hips"][1] - GROUND
def retarget(world, ref, mp, face_z=True):
    q = np.zeros((len(world[mp["hips"]][1]), NB, 4)); Wd = {}
    for b in BONES:
        Rw, _ = world[mp[b]]; Rr = ref[mp[b]][0][0]
        if b in NEXT: C_ = align(HEADS[NEXT[b]] - HEADS[b], ref[mp[NEXT[b]]][1][0] - ref[mp[b]][1][0])
        elif b[:4] == "hand": C_ = Wd["C" + "farm" + b[4]]
        else: C_ = np.eye(3)
        Wd["C" + b] = C_; Wd[b] = Rw @ Rr.T @ C_
    for i, b in enumerate(BONES):
        q[:, i] = m2q(Wd[b] if PAR[b] is None else np.swapaxes(Wd[PAR[b]], 1, 2) @ Wd[b])
    for i in range(1, len(q)):
        fl = (q[i] * q[i - 1]).sum(-1) < 0; q[i][fl] *= -1
    h = world[mp["hips"]][1]; rh = ref[mp["hips"]][1][0]; foot0 = min(ref[mp["toeL"]][1][0][1], ref[mp["toeR"]][1][0][1])
    hip = (h - [0, foot0, 0]) / (rh[1] - foot0) * (LEG * S)
    return q, hip
def fwd(q, hip):  # joint positions for foot contact checks
    P_, R_ = {}, {}
    for i, b in enumerate(BONES):
        r_ = q2m(q[:, i])
        if PAR[b] is None: P_[b] = hip; R_[b] = r_
        else: P_[b] = P_[PAR[b]] + np.einsum("nij,j->ni", R_[PAR[b]], (HEADS[b] - HEADS[PAR[b]]) * S); R_[b] = R_[PAR[b]] @ r_
    return P_, R_
clips = {}
def add(name, q, hip, loop, fps=30):
    P_, _ = fwd(q, hip); rest_toe = (HEADS["toeL"][1] - GROUND) * S
    # keep the lowest foot on the ground level of the rest pose
    low = np.minimum(P_["toeL"][:, 1], P_["toeR"][:, 1])
    clips[name] = {"n": len(q), "fps": fps, "loop": int(loop), "q": put(np.round(q * 32767), "<i2"), "hip": put(np.round(hip * 10000), "<i2"), "_low": low - rest_toe}
    print(f"{name:12s} {len(q):4d}f  hip y {hip[:,1].min():.2f}-{hip[:,1].max():.2f}  lowest toe {low.min()-rest_toe:+.3f}..{low.max()-rest_toe:+.3f}")
G1 = Glb(f"{A}/x/ual1/Animation Library[Standard]/Godot/AnimationLibrary_Godot_Standard.glb"); G2 = Glb(f"{A}/x/ual2/Universal Animation Library 2 [Standard]/Unreal-Godot/UAL2_Standard.glb")
r1, r2 = G1.clip("A_TPose"), G2.clip("A_TPose")
CM = f"{A}/cmu-mocap"; gitshow = lambda p: subprocess.run(["git", "-C", CM, "show", "HEAD:" + p], capture_output=True, text=True, check=True).stdout
from scipy.spatial.transform import Rotation as Ro

# ---- running, walking and side-stepping: whole strides cut out of motion capture, turned to face +z and resampled to NP frames per stride,
# frame 0 = left foot furthest in front (in the direction of travel). The game picks the frame from the distance covered, so any two strides can be blended.
NP = 40
def slerp_at(q, t):  # q: frames x 4, t: fractional frames
    a = np.floor(t).astype(int).clip(0, len(q) - 1); b_ = (a + 1).clip(0, len(q) - 1); u = (t - a)[:, None]
    qa, qb = q[a], q[b_]; qb = np.where((qa * qb).sum(1, keepdims=True) < 0, -qb, qb); o = qa * (1 - u) + qb * u; return o / np.linalg.norm(o, axis=1, keepdims=True)
def cycle(p, move=0.0, vmin=.7, lo=.35, hi=1.5):  # move: direction of travel relative to the way he faces (radians, + = to his left); vmin: slowest speed accepted
    w_, fps = bvh(gitshow(p)); ref = {k: (a[:1], b[:1]) for k, (a, b) in w_.items()}; st = max(1, round(fps / 60)); w_ = {k: (a[1::st], b[1::st]) for k, (a, b) in w_.items()}; fps /= st
    q, h = retarget(w_, ref, MAPC)
    P_, _ = fwd(q, h); feat = np.concatenate([P_[b] - h * [1, 0, 1] for b in ("footL", "footR", "toeL", "toeR", "shinL", "shinR", "handL", "handR")], 1); vf = np.gradient(feat, axis=0) * fps * .12; F_ = np.hstack([feat, vf]); best = (9e9,)
    for n in range(int(lo * fps), min(int(hi * fps), len(q) - 2)):
        e = np.linalg.norm(F_[n:] - F_[:-n], axis=1); d_ = (h[n:] - h[:-n])[:, [0, 2]]; f_ = q2m(q[:len(d_), 0])[:, [0, 2], 2]; e = np.where((np.linalg.norm(d_, axis=1) > vmin * n / fps) & (np.abs(np.angle(np.exp(1j * (np.arctan2(d_[:, 0], d_[:, 1]) - np.arctan2(f_[:, 0], f_[:, 1]) - move)))) < .6), e, 9e8); k = int(e.argmin())
        if e[k] * (1 + .15 * n / fps) < best[0]: best = (e[k] * (1 + .15 * n / fps), k, n, e[k])
    _, k, n, err = best; t = k + np.arange(NP) / NP * n; tr = h[k + n] - h[k]; dist = np.hypot(tr[0], tr[2]); T_ = n / fps
    yaw = np.arctan2(tr[0], tr[2]) - move; Ry = Ro.from_euler("y", -yaw).as_matrix(); u = np.arange(NP)[:, None] / NP
    hh = np.stack([np.interp(t, np.arange(len(h)), h[:, c]) for c in range(3)], 1); hh -= h[k] * [1, 0, 1] + tr * [1, 0, 1] * u; hh[:, 1] -= u[:, 0] * (h[k + n, 1] - h[k, 1]); hh = hh @ Ry.T
    qq = np.zeros((NP, NB, 4))
    for b in range(NB):
        Q0 = slerp_at(q[:, b], t); d = (Ro.from_quat(q[k, b]) * Ro.from_quat(q[k + n, b]).inv()).as_rotvec(); Q0 = (Ro.from_rotvec(d[None] * u) * Ro.from_quat(Q0)).as_quat()  # close the loop
        qq[:, b] = (Ro.from_matrix(Ry) * Ro.from_quat(Q0)).as_quat() if b == 0 else Q0
    P2, _ = fwd(qq, hh); mv = np.array([np.sin(move), np.cos(move)]); along = (P2["footL"][:, [0, 2]] - P2["footR"][:, [0, 2]]) @ mv; s0 = int(along.argmax()); qq, hh = np.roll(qq, -s0, 0), np.roll(hh, -s0, 0)
    for i in range(1, NP): fl = (qq[i] * qq[i - 1]).sum(-1) < 0; qq[i][fl] *= -1
    P2, _ = fwd(qq, hh); rest = (HEADS["toeL"][1] - GROUND) * S; low = np.minimum(P2["toeL"][:, 1], P2["toeR"][:, 1]).min() - rest; hh[:, 1] -= low  # the lowest toe touches the grass
    P2, _ = fwd(qq, hh); con = {}
    for s_ in "LR":  # a foot is planted while its toe is low and slides back at the speed of the ground
        y = P2["toe" + s_][:, 1] - rest; v = -np.gradient(np.r_[P2["toe" + s_][-1:, [0, 2]], P2["toe" + s_][:, [0, 2]], P2["toe" + s_][:1, [0, 2]]] @ mv)[1:-1] * NP / T_; c = (y < .045) & (v > .45 * dist / T_); con[s_] = c
    return qq, hh, dict(speed=round(float(dist / T_), 3), dist=round(float(dist), 3), err=round(float(err), 3), con=["".join("1" if x else "0" for x in con[s_]) for s_ in "LR"])
if os.environ.get("CAND"):
    names = {os.path.basename(x)[:-4]: x for x in subprocess.run(["git", "-C", CM, "ls-tree", "-r", "--name-only", "HEAD"], capture_output=True, text=True).stdout.split() if x.endswith(".bvh")}
    for c_ in os.environ["CAND"].split():
        n_, *r_ = c_.split(":")
        try: _, hh, i_ = cycle(names[n_], *(float(x) for x in r_)); print(n_, i_, "hip %.2f-%.2f" % (hh[:, 1].min(), hh[:, 1].max()))
        except Exception as e: print(n_, "failed", repr(e)[:90])
    sys.exit()
for out, src, lp in (("jump", "Jump_Start", 0), ("land", "Jump_Land", 0), ("fall", "Death01", 0), ("hit", "Hit_Chest", 0), ("ready", "Crouch_Idle_Loop", 1), ("dance", "Dance_Loop", 1), ("pickup", "PickUp_Table", 0)):
    q, h = retarget(G1.clip(src), r1, MAP1); h = h - [h[0, 0], 0, h[0, 2]]
    add(out, q[:-1] if lp else q, h[:-1] if lp else h, lp)
for out, src, lp in (("slide", "Slide_Start", 0), ("slideup", "Slide_Exit", 0), ("getup", "LayToIdle", 0), ("knock", "Hit_Knockback", 0), ("throw", "OverhandThrow", 0), ("fold", "Idle_FoldArms_Loop", 1), ("yes", "Yes", 0)):
    q, h = retarget(G2.clip(src), r2, MAP2); h = h - [h[0, 0], 0, h[0, 2]]
    add(out, q[:-1] if lp else q, h[:-1] if lp else h, lp)
# ---- running strides. Motion capture of ordinary people jogging looked hunched on these bodies, so the strides are built from the joint angles
# measured on trained runners (sagittal curves after Novacheck 1998 and Mann & Hagy 1980): x = share of the stride since the foot landed, y = degrees.
RUNS = {  # duty: share of the stride a foot is on the ground; ahead: where the toes land in front of the hips (m); swing: thigh and knee angle while the foot is in the air
    "jog": dict(speed=2.8, duty=.345, duty0=.38, ahead=.33, lean=5, hipy=.925, bob=.030, push=52, swing=[(.47, -10, 46), (.56, 6, 78), (.65, 24, 88), (.74, 36, 76), (.83, 38, 48), (.92, 33, 22)], arm=(-34, 12), elbow=(82, 100), yaw=6, twist=11),
    "run": dict(speed=4.5, duty=.27, duty0=.31, ahead=.35, lean=7, hipy=.920, bob=.032, push=58, swing=[(.39, -15, 45), (.49, 4, 90), (.59, 32, 104), (.69, 50, 90), (.79, 52, 56), (.89, 41, 23)], arm=(-46, 22), elbow=(78, 104), yaw=7, twist=14),
    "fast": dict(speed=6.5, duty=.22, duty0=.26, ahead=.345, lean=9, hipy=.918, bob=.028, push=62, swing=[(.34, -20, 50), (.44, 4, 100), (.54, 36, 118), (.65, 61, 102), (.75, 65, 70), (.85, 53, 33), (.93, 39, 17)], arm=(-55, 34), elbow=(76, 108), yaw=8, twist=16),
    "sprint": dict(speed=8.8, duty=.182, duty0=.215, ahead=.335, lean=11, hipy=.918, bob=.024, push=64, swing=[(.29, -23, 50), (.39, 2, 104), (.49, 38, 128), (.60, 67, 112), (.70, 74, 82), (.80, 64, 46), (.89, 47, 21)], arm=(-62, 44), elbow=(74, 112), yaw=9, twist=18)}
cyc = lambda v: .8 + .52 * v - .0156 * v * v  # metres per stride at speed v; engine.js uses the same formula
Rx = lambda d: Ro.from_euler("x", d, degrees=True).as_matrix(); Ry_ = lambda d: Ro.from_euler("y", d, degrees=True).as_matrix(); Rz = lambda d: Ro.from_euler("z", d, degrees=True).as_matrix()
H_ = {b: (HEADS[b] - [0, GROUND, 0]) * S for b in BONES}
def frame(d, ax): d = d / np.linalg.norm(d); ax = ax - d * (ax @ d); ax /= np.linalg.norm(ax); return np.stack([d, ax, np.cross(d, ax)], 1)
def two(d0, a0, d1, a1): return frame(d1, a1) @ frame(d0, a0).T  # rotation that takes direction d0 to d1 and hinge a0 to a1
def stride(c):
    dist = cyc(c["speed"]); D = c["duty"]; on = D * dist; W_ = [{} for _ in range(NP)]; hip = np.zeros((NP, 3)); con = {}; land = {"L": -.10, "R": .40}  # frame 0: left leg furthest in front, just before it lands
    far = []; toe0 = H_["toeL"][1]; ank = H_["footL"] - H_["toeL"]; ground = {}
    for i in range(NP):
        p = i / NP; W = W_[i]; mid = (p + land["L"] * -0 - (-land["L"]) - D / 2) * 4 * np.pi  # the hips are lowest halfway through each contact
        hip[i] = [.012 * np.sin((p - .10 - D / 2 + .25) * 2 * np.pi), c["hipy"] - c["bob"] * np.cos(mid) * .5, 0]
        s1 = np.sin((p + .25) * 2 * np.pi)  # +1 when the left leg is in front
        W["hips"] = Ry_(-c["yaw"] * s1) @ Rz(-3.0 * np.cos((p - .10 - D / 2) * 2 * np.pi)) @ Rx(c["lean"] * .55 + 4)
        W["spine"] = Ry_(-c["yaw"] * .1 * s1) @ Rz(-.8 * np.cos((p - .10 - D / 2) * 2 * np.pi)) @ Rx(c["lean"] * .9)
        W["chest"] = Ry_(c["twist"] * s1) @ Rz(1.2 * np.cos((p - .10 - D / 2) * 2 * np.pi)) @ Rx(c["lean"] + 1.0 * np.cos(mid)); W["neck"] = Ry_(c["twist"] * .3 * s1) @ Rx(c["lean"] * .7); W["head"] = Ry_(c["twist"] * .08 * s1) @ Rx(1.5 + 1.2 * np.cos(mid - .6))
        pos = {"hips": hip[i]}
        for b in ("spine", "chest"): pos[b] = pos[PAR[b]] + W[PAR[b]] @ (H_[b] - H_[PAR[b]])
        for s_, sg in (("L", 1), ("R", -1)):
            q = (p - (.10 if s_ == "L" else .60)) % 1; con.setdefault(s_, []).append(q < D or q > .999); hj = pos["hips"] + W["hips"] @ (H_["thigh" + s_] - H_["hips"])
            x_t = sg * (.055 - .006 * c["speed"])  # feet land close to the middle line
            def stance(q_):  # ankle position and foot pitch while the toes stay on one spot of ground
                u = q_ / D; pit = c["push"] * smooth(.48, 1.05, u) ** 1.15 - 7 * (1 - smooth(0, .18, u)); R = Rx(pit); a = np.array([x_t, toe0 + max(0, -pit) * .0016, c["ahead"] - on * u]) + R @ (ank * [0, 1, 1]); return a, pit
            l1, l2 = np.linalg.norm(H_["shin" + s_] - H_["thigh" + s_]), np.linalg.norm(H_["foot" + s_] - H_["shin" + s_])
            def angles(q_):  # thigh and knee angle that put the ankle where the stance needs it, for hips at rest height
                t_ = stance(q_)[0] - np.array([hj[0], c["hipy"], 0]); d_ = min(np.hypot(t_[1], t_[2]), (l1 + l2) * .998); k_ = np.pi - np.arccos((l1 * l1 + l2 * l2 - d_ * d_) / (2 * l1 * l2)); return np.degrees([np.arctan2(t_[2], -t_[1]) + np.arcsin(l2 * np.sin(k_) / d_), k_])
            if q < D: a, pit = stance(q); far.append(np.linalg.norm(a - hj) / (l1 + l2))
            else:  # in the air: from the angles at toe-off, through the measured ones, to the angles at landing, without a jump in speed at either end
                from scipy.interpolate import CubicSpline
                A0, A1, e = angles(D), angles(0.), .02; K_ = np.array(c["swing"], float); K_[:, 0] = 1 - (1 - K_[:, 0]) * (1 - D) / (1 - c["duty0"]); cs = CubicSpline(np.r_[D, K_[:, 0], 1.], np.vstack([A0, K_[:, 1:], A1]), bc_type=((1, (A0 - angles(D - e)) / e), (1, (angles(e) - A1) / e)))
                t, k_ = np.radians(cs(q)); k_ = max(k_, .05); a = hj + np.array([0, -l1 * np.cos(t) - l2 * np.cos(t - k_), l1 * np.sin(t) + l2 * np.sin(t - k_)]); a[0] = x_t + sg * .012 * np.sin(np.pi * (q - D) / (1 - D)); u = (q - D) / (1 - D)
                w_ = 1 - smooth(0, .25, u) if u < .5 else smooth(.8, 1, u); tgt = stance(D if u < .5 else 0.)[0]; end = hj + np.array([0, *[(-l1 * np.cos(x0) - l2 * np.cos(x0 - x1), l1 * np.sin(x0) + l2 * np.sin(x0 - x1)) for x0, x1 in [np.radians(A0 if u < .5 else A1)]][0]]); a = a + (tgt - end) * [0, 1, 1] * w_  # the hips move up and down a little
                free = np.degrees(k_ - t) + 10 * np.sin(np.pi * min(u * 1.6, 1)) - 6  # the foot hangs roughly square to the shin
                p0, p1 = stance(D)[1], stance(0.)[1]; pit = p0 * (1 - smooth(0, .3, u)) + free * smooth(0, .3, u) * (1 - smooth(.72, 1, u)) + p1 * smooth(.72, 1, u)
            leg_to(W, s_, sg, hj, a, pit, pit * (.25 if q < D else .85))
            # arm: swings against the leg on the same side, elbow closed most in front
            ph_ = np.cos((p - (.5 if s_ == "L" else 0.) - .02) * 2 * np.pi); lo, hi = c["arm"]; ua = np.radians((lo + hi) / 2 + (hi - lo) / 2 * ph_); e_ = np.radians(c["elbow"][0] + (c["elbow"][1] - c["elbow"][0]) * (.5 + .5 * np.cos((p - (.5 if s_ == "L" else 0.) - .10) * 2 * np.pi)))
            ab = np.radians(17 - 5 * ph_); W["clav" + s_] = W["chest"] @ Rz(sg * -5) @ Ry_(-sg * 6 * ph_)
            u1 = np.array([sg * np.sin(ab), -np.cos(ab) * np.cos(ua), np.cos(ab) * np.sin(ua)]); inn = np.radians(9 + 13 * (.5 + .5 * ph_)); f1 = np.array([-sg * np.sin(inn), -np.cos(inn) * np.cos(ua + e_), np.cos(inn) * np.sin(ua + e_)]); C_ = Ry_(c["twist"] * .45 * s1) @ Rx(c["lean"] * .5); u1, f1 = C_ @ u1, C_ @ f1; hx = np.cross(f1, u1)
            arm_to(W, s_, u1, f1, hx)
    print("   leg reach while planted (above 1 the foot would slip): %.3f" % max(far))
    return local(W_), hip, dict(speed=c["speed"], dist=round(float(dist), 3), cycle=1, con=["".join("1" if x else "0" for x in con[s_]) for s_ in "LR"])
def local(W_):  # world rotations -> rotation of every bone in its parent
    q = np.zeros((len(W_), NB, 4))
    for i in range(len(W_)):
        for k, b in enumerate(BONES): q[i, k] = Ro.from_matrix(W_[i][b] if PAR[b] is None else W_[i][PAR[b]].T @ W_[i][b]).as_quat()
        if i: fl = (q[i] * q[i - 1]).sum(-1) < 0; q[i][fl] *= -1
    return q
LEGL = sum(np.linalg.norm(H_[b + "L"] - H_[a + "L"]) for a, b in (("thigh", "shin"), ("shin", "foot"))); STAND = H_["footL"][1] + LEGL * .9955 - (H_["thighL"] - H_["hips"])[1]; print("leg", LEGL, "standing hips", STAND)
def standing(n=90):  # relaxed, upright, breathing, weight moving slowly from one leg to the other
    W_, hip = [{} for _ in range(n)], np.zeros((n, 3))
    for i in range(n):
        p = i / n * 2 * np.pi; W = W_[i]; br = np.sin(2 * p); hip[i] = [.012 * np.sin(p), STAND, -.01]; W["hips"] = Rz(-1.2 * np.sin(p)) @ Rx(3); W["spine"] = Rz(.6 * np.sin(p)) @ Rx(1); W["chest"] = Rx(1 - .8 * br); W["neck"] = Rx(3); W["head"] = Ry_(2 * np.sin(p + 1)) @ Rx(1)
        for s_, sg in (("L", 1), ("R", -1)):
            hj = hip[i] + W["hips"] @ (H_["thigh" + s_] - H_["hips"]); leg_to(W, s_, sg * 2.2, hj, np.array([sg * .115, H_["footL"][1], hj[2] - .02 + .03 * sg]), 0, 0)  # the ankles stay under the hips: knees almost straight
            ab, e_ = np.radians(7 + .8 * br), np.radians(15 + 1.5 * br); W["clav" + s_] = W["chest"] @ Rz(sg * -4); u1 = np.array([sg * np.sin(ab), -np.cos(ab), np.sin(np.radians(-3))]); u1 /= np.linalg.norm(u1); f1 = np.array([sg * .03, -np.cos(e_), np.sin(e_)]); f1 /= np.linalg.norm(f1); arm_to(W, s_, u1, f1, np.cross(f1, u1))
    return local(W_), hip
def leg_to(W, s_, out, hj, a, pit, toe):  # ankle at a: the knee follows from the two leg lengths, its hinge almost straight across the body
    A_, B_ = H_["shin" + s_] - H_["thigh" + s_], H_["foot" + s_] - H_["shin" + s_]; l1, l2 = np.linalg.norm(A_), np.linalg.norm(B_); T_ = a - hj; d = min(np.linalg.norm(T_), (l1 + l2) * .998); T_ = T_ / np.linalg.norm(T_); ax = np.array([1., 0, 0]); ax = ax - T_ * (ax @ T_); ax /= np.linalg.norm(ax); fw_ = np.cross(ax, T_); fw_ = fw_ if fw_[2] > 0 else -fw_
    ca = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d); k1 = T_ * ca + fw_ * np.sqrt(max(0, 1 - ca * ca)); k2 = T_ * d - k1 * l1; X_ = np.array([1., 0, 0])
    W["thigh" + s_] = two(A_, X_, k1, ax); W["shin" + s_] = two(B_, X_, k2, ax); W["foot" + s_] = Ry_(out * 5) @ Rx(pit); W["toe" + s_] = Ry_(out * 5) @ Rx(toe)
def arm_to(W, s_, u1, f1, hx):  # upper arm and forearm directions, hx = elbow hinge
    a0 = H_["farm" + s_] - H_["uarm" + s_]; b0 = H_["hand" + s_] - H_["farm" + s_]; h0 = np.cross(np.array([0, 0, 1.]), a0); W["uarm" + s_] = two(a0, h0, u1, hx); W["farm" + s_] = two(b0, h0, f1, hx); W["hand" + s_] = W["farm" + s_]
q, h = standing(); add("idle", q, h, 1)
for out, c in RUNS.items(): q, h, info = stride(c); add(out, q, h, 1, NP); clips[out].update(info)
for out, p, mv, vm in (("walk", "007/07_01", 0, .7), ("back", "132/132_13", np.pi, .7), ("side", "078/78_29", -np.pi / 2, 1.5)):
    q, h, info = cycle(f"data/{p}.bvh", mv, vm); add(out, q, h, 1, NP); clips[out].update(info, cycle=1); print("   ", info)
for out, p in (("kickA", "data/010/10_01.bvh"), ("kickB", "data/010/10_02.bvh"), ("kickC", "data/010/10_03.bvh"), ("kickD", "data/010/10_05.bvh"), ("kickE", "data/010/10_06.bvh"), ("kickF", "data/011/11_01.bvh")):
    w_, fps = bvh(gitshow(p)); ref = {k: (a[:1], b[:1]) for k, (a, b) in w_.items()}; st = max(1, round(fps / 30)); w_ = {k: (a[1::st], b[1::st]) for k, (a, b) in w_.items()}
    q, h = retarget(w_, ref, MAPC); P_, _ = fwd(q, h)
    vel = {s: np.linalg.norm(np.gradient(P_["foot" + s] , axis=0), axis=1) * fps / st for s in "LR"}
    s = "R" if vel["R"].max() > vel["L"].max() else "L"; pk = int(vel[s].argmax())
    a, b = max(0, pk - 14), min(len(q), pk + 20); q, h = q[a:b], h[a:b]
    # face +z at contact
    k = pk - a; yaw = np.arctan2(*(q2m(q[k, 0])[[0, 2], 2])); Ry = Ro.from_euler("y", -yaw).as_matrix()
    q[:, 0] = m2q(Ry @ q2m(q[:, 0])); h = h @ Ry.T; h = h - [h[k, 0], 0, h[k, 2]]
    for i in range(1, len(q)):
        if q[i, 0] @ q[i - 1, 0] < 0: q[i, 0] *= -1
    print(out, "foot", s, "peak speed %.1f m/s at frame %d/%d, run-up %.1f m/s" % (vel[s][pk], k, len(q), np.linalg.norm(np.diff(h[:, [0, 2]], axis=0), axis=1).mean() * 30))
    add(out, q, h, 0); clips[out].update(contact=k, foot=s)
for c_ in clips.values(): c_.pop("_low")
raw["clips"] = clips
# LODs are added by build_lod.mjs
json.dump(raw, open(f"{OUT}/body.json", "w")); open(f"{OUT}/body.bin", "wb").write(blob)
print("bytes", len(blob), "textures", {f: os.path.getsize(f"{OUT}/{f}") for f in os.listdir(OUT) if f[-3:] in ("jpg", "ebp")})
