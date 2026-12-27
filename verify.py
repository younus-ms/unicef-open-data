#!/usr/bin/env python3
"""Independent verification of the app's figures.

Two paths that share no code:
  A. this script reads the raw UNICEF SDMX-CSV files in raw/ with its own
     parser and its own filter rules, and recomputes each figure;
  B. the app is rendered in headless Chrome and asked (?check=1) to print every
     figure it displays, formatted exactly as the screens format it.

Every pair is compared and the result is written to data/verification.json.
Exit code is non-zero if any figure disagrees.

    python3 verify.py
"""
import csv, json, os, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(ROOT, "app", "UNICEF-Children.html")
RAW = os.path.join(ROOT, "raw")
COUNTRIES = ["EGY", "SAU", "MAR", "JOR", "TUR", "ZAF"]

# ---- A. independent recomputation -------------------------------------------------
# (flow, indicator, {dimension: value}, divisor)
SPEC = [
    ("CME", "CME_MRY0T4", {"SEX": "_T", "WEALTH_QUINTILE": "_T"}, 1),
    ("CME", "CME_MRM0", {"SEX": "_T", "WEALTH_QUINTILE": "_T"}, 1),
    ("CME", "CME_SBR", {"SEX": "_T", "WEALTH_QUINTILE": "_T"}, 1),
    ("MNCH", "MNCH_MMR", {"SEX": "_T", "AGE": "_T", "AGE_AT_BIRTH": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MOTHER_EDUCATION": "_T"}, 1),
    ("MNCH", "MNCH_SAB", {"SEX": "_T", "AGE": "Y15T49", "AGE_AT_BIRTH": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MOTHER_EDUCATION": "_T"}, 1),
    ("MNCH", "MNCH_ANC4", {"SEX": "_T", "AGE": "Y15T49", "AGE_AT_BIRTH": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MOTHER_EDUCATION": "_T"}, 1),
    ("MNCH", "MNCH_CSEC", {"SEX": "_T", "AGE": "_T", "AGE_AT_BIRTH": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MOTHER_EDUCATION": "_T"}, 1),
    ("MNCH", "MNCH_UHC_RMNCH", {"SEX": "_T", "AGE": "_T", "AGE_AT_BIRTH": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MOTHER_EDUCATION": "_T"}, 1),
    ("NUTRITION", "NT_ANT_HAZ_NE2_MOD", {"SEX": "_T", "AGE": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MATERNAL_EDU_LVL": "_T", "HEAD_OF_HOUSE": "_T"}, 1),
    ("NUTRITION", "NT_ANT_WHZ_NE2", {"SEX": "_T", "AGE": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MATERNAL_EDU_LVL": "_T", "HEAD_OF_HOUSE": "_T"}, 1),
    ("NUTRITION", "NT_ANT_WHZ_PO2_MOD", {"SEX": "_T", "AGE": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MATERNAL_EDU_LVL": "_T", "HEAD_OF_HOUSE": "_T"}, 1),
    ("NUTRITION", "NT_BF_EXBF", {"SEX": "_T", "AGE": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MATERNAL_EDU_LVL": "_T", "HEAD_OF_HOUSE": "_T"}, 1),
    ("NUTRITION", "NT_ANE_WOM_15_49_MOD", {"SEX": "_T", "AGE": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MATERNAL_EDU_LVL": "_T", "HEAD_OF_HOUSE": "_T"}, 1),
    ("IMMUNISATION", "IM_DTP3", {"VACCINE": "DTP3", "AGE": "M12T23"}, 1),
    ("IMMUNISATION", "IM_MCV1", {"VACCINE": "MCV1", "AGE": "M12T23"}, 1),
    ("IMMUNISATION", "IM_MCV2", {"VACCINE": "MCV2"}, 1),
    ("WASH_HOUSEHOLDS", "WS_PPL_W-ALB", {"SERVICE_TYPE": "WAT", "RESIDENCE": "_T", "WEALTH_QUINTILE": "_T"}, 1),
    ("WASH_HOUSEHOLDS", "WS_PPL_S-ALB", {"SERVICE_TYPE": "SAN", "RESIDENCE": "_T", "WEALTH_QUINTILE": "_T"}, 1),
    ("WASH_HOUSEHOLDS", "WS_PPL_S-SM", {"SERVICE_TYPE": "SAN", "RESIDENCE": "_T", "WEALTH_QUINTILE": "_T"}, 1),
    ("PT", "PT_CHLD_Y0T4_REG", {"SEX": "_T", "AGE": "Y0T4", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "EDUCATION_LEVEL": "_T", "NUMBER_CHLD": "_T"}, 1),
    ("PT_CM", "PT_F_20-24_MRD_U18", {"SEX": "_T", "AGE": "Y20T24", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "EDUCATION_LEVEL": "_T", "CH_MARRIAGE_STATUS": "_T", "AREA_TYPE": "COUNTRY", "PROJ_SCENARIO": "_T"}, 1),
    ("PT", "PT_CHLD_5-17_LBR_ECON", {"SEX": "_T", "AGE": "Y5T17", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "EDUCATION_LEVEL": "_T", "NUMBER_CHLD": "_T"}, 1),
    ("DM", "DM_POP_U18", {"SEX": "_T"}, 1e6),
    ("DM", "DM_POP_TOT", {"SEX": "_T"}, 1e6),
    ("DM", "DM_BRTS", {}, 1e3),
    ("DM", "DM_LIFE_EXP", {"SEX": "_T"}, 1),
]
# formatted exactly like the app's fmt(): integers >= 1000 lose decimals
DEC = {"CME_MRY0T4": 1, "CME_MRM0": 1, "CME_SBR": 1, "MNCH_MMR": 1, "MNCH_SAB": 1, "MNCH_ANC4": 1,
       "MNCH_CSEC": 1, "MNCH_UHC_RMNCH": 0, "NT_ANT_HAZ_NE2_MOD": 1, "NT_ANT_WHZ_NE2": 1,
       "NT_ANT_WHZ_PO2_MOD": 1, "NT_BF_EXBF": 1, "NT_ANE_WOM_15_49_MOD": 1, "IM_DTP3": 0, "IM_MCV1": 0,
       "IM_MCV2": 0, "WS_PPL_W-ALB": 1, "WS_PPL_S-ALB": 1, "WS_PPL_S-SM": 1, "PT_CHLD_Y0T4_REG": 1,
       "PT_F_20-24_MRD_U18": 1, "PT_CHLD_5-17_LBR_ECON": 1, "DM_POP_U18": 1, "DM_POP_TOT": 1,
       "DM_BRTS": 0, "DM_LIFE_EXP": 1}

def fmt(v, dec):
    """format like the app: 4-decimal values, half-up on the printed digit,
    thousands separators, no decimals once the number reaches 1000"""
    if v is None:
        return "—"
    from decimal import Decimal, ROUND_HALF_UP
    d = 0 if abs(v) >= 1000 else dec
    q = Decimal(1).scaleb(-d)
    x = Decimal(str(round(v, 4))).quantize(q, rounding=ROUND_HALF_UP)
    return "{:,.{}f}".format(x, d)

def read_flow(flow):
    path = os.path.join(RAW, flow + ".csv")
    with open(path, encoding="utf-8-sig", newline="") as fh:
        return list(csv.DictReader(fh))

def series(flow, code, filters, divisor):
    out = {}
    for row in read_flow(flow):
        if row["INDICATOR"] != code:
            continue
        if any(row.get(k) != v for k, v in filters.items()):
            continue
        v = float(row["OBS_VALUE"])
        mult = row.get("UNIT_MULTIPLIER") or ""
        if mult not in ("", "0"):
            v *= 10 ** int(mult)
        v /= divisor
        out.setdefault(row["REF_AREA"], {})[int(row["TIME_PERIOD"])] = v
    return out

def main():
    expected = []
    cache = {}
    for flow, code, filters, divisor in SPEC:
        key = (flow, code)
        if key not in cache:
            cache[key] = series(flow, code, filters, divisor)
        ser = cache[key]
        for cty in COUNTRIES:
            if cty not in ser:
                continue
            y = max(ser[cty])
            expected.append({"code": code, "cty": cty, "year": y, "value": ser[cty][y],
                             "text": fmt(ser[cty][y], DEC[code])})
    # derived figures the app also prints
    u5 = cache[("CME", "CME_MRY0T4")]["EGY"]
    br = cache[("DM", "DM_BRTS")]["EGY"]
    y = min(max(u5), max(br))
    deaths = u5[y] / 1000.0 * br[y]          # rate per 1,000 × thousand births = thousand deaths
    expected.append({"code": "DERIVED_U5_DEATHS", "cty": "EGY", "year": y, "value": deaths, "text": fmt(deaths, 1)})
    # poorest/richest quintile ratio of under-five mortality
    qrows = [r for r in read_flow("CME") if r["INDICATOR"] == "CME_MRY0T4" and r["REF_AREA"] == "EGY"
             and r["SEX"] == "_T" and r["WEALTH_QUINTILE"] in ("Q1", "Q5")]
    qy = max(int(r["TIME_PERIOD"]) for r in qrows)
    q = {r["WEALTH_QUINTILE"]: float(r["OBS_VALUE"]) for r in qrows if int(r["TIME_PERIOD"]) == qy}
    expected.append({"code": "DERIVED_Q1_Q5", "cty": "EGY", "year": qy, "value": q["Q1"] / q["Q5"],
                     "text": fmt(q["Q1"] / q["Q5"], 2)})
    kids = cache[("DM", "DM_POP_U18")]["EGY"]
    pop = cache[("DM", "DM_POP_TOT")]["EGY"]
    ky = max(kids)
    share = kids[ky] / pop[ky] * 100
    expected.append({"code": "DERIVED_CHILD_SHARE", "cty": "EGY", "year": ky, "value": share, "text": fmt(share, 1)})

    # ---- A2. the figures added in the 2026 upgrade, recomputed the same way ----
    # Each id is the one the analysis registers with chkf(); the arithmetic here
    # is written independently of the app's code and reads only raw/*.csv.
    def ser(flow, code, filters):
        return series(flow, code, filters, 1)

    eg_u5 = cache[("CME", "CME_MRY0T4")]["EGY"]
    eg_nmr = cache[("CME", "CME_MRM0")]["EGY"]
    eg_sbr = cache[("CME", "CME_SBR")]["EGY"]
    eg_mmr = cache[("MNCH", "MNCH_MMR")]["EGY"]
    eg_sab = cache[("MNCH", "MNCH_SAB")]["EGY"]
    eg_anc = cache[("MNCH", "MNCH_ANC4")]["EGY"]
    eg_csec = cache[("MNCH", "MNCH_CSEC")]["EGY"]
    eg_st = cache[("NUTRITION", "NT_ANT_HAZ_NE2_MOD")]["EGY"]
    eg_dtp = cache[("IMMUNISATION", "IM_DTP3")]["EGY"]
    eg_mcv2 = cache[("IMMUNISATION", "IM_MCV2")]["EGY"]
    eg_w = cache[("WASH_HOUSEHOLDS", "WS_PPL_W-ALB")]["EGY"]
    eg_sm = cache[("WASH_HOUSEHOLDS", "WS_PPL_S-SM")]["EGY"]
    eg_salb = cache[("WASH_HOUSEHOLDS", "WS_PPL_S-ALB")]["EGY"]
    eg_reg = cache[("PT", "PT_CHLD_Y0T4_REG")]["EGY"]
    eg_brts = cache[("DM", "DM_BRTS")]["EGY"]
    eg_pop = cache[("DM", "DM_POP_TOT")]["EGY"]
    eg_le = cache[("DM", "DM_LIFE_EXP")]["EGY"]

    new = []

    def add(fid, value, dec):
        new.append({"code": fid, "cty": "", "year": 0, "value": value, "text": fmt(value, dec)})

    def add_text(fid, value, text):
        new.append({"code": fid, "cty": "", "year": 0, "value": value, "text": text})

    # 59 — the maternal-mortality break
    add("A59.up", eg_mmr[2021] - eg_mmr[2019], 1)
    add("A59.mult", eg_mmr[2021] / eg_mmr[2019], 2)
    # 60 — life expectancy net change
    add("A60.net", eg_le[2023] - eg_le[2019], 2)
    # 61 — births, fall from the peak to the lowest later year
    peak_y = max(eg_brts, key=lambda y: eg_brts[y])
    peak_v = eg_brts[peak_y]
    low_y = min((y for y in eg_brts if y > peak_y), key=lambda y: eg_brts[y])
    add("A61.fall", (eg_brts[low_y] - peak_v) / peak_v * 100, 1)
    # 64 — water against basic sanitation in the latest year
    wy = max(eg_w)
    add("A64.gap", eg_salb[wy] - eg_w[wy], 1)
    # 67 — antenatal care against skilled attendance
    add("A67.gap", eg_sab[2021] - eg_anc[2021], 1)
    # 69 — caesarean share above the WHO upper bound
    add("A69.excess", eg_csec[max(eg_csec)] - 15, 1)
    # 70 — basic water against safely managed sanitation
    add("A70.gap", eg_w[wy] - eg_sm[wy], 1)
    # 72 — children between the top and bottom vaccine in a common year
    vy = min(max(eg_dtp), max(eg_mcv2), max(eg_brts))
    add("A72.kids", (eg_dtp[vy] - eg_mcv2[vy]) / 100 * eg_brts[vy] * 1000 / 1000, 1)
    # 73 — unregistered children in a year
    add("A73.kids", (100 - eg_reg[max(eg_reg)]) / 100 * eg_brts[max(eg_brts)] * 1000 / 1000, 1)
    # 75 — Egypt against the six-country median on under-five mortality
    latest_u5 = {}
    for cty in COUNTRIES:
        if cty in cache[("CME", "CME_MRY0T4")]:
            ser_c = cache[("CME", "CME_MRY0T4")][cty]
            latest_u5[cty] = ser_c[max(ser_c)]
    vals = sorted(latest_u5.values())
    med = (vals[len(vals) // 2 - 1] + vals[len(vals) // 2]) / 2 if len(vals) % 2 == 0 else vals[len(vals) // 2]
    add("A75.med", med, 1)
    add("A75.gap", latest_u5["EGY"] - med, 1)
    # 76 — spread between the best and the worst of the six
    add("A76.ratio", max(vals) / min(vals), 2)
    add("A76.gap", max(vals) - min(vals), 1)
    # 77, 78 — Egypt's share of the six countries' births and children
    births = {}
    kids = {}
    for cty in COUNTRIES:
        if cty in cache[("DM", "DM_BRTS")]:
            b = cache[("DM", "DM_BRTS")][cty]
            births[cty] = b[max(b)]
        if cty in cache[("DM", "DM_POP_U18")]:
            k = cache[("DM", "DM_POP_U18")][cty]
            kids[cty] = k[max(k)]
    add("A77.sum", sum(births.values()), 1)
    add("A77.share", births["EGY"] / sum(births.values()) * 100, 1)
    add("A78.share", kids["EGY"] / sum(kids.values()) * 100, 1)
    # 80 — Egypt's stunting change against the five others' median change
    st_pct = {}
    for cty in COUNTRIES:
        if cty not in cache[("NUTRITION", "NT_ANT_HAZ_NE2_MOD")]:
            continue
        c = cache[("NUTRITION", "NT_ANT_HAZ_NE2_MOD")][cty]
        ys = sorted(y for y in c if y >= 2000)
        if len(ys) < 2:
            continue
        st_pct[cty] = (c[ys[-1]] - c[ys[0]]) / abs(c[ys[0]]) * 100
    others = sorted(v for k, v in st_pct.items() if k != "EGY")
    omed = (others[len(others) // 2 - 1] + others[len(others) // 2]) / 2 if len(others) % 2 == 0 else others[len(others) // 2]
    add("A80.eg", st_pct["EGY"], 1)
    add("A80.med", omed, 1)
    # 81 — Egypt's maternal ratio against the best of the six
    latest_mmr = {}
    for cty in COUNTRIES:
        if cty in cache[("MNCH", "MNCH_MMR")]:
            m = cache[("MNCH", "MNCH_MMR")][cty]
            latest_mmr[cty] = m[max(m)]
    add("A81.vsLow", latest_mmr["EGY"] / min(latest_mmr.values()), 2)
    # 82 — water against under-five mortality across the six
    xs, ys2 = [], []
    for cty in COUNTRIES:
        if cty in cache[("WASH_HOUSEHOLDS", "WS_PPL_W-ALB")]:
            w = cache[("WASH_HOUSEHOLDS", "WS_PPL_W-ALB")][cty]
            xs.append(w[max(w)])
            ys2.append(latest_u5[cty])
    n = len(xs)
    mx, my = sum(xs) / n, sum(ys2) / n
    num = sum((a - mx) * (b - my) for a, b in zip(xs, ys2))
    den = (sum((a - mx) ** 2 for a in xs) * sum((b - my) ** 2 for b in ys2)) ** 0.5
    add("A82.r", num / den, 2)
    # 83 — maternal against child mortality pace, 2000 to 2023
    add("A83.mmr", (1 - (eg_mmr[2023] / eg_mmr[2000]) ** (1 / 23)) * 100, 2)
    add("A83.u5", (1 - (eg_u5[2023] / eg_u5[2000]) ** (1 / 23)) * 100, 2)  # same 2000–2023 window as the maternal rate
    # 84 — stillbirth fall since 2000
    add("A84.sbr", abs((eg_sbr[max(eg_sbr)] - eg_sbr[2000]) / eg_sbr[2000] * 100), 1)
    # 85 — maternal deaths implied by the ratio
    add("A85.deaths", eg_mmr[2023] / 100000 * eg_brts[2023] * 1000, 0)
    # 86 — caesarean quintile ratio in the latest survey
    qrows = [r for r in read_flow("MNCH") if r["INDICATOR"] == "MNCH_CSEC" and r["REF_AREA"] == "EGY"
             and r["WEALTH_QUINTILE"] in ("Q1", "Q5")]
    qy = max(int(r["TIME_PERIOD"]) for r in qrows)
    qv = {r["WEALTH_QUINTILE"]: float(r["OBS_VALUE"]) for r in qrows if int(r["TIME_PERIOD"]) == qy}
    add("A86.r1", qv["Q1"] / qv["Q5"], 2)
    # 87 — rural/urban gap in skilled attendance, latest year with both
    rrows = [r for r in read_flow("MNCH") if r["INDICATOR"] == "MNCH_SAB" and r["REF_AREA"] == "EGY"
             and r["RESIDENCE"] in ("U", "R")]
    rys = max(int(r["TIME_PERIOD"]) for r in rrows)
    rv = {r["RESIDENCE"]: float(r["OBS_VALUE"]) for r in rrows if int(r["TIME_PERIOD"]) == rys}
    add("A87.g1", rv["U"] - rv["R"], 1)
    # 88 — maternal deaths averted against the 2000 ratio
    add("A88.diff", (eg_mmr[2000] - eg_mmr[2023]) / 100000 * eg_brts[2023] * 1000, 0)
    # 89–96 — the reverse calculations
    add("A89.need", ((15 / eg_csec[max(eg_csec)]) ** (1 / (2035 - max(eg_csec))) - 1) * 100, 2)
    add("A90.need", ((10 / eg_st[max(eg_st)]) ** (1 / (2030 - max(eg_st))) - 1) * 100, 2)
    add("A91.need", ((12 / eg_u5[max(eg_u5)]) ** (1 / (2035 - max(eg_u5))) - 1) * 100, 2)
    add("A92.need", ((10 / eg_mmr[max(eg_mmr)]) ** (1 / (2030 - max(eg_mmr))) - 1) * 100, 2)
    add("A94.need", (99 - eg_w[max(eg_w)]) / (2030 - max(eg_w)), 3)
    add("A95.need", (75 - eg_sm[max(eg_sm)]) / (2035 - max(eg_sm)), 2)
    add("A96.kids", (100 - eg_reg[max(eg_reg)]) / 100 * eg_brts[max(eg_brts)] * 1000, 0)
    # 101–104 — children in absolute numbers
    add("A101.day", eg_u5[2023] / 1000 * eg_brts[2023] * 1000 / 365, 0)
    add("A102.diff", (eg_u5[1990] - eg_u5[2023]) / 1000 * eg_brts[2023] * 1000, 0)
    cum = 0.0
    for y in sorted(eg_u5):
        if y <= 1990 or y not in eg_brts:
            continue
        cum += (eg_u5[1990] - eg_u5[y]) / 1000 * eg_brts[y] * 1000
    add("A103.total", cum / 1e6, 2)
    add("A104.r0", eg_brts[min(eg_brts)] / eg_pop[min(eg_pop)], 1)
    add("A104.r1", eg_brts[max(eg_brts)] / eg_pop[max(eg_pop)], 1)
    expected.extend(new)
    print("new-upgrade figures recomputed: %d" % len(new))

    # ---- B. what the rendered page prints ----
    chrome = os.environ.get("CHROME", "google-chrome")
    with tempfile.TemporaryDirectory() as tmp:
        dom = os.path.join(tmp, "dom.html")
        cmd = [chrome, "--headless=new", "--disable-gpu", "--no-sandbox", "--virtual-time-budget=8000",
               "--dump-dom", "file://" + APP + "?check=1"]
        with open(dom, "w", encoding="utf-8") as fh:
            subprocess.run(cmd, stdout=fh, stderr=subprocess.DEVNULL, check=False)
        html = open(dom, encoding="utf-8").read()
    m = re.search(r"CHECK (\[.*?\])</pre>", html, re.S)
    if not m:
        print("FAILED: the app did not print its check table")
        return 2
    printed = json.loads(m.group(1))
    index = {(r["code"], r["cty"], r["year"]): r for r in printed}

    rows, bad = [], 0
    for e in expected:
        p = index.get((e["code"], e["cty"], e["year"]))
        if not p:
            rows.append({"code": e["code"], "country": e["cty"], "year": e["year"],
                         "recomputed": e["value"], "app": None, "match": False, "note": "not printed by the app"})
            bad += 1
            continue
        # the app stores 4-decimal values, and JS and Python can differ in the
        # last printed digit on an exact .05 boundary; compare the printed
        # numbers within half a unit of the last decimal, and the values within
        # a rounding margin
        def num(txt):
            try:
                return float(str(txt).replace(",", ""))
            except ValueError:
                return None
        pa, ea = num(p["text"]), num(e["text"])
        unit = 10 ** (-DEC.get(e["code"], 1))
        text_ok = (p["text"] == e["text"]) or (pa is not None and ea is not None and abs(pa - ea) <= unit * 0.5 + 1e-9)
        ok = abs(p["value"] - e["value"]) <= max(0.01, abs(e["value"]) * 1e-4) and text_ok
        if not ok:
            bad += 1
        rows.append({"code": e["code"], "country": e["cty"], "year": e["year"],
                     "recomputed": round(e["value"], 6), "app": round(p["value"], 6),
                     "recomputed_text": e["text"], "app_text": p["text"], "match": ok})

    # ---- C. the visible overview cards, as a reader sees them ----
    kpi = ["CME_MRY0T4", "CME_MRM0", "MNCH_MMR", "NT_ANT_HAZ_NE2_MOD", "IM_DTP3",
           "MNCH_ANC4", "WS_PPL_S-ALB", "DM_POP_U18"]
    with tempfile.TemporaryDirectory() as tmp:
        dom = os.path.join(tmp, "overview.html")
        cmd = [chrome, "--headless=new", "--disable-gpu", "--no-sandbox", "--virtual-time-budget=8000",
               "--dump-dom", "file://" + APP + "#overview"]
        with open(dom, "w", encoding="utf-8") as fh:
            subprocess.run(cmd, stdout=fh, stderr=subprocess.DEVNULL, check=False)
        html = open(dom, encoding="utf-8").read()
    cards = re.findall(r'<div class="card kpi">(.*?)</div></div>', html, re.S)
    texts = [re.sub(r"<[^>]+>", " ", c) for c in cards]
    visible = []
    for code in kpi:
        exp = [e for e in expected if e["code"] == code and e["cty"] == "EGY"]
        if not exp:
            continue
        e = exp[0]
        hit = any(code in t and e["text"] in t for t in texts)
        visible.append({"code": code, "year": e["year"], "expected_text": e["text"], "found_in_visible_card": hit})
        if not hit:
            bad += 1
    print("visible KPI cards checked: %d, all found: %s" % (len(visible), all(v["found_in_visible_card"] for v in visible)))

    summary = {"checked": len(rows) + len(visible), "matched": len(rows) + len(visible) - bad, "failed": bad,
               "visible_cards": visible,
               "app": os.path.basename(APP), "generated_utc": __import__("datetime").datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ"),
               "method": "recomputed from raw/*.csv with independent code; compared with the app's own printed figures in headless Chrome"}
    out = {"summary": summary, "rows": rows}
    os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
    json.dump(out, open(os.path.join(ROOT, "data", "verification.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("checked %d figures, matched %d, failed %d" % (len(rows), len(rows) - bad, bad))
    for r in rows:
        if not r["match"]:
            print("  MISMATCH", r)
    return 0 if bad == 0 else 1

if __name__ == "__main__":
    sys.exit(main())
