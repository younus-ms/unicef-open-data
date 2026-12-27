/* ============================================================================
   Section 12 — Simulations with a reverse calculation (analyses 89–96)
   Every card prints: the measured value, the projection at the historical
   rate, and the rate a stated target would require.
   ========================================================================== */
sec("sim", "محاكاة وحساب عكسي", "Simulations and reverse calculations");

function projMul(base, rate, years) { return base * Math.pow(1 + rate, years); }
function needMul(base, target, years) { return base > 0 && target > 0 ? Math.pow(target / base, 1 / years) - 1 : null; }

ana({ sec: "sim", inds: [CSEC],
  t: ["محاكاة: القيصرية إلى 15% بحلول 2035", "Simulation: caesareans down to 15% by 2035"],
  s: ["المقاس، والإسقاط بالمعدل التاريخي، والمعدل المطلوب للهدف.", "Measured, projected at the historical rate, and the rate the target needs."],
  ex: { what: ["بياخد آخر نسبة قيصرية مقاسة، ويسقطها للمعدل التاريخي، وبعدين يحسب المعدل المطلوب للنزول لـ15% بحلول 2035.",
               "It takes the latest measured caesarean share, projects it at the historical rate, then computes the rate needed to reach 15% by 2035."],
        ana: ["زي ما تحسب سرعة النزول المطلوبة عشان توصل لوزن معين في تاريخ معين، وتقارنها بالسرعة اللي ماشي بها فعلاً.",
              "Like computing the rate of loss you need to hit a target weight by a date, and comparing it with your actual rate."],
        why: ["لأن المقارنة بين المعدلين بتقول إن الهدف ممكن بنفس المسار ولا محتاج تغيير اتجاه، مش مجرد وقت أطول."] },
  run: function () {
    var L = latest(CSEC, "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var hist = chg(CSEC, "EGY", 2000, 9999), H = 2035, n = H - L.y;
    var rate = hist.ok && hist.cagr !== null ? hist.cagr : 0;
    /* a share cannot pass 100%, so the honest projection is the year the
       historical rate would hit the ceiling, not a value above 100% */
    var yCeil = rate > 0 ? L.y + Math.log(100 / L.v) / Math.log(1 + rate) : null;
    var need = needMul(L.v, 15, n);
    return {
      html: figs([[t("مقاس " + L.y, "Measured " + L.y), chkf("A89.base", L.v, 1), "%", t("آخر مسح", "latest survey")],
                  [t("المعدل التاريخي", "Historical rate"), chkf("A89.rate", rate * 100, 2), "%", t("سنوياً", "a year")],
                  [t("سنة الوصول للسقف 100%", "Year the rate hits 100%"), yCeil === null ? "—" : chks("A89.ceil", yCeil, yCeil.toFixed(1)), "", t("لو استمر", "if it continues")],
                  [t("المطلوب للهدف 15%", "Rate needed for 15%"), chkf("A89.need", need * 100, 2), "%", t("سنوياً", "a year")]]),
      f: "measured(" + L.y + ") = " + fmt(L.v, 1) + "%" +
         "\nhistorical = " + fmt(rate * 100, 2) + "% per year" +
         "\nyear the rate reaches 100% = " + L.y + " + ln(100 ÷ " + fmt(L.v, 1) + ") ÷ ln(1 + " + fmt(rate, 4) + ") = " + (yCeil === null ? "—" : yCeil.toFixed(1)) +
         "\nrequired for 15% by " + H + " = (15 ÷ " + fmt(L.v, 1) + ")^(1÷" + n + ") − 1 = " + fmt(need * 100, 2) + "% per year",
      as: t("الإسقاط بيفترض استمرار نفس المعدل النسبي، والحساب العكسي بيفترض تغيراً أسياً منتظماً؛ الاتنين حساب مش تنبؤ، والهدف نفسه سياسة لا نتيجة بيانات.",
            "The projection assumes the same relative rate continues; the reverse calculation assumes a steady exponential change. Both are arithmetic, not forecasts, and the target itself is a policy choice rather than a data result."),
      cn: t("المعدل التاريخي " + fmt(rate * 100, 2) + "% سنوياً مش ممكن يستمر: بنفس المعدل النسبة كانت هتوصل للسقف 100% حوالي سنة " +
            (yCeil === null ? "—" : yCeil.toFixed(0)) + "، وده مستحيل لأن فيه ولادات طبيعية لا مفر منها. الوصول لـ15% بحلول " + H + " يحتاج نزولاً سنوياً " +
            fmt(need * 100, 2) + "%، أي " + fmt(Math.abs(need - rate) * 100, 2) + " نقطة في الاتجاه المعاكس تماماً.",
            "The historical rate of " + fmt(rate * 100, 2) + "% a year cannot continue: at that rate the share would reach the 100% ceiling around " +
            (yCeil === null ? "—" : yCeil.toFixed(0)) + ", which is impossible because some births are not caesareans. Reaching 15% by " + H + " needs an annual fall of " +
            fmt(need * 100, 2) + "%, " + fmt(Math.abs(need - rate) * 100, 2) + " points in the opposite direction.")
    };
  }});

ana({ sec: "sim", inds: [ST],
  t: ["محاكاة: التقزّم إلى 10% بحلول 2030", "Simulation: stunting down to 10% by 2030"],
  s: ["المقاس، والإسقاط، والمعدل المطلوب للهدف.", "Measured, projected, and the rate the target needs."],
  ex: { what: ["بياخد آخر قيمة تقزّم، ويسقطها للمعدل التاريخي حتى 2030، ويحسب المعدل المطلوب للوصول لـ10%.",
               "It takes the latest stunting value, projects it at the historical rate to 2030, and computes the rate needed to reach 10%."],
        ana: ["زي ما تحسب كام كيلو لازم تنزل في الشهر عشان توصل لهدف قبل الصيف.",
              "Like computing how much you must lose a month to reach a target before summer."],
        why: ["لأن الفرق بين المعدلين بيقول إن الهدف ممكن بنفس الوتيرة ولا محتاج تسريع."] },
  run: function () {
    var L = latest(ST, "EGY"), H = 2030, n = H - L.y;
    if (!L || n <= 0) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var hist = chg(ST, "EGY", 2000, 9999), rate = hist.ok && hist.cagr !== null ? hist.cagr : 0;
    var proj = projMul(L.v, rate, n), need = needMul(L.v, 10, n);
    return {
      html: figs([[t("مقاس " + L.y, "Measured " + L.y), chkf("A90.base", L.v, 1), "%", "NT_ANT_HAZ_NE2_MOD · " + L.y],
                  [t("إسقاط " + H, "Projected " + H), chkf("A90.proj", proj, 1), "%", fmt(rate * 100, 2) + "% " + t("سنوياً", "a year")],
                  [t("المطلوب للهدف 10%", "Rate needed for 10%"), chkf("A90.need", need * 100, 2), "%", t("سنوياً", "a year")],
                  [t("فرق المعدلين", "Gap between the rates"), chkf("A90.diff", (need - rate) * 100, 2), t("نقطة مئوية", "percentage points"), t("في السنة", "per year")]]),
      f: "measured(" + L.y + ") = " + fmt(L.v, 1) + "%" +
         "\nprojection = " + fmt(L.v, 1) + " × (1 + " + fmt(rate * 100, 2) + "%)^" + n + " = " + fmt(proj, 1) + "%" +
         "\nrequired = (10 ÷ " + fmt(L.v, 1) + ")^(1÷" + n + ") − 1 = " + fmt(need * 100, 2) + "% per year",
      as: t("السلسلة نفسها نموذجية مقاسة على مسوح متباعدة، فالمعدل التاريخي فيها جزء منه انسياب رياضي؛ والهدف 10% اختيار سياسي.",
            "The series itself is modelled from surveys spaced years apart, so part of its historical rate is smoothing; and the 10% target is a policy choice."),
      cn: t("التقزّم " + fmt(L.v, 1) + "% في " + L.y + ". بالمعدل التاريخي (" + fmt(rate * 100, 2) + "% سنوياً) يوصل " + fmt(proj, 1) + "% في " + H +
            "، والوصول لـ10% يحتاج " + fmt(need * 100, 2) + "% سنوياً، أي " + fmt(Math.abs(need - rate) * 100, 2) + " نقطة أسرع من التاريخي. الهدف مش بعيد جداً، لكنه أسرع من الوتيرة الحالية.",
            "Stunting is " + fmt(L.v, 1) + "% in " + L.y + ". At the historical rate (" + fmt(rate * 100, 2) + "% a year) it reaches " + fmt(proj, 1) + "% in " + H +
            ", while 10% needs " + fmt(need * 100, 2) + "% a year, " + fmt(Math.abs(need - rate) * 100, 2) + " points faster than history. The target is not far, but it is faster than the current pace.")
    };
  }});

ana({ sec: "sim", inds: [U5],
  t: ["محاكاة: وفيات الأطفال إلى 12 بحلول 2035", "Simulation: under-five mortality down to 12 by 2035"],
  s: ["المقاس، والإسقاط، والمعدل المطلوب للهدف.", "Measured, projected, and the rate the target needs."],
  ex: { what: ["بياخد آخر وفيات أطفال مقاسة، ويسقطها للمعدل التاريخي حتى 2035، ويحسب المعدل المطلوب للوصول لـ12 لكل 1000.",
               "It takes the latest under-five mortality, projects it at the historical rate to 2035, and computes the rate needed to reach 12 per 1,000."],
        ana: ["زي ما تحسب السرعة المطلوبة عشان تقطع مسافة في وقت أقل من اللي بتاخده عادة.",
              "Like computing the speed needed to cover a distance in less time than you usually take."],
        why: ["لأن الرقم 12 قريب من مستوى الدول اللي وصلت له، فالفرق بين المعدلين بيقول كام سنة تأخير في المسار الحالي."] },
  run: function () {
    var L = latest(U5, "EGY"), H = 2035, n = H - L.y;
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var hist = chg(U5, "EGY", 1990, 9999), rate = hist.ok && hist.cagr !== null ? hist.cagr : 0;
    var proj = projMul(L.v, rate, n), need = needMul(L.v, 12, n);
    var yearsAtHist = rate < 0 ? Math.log(12 / L.v) / Math.log(1 + rate) : null;
    return {
      html: figs([[t("مقاس " + L.y, "Measured " + L.y), chkf("A91.base", L.v, 1), t("لكل 1000", "per 1,000"), "CME_MRY0T4 · " + L.y],
                  [t("إسقاط " + H, "Projected " + H), chkf("A91.proj", proj, 1), t("لكل 1000", "per 1,000"), fmt(rate * 100, 2) + "% " + t("سنوياً", "a year")],
                  [t("المطلوب للهدف 12", "Rate needed for 12"), chkf("A91.need", need * 100, 2), "%", t("سنوياً", "a year")],
                  [t("سنوات الوصول 12 بالتاريخي", "Years to 12 at the historical rate"), yearsAtHist === null ? "—" : chks("A91.years", L.y + yearsAtHist, (L.y + yearsAtHist).toFixed(1)), "", t("سنة الوصول", "arrival year")]]),
      f: "measured(" + L.y + ") = " + fmt(L.v, 1) +
         "\nprojection = " + fmt(L.v, 1) + " × (1 " + (rate < 0 ? "− " : "+ ") + fmt(Math.abs(rate) * 100, 2) + "%)^" + n + " = " + fmt(proj, 1) +
         "\nrequired = (12 ÷ " + fmt(L.v, 1) + ")^(1÷" + n + ") − 1 = " + fmt(need * 100, 2) + "% per year",
      as: t("الإسقاط بيفترض استمرار المعدل التاريخي، وهو متوسط 1990–2024 وفيه سنوات أسرع وأبطأ؛ والحساب العكسي حساب رياضي مش خطة.",
            "The projection assumes the historical rate continues; that rate averages 1990–2024 and contains faster and slower years. The reverse calculation is arithmetic, not a plan."),
      cn: t("وفيات الأطفال " + fmt(L.v, 1) + " في " + L.y + ". بالمعدل التاريخي توصل " + fmt(proj, 1) + " في " + H + "، والوصول لـ12 يحتاج " +
            fmt(need * 100, 2) + "% سنوياً بدل " + fmt(rate * 100, 2) + "%. بالوتيرة الحالية الرقم 12 يتحقق سنة " + (yearsAtHist === null ? "—" : (L.y + yearsAtHist).toFixed(1)) +
            "، أي بعد " + H + " بحوالي " + (yearsAtHist === null ? "—" : fmt(Math.max(0, L.y + yearsAtHist - H), 1)) + " سنة.",
            "Under-five mortality is " + fmt(L.v, 1) + " in " + L.y + ". At the historical rate it reaches " + fmt(proj, 1) + " in " + H + ", while 12 needs " +
            fmt(need * 100, 2) + "% a year instead of " + fmt(rate * 100, 2) + "%. At the current pace, 12 arrives in " + (yearsAtHist === null ? "—" : (L.y + yearsAtHist).toFixed(1)) +
            ", about " + (yearsAtHist === null ? "—" : fmt(Math.max(0, L.y + yearsAtHist - H), 1)) + " years after " + H + ".")
    };
  }});

ana({ sec: "sim", inds: [MMR],
  t: ["محاكاة: وفيات الأمهات إلى 10 بحلول 2030", "Simulation: maternal mortality down to 10 by 2030"],
  s: ["المقاس، والإسقاط، والمعدل المطلوب للهدف.", "Measured, projected, and the rate the target needs."],
  ex: { what: ["بياخد آخر نسبة وفيات أمهات، ويسقطها للمعدل التاريخي حتى 2030، ويحسب المعدل المطلوب للوصول لـ10 لكل 100 ألف.",
               "It takes the latest maternal mortality ratio, projects it at the historical rate to 2030, and computes the rate needed to reach 10 per 100,000."],
        ana: ["زي ما تحسب كام لازم تنزل النسبة كل سنة عشان توصل لرقم معين قبل موعد.",
              "Like computing how much a rate must fall each year to reach a number by a date."],
        why: ["لأن الانقطاع 2020–2021 بيخلي المعدل التاريخي متوسطاً لمسار متعرج، والفرق بين المعدلين بيوضح حجم التسريع المطلوب."] },
  run: function () {
    var L = latest(MMR, "EGY"), H = 2030, n = H - L.y;
    if (!L || n <= 0) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var hist = chg(MMR, "EGY", 2000, 9999), rate = hist.ok && hist.cagr !== null ? hist.cagr : 0;
    var proj = projMul(L.v, rate, n), need = needMul(L.v, 10, n);
    return {
      html: figs([[t("مقاس " + L.y, "Measured " + L.y), chkf("A92.base", L.v, 1), t("لكل 100 ألف", "per 100,000"), "MNCH_MMR · " + L.y],
                  [t("إسقاط " + H, "Projected " + H), chkf("A92.proj", proj, 1), t("لكل 100 ألف", "per 100,000"), fmt(rate * 100, 2) + "% " + t("سنوياً", "a year")],
                  [t("المطلوب للهدف 10", "Rate needed for 10"), chkf("A92.need", need * 100, 2), "%", t("سنوياً", "a year")],
                  [t("فرق المعدلين", "Gap between the rates"), chkf("A92.diff", (need - rate) * 100, 2), t("نقطة مئوية", "percentage points"), t("في السنة", "per year")]]),
      f: "measured(" + L.y + ") = " + fmt(L.v, 1) +
         "\nprojection = " + fmt(L.v, 1) + " × (1 − " + fmt(Math.abs(rate) * 100, 2) + "%)^" + n + " = " + fmt(proj, 1) +
         "\nrequired = (10 ÷ " + fmt(L.v, 1) + ")^(1÷" + n + ") − 1 = " + fmt(need * 100, 2) + "% per year",
      as: t("المعدل التاريخي هنا متوسط يشمل قفزة 2020–2021، فأي مقارنة به مقارنة بمتوسط متعرج لا بمسار ثابت.",
            "The historical rate here is an average that includes the 2020–2021 jump, so any comparison is against a jagged average, not a steady path."),
      cn: t("وفيات الأمهات " + fmt(L.v, 1) + " في " + L.y + ". بالمعدل التاريخي توصل " + fmt(proj, 1) + " في " + H + "، والهدف 10 يحتاج " + fmt(need * 100, 2) +
            "% سنوياً، أي " + fmt(Math.abs(need - rate) * 100, 2) + " نقطة أسرع من التاريخي. الفرق مش كبير، لكنه بيفترض عدم تكرار قفزة زي 2020–2021.",
            "Maternal mortality is " + fmt(L.v, 1) + " in " + L.y + ". At the historical rate it reaches " + fmt(proj, 1) + " in " + H + ", while the target of 10 needs " + fmt(need * 100, 2) +
            "% a year, " + fmt(Math.abs(need - rate) * 100, 2) + " points faster than history. The gap is not large, but it assumes no repeat of a jump like 2020–2021.")
    };
  }});

ana({ sec: "sim", inds: [DTP3, MCV2, "DM_BRTS"],
  t: ["محاكاة: قفل فجوة اللقاحين = كام طفل؟", "Simulation: closing the vaccine gap equals how many children?"],
  s: ["الفجوة مقاسة، والعدد محسوب على مواليد السنة.", "The gap is measured; the count is computed on that year's births."],
  ex: { what: ["بيقيس الفجوة بين تغطية أعلى لقاح وأدناها في نفس السنة، ويحولها لعدد أطفال على مواليد السنة.",
               "It measures the gap between the highest and lowest vaccine coverage in the same year, and converts it into children on that year's births."],
        ana: ["زي ما تحول نسبة 2% من طلاب مدرسة إلى عدد كراسي ناقصة.",
              "Like converting 2% of a school's students into a number of missing chairs."],
        why: ["لأن عدد الأطفال المطلوب تحصينهم هو ما يحدد تكلفة وتوقيت أي حملة تصحيح."] },
  run: function () {
    var d = latest(DTP3, "EGY"), m = latest(MCV2, "EGY"), b = latest("DM_BRTS", "EGY");
    if (!d || !m || !b) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = Math.min(d.y, m.y);
    var dv = val(DTP3, "EGY", y), mv = val(MCV2, "EGY", y), bv = val("DM_BRTS", "EGY", y);
    if (dv === null || mv === null || bv === null) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
    var gap = dv - mv, kids = gap / 100 * bv * 1000;
    return {
      html: figs([[t("DTP3 " + y, "DTP3 " + y), chkf("A93.dtp", dv, 0), "%", "IM_DTP3 · " + y],
                  [t("حصبة 2 · " + y, "Measles 2 · " + y), chkf("A93.mcv", mv, 0), "%", "IM_MCV2 · " + y],
                  [t("الفجوة", "Gap"), chkf("A93.gap", gap, 0), t("نقطة", "points"), t("محسوبة", "computed")],
                  [t("أطفال", "Children"), chkf("A93.kids", kids / 1000, 1), t("ألف طفل", "thousand children"), t("على مواليد " + b.y, "on " + b.y + " births")]]),
      f: "gap = " + fmt(dv, 0) + " − " + fmt(mv, 0) + " = " + fmt(gap, 0) + " pp" +
         "\nchildren = " + fmt(gap, 0) + "% × " + fmt(bv * 1000, 0) + " = " + fmt(kids, 0),
      as: t("الحساب بيفترض إن كل نقطة تغطية تساوي 1% من مواليد السنة، وإن الناقص جرعة واحدة فقط؛ ده تقريب إداري.",
            "The calculation assumes each coverage point equals 1% of that year's births and that the missing amount is a single dose; that is an administrative approximation."),
      cn: t("الفجوة بين DTP3 وحصبة 2 هي " + fmt(gap, 0) + " نقطة في " + y + "، أي حوالي " + fmt(kids, 0) + " طفل على مواليد السنة. قفل الفجوة يعني إضافة الجرعة الناقصة لهؤلاء الأطفال تحديداً.",
            "The gap between DTP3 and measles second dose is " + fmt(gap, 0) + " points in " + y + ", about " + fmt(kids, 0) + " children on that year's births. Closing it means adding the missing dose for those children specifically.")
    };
  }});

ana({ sec: "sim", inds: [WALB],
  t: ["محاكاة: إرجاع المياه إلى 99% بحلول 2030", "Simulation: water back to 99% by 2030"],
  s: ["النزول المقاس، والإسقاط، والمعدل المطلوب للعودة.", "The measured fall, the projection, and the rate needed to recover."],
  ex: { what: ["بياخد آخر تغطية مياه، ويسقطها بمعدل النزول التاريخي حتى 2030، ويحسب التغير السنوي المطلوب للرجوع لـ99%.",
               "It takes the latest water coverage, projects it at the historical decline to 2030, and computes the annual change needed to get back to 99%."],
        ana: ["زي ما تحسب كام لازم تزود كل سنة عشان ترجع لمستوى كنت فيه قبل كده.",
              "Like computing how much you must add each year to get back to a level you were at before."],
        why: ["لأن مؤشر المياه نازل ببطء، والرجوع بيحتاج تغيير الاتجاه مش بس الاستمرار."] },
  run: function () {
    var L = latest(WALB, "EGY"), H = 2030, n = H - L.y;
    if (!L || n <= 0) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var hist = chg(WALB, "EGY", 2000, 9999);
    var perYear = hist.ok ? hist.d / hist.n : 0;
    var proj = L.v + perYear * n, need = (99 - L.v) / n;
    return {
      html: figs([[t("مقاس " + L.y, "Measured " + L.y), chkf("A94.base", L.v, 1), "%", "WS_PPL_W-ALB · " + L.y],
                  [t("التغير السنوي التاريخي", "Historical annual change"), chkf("A94.hist", perYear, 3), t("نقطة/سنة", "points/year"), t("من 2000", "since 2000")],
                  [t("إسقاط " + H, "Projected " + H), chkf("A94.proj", proj, 1), "%", t("بنفس التغير", "same change")],
                  [t("المطلوب للعودة 99%", "Change needed for 99%"), chkf("A94.need", need, 3), t("نقطة/سنة", "points/year"), t("حتى " + H, "to " + H)]]),
      f: "historical = " + fmt(L.v, 1) + " − " + fmt(val(WALB, "EGY", 2000), 1) + " over " + (L.y - 2000) + " years = " + fmt(perYear, 3) + " points/year" +
         "\nprojection = " + fmt(L.v, 1) + " + " + fmt(perYear, 3) + " × " + n + " = " + fmt(proj, 1) +
         "\nneeded = (99 − " + fmt(L.v, 1) + ") ÷ " + n + " = " + fmt(need, 3) + " points/year",
      as: t("الحساب خطي بالنقاط المئوية، لأن التغطية قريبة من السقف فالزيادة النسبية مش مناسبة؛ وهو حساب مش خطة تمويل أو تنفيذ.",
            "The calculation is linear in percentage points because coverage is near the ceiling, so relative growth is unsuitable; it is arithmetic, not a funding or delivery plan."),
      cn: t("المياه نازلة " + fmt(perYear, 3) + " نقطة في السنة. لو استمرت كده توصل " + fmt(proj, 1) + "% في " + H + ". الرجوع لـ99% يحتاج " + fmt(need, 3) +
            " نقطة في السنة، أي تغيير الاتجاه من نزول بسيط إلى صعود بسيط، والفرق بين الاتجاهين " + fmt(Math.abs(need - perYear), 3) + " نقطة سنوياً.",
            "Water is falling " + fmt(perYear, 3) + " points a year. At that pace it reaches " + fmt(proj, 1) + "% in " + H + ". Getting back to 99% needs " + fmt(need, 3) +
            " points a year, a reversal from a slow fall to a slow rise, and the distance between the two paths is " + fmt(Math.abs(need - perYear), 3) + " points a year.")
    };
  }});

ana({ sec: "sim", inds: [SSM],
  t: ["محاكاة: الصرف الآمن إلى 75% بحلول 2035", "Simulation: safely managed sanitation to 75% by 2035"],
  s: ["المقاس، والإسقاط، والتغير المطلوب.", "Measured, projected, and the change required."],
  ex: { what: ["بياخد آخر نسبة صرف آمن، ويسقطها بالتغير التاريخي حتى 2035، ويحسب التغير السنوي المطلوب للوصول لـ75%.",
               "It takes the latest safely managed sanitation share, projects it at the historical change to 2035, and computes the annual change needed to reach 75%."],
        ana: ["زي ما تحسب كام نقطة لازم تكسب كل سنة عشان توصل لنسبة معينة في وقت محدد.",
              "Like computing how many points you must gain each year to reach a share by a set date."],
        why: ["لأن الصرف الآمن هو المؤشر اللي بيحمي من المرض فعلاً، والفرق بين المسار والهدف بيقول حجم الجهد."] },
  run: function () {
    var L = latest(SSM, "EGY"), H = 2035, n = H - L.y;
    if (!L || n <= 0) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var hist = chg(SSM, "EGY", 2000, 9999);
    var perYear = hist.ok ? hist.d / hist.n : 0;
    var proj = L.v + perYear * n, need = (75 - L.v) / n;
    return {
      html: figs([[t("مقاس " + L.y, "Measured " + L.y), chkf("A95.base", L.v, 1), "%", "WS_PPL_S-SM · " + L.y],
                  [t("التغير السنوي التاريخي", "Historical annual change"), chkf("A95.hist", perYear, 2), t("نقطة/سنة", "points/year"), t("من 2000", "since 2000")],
                  [t("إسقاط " + H, "Projected " + H), chkf("A95.proj", proj, 1), "%", t("بنفس التغير", "same change")],
                  [t("المطلوب للهدف 75%", "Change needed for 75%"), chkf("A95.need", need, 2), t("نقطة/سنة", "points/year"), t("حتى " + H, "to " + H)]]),
      f: "historical = (" + fmt(L.v, 1) + " − " + fmt(val(SSM, "EGY", 2000), 1) + ") ÷ " + (L.y - 2000) + " = " + fmt(perYear, 2) + " points/year" +
         "\nprojection = " + fmt(L.v, 1) + " + " + fmt(perYear, 2) + " × " + n + " = " + fmt(proj, 1) +
         "\nneeded = (75 − " + fmt(L.v, 1) + ") ÷ " + n + " = " + fmt(need, 2) + " points/year",
      as: t("التغير الخطي بيفترض إن كل سنة بتضيف نفس عدد النقاط، وده مش مضمون لأن التوصيل للشبكات بيتحرك بمشروعات لا بمعدل سنوي ثابت.",
            "The linear change assumes every year adds the same number of points, which is not guaranteed because sewer connections move with projects rather than a steady annual rate."),
      cn: t("الصرف الآمن بيكسب " + fmt(perYear, 2) + " نقطة في السنة. بنفس التغير يوصل " + fmt(proj, 1) + "% في " + H + "، والهدف 75% يحتاج " + fmt(need, 2) +
            " نقطة سنوياً، أي " + fmt(need / perYear, 2) + " ضعف الوتيرة الحالية. الهدف ممكن، لكنه مش استمرار للاتجاه، هو تسريع له.",
            "Safely managed sanitation is gaining " + fmt(perYear, 2) + " points a year. At that pace it reaches " + fmt(proj, 1) + "% in " + H + ", while 75% needs " + fmt(need, 2) +
            " points a year, " + fmt(need / perYear, 2) + " times the current pace. The target is possible, but it is not a continuation of the trend; it is an acceleration.")
    };
  }});

ana({ sec: "sim", inds: [REG, "DM_BRTS"],
  t: ["محاكاة: تسجيل المواليد 100% = كام طفل؟", "Simulation: full birth registration equals how many children?"],
  s: ["العدد المتبقي، والتغير السنوي المطلوب للوصول للكمال.", "The remaining count, and the annual change needed to reach full coverage."],
  ex: { what: ["بيحسب عدد الأطفال غير المسجلين في السنة، والتغير السنوي المطلوب في النسبة للوصول إلى 100% بحلول 2030.",
               "It computes the number of unregistered children in a year, and the annual change in the share needed to reach 100% by 2030."],
        ana: ["زي ما تحسب كام طالب لسه مش مسجل في مدرسة، وكام تسجيل لازم كل سنة عشان تخلص.",
              "Like computing how many students are still unregistered in a school, and how many registrations a year close it."],
        why: ["لأن الفرق بين 99% و100% بيبان صغير، والعدد المطلق بيبان كبير."] },
  run: function () {
    var L = latest(REG, "EGY"), b = latest("DM_BRTS", "EGY"), H = 2030;
    if (!L || !b) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var miss = 100 - L.v, kids = miss / 100 * b.v * 1000, need = miss / (H - L.y);
    return {
      html: figs([[t("مسجّل " + L.y, "Registered " + L.y), chkf("A96.base", L.v, 1), "%", "PT_CHLD_Y0T4_REG · " + L.y],
                  [t("غير مسجّل", "Unregistered"), chkf("A96.miss", miss, 1), "%", t("من المواليد", "of births")],
                  [t("أطفال في السنة", "Children a year"), chkf("A96.kids", kids, 0), t("طفل", "children"), t("على مواليد " + b.y, "on " + b.y + " births")],
                  [t("التغير المطلوب سنوياً", "Annual change needed"), chkf("A96.need", need, 3), t("نقطة/سنة", "points/year"), t("حتى " + H, "to " + H)]]),
      f: "unregistered = 100 − " + fmt(L.v, 1) + " = " + fmt(miss, 1) + "%" +
         "\nchildren = " + fmt(miss, 1) + "% × " + fmt(b.v * 1000, 0) + " = " + fmt(kids, 0) +
         "\nneeded per year = " + fmt(miss, 1) + " ÷ " + (H - L.y) + " = " + fmt(need, 3) + " points",
      as: t("النسبة من مسح وعدد المواليد من تقدير لسنة مختلفة، والوصول إلى 100% في السجل المدني مش بالضرورة يعني تسجيل كل مولود في سنة ولادته.",
            "The share comes from a survey and the births from a different year's estimate, and reaching 100% in the civil register does not necessarily mean every child is registered in its birth year."),
      cn: t("المتبقي " + fmt(miss, 1) + "% من المواليد، أي حوالي " + fmt(kids, 0) + " طفل في السنة. للوصول إلى 100% بحلول " + H + " محتاج " + fmt(need, 3) +
            " نقطة سنوياً، وده أقل من نقطة واحدة في السنة: الهدف قريب حسابياً، والمشكلة في الوصول لآخر الحالات مش في المتوسط.",
            "The remainder is " + fmt(miss, 1) + "% of births, about " + fmt(kids, 0) + " children a year. Reaching 100% by " + H + " needs " + fmt(need, 3) +
            " points a year, less than one point. The target is arithmetically close; the difficulty is in the last cases, not the average.")
    };
  }});
