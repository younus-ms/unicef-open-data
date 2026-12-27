# دليل الكود — Code guide

## بالعربي

### نظرة سريعة
البرنامج كله ملف HTML واحد. المصدر مقسوم لملفات صغيرة في `build/`، و`build/build.py` بيجمعها في ملف واحد. البيانات في `data/snapshot.json` وبتتحقن جوه الصفحة كـ JSON في بلوك `<script id="unicef-data">`.

```
raw/*.csv              الملفات الخام كما نزلت من واجهة يونيسف (8 مجموعات)
build_snapshot.py      يقرأ الخام + يطبّق فلاتر الأبعاد + يكتب data/snapshot.json
build/parts/p1-core.js   البيانات، اللغة، الأرقام، الوصول للسلاسل، الرسوم SVG
build/parts/p2a-ex.js    شرح الشاشات والرسوم والأزرار (EX)
build/parts/p2b-index1.js شرح أول 13 مؤشراً (INDEX)
build/parts/p2c-index2.js شرح باقي 13 مؤشراً
build/parts/p3-screens.js الشل (التبويبات، اللغة) + نظرة عامة + سلاسل + مقارنة
build/parts/p4-sim.js    شاشة المحاكاة
build/parts/p5-sources.js التحليلات: الهيكل والفهرس + شاشة المصادر
build/parts/p6-render.js CSV + الرسم + الأحداث + الإقلاع + الاختبار الذاتي
build/ana/*.js           58 تحليلاً في 11 ملفاً
build/shell.html         الهيكل والتنسيق (CSS)
verify.py                التحقق المستقل (خام + الصفحة)
```

### الوظائف الأساسية في `p1-core.js`
- `val(code, cty, year)` — رقم واحد؛ بيرجع `null` لو السنة مش منشورة (الفراغ فراغ).
- `latest` / `earliest` / `coverage` — آخر رقم، أول رقم، وتغطية (أول سنة، آخر سنة، السنوات الناقصة).
- `chg(code, cty, y0, y1)` — التغير المطلق والنسبة والمعدل السنوي المركب.
- `halveYears` — عدد السنين اللازمة للنصف بمعدل تاريخي.
- `rankAt` / `rankOf` — الترتيب بين الست دول بآخر سنة لكل دولة.
- `pearson` / `median` — ارتباط ومنوسط بسيطين.
- `qlatest` / `rlatest` — الخُمس الثروي والحضر/الريف.
- `svgLine` / `svgBars` — رسوم SVG مكتوبة بالإيد، بلا أي مكتبة.
- `fmt` — تنسيق الأرقام (أرقام إنجليزية دايماً، فواصل آلاف، وحتى 4 منازل في البيانات).

### إزاي تضيف مؤشراً
1. ضيفه في `IND` داخل `build_snapshot.py`: المجموعة، الكود، الاسم عربي/إنجليزي، الوحدة، عدد المنازل، نوع البيانات، والفلتر الكامل لكل بُعد.
2. شغّل `python3 build_snapshot.py` — لو فيه أكتر من صف واحد لكل دولة/سنة هيفشل ويقول لك. عدّل الفلتر مش السكربت.
3. ضيف شرحه في `INDEX` (ملف p2b أو p2c) — أربع فقرات: بيقيس إيه، مثال، من أين الأرقام، ليه يهم.
4. ضيفه في `KPI` أو `SIM_INDS` لو محتاجه، وفي `ADDITIVE` لو زيادته خطية مش نسبية.
5. شغّل `python3 build/build.py` وبعدها `python3 verify.py`.

### إزاي تضيف تحليلاً
في أي ملف `build/ana/*.js`:
```js
ana({ sec: "nutrition", inds: [ST],
  t: ["العنوان عربي", "Title in English"],
  s: ["سطر تحت العنوان", "A line under the title"],
  ex: { what: ["...", "..."], ana: ["...", "..."], where: ["...", "..."], why: ["...", "..."] },
  run: function () {
    var c = chg(ST, "EGY", 2000, 9999);
    return { html: figs([...]), f: "formula text", as: t("افتراض", "assumption"), cn: t("خلاصة", "conclusion") };
  }});
```
الرقم بيتحسب وقت الرسم، والخلاصة بتتحقن من نفس الأرقام، فمستحيل تختلف عن الكارت.

**تسجيل رقم للتحقق:** أي رقم عايز السكربت المستقل يراجعه، اكتبه بـ`chkf("A59.up", value, 1)` بدل `fmt(...)`. الدالة بترجع نفس النص المنسق وبتسجل القيمة والنص في `CHK`، و`?check=1` بيشغّل كل التحليلات ويطبع اللي في `CHK` جنب أرقام الشاشات. بعدها ضيف نفس المعرّف في `verify.py` بقاعدة حساب مستقلة من `raw/*.csv`. لو النص مش رقم عادي (سنة مثلاً) استخدم `chks(id, value, text)`.

### إعادة البناء والتحقق
```
python3 build_snapshot.py     # من raw/ إلى data/snapshot.json
python3 build/build.py        # من build/ إلى app/UNICEF-Children.html
python3 verify.py             # 195 رقماً: خام مستقل مقابل ما تطبعه الصفحة
google-chrome --headless=new --dump-dom "file://$PWD/app/UNICEF-Children.html?selftest=1"
```
الاختبار الذاتي بيطبع `SELFTEST {...}` في آخر الصفحة: أخطاء JS، عدد الشاشات، عدد التحليلات، وعدد عناصر التحكم اللي اتجربت في كل لغة.

---

## English

### Shape
The app is one HTML file. The source is split into small files under `build/`, and `build/build.py` concatenates them. The data live in `data/snapshot.json` and are injected into the page as JSON in a `<script id="unicef-data">` block.

### Key functions in `p1-core.js`
- `val(code, cty, year)` — one value; returns `null` when the year was not published (a gap stays a gap).
- `latest` / `earliest` / `coverage` — last value, first value, and coverage (first year, last year, the missing years by name).
- `chg(code, cty, y0, y1)` — absolute change, percentage change, and compound annual rate.
- `halveYears` — years needed to halve a falling series at its historical rate.
- `rankAt` / `rankOf` — ranking across the six countries at each one's latest year.
- `pearson` / `median` — a plain correlation and median.
- `qlatest` / `rlatest` — the wealth-quintile and urban/rural breakdowns.
- `svgLine` / `svgBars` — hand-written SVG charts, no library.
- `fmt` — number formatting (Latin digits always, thousands separators, up to 4 decimals in the data).

### Adding an indicator
1. Add it to `IND` in `build_snapshot.py`: dataflow, code, Arabic and English name, unit, decimals, data type, and the **complete dimension filter**.
2. Run `python3 build_snapshot.py`. If more than one row survives per country-year the script fails and names the duplicates — fix the filter, not the script.
3. Add its plain explanation to `INDEX` (p2b or p2c): four paragraphs (what it measures, an analogy, where the numbers come from, why it matters).
4. Add it to `KPI` or `SIM_INDS` if needed, and to `ADDITIVE` if its growth is linear rather than proportional.
5. Run `python3 build/build.py`, then `python3 verify.py`.

### Adding an analysis
In any `build/ana/*.js` file use the `ana({...})` shape shown above. The figures are computed at render time and the conclusion interpolates those same figures, so a conclusion cannot drift from its card.

**Registering a figure for verification:** wrap the number in `chkf("A59.up", value, 1)` instead of `fmt(value, 1)`. It returns the same formatted text and records the value and text in `CHK`; `?check=1` runs every analysis and prints those alongside the screen figures. Then add the same id to `verify.py` with an independent rule computed from `raw/*.csv`. For a non-number such as a year, use `chks(id, value, text)`.

### Rebuilding and checking
```
python3 build_snapshot.py     # raw/ → data/snapshot.json
python3 build/build.py        # build/ → app/UNICEF-Children.html
python3 verify.py             # 195 figures: independent raw CSV vs what the page prints
google-chrome --headless=new --dump-dom "file://$PWD/app/UNICEF-Children.html?selftest=1"
```
The self-test appends `SELFTEST {...}` to the page: JS errors, screens visited, analyses rendered, and how many controls were exercised in each language.
