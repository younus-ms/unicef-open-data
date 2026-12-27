/* ============================================================================
   Section 8 — Turning points and breaks (analyses 59–66)
   ========================================================================== */
sec("breaks", "نقاط التحوّل والانقطاعات", "Turning points and breaks");

ana({ sec: "breaks", inds: [MMR],
  t: ["وفيات الأمهات: انقطاع 2020–2021 ثم هبوط 2023", "Maternal mortality: the 2020–2021 break, then the 2023 drop"],
  s: ["الرقم قبل الانقطاع، والقمة، وآخر رقم، وحجم كل خطوة.", "The level before the break, the peak, the latest, and the size of each step."],
  ex: { what: ["بيقرا وفيات الأمهات لكل 100 ألف مولود حي في أربع نقاط: 2019 و2021 و2022 و2023، ويقيس حجم كل خطوة.",
               "It reads maternal deaths per 100,000 live births at four points — 2019, 2021, 2022, 2023 — and measures each step."],
        ana: ["زي ما تتابع حرارة مريض قبل الحمى ووقت الحمى وبعدها: الرقم اللي في النص هو الدليل إن حاجة حصلت.",
              "Like a patient's temperature before a fever, during it, and after: the middle reading is the evidence that something happened."],
        why: ["لأن ارتفاع بهذا الحجم ثم هبوط أسرع منه في سنتين مش مسار طبيعي، والسؤال المهم: تغيّر في الوفيات نفسها ولا في طريقة التقدير؟"] },
  run: function () {
    var a = val(MMR, "EGY", 2019), b = val(MMR, "EGY", 2021), d = val(MMR, "EGY", 2023);
    if (a === null || b === null || d === null) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var up = b - a, down = d - b, mult = b / a;
    return {
      html: figs([[t("2019 قبل الانقطاع", "2019, before the break"), fmt(a, 1), t("لكل 100 ألف", "per 100,000"), "MNCH_MMR · 2019"],
                  [t("2021 القمة", "2021, the peak"), fmt(b, 1), t("لكل 100 ألف", "per 100,000"), "MNCH_MMR · 2021"],
                  [t("2023 آخر سنة", "2023, latest"), fmt(d, 1), t("لكل 100 ألف", "per 100,000"), "MNCH_MMR · 2023"],
                  [t("الارتفاع 2019→2021", "Rise 2019→2021"), chkf("A59.up", up, 1), t("لكل 100 ألف", "per 100,000"), pct(mult * 100 - 100, 1)]]),
      f: "rise = v(2021) − v(2019) = " + fmt(b, 1) + " − " + fmt(a, 1) + " = " + sgn(up, 1) +
         "\nmultiple = v(2021) ÷ v(2019) = " + chkf("A59.mult", mult, 2) + "×" +
         "\nfall = v(2023) − v(2021) = " + fmt(d, 1) + " − " + fmt(b, 1) + " = " + sgn(down, 1),
      as: t("تقدير من فريق تقدير وفيات الأمهات التابع للأمم المتحدة (MMEIG)، مبني على نموذج من التسجيل والمسوح، والسنة الواحدة فيه مش عدّ مباشر.",
            "A UN MMEIG model estimate built from vital registration and surveys; a single year in it is not a direct count."),
      cn: t("وفيات الأمهات في مصر كانت " + fmt(a, 1) + " لكل 100 ألف في 2019، وارتفعت إلى " + fmt(b, 1) + " في 2021 (" + sgn(up, 1) + "، أي " + fmt(mult, 2) +
            " ضعف)، ثم هبطت إلى " + fmt(d, 1) + " في 2023. الهبوط في سنتين (" + sgn(down, 1) + ") أكبر من الارتفاع اللي قبله، والرقم النهائي أقل من مستوى 2019. " +
            "المسار ده مش انخفاض تدريجي: هو قفزة وهبوط، واللي يقرأ الرقم لازم يشوف السنين اللي في النص.",
            "Maternal mortality in Egypt was " + fmt(a, 1) + " per 100,000 in 2019, rose to " + fmt(b, 1) + " in 2021 (" + sgn(up, 1) + ", " + fmt(mult, 2) +
            " times the 2019 level), then fell to " + fmt(d, 1) + " in 2023. The two-year fall (" + sgn(down, 1) + ") is larger than the rise before it, and the latest figure sits below the 2019 level. " +
            "That is not a gradual decline: it is a jump and a drop, and anyone reading the last number has to see the years in between.")
    };
  }});

ana({ sec: "breaks", inds: ["DM_LIFE_EXP"],
  t: ["متوسط العمر: خسارة سنتين في 2020–2021 واسترجاعها بحلول 2023", "Life expectancy: two years lost in 2020–2021, recovered by 2023"],
  s: ["القمة قبل الأزمة، والقاع، والرقم الأخير، وصافي المحصلة.", "The pre-crisis peak, the trough, the latest, and the net result."],
  ex: { what: ["بيقرا متوسط العمر المتوقع عند الميلاد في 2019 و2021 و2023، ويحسب الخسارة والاسترجاع وصافي الفرق.",
               "It reads life expectancy at birth in 2019, 2021 and 2023, and computes the loss, the recovery and the net change."],
        ana: ["زي ما تطرح سنين من عمرك في سنة صعبة، وترجعها في سنة أحسن: المحصلة هي اللي تهم، مش سنة الأزمة لوحدها.",
              "Like losing months of healthy life in a hard year and getting them back in a better one: the net result matters, not the bad year alone."],
        why: ["لأن متوسط العمر بيجمع وفيات كل الأعمار في رقم واحد، فبيرصد أثر الأزمات اللي مؤشرات الأطفال لوحدها مش بتبينها."] },
  run: function () {
    var a = val("DM_LIFE_EXP", "EGY", 2019), b = val("DM_LIFE_EXP", "EGY", 2021), c = val("DM_LIFE_EXP", "EGY", 2023);
    if (a === null || b === null || c === null) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("2019", "2019"), fmt(a, 1), t("سنة", "years"), "DM_LIFE_EXP · 2019"],
                  [t("2021 القاع", "2021, the trough"), fmt(b, 1), t("سنة", "years"), "DM_LIFE_EXP · 2021"],
                  [t("2023", "2023"), fmt(c, 1), t("سنة", "years"), "DM_LIFE_EXP · 2023"],
                  [t("صافي 2019→2023", "Net 2019→2023"), chkf("A60.net", c - a, 2), t("سنة", "years"), t("المحصلة", "net")]]),
      f: "loss = v(2021) − v(2019) = " + fmt(b, 1) + " − " + fmt(a, 1) + " = " + sgn(b - a, 2) + " years" +
         "\nrecovery = v(2023) − v(2021) = " + fmt(c, 1) + " − " + fmt(b, 1) + " = " + sgn(c - b, 2) + " years" +
         "\nnet = v(2023) − v(2019) = " + sgn(c - a, 2) + " years",
      as: t("متوسط العمر تقدير سكاني مبني على جداول الحياة السنوية، وممكن يتأثر بتقديرات الوفيات في سنوات الأزمة نفسها.",
            "Life expectancy is a population estimate built from annual life tables, and it can be affected by the death estimates used in the crisis years themselves."),
      cn: t("متوسط العمر في مصر نزل من " + fmt(a, 1) + " سنة في 2019 إلى " + fmt(b, 1) + " في 2021، خسارة " + fmt(Math.abs(b - a), 2) +
            " سنة، ثم رجع إلى " + fmt(c, 1) + " في 2023. الاسترجاع (" + fmt(c - b, 2) + " سنة) أكبر من الخسارة، فالمحصلة الصافية " + sgn(c - a, 2) +
            " سنة. يعني الأزمة أثّرت على سنتين، لكن الرقم الحالي أعلى من اللي قبلها.",
            "Life expectancy in Egypt fell from " + fmt(a, 1) + " years in 2019 to " + fmt(b, 1) + " in 2021, a loss of " + fmt(Math.abs(b - a), 2) +
            " years, then returned to " + fmt(c, 1) + " in 2023. The recovery (" + fmt(c - b, 2) + " years) is larger than the loss, so the net change is " + sgn(c - a, 2) +
            " years. The crisis cost two years; the current figure is still above the pre-crisis level.")
    };
  }});

ana({ sec: "breaks", inds: ["DM_BRTS"],
  t: ["المواليد: قمة 2015 ثم هبوط 16% ثم ارتداد بسيط", "Births: a 2015 peak, a 16% fall, then a small rebound"],
  s: ["أعلى سنة، وأقل سنة بعدها، وآخر سنة، ونسبة كل حركة.", "The highest year, the lowest year after it, the latest year, and each move as a percentage."],
  ex: { what: ["بيلاقي أعلى سنة مواليد وأقل سنة بعدها، ويحسب نسبة الهبوط والارتداد.",
               "It finds the highest births year and the lowest year after it, and computes the fall and the rebound."],
        ana: ["زي ما تتابع عدد المواليد في مستشفى: القمة مش آخر رقم، والمهم الفرق بين القمة والقاع وبعده.",
              "Like following the number of births in a hospital: the peak is not the last number; what matters is the gap from peak to trough and what came after."],
        why: ["لأن عدد المواليد هو مقام كل معدل «لكل 1000 مولود حي»، فتغيّره بيغيّر عدد الحالات الفعلي حتى لو المعدل ثابت."] },
  run: function () {
    var o = obj("DM_BRTS", "EGY"), ys = years("DM_BRTS", "EGY");
    if (!ys.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var peakY = ys[0], peakV = o[peakY];
    ys.forEach(function (y) { if (o[y] > peakV) { peakV = o[y]; peakY = y; } });
    var after = ys.filter(function (y) { return y > peakY; });
    var lowY = after[0], lowV = o[lowY];
    after.forEach(function (y) { if (o[y] < lowV) { lowV = o[y]; lowY = y; } });
    var lastY = ys[ys.length - 1], lastV = o[lastY];
    return {
      html: figs([[t("قمة " + peakY, "Peak " + peakY), fmt(peakV, 1), t("ألف مولود", "thousand births"), "DM_BRTS · " + peakY],
                  [t("قاع " + lowY, "Trough " + lowY), fmt(lowV, 1), t("ألف مولود", "thousand births"), "DM_BRTS · " + lowY],
                  [t("الهبوط من القمة", "Fall from peak"), chkf("A61.fall", (lowV - peakV) / peakV * 100, 1), "%", t("من " + peakY + " إلى " + lowY, peakY + " to " + lowY)],
                  [t("آخر سنة " + lastY, "Latest " + lastY), fmt(lastV, 1), t("ألف مولود", "thousand births"), sgn((lastV - lowV) / lowV * 100, 1) + "% " + t("عن القاع", "from the trough")]]),
      f: "fall = (" + fmt(lowV, 1) + " − " + fmt(peakV, 1) + ") ÷ " + fmt(peakV, 1) + " = " + sgn((lowV - peakV) / peakV * 100, 1) + "%" +
         "\nrebound = (" + fmt(lastV, 1) + " − " + fmt(lowV, 1) + ") ÷ " + fmt(lowV, 1) + " = " + sgn((lastV - lowV) / lowV * 100, 1) + "%",
      as: t("الأرقام بالآلاف كما تنشرها يونيسف، وتشمل كل المواليد الأحياء في السنة الميلادية.",
            "The figures are in thousands as UNICEF publishes them, and cover all live births in the calendar year."),
      cn: t("المواليد في مصر وصلوا قمة " + fmt(peakV, 1) + " ألف في " + peakY + "، ونزلوا إلى " + fmt(lowV, 1) + " ألف في " + lowY + " (" + sgn((lowV - peakV) / peakV * 100, 1) +
            "%)، ثم ارتدوا إلى " + fmt(lastV, 1) + " ألف في " + lastY + ". آخر رقم لسه أقل من القمة بـ" + fmt((peakV - lastV) / peakV * 100, 1) +
            "%. الفرق ده مهم: نفس معدل وفيات الأطفال على مواليد أقل معناه عدد وفيات أقل.",
            "Births in Egypt peaked at " + fmt(peakV, 1) + " thousand in " + peakY + ", fell to " + fmt(lowV, 1) + " thousand in " + lowY + " (" + sgn((lowV - peakV) / peakV * 100, 1) +
            "%), then rebounded to " + fmt(lastV, 1) + " thousand in " + lastY + ". The latest figure is still " + fmt((peakV - lastV) / peakV * 100, 1) +
            "% below the peak. That gap matters: the same mortality rate on fewer births means fewer deaths.")
    };
  }});

ana({ sec: "breaks", inds: [CSEC],
  t: ["القيصرية: السنة اللي عدّت فيها النص", "C-sections: the year they passed half of all births"],
  s: ["استيفاء خطي بين مسحين، مش تخمين.", "A straight-line interpolation between two surveys, not a guess."],
  ex: { what: ["بيحسب السنة اللي عدّت فيها نسبة القيصرية 50% باستيفاء خطي بين آخر مسح تحت النص وأول مسح فوقه.",
               "It computes the year the C-section share crossed 50% by interpolating between the last survey below half and the first above it."],
        ana: ["زي ما تحسب امتى عدّيت نصف المسافة بين محطتين لو عارف سرعتك في كل جزء.",
              "Like working out when you passed the halfway point between two stations when you know your speed on each leg."],
        why: ["لأن «عدّت النص» تاريخ مفهوم، وتحديده بدقة سنة يحتاج حساب مش تخمين."] },
  run: function () {
    var o = qobj(CSEC, "EGY"), ys = qyears(CSEC, "EGY");
    var n = obj(CSEC, "EGY"), ny = years(CSEC, "EGY");
    if (ny.length < 2) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var lo = null, hi = null;
    for (var i = 0; i < ny.length - 1; i++) {
      if (n[ny[i]] < 50 && n[ny[i + 1]] >= 50) { lo = ny[i]; hi = ny[i + 1]; }
    }
    var last = latest(CSEC, "EGY");
    if (!lo) return { html: note(t("النسبة لم تعدِّ 50% داخل البيانات المتاحة.", "The share never crosses 50% in the available data.")) };
    var cross = lo + (hi - lo) * (50 - n[lo]) / (n[hi] - n[lo]);
    return {
      html: figs([[t("قبل: " + lo, "Before: " + lo), fmt(n[lo], 1), "%", "MNCH_CSEC · " + lo],
                  [t("بعد: " + hi, "After: " + hi), fmt(n[hi], 1), "%", "MNCH_CSEC · " + hi],
                  [t("سنة عبور 50%", "Year it crossed 50%"), chks("A62.cross", cross, cross.toFixed(2)), "", t("استيفاء خطي", "linear interpolation")],
                  [t("آخر مسح " + last.y, "Latest survey " + last.y), fmt(last.v, 1), "%", "MNCH_CSEC · " + last.y]]),
      f: "year = " + lo + " + (" + hi + " − " + lo + ") × (50 − " + fmt(n[lo], 1) + ") ÷ (" + fmt(n[hi], 1) + " − " + fmt(n[lo], 1) + ") = " + cross.toFixed(2),
      as: t("الاستيفاء بيفترض إن النسبة بتتغير بخط مستقيم بين المسحين. لو التغير كان أسرع في وسط الفترة، السنة الحقيقية تكون قبل كده.",
            "The interpolation assumes the share moved in a straight line between the two surveys. If it moved faster in the middle, the true year is earlier."),
      cn: t("نسبة القيصرية عدّت النص حوالي سنة " + fmt(cross, 1) + "، بين مسح " + lo + " (" + fmt(n[lo], 1) + "%) ومسح " + hi + " (" + fmt(n[hi], 1) +
            "%). في آخر مسح (" + last.y + ") بقت " + fmt(last.v, 1) + "%. يعني خلال حوالي 8 سنين انتقلت من حالة نادرة نسبياً إلى الوضع الغالب.",
            "The C-section share crossed half around " + fmt(cross, 1) + ", between the " + lo + " survey (" + fmt(n[lo], 1) + "%) and the " + hi + " survey (" + fmt(n[hi], 1) +
            "%). At the latest survey (" + last.y + ") it stood at " + fmt(last.v, 1) + "%. In about eight years it went from a minority practice to the majority.")
    };
  }});

ana({ sec: "breaks", inds: [ST],
  t: ["التقزّم: السنة اللي نزل فيها تحت 15%", "Stunting: the year it fell below 15%"],
  s: ["عبور العتبة بالاستيفاء، والمقارنة بالقيمة الأولية.", "The crossing by interpolation, compared with the starting value."],
  ex: { what: ["بيلاقي آخر سنة فوق 15% وأول سنة تحتها في سلسلة التقزّم، ويحسب سنة العبور، ويقارنها بأول سنة.",
               "It finds the last year above 15% and the first below it in the stunting series, computes the crossing year, and compares it with the first year."],
        ana: ["زي ما تحسب امتى نزل وزنك تحت حد معين لو عندك قياسين على جنبه.",
              "Like working out when your weight crossed a threshold when you have a reading on each side of it."],
        why: ["لأن عتبة 15% عتبة عالمية للتغذية، وتحديد سنة العبور بيقول السرعة الحقيقية مش الانطباع."] },
  run: function () {
    var n = obj(ST, "EGY"), ys = years(ST, "EGY");
    if (ys.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var lo = null, hi = null;
    for (var i = 0; i < ys.length - 1; i++) if (n[ys[i]] >= 15 && n[ys[i + 1]] < 15) { lo = ys[i]; hi = ys[i + 1]; }
    var first = { y: ys[0], v: n[ys[0]] }, last = latest(ST, "EGY");
    if (!lo) return { html: note(t("السلسلة لم تنزل تحت 15% في البيانات المتاحة.", "The series never falls below 15% in the available data.")) };
    var cross = lo + (hi - lo) * (n[lo] - 15) / (n[lo] - n[hi]);
    return {
      html: figs([[t("أول سنة " + first.y, "First year " + first.y), fmt(first.v, 1), "%", "NT_ANT_HAZ_NE2_MOD · " + first.y],
                  [t("فوق العتبة: " + lo, "Above: " + lo), fmt(n[lo], 1), "%", "NT_ANT_HAZ_NE2_MOD · " + lo],
                  [t("تحت العتبة: " + hi, "Below: " + hi), fmt(n[hi], 1), "%", "NT_ANT_HAZ_NE2_MOD · " + hi],
                  [t("سنة العبور", "Crossing year"), chks("A63.cross", cross, cross.toFixed(2)), "", t("استيفاء خطي", "linear interpolation")]]),
      f: "year = " + lo + " + (" + hi + " − " + lo + ") × (" + fmt(n[lo], 1) + " − 15) ÷ (" + fmt(n[lo], 1) + " − " + fmt(n[hi], 1) + ") = " + cross.toFixed(2) +
         "\ntotal fall = " + fmt(last.v, 1) + " − " + fmt(first.v, 1) + " = " + sgn(last.v - first.v, 1) + " pp",
      as: t("السلسلة السنوية دي سلسلة نموذجية مقاسة على مسوح متباعدة، فالقيم بين المسوح مستوية رياضياً مش مقاسة.",
            "This annual series is a modelled one fitted to surveys spaced years apart, so the values between surveys are smoothed rather than measured."),
      cn: t("التقزّم نزل من " + fmt(first.v, 1) + "% في " + first.y + " إلى " + fmt(last.v, 1) + "% في " + last.y + "، وعدّى عتبة 15% حوالي سنة " +
            fmt(cross, 1) + ". النزول الكلي " + fmt(Math.abs(last.v - first.v), 1) + " نقطة مئوية في " + (last.y - first.y) + " سنة.",
            "Stunting fell from " + fmt(first.v, 1) + "% in " + first.y + " to " + fmt(last.v, 1) + "% in " + last.y + ", crossing 15% around " + fmt(cross, 1) +
            ". The total fall is " + fmt(Math.abs(last.v - first.v), 1) + " percentage points over " + (last.y - first.y) + " years.")
    };
  }});

ana({ sec: "breaks", inds: [WALB, SALB],
  t: ["المياه نازلة والصرف طالع: مسارين في اتجاهين", "Water falling, sanitation rising: two series moving opposite ways"],
  s: ["التغير في كل واحد، والفجوة بينهم في الطرفين.", "The change in each, and the gap between them at both ends."],
  ex: { what: ["بيقارن تغطية المياه الأساسية بتغطية الصرف الأساسي من 2000 لآخر سنة، ويحسب الفجوة بينهم في الطرفين.",
               "It compares basic water coverage with basic sanitation from 2000 to the latest year, and computes the gap at both ends."],
        ana: ["زي ما تقارن خطين في تليفون: واحد ثابت والثاني بيطلع، فالمسافة بينهم بتقرب.",
              "Like two lines on a phone signal chart: one flat and one rising, so the distance between them narrows."],
        why: ["لأن المياه كانت شبه كاملة من زمان، فالمكسب الحقيقي في الصرف؛ ومياه بتنزل شوية معناها ناس رجعت لخدمة أقل."] },
  run: function () {
    var cw = chg(WALB, "EGY", 0, 9999), cs = chg(SALB, "EGY", 0, 9999);
    if (!cw.ok || !cs.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("مياه " + cw.y0, "Water " + cw.y0), fmt(cw.a, 1), "%", "WS_PPL_W-ALB · " + cw.y0],
                  [t("مياه " + cw.y1, "Water " + cw.y1), fmt(cw.b, 1), "%", "WS_PPL_W-ALB · " + cw.y1],
                  [t("صرف " + cs.y0, "Sanitation " + cs.y0), fmt(cs.a, 1), "%", "WS_PPL_S-ALB · " + cs.y0],
                  [t("الفجوة " + cs.y1, "Gap " + cs.y1), chkf("A64.gap", cs.b - cw.b, 1), t("نقطة مئوية", "percentage points"), t("صرف − مياه", "sanitation − water")]]),
      f: "water change = " + fmt(cw.b, 1) + " − " + fmt(cw.a, 1) + " = " + sgn(cw.d, 1) + " pp" +
         "\nsanitation change = " + fmt(cs.b, 1) + " − " + fmt(cs.a, 1) + " = " + sgn(cs.d, 1) + " pp" +
         "\ngap(" + cs.y0 + ") = " + fmt(cs.a - cw.a, 1) + " pp → gap(" + cs.y1 + ") = " + fmt(cs.b - cw.b, 1) + " pp",
      as: t("المؤشران يقيسان «خدمة أساسية على الأقل» وليس «مُدارة بأمان»، فالصرف الأساسي لا يعني صرفاً آمناً.",
            "Both indicators measure “at least basic” service, not “safely managed”, so basic sanitation does not mean safe sanitation."),
      cn: t("المياه الأساسية نزلت من " + fmt(cw.a, 1) + "% إلى " + fmt(cw.b, 1) + "% (" + sgn(cw.d, 1) + " نقطة)، والصرف الأساسي طلع من " + fmt(cs.a, 1) +
            "% إلى " + fmt(cs.b, 1) + "% (" + sgn(cs.d, 1) + " نقطة). الفجوة بينهم اتقفلت من " + fmt(cs.a - cw.a, 1) + " نقطة في " + cs.y0 + " إلى " +
            fmt(cs.b - cw.b, 1) + " في " + cs.y1 + ". يعني الصرف لحق المياه تقريباً، لكن ده مش تحسن في المياه نفسها.",
            "Basic water fell from " + fmt(cw.a, 1) + "% to " + fmt(cw.b, 1) + "% (" + sgn(cw.d, 1) + " points) while basic sanitation rose from " + fmt(cs.a, 1) +
            "% to " + fmt(cs.b, 1) + "% (" + sgn(cs.d, 1) + " points). The gap between them closed from " + fmt(cs.a - cw.a, 1) + " points in " + cs.y0 + " to " +
            fmt(cs.b - cw.b, 1) + " in " + cs.y1 + ". Sanitation caught up with water; water itself did not improve.")
    };
  }});

ana({ sec: "breaks", inds: [DTP3],
  t: ["التحصين: القاع 1991 والصعود لـ98%", "Immunisation: the 1991 trough and the climb to 98%"],
  s: ["أقل سنة، وسنوات الوصول للقمة، وعدد السنين فوق 95%.", "The lowest year, the years taken to reach the top, and how many years sat above 95%."],
  ex: { what: ["بيلاقي أقل سنة في سلسلة DTP3، ويقيس كم سنة احتاجت للوصول لآخر مستوى، ويعد السنين اللي كانت فوق 95%.",
               "It finds the lowest year in the DTP3 series, measures how many years it took to reach the latest level, and counts the years above 95%."],
        ana: ["زي ما تلاقي أضعف سنة في سجل فريق وبعدها تشوف كم سنة احتاج يرجع لمستواه.",
              "Like finding a team's worst year and then seeing how many years it took to get back to its level."],
        why: ["لأن القاع والرجوع بيقولوا إن النظام قدر يستعيد التغطية، وده أهم من رقم سنة واحدة."] },
  run: function () {
    var o = obj(DTP3, "EGY"), ys = years(DTP3, "EGY");
    if (ys.length < 5) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var lowY = ys[0], lowV = o[lowY], hiCount = 0, last = latest(DTP3, "EGY");
    ys.forEach(function (y) { if (o[y] < lowV) { lowV = o[y]; lowY = y; } if (o[y] >= 95) hiCount++; });
    var reach = null;
    for (var i = 0; i < ys.length; i++) if (ys[i] > lowY && o[ys[i]] >= last.v - 1) { reach = ys[i]; break; }
    return {
      html: figs([[t("القاع " + lowY, "Trough " + lowY), fmt(lowV, 0), "%", "IM_DTP3 · " + lowY],
                  [t("آخر سنة " + last.y, "Latest " + last.y), fmt(last.v, 0), "%", "IM_DTP3 · " + last.y],
                  [t("سنوات للرجوع", "Years to recover"), reach === null ? "—" : String(reach - lowY), t("سنة", "years"), t("لأقرب من المستوى الأخير", "to near the latest level")],
                  [t("سنين فوق 95%", "Years at or above 95%"), chkf("A65.hi", hiCount, 0), t("من " + ys.length, "of " + ys.length), t("من " + ys[0] + " إلى " + last.y, ys[0] + " to " + last.y)]]),
      f: "trough = min(v) = " + fmt(lowV, 0) + "% in " + lowY + "\nrecovery = " + (reach === null ? "—" : reach - lowY) + " years to " + fmt(last.v, 0) + "%\nshare of years ≥ 95% = " + hiCount + " ÷ " + ys.length,
      as: t("DTP3 مؤشر إداري مبني على تقارير الخدمات، وممكن يتأثر بعدد الجرعات المبلّغ عنها في كل سنة.",
            "DTP3 is an administrative indicator built from service reports, so it can be affected by how doses are reported in each year."),
      cn: t("أقل تغطية لـDTP3 كانت " + fmt(lowV, 0) + "% في " + lowY + "، ورجعت لمستوى " + fmt(last.v, 0) + "% في " + last.y + " خلال " + (reach === null ? "—" : reach - lowY) +
            " سنة. من " + ys.length + " سنة في السلسلة، " + hiCount + " سنة كانت عند 95% أو أعلى. يعني التغطية العالية هي الوضع الطبيعي، والقيعان استثناء اتصلح.",
            "DTP3 coverage bottomed at " + fmt(lowV, 0) + "% in " + lowY + " and returned to " + fmt(last.v, 0) + "% by " + last.y + " within " + (reach === null ? "—" : reach - lowY) +
            " years. Of the " + ys.length + " years in the series, " + hiCount + " sat at or above 95%. High coverage is the norm here; the troughs were exceptions that were corrected.")
    };
  }});

ana({ sec: "breaks", inds: ["DM_POP_U18", "DM_POP_TOT"],
  t: ["الأطفال تحت 18: زيادة 16 مليون ونصيب أقل من السكان", "Under-18s: 16 million more children, a smaller share of the population"],
  s: ["النمو المطلق، والنمو النسبي، ومقارنته بنمو السكان.", "Absolute growth, relative growth, and how it compares with population growth."],
  ex: { what: ["بيقرا عدد الأطفال تحت 18 وإجمالي السكان في أول وآخر سنة، ويقارن نمو كل واحد ونصيب الأطفال.",
               "It reads the under-18 count and the total population at the first and last years, and compares each one's growth and the children's share."],
        ana: ["زي ما تقارن عدد الأطفال في حي بنمو الحي كله: ممكن الأطفال يزيدوا عدداً وينقصوا نسبة.",
              "Like comparing the number of children in a neighbourhood with the neighbourhood's growth: the count can rise while the share falls."],
        why: ["لأن نصيب الأطفال من السكان هو اللي بيحدد حمل الخدمات المستقبلي، مش العدد لوحده."] },
  run: function () {
    var k = chg("DM_POP_U18", "EGY", 0, 9999), p = chg("DM_POP_TOT", "EGY", 0, 9999);
    if (!k.ok || !p.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var s0 = k.a / p.a * 100, s1 = k.b / p.b * 100;
    return {
      html: figs([[t("أطفال " + k.y0, "Children " + k.y0), fmt(k.a, 1), t("مليون", "million"), "DM_POP_U18 · " + k.y0],
                  [t("أطفال " + k.y1, "Children " + k.y1), fmt(k.b, 1), t("مليون", "million"), "DM_POP_U18 · " + k.y1],
                  [t("الزيادة", "Increase"), chkf("A66.add", k.d, 1), t("مليون", "million"), pct(k.pct, 1)],
                  [t("نصيبهم من السكان", "Share of population"), fmt(s1, 1) + "%", "", t("كان " + fmt(s0, 1) + "% في " + k.y0, "was " + fmt(s0, 1) + "% in " + k.y0)]]),
      f: "children = " + fmt(k.b, 1) + " − " + fmt(k.a, 1) + " = " + sgn(k.d, 1) + " million (" + sgn(k.pct, 1) + "%)" +
         "\npopulation = " + fmt(p.b, 1) + " − " + fmt(p.a, 1) + " = " + sgn(p.d, 1) + " million (" + sgn(p.pct, 1) + "%)" +
         "\nshare = " + fmt(k.a, 1) + " ÷ " + fmt(p.a, 1) + " = " + fmt(s0, 1) + "% → " + fmt(k.b, 1) + " ÷ " + fmt(p.b, 1) + " = " + fmt(s1, 1) + "%",
      as: t("الأرقام بالملايين من تقديرات السكان المنشورة، وممكن تختلف قليلاً عن التعداد الرسمي في سنة التعداد.",
            "The figures are in millions from published population estimates, and can differ slightly from an official census in a census year."),
      cn: t("عدد الأطفال تحت 18 زاد " + fmt(k.d, 1) + " مليون بين " + k.y0 + " و" + k.y1 + " (" + sgn(k.pct, 1) + "%)، بينما إجمالي السكان زاد " + sgn(p.pct, 1) +
            "%. النتيجة إن نصيب الأطفال من السكان نزل من " + fmt(s0, 1) + "% إلى " + fmt(s1, 1) + "%: عدد أكبر ونصيب أصغر.",
            "The under-18 count rose by " + fmt(k.d, 1) + " million between " + k.y0 + " and " + k.y1 + " (" + sgn(k.pct, 1) + "%) while the total population rose " + sgn(p.pct, 1) +
            "%. The result is that children's share of the population fell from " + fmt(s0, 1) + "% to " + fmt(s1, 1) + "%: a larger count and a smaller share.")
    };
  }});
