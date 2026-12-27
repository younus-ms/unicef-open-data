#!/usr/bin/env python3
"""Build data/snapshot.json from the raw UNICEF SDMX-CSV downloads in raw/.

Every indicator is fetched with an explicit dimension filter (the totals), so a
wealth quintile or an age band can never be mistaken for the national series.
The script fails loudly if a country-year carries more than one row after the
filter: that is how a wrong series would slip in silently.

    python3 build_snapshot.py
"""
import csv, json, os, hashlib, datetime, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(ROOT, "raw")

CTY = [("EGY", "مصر", "Egypt"), ("SAU", "السعودية", "Saudi Arabia"),
       ("MAR", "المغرب", "Morocco"), ("JOR", "الأردن", "Jordan"),
       ("TUR", "تركيا", "Türkiye"), ("ZAF", "جنوب أفريقيا", "South Africa")]

# flow, code, arabic, english, unit_ar, unit_en, decimals, kind, note_ar, note_en, filters
IND = [
 ("CME", "CME_MRY0T4", "وفيات الأطفال دون الخامسة", "Under-five mortality rate",
  "لكل 1000 مولود حي", "per 1,000 live births", 1, "model",
  "تقدير من فريق الأمم المتحدة المشترك لوفيات الأطفال (UN IGME)، مجموع الجنسين وكل فئات الثروة.",
  "UN Inter-agency Group for Child Mortality Estimation (UN IGME) estimate, both sexes and all wealth groups.",
  {"SEX": "_T", "WEALTH_QUINTILE": "_T"}),
 ("CME", "CME_MRM0", "وفيات حديثي الولادة", "Neonatal mortality rate",
  "لكل 1000 مولود حي", "per 1,000 live births", 1, "model",
  "وفيات أول 28 يوماً من العمر، تقدير UN IGME.",
  "Deaths in the first 28 days of life, UN IGME estimate.",
  {"SEX": "_T", "WEALTH_QUINTILE": "_T"}),
 ("CME", "CME_SBR", "معدل الإملاص", "Stillbirth rate",
  "لكل 1000 مولود (أحياء + موتى)", "per 1,000 total births", 1, "model",
  "ولادة طفل ميت بعد 28 أسبوعاً من الحمل، لكل 1000 ولادة. البيانات من 2000 فقط.",
  "A baby born dead after 28 weeks of pregnancy, per 1,000 total births. Data start in 2000.",
  {"SEX": "_T", "WEALTH_QUINTILE": "_T"}),
 ("MNCH", "MNCH_MMR", "وفيات الأمهات", "Maternal mortality ratio",
  "لكل 100000 مولود حي", "per 100,000 live births", 1, "model",
  "وفيات الأمهات أثناء الحمل أو الولادة أو خلال 42 يوماً بعدها، تقدير فريق الأمم المتحدة (MMEIG).",
  "Deaths of mothers during pregnancy, childbirth or within 42 days after, an MMEIG estimate.",
  {"SEX": "_T", "AGE": "_T", "AGE_AT_BIRTH": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MOTHER_EDUCATION": "_T"}),
 ("MNCH", "MNCH_SAB", "الولادة بإشراف كادر صحي", "Births attended by skilled health personnel",
  "% من الولادات", "% of births", 1, "survey",
  "نسبة الولادات التي حضرها طبيب أو ممرضة أو قابلة مدربة، من المسوح الصحية الوطنية (DHS/MICS وغيرها).",
  "Share of births attended by a doctor, nurse or trained midwife, from national health surveys (DHS/MICS and others).",
  {"SEX": "_T", "AGE": "Y15T49", "AGE_AT_BIRTH": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MOTHER_EDUCATION": "_T"}),
 ("MNCH", "MNCH_ANC4", "رعاية الحمل: 4 زيارات أو أكثر", "Antenatal care, 4+ visits",
  "% من النساء 15–49", "% of women 15–49", 1, "survey",
  "نسبة النساء اللاتي حصلن على أربع زيارات رعاية حمل على الأقل خلال آخر حمل، من المسوح الوطنية.",
  "Share of women who had at least four antenatal care visits during their last pregnancy, from national surveys.",
  {"SEX": "_T", "AGE": "Y15T49", "AGE_AT_BIRTH": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MOTHER_EDUCATION": "_T"}),
 ("MNCH", "MNCH_CSEC", "الولادة القيصرية", "Caesarean section rate",
  "% من الولادات", "% of births", 1, "survey",
  "نسبة الولادات القيصرية من كل الولادات، من المسوح الوطنية. مش مؤشر «مثالي»: النسبة العالية بحد ذاتها مش دليل جودة.",
  "Share of births delivered by caesarean section, from national surveys. Not a quality target: a high rate is not by itself a sign of good care.",
  {"SEX": "_T", "AGE": "_T", "AGE_AT_BIRTH": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MOTHER_EDUCATION": "_T"}),
 ("MNCH", "MNCH_UHC_RMNCH", "مؤشر تغطية خدمات الأم والطفل", "UHC coverage index for RMNCH",
  "مؤشر 0–100", "index 0–100", 0, "model",
  "مؤشر مركب (0–100) لتغطية خدمات الصحة الإنجابية والأمومة والمواليد والأطفال، من منظمة الصحة العالمية.",
  "A composite index (0–100) of coverage of reproductive, maternal, newborn and child health services, from WHO.",
  {"SEX": "_T", "AGE": "_T", "AGE_AT_BIRTH": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MOTHER_EDUCATION": "_T"}),
 ("NUTRITION", "NT_ANT_HAZ_NE2_MOD", "التقزّم دون الخامسة", "Stunting under 5",
  "% من الأطفال دون 5", "% of children under 5", 1, "model",
  "نسبة الأطفال الذين طولهم أقل من المعتاد لعمرهم بأكثر من انحرافين معياريين، تقدير نموذجي مشترك (JME).",
  "Share of children whose height is more than two standard deviations below the median for their age, a joint modelled estimate (JME).",
  {"SEX": "_T", "AGE": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MATERNAL_EDU_LVL": "_T", "HEAD_OF_HOUSE": "_T"}),
 ("NUTRITION", "NT_ANT_WHZ_NE2", "الهزال دون الخامسة", "Wasting under 5",
  "% من الأطفال دون 5", "% of children under 5", 1, "survey",
  "نسبة الأطفال الذين وزنهم أقل من المعتاد لطولهم، من المسوح الوطنية (سنوات المسح فقط).",
  "Share of children whose weight is too low for their height, from national surveys (survey years only).",
  {"SEX": "_T", "AGE": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MATERNAL_EDU_LVL": "_T", "HEAD_OF_HOUSE": "_T"}),
 ("NUTRITION", "NT_ANT_WHZ_PO2_MOD", "زيادة الوزن دون الخامسة", "Overweight under 5",
  "% من الأطفال دون 5", "% of children under 5", 1, "model",
  "نسبة الأطفال الذين وزنهم أعلى من المعتاد لطولهم بأكثر من انحرافين معياريين، تقدير نموذجي (JME).",
  "Share of children more than two standard deviations above the median weight for their height, a modelled estimate (JME).",
  {"SEX": "_T", "AGE": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MATERNAL_EDU_LVL": "_T", "HEAD_OF_HOUSE": "_T"}),
 ("NUTRITION", "NT_BF_EXBF", "الرضاعة الطبيعية الحصرية (0–5 أشهر)", "Exclusive breastfeeding (0–5 months)",
  "% من الأطفال 0–5 أشهر", "% of infants 0–5 months", 1, "survey",
  "نسبة الرضّع الذين تغذّوا على لبن الأم فقط دون أي سائل أو طعام آخر، من المسوح الوطنية.",
  "Share of infants fed only breast milk with no other liquid or food, from national surveys.",
  {"SEX": "_T", "AGE": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MATERNAL_EDU_LVL": "_T", "HEAD_OF_HOUSE": "_T"}),
 ("NUTRITION", "NT_ANE_WOM_15_49_MOD", "أنيميا النساء 15–49", "Anaemia in women 15–49",
  "% من النساء 15–49", "% of women 15–49", 1, "model",
  "نسبة النساء في سن الإنجاب المصابات بأنيميا، تقدير منظمة الصحة العالمية (GHO).",
  "Share of women of reproductive age with anaemia, a WHO Global Health Observatory estimate.",
  {"SEX": "_T", "AGE": "_T", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "MATERNAL_EDU_LVL": "_T", "HEAD_OF_HOUSE": "_T"}),
 ("IMMUNISATION", "IM_DTP3", "تغطية DTP3", "DTP3 coverage",
  "% من الرضّع", "% of infants", 0, "admin",
  "نسبة الرضّع الذين حصلوا على الجرعة الثالثة من لقاح الدفتيريا/التيتانوس/السعال الديكي، تقدير WHO/UNICEF (WUENIC).",
  "Share of infants who received the third dose of diphtheria-tetanus-pertussis vaccine, the WHO/UNICEF estimate (WUENIC).",
  {"VACCINE": "DTP3", "AGE": "M12T23"}),
 ("IMMUNISATION", "IM_MCV1", "تغطية الحصبة (الجرعة الأولى)", "Measles 1st dose coverage",
  "% من الرضّع", "% of infants", 0, "admin",
  "نسبة الرضّع الذين حصلوا على الجرعة الأولى من لقاح الحصبة، تقدير WHO/UNICEF (WUENIC).",
  "Share of infants who received the first dose of measles-containing vaccine, the WHO/UNICEF estimate (WUENIC).",
  {"VACCINE": "MCV1", "AGE": "M12T23"}),
 ("IMMUNISATION", "IM_MCV2", "تغطية الحصبة (الجرعة الثانية)", "Measles 2nd dose coverage",
  "% من الأطفال", "% of children", 0, "admin",
  "نسبة الأطفال الذين حصلوا على الجرعة الثانية من لقاح الحصبة حسب جدول كل دولة، تقدير WHO/UNICEF (WUENIC).",
  "Share of children who received the second measles dose as scheduled nationally, the WHO/UNICEF estimate (WUENIC).",
  {"VACCINE": "MCV2"}),
 ("WASH_HOUSEHOLDS", "WS_PPL_W-ALB", "مياه شرب أساسية على الأقل", "At least basic drinking water",
  "% من السكان", "% of population", 1, "model",
  "نسبة السكان الذين يستخدمون مصدر مياه محسّن يمكن الوصول إليه في 30 دقيقة أو أقل، تقدير JMP المشترك.",
  "Share of the population using an improved water source within a 30-minute round trip, a joint JMP estimate.",
  {"SERVICE_TYPE": "WAT", "RESIDENCE": "_T", "WEALTH_QUINTILE": "_T"}),
 ("WASH_HOUSEHOLDS", "WS_PPL_S-ALB", "صرف صحي أساسي على الأقل", "At least basic sanitation",
  "% من السكان", "% of population", 1, "model",
  "نسبة السكان الذين يستخدمون مرحاضاً محسّناً غير مشترك مع أسر أخرى، تقدير JMP المشترك.",
  "Share of the population using an improved sanitation facility not shared with other households, a joint JMP estimate.",
  {"SERVICE_TYPE": "SAN", "RESIDENCE": "_T", "WEALTH_QUINTILE": "_T"}),
 ("WASH_HOUSEHOLDS", "WS_PPL_S-SM", "صرف صحي مُدار بأمان", "Safely managed sanitation",
  "% من السكان", "% of population", 1, "model",
  "نسبة السكان الذين يستخدمون مرحاضاً محسّناً غير مشترك وتُعالج مخلفاته في الموقع أو خارجه بأمان، تقدير JMP.",
  "Share of the population using an improved facility not shared whose excreta are treated safely on or off site, a JMP estimate.",
  {"SERVICE_TYPE": "SAN", "RESIDENCE": "_T", "WEALTH_QUINTILE": "_T"}),
 ("PT", "PT_CHLD_Y0T4_REG", "تسجيل المواليد دون الخامسة", "Birth registration under 5",
  "% من الأطفال دون 5", "% of children under 5", 1, "survey",
  "نسبة الأطفال دون الخامسة الذين سُجّلت ولادتهم في السجل المدني، من المسوح الوطنية.",
  "Share of children under five whose birth is registered with civil authorities, from national surveys.",
  {"SEX": "_T", "AGE": "Y0T4", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "EDUCATION_LEVEL": "_T", "NUMBER_CHLD": "_T"}),
 ("PT_CM", "PT_F_20-24_MRD_U18", "الزواج قبل 18 (نساء 20–24)", "Marriage before 18 (women 20–24)",
  "% من النساء 20–24", "% of women 20–24", 1, "survey",
  "نسبة النساء 20–24 سنة المتزوجات أو المرتبطات قبل سن 18، من المسوح الوطنية.",
  "Share of women aged 20–24 who were married or in union before age 18, from national surveys.",
  {"SEX": "_T", "AGE": "Y20T24", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "EDUCATION_LEVEL": "_T", "CH_MARRIAGE_STATUS": "_T", "AREA_TYPE": "COUNTRY", "PROJ_SCENARIO": "_T"}),
 ("PT", "PT_CHLD_5-17_LBR_ECON", "عمالة الأطفال 5–17", "Child labour 5–17",
  "% من الأطفال 5–17", "% of children 5–17", 1, "survey",
  "نسبة الأطفال 5–17 سنة العاملين في أنشطة اقتصادية، من المسوح الوطنية وحسابات UNICEF/ILO.",
  "Share of children aged 5–17 in economic activity, from national surveys and UNICEF/ILO calculations.",
  {"SEX": "_T", "AGE": "Y5T17", "WEALTH_QUINTILE": "_T", "RESIDENCE": "_T", "EDUCATION_LEVEL": "_T", "NUMBER_CHLD": "_T"}),
 ("DM", "DM_POP_U18", "السكان تحت 18", "Population under 18",
  "مليون نسمة", "million people", 1, "model",
  "تقدير سكاني لتعداد من هم دون 18 سنة، من التوقعات السكانية للأمم المتحدة (WPP 2024). القيمة الأصلية بآلاف الأشخاص وتم تحويلها لملايين.",
  "Population estimate for people under 18, from UN World Population Prospects 2024. The source value is in thousands and is converted to millions here.",
  {"SEX": "_T"}),
 ("DM", "DM_POP_TOT", "إجمالي السكان", "Total population",
  "مليون نسمة", "million people", 1, "model",
  "إجمالي السكان منتصف السنة، من التوقعات السكانية للأمم المتحدة (WPP 2024).",
  "Mid-year total population, from UN World Population Prospects 2024.",
  {"SEX": "_T"}),
 ("DM", "DM_BRTS", "المواليد سنوياً", "Births per year",
  "ألف مولود", "thousand births", 0, "model",
  "عدد المواليد في السنة، من التوقعات السكانية للأمم المتحدة (WPP 2024)، بالآلاف.",
  "Live births in the year, from UN World Population Prospects 2024, in thousands.",
  {}),
 ("DM", "DM_LIFE_EXP", "متوسط العمر المتوقع", "Life expectancy at birth",
  "سنة", "years", 1, "model",
  "عدد السنوات التي يتوقع أن يعيشها مولود جديد لو بقيت معدلات الوفاة الحالية، من الأمم المتحدة (WPP 2024).",
  "Years a newborn would live if current death rates stayed the same, from the UN (WPP 2024).",
  {"SEX": "_T"}),
]

# indicators that also carry a wealth-quintile and an urban/rural breakdown
BREAKDOWNS = ["CME_MRY0T4", "NT_ANT_HAZ_NE2", "NT_ANT_WHZ_NE2", "NT_BF_EXBF",
              "MNCH_SAB", "MNCH_ANC4", "MNCH_CSEC", "PT_F_20-24_MRD_U18"]
# the survey twin used for breakdowns of the modelled stunting series
TWIN = {"NT_ANT_HAZ_NE2_MOD": "NT_ANT_HAZ_NE2"}

_cache = {}
def load(flow):
    if flow not in _cache:
        path = os.path.join(RAW, flow + ".csv")
        with open(path, encoding="utf-8-sig") as fh:
            _cache[flow] = list(csv.DictReader(fh))
    return _cache[flow]

def rows_for(flow, code, filters, extra=None):
    out = []
    for r in load(flow):
        if r["INDICATOR"] != code:
            continue
        ok = True
        for k, v in filters.items():
            if r.get(k) != v:
                ok = False
                break
        if ok and extra:
            for k, v in extra.items():
                if r.get(k) != v:
                    ok = False
                    break
        if ok:
            out.append(r)
    return out

def scale(r):
    """apply UNIT_MULTIPLIER: the source value is in 10^multiplier units"""
    v = float(r["OBS_VALUE"])
    m = r.get("UNIT_MULTIPLIER") or ""
    if m not in ("", "0"):
        v = v * (10 ** int(m))
    return v

def build_series(flow, code, filters, divisor=1.0, dec=4):
    by = {}
    dups = []
    for r in rows_for(flow, code, filters):
        key = (r["REF_AREA"], int(r["TIME_PERIOD"]))
        if key in by:
            dups.append(key)
        by[key] = round(scale(r) / divisor, dec)
    if dups:
        raise SystemExit("DUPLICATE rows after filter for %s: %s" % (code, dups[:5]))
    ser = {}
    for (c, y), v in by.items():
        ser.setdefault(c, {})[str(y)] = v
    return ser, len(by)

def build_breakdown(flow, code, filters, dim, values):
    by = {}
    for r in rows_for(flow, code, filters):
        if r.get(dim) not in values:
            continue
        key = (r["REF_AREA"], int(r["TIME_PERIOD"]))
        by.setdefault(key, {})[r[dim]] = round(float(r["OBS_VALUE"]), 4)
    out = {}
    for (c, y), d in by.items():
        if len(d) == len(values):
            out.setdefault(c, {})[str(y)] = d
    return out

def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

def main():
    meta_inds, series, quint, res = [], {}, {}, {}
    for (flow, code, ar, en, uar, uen, dec, kind, note_ar, note_en, filters) in IND:
        rows = rows_for(flow, code, filters)
        if not rows:
            raise SystemExit("no rows for " + code)
        src = sorted(set(r.get("DATA_SOURCE", "") for r in rows))
        # survey series are recorded under internal source IDs; name them in words
        if src and all(__import__("re").match(r"^[A-Z0-9_]+_SRC_\d+$", x or "") for x in src):
            src = ["UNICEF survey series (source IDs " + ", ".join(x for x in src[:3]) +
                   ("…" if len(src) > 3 else "") + "; full IDs in data/raw)"]
        status = sorted(set(r.get("OBS_STATUS", "") for r in rows))
        divisor = 1e6 if code in ("DM_POP_U18", "DM_POP_TOT") else (1e3 if code == "DM_BRTS" else 1.0)
        ser, n = build_series(flow, code, filters, divisor=divisor)
        missing_cty = [c for c, _, _ in CTY if c not in ser]
        if "EGY" not in ser:
            raise SystemExit("no Egypt series for " + code)
        years = sorted(int(y) for c in ser for y in ser[c])
        meta_inds.append({
            "code": code, "ar": ar, "en": en, "unit_ar": uar, "unit_en": uen,
            "dec": dec, "kind": kind, "note_ar": note_ar, "note_en": note_en,
            "flow": flow,
            "dims": " · ".join("%s = %s" % (k, v) for k, v in filters.items()),
            "source": src[0] if len(src) == 1 else "; ".join(s[:90] for s in src[:4]),
            "status": ", ".join(status),
            "y0": years[0], "y1": years[-1], "n": n,
            "missing": missing_cty,
            "multiplier": 3,
        })
        series[code] = ser
        twin = TWIN.get(code, code)
        if code in BREAKDOWNS or twin in BREAKDOWNS:
            bcode = twin if twin != code else code
            bfilters = dict(filters)
            bfilters.pop("WEALTH_QUINTILE", None)
            bfilters.pop("RESIDENCE", None)
            quint[code] = build_breakdown(flow, bcode, bfilters, "WEALTH_QUINTILE",
                                          ["Q1", "Q2", "Q3", "Q4", "Q5"])
            res[code] = build_breakdown(flow, bcode, bfilters, "RESIDENCE", ["U", "R"])

    flows_used = sorted(set(i["flow"] for i in meta_inds))
    raw_index = []
    for f in flows_used:
        p = os.path.join(RAW, f + ".csv")
        raw_index.append({
            "flow": f, "file": "raw/%s.csv" % f, "bytes": os.path.getsize(p),
            "sha256": sha256(p),
            "url": "https://sdmx.data.unicef.org/sdmx/v2/data/dataflow/UNICEF/%s/1.0/EGY+SAU+MAR+JOR+TUR+ZAF?startPeriod=1990&format=csv" % f,
        })

    snap = {
        "meta": {
            "app_ar": "أطفال مصر والعالم — بيانات يونيسف",
            "app_en": "Egypt's children and the world — UNICEF data",
            "publisher_ar": "منظمة الأمم المتحدة للطفولة (يونيسف) — مستودع بيانات يونيسف",
            "publisher_en": "United Nations Children's Fund (UNICEF) — UNICEF Data Warehouse",
            "portal": "https://data.unicef.org/open-data/",
            "warehouse": "https://data.unicef.org/dv_index/",
            "api": "https://sdmx.data.unicef.org/sdmx/v2/data/",
            "api_doc": "https://sdmx.data.unicef.org/webservice/data.html",
            "licence": "CC BY 3.0 IGO للبيانات · CC BY-NC 3.0 IGO لمحتوى الموقع",
            "licence_en": "CC BY 3.0 IGO for the datasets · CC BY-NC 3.0 IGO for site content",
            "licence_url": "https://data.unicef.org/open-data/",
            "retrieved_utc": datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ"),
            "countries": [{"code": c, "ar": a, "en": e} for c, a, e in CTY],
            "indicators": meta_inds,
            "flows": flows_used,
            "raw": raw_index,
        },
        "series": series,
        "quint": quint,
        "res": res,
    }
    out = os.path.join(ROOT, "data", "snapshot.json")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as fh:
        json.dump(snap, fh, ensure_ascii=False, separators=(",", ":"))
    print("indicators:", len(meta_inds), "values:", sum(i["n"] for i in meta_inds),
          "bytes:", os.path.getsize(out))
    for i in meta_inds:
        print("  %-22s %4d values  %d-%d  dec%d  %-7s %s" % (i["code"], i["n"], i["y0"], i["y1"], i["dec"], i["kind"],
              ("missing: " + ",".join(i["missing"])) if i["missing"] else ""))
    print("quintile series:", len(quint), "residence series:", len(res))

if __name__ == "__main__":
    main()
