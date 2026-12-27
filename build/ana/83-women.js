/* ============================================================================
   Section 11 — Mothers and newborns (analyses 83–88)
   ========================================================================== */
sec("women", "الأمهات والمواليد", "Mothers and newborns");

ana({ sec: "women", inds: [MMR, U5],
  t: ["وفيات الأمهات بتنزل أسرع من وفيات الأطفال", "Maternal mortality is falling faster than child mortality"],
  s: ["مقارنة المعدل السنوي النسبي للمؤشرين في نفس الفترة.", "A comparison of the two indicators' relative annual rates over the same period."],
  ex: { what: ["بيحسب المعدل السنوي النسبي للنزول في وفيات الأمهات ووفيات الأطفال دون الخامسة بين 2000 و2023، ويقارن بينهم.",
               "It computes the relative annual rate of decline in maternal and under-five mortality between 2000 and 2023, and compares them."],
        ana: ["زي ما تقارن سرعة عربيتين على نفس الطريق: المهم النسبة بين السرعتين، مش الفرق في الكيلومترات.",
              "Like comparing two cars on the same road: what matters is the ratio of speeds, not the difference in kilometres."],
        why: ["لأن الفرق في السرعة بيقول أي مؤشر بيتحسن ببطء نسبي، وده اللي لازم ياخد الاهتمام في المرحلة الجاية."] },
  run: function () {
    var a = chg(MMR, "EGY", 2000, 9999), b = chg(U5, "EGY", 2000, 2023);
    if (!a.ok || !b.ok || a.cagr === null || b.cagr === null) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var ra = Math.abs(a.cagr), rb = Math.abs(b.cagr), mult = ra / rb;
    return {
      html: figs([[t("وفيات الأمهات " + a.y0, "Maternal " + a.y0), fmt(a.a, 1), t("لكل 100 ألف", "per 100,000"), "MNCH_MMR · " + a.y0],
                  [t("وفيات الأمهات " + a.y1, "Maternal " + a.y1), fmt(a.b, 1), t("لكل 100 ألف", "per 100,000"), "MNCH_MMR · " + a.y1],
                  [t("معدل النزول: أمهات", "Maternal annual rate"), chkf("A83.mmr", ra * 100, 2), "%", t("سنوياً", "per year")],
                  [t("معدل النزول: أطفال", "Child annual rate"), chkf("A83.u5", rb * 100, 2), "%", t("سنوياً", "per year")]]),
      f: "maternal = 1 − (" + fmt(a.b, 1) + " ÷ " + fmt(a.a, 1) + ")^(1÷" + a.n + ") = " + fmt(ra * 100, 2) + "% per year" +
         "\nchild = 1 − (" + fmt(b.b, 1) + " ÷ " + fmt(b.a, 1) + ")^(1÷" + b.n + ") = " + fmt(rb * 100, 2) + "% per year" +
         "\nratio = " + fmt(ra * 100, 2) + " ÷ " + fmt(rb * 100, 2) + " = " + chkf("A83.mult", mult, 2) + "×",
      as: t("المعدل النسبي بيفترض انخفاضاً أسياً منتظماً بين الطرفين، وهو متوسط لا مساراً سنوياً؛ ووفيات الأمهات فيها انقطاع 2020–2021.",
            "The relative rate assumes a steady exponential decline between the two ends; it is an average, not a yearly path, and maternal mortality has a 2020–2021 break."),
      cn: t("وفيات الأمهات بتنزل بمعدل " + fmt(ra * 100, 2) + "% في السنة، ووفيات الأطفال بمعدل " + fmt(rb * 100, 2) + "%. يعني وفيات الأمهات بتنزل أسرع " +
            fmt(mult, 2) + " مرة. المؤشر اللي بيتحسن أبطأ نسبياً هو وفيات الأطفال، فمكسبه محتاج تدخل أوسع من رعاية الولادة وحدها.",
            "Maternal mortality is falling at " + fmt(ra * 100, 2) + "% a year and child mortality at " + fmt(rb * 100, 2) + "%. Maternal mortality is therefore falling " +
            fmt(mult, 2) + " times faster. The indicator improving more slowly in relative terms is child mortality, so its next gain needs more than delivery care alone.")
    };
  }});

ana({ sec: "women", inds: [SBR, NEO],
  t: ["الإملاص نزل أسرع من وفيات حديثي الولادة", "Stillbirths fell faster than neonatal deaths"],
  s: ["نسبة النزول في الاثنين من 2000 لآخر سنة متاحة لكل واحد.", "The percentage fall in each from 2000 to each one's latest year."],
  ex: { what: ["بيقارن نسبة نزول الإملاص بنسبة نزول وفيات حديثي الولادة من 2000 لآخر سنة.",
               "It compares the percentage fall in stillbirths with the percentage fall in neonatal deaths since 2000."],
        ana: ["زي ما تقارن نزول حالتين في نفس المستشفى: واحدة اتحسنت بسرعة، والتانية ببطء، فالتانية بقت النسبة الأكبر.",
              "Like comparing two conditions in the same hospital: one improved fast and the other slowly, so the second becomes the larger share."],
        why: ["لأن اللي بينزل أبطأ هو اللي بيحدد شكل المشكلة بعد عشر سنين."] },
  run: function () {
    var a = chg(SBR, "EGY", 2000, 9999), b = chg(NEO, "EGY", 2000, 9999);
    if (!a.ok || !b.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var pa = Math.abs(a.pct), pb = Math.abs(b.pct);
    return {
      html: figs([[t("إملاص " + a.y0, "Stillbirth " + a.y0), fmt(a.a, 1), t("لكل 1000", "per 1,000"), "CME_SBR · " + a.y0],
                  [t("إملاص " + a.y1, "Stillbirth " + a.y1), fmt(a.b, 1), t("لكل 1000", "per 1,000"), "CME_SBR · " + a.y1],
                  [t("نزول الإملاص", "Stillbirth fall"), chkf("A84.sbr", pa, 1), "%", t("من 2000", "since 2000")],
                  [t("نزول حديثي الولادة", "Neonatal fall"), chkf("A84.neo", pb, 1), "%", t("من 2000", "since 2000")]]),
      f: "stillbirth = (" + fmt(a.b, 1) + " − " + fmt(a.a, 1) + ") ÷ " + fmt(a.a, 1) + " × 100 = " + sgn(a.pct, 1) + "%" +
         "\nneonatal = (" + fmt(b.b, 1) + " − " + fmt(b.a, 1) + ") ÷ " + fmt(b.a, 1) + " × 100 = " + sgn(b.pct, 1) + "%" +
         "\ndifference = " + fmt(pa - pb, 1) + " pp",
      as: t("الاثنان تقديرات نماذج من UN IGME، وسنواتهما النهائية مختلفة، والمقارنة بين نسبتين لا بين مستويين.",
            "Both are UN IGME model estimates with different end years; this compares two percentages, not two levels."),
      cn: t("الإملاص نزل " + fmt(pa, 1) + "% من 2000، ووفيات حديثي الولادة نزلت " + fmt(pb, 1) + "%. الفرق " + fmt(pa - pb, 1) +
            " نقطة في صالح الإملاص. يعني رعاية الحمل والولادة حسّنت إنقاذ الجنين قبل الولادة أكتر من إنقاذ المولود في أول شهر، والفرق ده هو المساحة اللي لسه مفتوحة.",
            "Stillbirths fell " + fmt(pa, 1) + "% since 2000 and neonatal deaths fell " + fmt(pb, 1) + "%. The difference of " + fmt(pa - pb, 1) +
            " points favours stillbirths. Care around pregnancy and delivery improved saving the fetus before birth more than saving the newborn in the first month, and that difference is the space still open.")
    };
  }});

ana({ sec: "women", inds: [MMR, "DM_BRTS"],
  t: ["وفيات الأمهات: كام حالة في السنة؟", "Maternal deaths: how many cases a year?"],
  s: ["تحويل المعدل إلى عدد حالات على مواليد السنة.", "Converting the ratio into a count on that year's births."],
  ex: { what: ["بيحوّل نسبة وفيات الأمهات لكل 100 ألف مولود إلى عدد حالات في السنة باستخدام مواليد نفس السنة.",
               "It converts the maternal mortality ratio per 100,000 live births into a count for the year, using that year's births."],
        ana: ["زي ما تحول نسبة 1% على ألف موظف إلى عشرة موظفين: الرقم المطلق أوضح من النسبة.",
              "Like converting one percent of a thousand employees into ten people: the count is clearer than the ratio."],
        why: ["لأن النسبة الصغيرة بتخفي عدداً حقيقياً، والعدد هو اللي بيتقارن بعدد أسرّة وفرق طبية."] },
  run: function () {
    var m = latest(MMR, "EGY"), b = latest("DM_BRTS", "EGY");
    if (!m || !b) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = Math.min(m.y, b.y), mv = val(MMR, "EGY", y), bv = val("DM_BRTS", "EGY", y);
    if (mv === null || bv === null) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
    var deaths = mv / 100000 * bv * 1000;
    return {
      html: figs([[t("نسبة " + y, "Ratio " + y), fmt(mv, 1), t("لكل 100 ألف", "per 100,000"), "MNCH_MMR · " + y],
                  [t("المواليد " + y, "Births " + y), fmt(bv, 1), t("ألف", "thousand"), "DM_BRTS · " + y],
                  [t("حالات في السنة", "Deaths a year"), chkf("A85.deaths", deaths, 0), t("حالة", "deaths"), t("حساب", "computed")],
                  [t("في الشهر", "Per month"), chkf("A85.month", deaths / 12, 0), t("حالة", "deaths"), t("متوسط", "average")]]),
      f: "deaths = " + fmt(mv, 1) + " ÷ 100,000 × " + fmt(bv * 1000, 0) + " = " + fmt(deaths, 0) +
         "\nper month = " + fmt(deaths, 0) + " ÷ 12 = " + fmt(deaths / 12, 0),
      as: t("الحساب بيفترض إن نسبة وفيات الأمهات مطبقة على كل مواليد السنة، وإن كل وفاة أم مسجلة في نفس سنة الولادة.",
            "The calculation assumes the maternal mortality ratio applies to all births in the year and that each maternal death is recorded in the birth year."),
      cn: t("بنسبة " + fmt(mv, 1) + " لكل 100 ألف مولود و" + fmt(bv, 1) + " ألف مولود في " + y + "، عدد وفيات الأمهات في السنة حوالي " + fmt(deaths, 0) +
            " حالة، أي " + fmt(deaths / 12, 0) + " حالة في الشهر. الرقم الصغير كنسبة بيبقى عدداً واضحاً كحالات.",
            "At " + fmt(mv, 1) + " per 100,000 live births and " + fmt(bv, 1) + " thousand births in " + y + ", maternal deaths come to about " + fmt(deaths, 0) +
            " a year, or " + fmt(deaths / 12, 0) + " a month. A small ratio becomes a clear number of cases.")
    };
  }});

ana({ sec: "women", inds: [CSEC],
  t: ["القيصرية: الفقير لحق الغني في 21 سنة", "C-sections: the poorest caught the richest in 21 years"],
  s: ["نسبة الخُمس الأفقر إلى الأغنى في أول وآخر مسح.", "The poorest-to-richest quintile ratio in the first and last survey."],
  ex: { what: ["بيقسم نسبة القيصرية في أفقر خُمس على نسبتها في أغنى خُمس، في أول وآخر مسح، ويقيس اتساع الفجوة.",
               "It divides the caesarean share in the poorest fifth by the share in the richest fifth, in the first and last survey, and measures how the gap changed."],
        ana: ["زي ما تقارن نسبة اللي بيمتلكوا عربية في حيين: لو الفرق بينهم اتقفل، يبقى الحي الأفقر لحق.",
              "Like comparing car ownership in two neighbourhoods: if the gap closed, the poorer one caught up."],
        why: ["لأن تقارب النسب في القيصرية مش بالضرورة خبر كويس: معناه العملية انتشرت في الكل، مش إن التوزيع بقى أعدل طبياً."] },
  run: function () {
    var q0 = qlatest(CSEC, "EGY");
    var ys = qyears(CSEC, "EGY");
    if (!ys.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y0 = ys[0], q0v = qval(CSEC, "EGY", y0), q1v = q0.q;
    if (!q0v || !q1v) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var r0 = q0v.Q1 / q0v.Q5, r1 = q1v.Q1 / q1v.Q5;
    return {
      html: figs([[t("أفقر خُمس " + y0, "Poorest " + y0), fmt(q0v.Q1, 1), "%", t("Q1", "Q1")],
                  [t("أغنى خُمس " + y0, "Richest " + y0), fmt(q0v.Q5, 1), "%", t("Q5", "Q5")],
                  [t("النسبة " + y0, "Ratio " + y0), chkf("A86.r0", r0, 2), "", t("أفقر ÷ أغنى", "poorest ÷ richest")],
                  [t("النسبة " + q0.y, "Ratio " + q0.y), chkf("A86.r1", r1, 2), "", t("أفقر ÷ أغنى", "poorest ÷ richest")]]),
      f: "ratio(" + y0 + ") = " + fmt(q0v.Q1, 1) + " ÷ " + fmt(q0v.Q5, 1) + " = " + fmt(r0, 2) +
         "\nratio(" + q0.y + ") = " + fmt(q1v.Q1, 1) + " ÷ " + fmt(q1v.Q5, 1) + " = " + fmt(r1, 2) +
         "\nchange = " + sgn(r1 - r0, 2),
      as: t("الخُمس محسوب على مؤشر ثروة الأسرة داخل المسح، ومقارنة الخُمسين لا تعني نفس الأسر في المسحين.",
            "The quintiles are built from a household wealth index within each survey, so the two poorest fifths are not the same households across surveys."),
      cn: t("في " + y0 + " كانت قيصرية أفقر خُمس " + fmt(q0v.Q1, 1) + "% مقابل " + fmt(q0v.Q5, 1) + "% لأغنى خُمس، بنسبة " + fmt(r0, 2) + ". في " + q0.y +
            " بقت " + fmt(q1v.Q1, 1) + "% مقابل " + fmt(q1v.Q5, 1) + "%، بنسبة " + fmt(r1, 2) + ". الفجوة النسبية اتقفلت تقريباً: العملية انتشرت في الطبقتين معاً، مش اتوزعت بعدل.",
            "In " + y0 + " the poorest fifth had a caesarean share of " + fmt(q0v.Q1, 1) + "% against " + fmt(q0v.Q5, 1) + "% for the richest, a ratio of " + fmt(r0, 2) + ". By " + q0.y +
            " it was " + fmt(q1v.Q1, 1) + "% against " + fmt(q1v.Q5, 1) + "%, a ratio of " + fmt(r1, 2) + ". The relative gap has almost closed: the operation spread across both groups rather than being distributed more fairly.")
    };
  }});

ana({ sec: "women", inds: [SAB],
  t: ["الولادة بإشراف طبي: فجوة الريف والمدينة", "Skilled birth attendance: the rural–urban gap"],
  s: ["الفجوة في أول وآخر مسح، وهل اتقفلت.", "The gap at the first and last survey, and whether it closed."],
  ex: { what: ["بيقارن نسبة الولادة بإشراف كادر صحي في الحضر والريف في أول وآخر مسح، ويقيس اتساع الفجوة.",
               "It compares skilled birth attendance in urban and rural areas in the first and last survey, and measures the gap."],
        ana: ["زي ما تقارن نسبة الكهرباء في المدينة والقرية: الفجوة بتقول كم سنة تطوير لسه محتاجة القرية.",
              "Like comparing electricity coverage in town and village: the gap says how much development the village still needs."],
        why: ["لأن الفجوة بين الريف والمدينة بتحدد مكان التدخل، ومتوسط البلد ممكن يخفيها."] },
  run: function () {
    var r0 = rlatest(SAB, "EGY");
    var ys = ryears(SAB, "EGY");
    if (!ys.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y0 = ys[0], a = robj(SAB, "EGY")[y0], b = r0.r;
    if (!a || !b) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("حضر " + y0, "Urban " + y0), fmt(a.U, 1), "%", "MNCH_SAB · U · " + y0],
                  [t("ريف " + y0, "Rural " + y0), fmt(a.R, 1), "%", "MNCH_SAB · R · " + y0],
                  [t("الفجوة " + y0, "Gap " + y0), chkf("A87.g0", a.U - a.R, 1), t("نقطة", "points"), t("حضر − ريف", "urban − rural")],
                  [t("الفجوة " + r0.y, "Gap " + r0.y), chkf("A87.g1", b.U - b.R, 1), t("نقطة", "points"), t("حضر − ريف", "urban − rural")]]),
      f: "gap(" + y0 + ") = " + fmt(a.U, 1) + " − " + fmt(a.R, 1) + " = " + fmt(a.U - a.R, 1) + " pp" +
         "\ngap(" + r0.y + ") = " + fmt(b.U, 1) + " − " + fmt(b.R, 1) + " = " + fmt(b.U - b.R, 1) + " pp" +
         "\nclosure = " + fmt((a.U - a.R) - (b.U - b.R), 1) + " pp",
      as: t("التصنيف حضري/ريفي من المسح نفسه، وآخر سنة متاحة للحضر قد تختلف عن آخر سنة للريف داخل نفس السلسلة.",
            "The urban/rural split comes from the survey itself, and the latest year with urban data may differ from the latest rural year within the same series."),
      cn: t("الفجوة بين الحضر والريف في الولادة بإشراف طبي نزلت من " + fmt(a.U - a.R, 1) + " نقطة في " + y0 + " إلى " + fmt(b.U - b.R, 1) + " في " + r0.y +
            "، أي اتقفل منها " + fmt((a.U - a.R) - (b.U - b.R), 1) + " نقطة. الريف لحق بسرعة، لكن الفجوة لسه " + fmt(b.U - b.R, 1) + " نقطة.",
            "The urban–rural gap in skilled birth attendance fell from " + fmt(a.U - a.R, 1) + " points in " + y0 + " to " + fmt(b.U - b.R, 1) + " in " + r0.y +
            ", closing " + fmt((a.U - a.R) - (b.U - b.R), 1) + " points. Rural areas caught up quickly, but " + fmt(b.U - b.R, 1) + " points remain.")
    };
  }});

ana({ sec: "women", inds: [MMR, "DM_BRTS"],
  t: ["لو نسبة 2000 كانت لسه شغالة: كام وفاة أم إضافية في السنة؟", "If the 2000 ratio still applied: how many extra maternal deaths a year?"],
  s: ["حساب عكسي: الفرق بين نسبتين على مواليد سنة واحدة.", "A counterfactual: the difference between two ratios on one year's births."],
  ex: { what: ["بيحسب عدد وفيات الأمهات اللي كانت هتحصل لو نسبة 2000 لسه مطبقة على مواليد آخر سنة، ويقارنها بالعدد الحالي.",
               "It computes the maternal deaths that would occur if the 2000 ratio still applied to the latest year's births, and compares it with the current count."],
        ana: ["زي ما تقول: لو سعر السنة اللي فاتت لسه شغال، كنت هتدفع كام زيادة؟ الفرق هو مكسب السعر الجديد.",
              "Like asking what you would have paid extra if last year's price still applied: the difference is what the new price bought."],
        why: ["لأن الفرق ده هو المكسب المقاس بعدد حالات، وده الرقم اللي يبرر أو يشكك في استمرار نفس الاستثمار."] },
  run: function () {
    var m0 = val(MMR, "EGY", 2000), m1 = latest(MMR, "EGY"), b = latest("DM_BRTS", "EGY");
    if (m0 === null || !m1 || !b) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var births = b.v * 1000;
    var then = m0 / 100000 * births, now = m1.v / 100000 * births;
    return {
      html: figs([[t("نسبة 2000", "2000 ratio"), fmt(m0, 1), t("لكل 100 ألف", "per 100,000"), "MNCH_MMR · 2000"],
                  [t("نسبة " + m1.y, "Ratio " + m1.y), fmt(m1.v, 1), t("لكل 100 ألف", "per 100,000"), "MNCH_MMR · " + m1.y],
                  [t("لو 2000 شغالة", "If 2000 applied"), chkf("A88.then", then, 0), t("حالة", "deaths"), t("على مواليد " + b.y, "on " + b.y + " births")],
                  [t("الفرق", "Difference"), chkf("A88.diff", then - now, 0), t("حالة أقل الآن", "fewer deaths now"), t("حساب", "computed")]]),
      f: "then = " + fmt(m0, 1) + " ÷ 100,000 × " + fmt(births, 0) + " = " + fmt(then, 0) +
         "\nnow = " + fmt(m1.v, 1) + " ÷ 100,000 × " + fmt(births, 0) + " = " + fmt(now, 0) +
         "\ndifference = " + fmt(then - now, 0),
      as: t("الحساب بيثبت مواليد سنة واحدة ويغيّر النسبة فقط؛ هو حساب فرضي مش تقدير لأثر برنامج معين.",
            "The calculation holds one year's births fixed and changes only the ratio; it is a hypothetical arithmetic, not an estimate of any programme's effect."),
      cn: t("لو نسبة وفيات الأمهات سنة 2000 (" + fmt(m0, 1) + ") لسه مطبقة على مواليد " + b.y + "، كان عدد وفيات الأمهات هيبقى حوالي " + fmt(then, 0) +
            " حالة بدل " + fmt(now, 0) + "، أي " + fmt(then - now, 0) + " حالة أقل في السنة. ده مكسب مقاس بعدد حالات، مش نسبة.",
            "If the 2000 maternal mortality ratio (" + fmt(m0, 1) + ") still applied to " + b.y + " births, maternal deaths would be about " + fmt(then, 0) +
            " instead of " + fmt(now, 0) + ", that is, " + fmt(then - now, 0) + " fewer deaths a year. That is a gain measured in cases, not a ratio.")
    };
  }});
