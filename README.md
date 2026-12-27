# أطفال مصر والعالم — Egypt's children and the world

![لقطة من البرنامج / Screenshot](shots/overview-ar.png)

**أسئلة يجيبها:** هل تراجع موت الأطفال؟ وهل وصل التطعيم إلى الجميع؟
**Questions it answers:** Did child mortality fall, and did immunisation reach everyone?

### تطبيق تحليل ومحاكاة من بيانات يونيسف — ملف HTML واحد يعمل بدون إنترنت

---

## بالعربي

### إيه ده؟
تطبيق واحد، ملف HTML واحد، بيفتح بالدبل كليك من غير إنترنت ومن غير تثبيت. جواه لقطة بيانات من **مستودع بيانات يونيسف (UNICEF Data Warehouse)**: 26 مؤشراً عن الأطفال والنساء لمصر و5 دول مقارنة (السعودية، المغرب، الأردن، تركيا، جنوب أفريقيا)، من 1990 لآخر سنة منشورة (2025 في التحصين).

**الملف:** `UNICEF-Children.html` (حوالي 434 كيلوبايت، البيانات مخزّنة جواه).

### الشاشات
| الشاشة | فيها إيه |
|---|---|
| نظرة عامة | آخر رقم لمصر في 8 مؤشرات رئيسية، 5 جمل محسوبة من الأرقام، رسم وفيات الأطفال 1990–2024، وجدول تغطية لكل الـ26 مؤشراً (أول سنة، آخر سنة، السنوات الناقصة بالاسم) |
| السلاسل الزمنية | مؤشر تختاره، دول تختارها، سنة بسنة، رسم + جدول + قائمة السنوات الناقصة |
| مقارنة الدول | نفس المؤشر في الست دول بآخر سنة لكل دولة، أعمدة أفقية + جدول بالفرق عن الأعلى والأقل |
| محاكاة | آخر رقم مقاس + معدل تختاره = إسقاط بمعادلة ظاهرة، مع حساب عكسي: إيه المعدل المطلوب لهدف معين |
| التحليلات | **58 تحليلاً مرقّماً** في 7 أقسام، كل واحد بأرقامه ومعادلته وافتراضه وخلاصته |
| المصادر والمنهج | المصدر، الترخيص بالحرف، أبعاد كل مؤشر، الملفات الخام ببصمتها، الحدود، وتنزيل كل البيانات CSV |

### اللي طُلب وموجود
- **ملف واحد يفتح بالدبل كليك ويعمل أوفلاين** — البيانات كلها مخزّنة جوه الملف، مفيش أي طلب شبكة وقت التشغيل.
- **عربي وإنجليزي** بزر تبديل، **مع لغة افتراضية قابلة للتحديد** بتتحفظ في المتصفح، وخط RTL كامل.
- **شرح مبسط** (مطوي، يفتح بكليك) على **كل شاشة وكل رسم وكل جدول وكل مؤشر وكل تحليل**: بيقيس إيه، مثال من الحياة، من أين تأتي الأرقام، وليه يهم.
- **كل رقم بيسمّي مؤشره وسنته**، وتحت كل كارت كود المؤشر والسنة والناشر.
- **السنوات الناقصة فراغ مش صفر**: الخط بيقف عند السنة الناقصة ويكمل بعدها، والجدول بيسمّي السنوات الناقصة.
- **الإسقاطات مكتوب عليها «إسقاط»** والمعادلة ظاهرة، ومفيش رقم إسقاط منسوب ليونيسف.
- **تصدير CSV** من كل شاشة.
- **مفيش ادعاء سببي**: التحليلات بتفرّق صريح بين الارتباط والسبب، وكل ارتباط مكتوب جنبه عدده وحدوده.

### المؤشرات (26)
**البقاء (7):** وفيات الأطفال دون الخامسة، وفيات حديثي الولادة، معدل الإملاص، وفيات الأمهات، الولادة بإشراف كادر صحي، رعاية الحمل 4+ زيارات، الولادة القيصرية.
**التغذية (5):** التقزّم، الهزال، زيادة الوزن، الرضاعة الحصرية، أنيميا النساء 15–49.
**التحصين والخدمات (4):** DTP3، الحصبة 1، الحصبة 2، مؤشر تغطية خدمات الأم والطفل.
**المياه والصرف (3):** مياه أساسية على الأقل، صرف أساسي على الأقل، صرف مُدار بأمان.
**الحماية (3):** تسجيل المواليد، الزواج قبل 18، عمالة الأطفال.
**السكان (4):** السكان تحت 18، إجمالي السكان، المواليد سنوياً، متوسط العمر المتوقع.

### التحليلات (104)
1. **البقاء: الأطفال والأمهات (1–12):** اتجاه وفيات الأطفال، سنوات النصف، الترتيب بين الست، حديثي الولادة، نصيب حديثي الولادة من وفيات الأطفال، الإملاص، وفيات الأمهات والانقطاع في 2020–2021، ترتيبها، الولادة بإشراف طبي، رعاية الحمل، القيصرية، وتحويل المعدل إلى عدد وفيات.
2. **الفروق داخل مصر (13–20):** وفيات الأطفال بين أفقر وأغنى خُمس، الفجوة بين الخُمسين عبر السنين، التقزّم بالخُمس، رعاية الحمل بالخُمس، القيصرية بالخُمس، زواج الأطفال بالخُمس، والتقزّم ورعاية الحمل في المدينة والريف.
3. **التغذية (21–29):** التقزّم وترتيبه، الهزال، زيادة الوزن، العبء المزدوج، الرضاعة الحصرية، أنيميا النساء، وارتباطات التقزّم بوفيات الأطفال وبأنيميا الأمهات.
4. **التحصين والخدمات (30–38):** DTP3، الحصبة الأولى، الفاقد بين جرعتي الحصبة، ترتيب DTP3، ارتباط التحصين بوفيات الأطفال، مؤشر التغطية وترتيبه وارتباطه بالوفيات، صورة الخدمات في ثلاثة مؤشرات، ومقارنة ثلاثة لقاحات.
5. **المياه والصرف (39–44):** المياه الأساسية وترتيبها، الصرف الأساسي، الصرف الآمن والفجوة، مين متأخر، وارتباطات الصرف بالتقزّم وبوفيات الأطفال.
6. **الحماية (45–49):** تسجيل المواليد، الزواج قبل 18، صورة الحماية في ثلاثة مؤشرات، عمالة الأطفال، واللي بيانات الحماية مش بتقوله.
7. **الأطفال في السكان وإلى الأمام (50–58):** عدد الأطفال تحت 18، نصيبهم من السكان، المواليد، متوسط العمر، إسقاط 2040، سنوات نصف وفيات الأمهات، ثلاثة سيناريوهات، سنين اللحاق بأفضل دولة، واللي البيانات مش بتقوله.
8. **نقاط التحوّل والانقطاعات (59–66):** انقطاع وفيات الأمهات 2020–2021 وهبوط 2023، خسارة سنتين في متوسط العمر واسترجاعهما، قمة المواليد 2015 وهبوط 16%، السنة اللي عدّت فيها القيصرية النص، سنة نزول التقزّم تحت 15%، المياه نازلة والصرف طالع، قاع التحصين 1991، ونمو الأطفال تحت 18.
9. **الفجوات بين الخدمات (67–74):** رعاية الحمل مقابل رعاية الولادة، القيصرية من الولادات المُشرَف عليها، القيصرية مقابل مدى منظمة الصحة العالمية، المياه مقابل الصرف الآمن، الأساسي مقابل الآمن، الفجوة بين اللقاحات بعدد أطفال، المواليد غير المسجلين بعددهم، ومؤشر الخدمات مقابل التحصين.
10. **مصر بين الست (75–82):** مصر مقابل وسيط الست، أعلى وأقل وفيات أطفال، نصيب مصر من المواليد، نصيبها من الأطفال، القيصرية مقابل الخمس، تغيّر التقزّم مقابل الخمس، وفيات الأمهات مقابل الطرفين، وارتباط المياه بوفيات الأطفال.
11. **الأمهات والمواليد (83–88):** سرعة نزول وفيات الأمهات مقابل الأطفال، الإملاص مقابل حديثي الولادة، تحويل النسبة إلى حالات، تقارب القيصرية بين الفُقراء والأغنياء، فجوة الريف والمدينة، والوفيات المتجنبة مقابل نسبة 2000.
12. **محاكاة وحساب عكسي (89–96):** القيصرية إلى 15% بحلول 2035، التقزّم إلى 10% بحلول 2030، وفيات الأطفال إلى 12، وفيات الأمهات إلى 10، قفل فجوة اللقاحين، إرجاع المياه إلى 99%، الصرف الآمن إلى 75%، وتسجيل المواليد 100%.
13. **حدود البيانات نفسها (97–100):** النموذج مقابل متوسط الخُمسيات، مؤشرات برقم واحد بلا اتجاه، تباعد المسوح، وهبوط 59% في سنتين: تغيّر ولا أثر تقدير.
14. **الأطفال في أرقام مطلقة (101–104):** وفيات في اليوم، لو معدل 1990 كان شغال، مجموع المتجنب من 1990، والمواليد لكل 1000 من السكان.

**كل تحليل من 59 إلى 104 بيعرض أربع حاجات:** الرقم (أو الأرقام) محسوب من اللقطة، والمعادلة بأرقامها الحقيقية، والافتراض صريحاً، وخلاصة مستخرجة من الأرقام نفسها لا وصف لها.

### البيانات والمنهج
- **المصدر:** يونيسف — مستودع بيانات يونيسف، عبر واجهة SDMX: `https://sdmx.data.unicef.org/sdmx/v2/data/`
- **الترخيص كما تعلنه يونيسف:** البيانات نفسها **CC BY 3.0 IGO** (استخدام مسموح، تجاري وغير تجاري، بشرط الإسناد)، ومحتوى الموقع **CC BY-NC 3.0 IGO** (غير تجاري). البرنامج بيستخدم أرقام البيانات فقط.
- **تاريخ سحب اللقطة:** مكتوب في صفحة المصادر جوه البرنامج ومحفوظ في الملف (2026-12-26).
- **كل مؤشر مسحوب بفلتر أبعاد صريح.** ده مش تفصيلة: صفوف التغذية مثلاً بتحمل بُعد فئة عمرية وبُعد خُمس ثروة وبُعد تعليم الأم وبُعد رب الأسرة، والسنة الواحدة للدولة الواحدة ممكن يكون فيها 7 صفوف. من غير فلتر صريح كان البرنامج هيخزّن فئة عمرية (مثلاً 48–53 شهراً) على إنها الرقم الوطني. سكربت البناء بيرفض يكتب اللقطة لو فضل أكتر من صف واحد بعد الفلتر.
- **الفراغات:** أي سنة مش منشورة بتفضل فراغ، ومفيش أي ملء أو استيفاء. مؤشرات المسوح (الولادة، رعاية الحمل، القيصرية، الهزال، الرضاعة، التسجيل، الزواج، عمالة الأطفال) موجودة في سنوات المسح فقط.
- **وحدات القياس:** أرقام السكان والمواليد في المصدر بالآلاف (UNIT_MULTIPLIER = 3)؛ البرنامج بيحوّلها صراحةً (السكان لملايين، المواليد لآلاف) وبيقول ده في صفحة المصادر.

### التحقق
195 رقماً اتراجعوا **مستقلين**: سكربت `verify.py` بيقرا ملفات CSV الخام بنفسه بقواعده الخاصة (من غير أي كود مشترك مع البرنامج)، بيعيد حساب كل رقم، وبعدين بيشغّل البرنامج في Chrome بدون واجهة ويقارن بالرقم اللي الصفحة بتطبعه فعلاً — وكمان بيتأكد إن كروت النظرة العامة الظاهرة فيها نفس الأرقام. **النتيجة: 195/195 مطابق** (203 فحصاً مع الـ8 كروت الظاهرة في النظرة العامة)، منها **40 رقماً جديداً** من التحليلات الجديدة (59–104): الانقطاعات، والفجوات، ومقارنات الست دول، والمحاكاة العكسية، والأرقام المطلقة.

**الاختبار الذاتي:** `?selftest=1` بيدوس كل شاشة وكل زر وكل تحليل (104) بالعربي والإنجليزي — 218 عنصر تحكم في كل لغة — وبيتأكد إن كل تحليل عنده شرح ومحتوى، و**النتيجة: صفر أخطاء JavaScript** في اللغتين.

المراجعة دي كشفت مشكلة حقيقية قبل التسليم: مؤشر مياه الشرب «الأساسية» (`WS_PPL_W-B`) مش موجود أصلاً للسعودية وتركيا في المستودع، فكان هيختفي دولتين من المقارنة بدون أي رسالة. اتغيّر المؤشر إلى «مياه أساسية على الأقل» (`WS_PPL_W-ALB`) المتاح للست دول، واتكتب الفرق في صفحة المصادر.

### الملفات
```
UNICEF-Children.html       التطبيق (افتحه بالدبل كليك)
shots/                     12 صورة حقيقية من التطبيق (6 شاشات × عربي/إنجليزي) + shots2/ كروت التحليلات الجديدة
build/parts/*.js           الهيكل والمحرك والشاشات (8 ملفات)
build/ana/*.js             التحليلات (18 ملفاً، 104 تحليلاً)
build/shell.html           الهيكل والتنسيق
build/build.py             تجميع الملف الواحد
build_snapshot.py          بناء اللقطة من الملفات الخام
raw/*.csv                  الملفات الخام كما نزلت من الواجهة (8 مجموعات بيانات)
data/snapshot.json         اللقطة المخزّنة (نفسها المدمجة في الملف)
data/verification.json     نتيجة التحقق المستقل (155 رقماً)
verify.py                  سكربت التحقق (CSV خام + الصفحة المرسومة)
LOG.md                     سجل المشروع
CODE-GUIDE.md              دليل الكود
```

### ملاحظات تشغيل
- يفتح في Chrome أو Edge أو Firefox حديث. مفيش أي تثبيت ومفيش إنترنت.
- الأرقام كلها إنجليزية (1234.5) في الاتنين عربي وإنجليزي عشان النقل لـExcel مايتلغبطش.
- زر «تنزيل CSV» بينزّل ملف بترميز UTF-8 بعلامة BOM عشان يفتح عربي صح في Excel.

---

## English

### What this is
One HTML file that opens with a double click, works fully offline, and holds a snapshot of the **UNICEF Data Warehouse**: 26 indicators on children and women for Egypt and five comparison countries (Saudi Arabia, Morocco, Jordan, Türkiye, South Africa), from 1990 to the latest published year (2025 for immunisation).

**File:** `UNICEF-Children.html` (~434 KB, data embedded).

### Screens
| Screen | What it holds |
|---|---|
| Overview | Egypt's latest value for 8 headline indicators, five sentences computed from the numbers, an under-five mortality chart for 1990–2024, and a coverage table for all 26 indicators (first year, last year, missing years named) |
| Series | Pick an indicator and countries; every year with its number, chart + table + a named list of missing years |
| Country comparison | The same indicator for the six countries at each country's latest year; horizontal bars and a gap table |
| Simulation | Latest measured value + a rate you choose = a projection with the formula shown, plus the reverse: what rate reaches a target |
| Analyses | **58 numbered analyses** in seven sections, each with its figures, formula, assumption and plain conclusion |
| Sources & method | Source, the licence verbatim, each indicator's dimensions, the raw files with fingerprints, the limits, and a full CSV export |

### What was asked for, and is here
- **One file, double-click, offline** — the data are stored inside the file; no network request at run time.
- **Arabic and English** with a switch, **plus a configurable default language** remembered by the browser, and full RTL.
- **A collapsed “Plain explanation” block** on every screen, chart, table, indicator and analysis: what it measures, an everyday analogy, where the numbers come from, why it matters.
- **Every figure names its indicator and year**; the code, year and publisher sit under each card.
- **Missing years stay gaps**: the line stops at a missing year and resumes after it, and the table names the missing years.
- **Projections are labelled**, with the formula visible; no projected number is attributed to UNICEF.
- **CSV export** from every screen.
- **No causal claims**: every correlation states its size, its number of points, and what it does not show.
- **104 numbered analyses** in 14 sections, and **8 simulations** that print the measured value, the projection at the historical rate, and the rate a stated target would require.

### Data and method
- **Source:** UNICEF Data Warehouse, through its SDMX API: `https://sdmx.data.unicef.org/sdmx/v2/data/`
- **Licence as UNICEF states it:** the datasets are **CC BY 3.0 IGO** (use allowed, commercial and non-commercial, with attribution); site content is **CC BY-NC 3.0 IGO** (non-commercial). This app uses the dataset numbers only.
- **Snapshot date:** shown on the sources screen inside the app and stored in the file (2026-12-26).
- **Every indicator is fetched with an explicit dimension filter.** This is not a detail: a nutrition row carries an age band, a wealth group, maternal education and head-of-household, so one country-year can hold seven rows. Without the explicit filter the app would have stored an age band (say 48–53 months) as the national figure. The build script refuses to write a snapshot when more than one row survives the filter.
- **Gaps:** a year UNICEF did not publish stays a gap; nothing is filled or imputed. Survey indicators (delivery, antenatal care, caesarean, wasting, breastfeeding, registration, marriage, child labour) exist in survey years only.
- **Units:** population and births are in thousands in the source (UNIT_MULTIPLIER = 3); the app converts explicitly (population to millions, births to thousands) and says so on the sources screen.

### Verification
195 figures were checked **independently**: `verify.py` reads the raw CSV files with its own parser and its own filter rules (no code shared with the app), recomputes every figure, then renders the app in headless Chrome and compares against the number the page actually prints — including a check that the visible overview cards carry the same figures. **Result: 195/195 match** (203 checks including the eight visible overview cards), 40 of them new figures from analyses 59–104 (breaks, cascade gaps, six-country comparisons, reverse calculations, absolute counts).

**Self-test:** `?selftest=1` clicks every screen, every control and all 104 analyses in Arabic and English — 218 controls per language — and checks that every analysis has its explanation and content. **Result: zero JavaScript errors in both languages.**

That check caught a real problem before delivery: the “basic drinking water” indicator (`WS_PPL_W-B`) does not exist for Saudi Arabia or Türkiye in the warehouse, so two countries would have silently dropped out of the comparison. The indicator was changed to “at least basic drinking water” (`WS_PPL_W-ALB`), which exists for all six, and the difference is stated on the sources screen.

### Files
```
UNICEF-Children.html       the app (double-click to open)
shots/                     12 real screenshots (6 screens × Arabic/English)
build/parts/*.js           shell, engine and screens (8 files)
build/ana/*.js             the analyses (18 files, 104 analyses)
build/shell.html           shell and styles
build/build.py             single-file build
build_snapshot.py          snapshot build from the raw files
raw/*.csv                  the raw files exactly as downloaded (8 dataflows)
data/snapshot.json         stored snapshot (the same one embedded in the app)
data/verification.json     independent verification result (195 figures)
verify.py                  verification script (raw CSV + rendered page)
LOG.md                     project log
CODE-GUIDE.md              code guide
```

### Running notes
- Opens in a current Chrome, Edge or Firefox. No installation and no internet.
- Numbers use Latin digits (1234.5) in both languages so they paste into Excel cleanly.
- “Download CSV” writes UTF-8 with a BOM so Arabic opens correctly in Excel.

## لينكس / Linux

```bash
bash run.sh
# ثم افتح http://localhost:8000/app/UNICEF-Children.html في المتصفح
```

نفس الخطوات من شِل: السكربت يبدأ سيرفر محلي على المنفذ 8000 (غيّره بـ `PORT=9000 bash run.sh`).

```bash
bash run.sh
# then open http://localhost:8000/app/UNICEF-Children.html in the browser
```

The same steps from a shell: the script starts a local server on port 8000 (change it with `PORT=9000 bash run.sh`).
