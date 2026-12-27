/* ============================================================================
   Section 4 (continued) — analyses 36–39
   ========================================================================== */
ana({ sec: "services", inds: [UHC],
  t: ["مؤشر تغطية خدمات الأم والطفل", "The maternal and child health coverage index"],
  s: ["من 0 لـ100، من 2000 لآخر سنة، مع الترتيب.", "From 0 to 100, from 2000 to the latest year, with the rank."],
  ex: { what: ["بيقرا مؤشراً مركباً من 0 لـ100 بيقيس تغطية الخدمات الأساسية للأمومة والمواليد والأطفال.",
               "It reads a composite index from 0 to 100 measuring coverage of essential maternal, newborn and child health services."],
        ana: ["زي ما تعمل درجة من كذا مادة: مش بتقيس مادة واحدة، لكن مجموع المواد مع بعض في رقم واحد.",
              "Like a grade averaged over school subjects: not one subject but the sum of them in one number."],
        why: ["المؤشر بيدي صورة سريعة عن النظام كله، لكنه بيخفي أي خدمة متأخرة جوه المتوسط."],
        },
  run: function () {
    var c = chg(UHC, "EGY", 2000, 9999);
    var rows = rankAt(UHC, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), fmt(c.a, 0), t("من 100", "of 100"), "MNCH_UHC_RMNCH · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), fmt(c.b, 0), t("من 100", "of 100"), "MNCH_UHC_RMNCH · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 0), t("نقطة", "points"), c.n + " " + t("سنة", "years")],
                  [t("الترتيب", "Rank"), eg ? eg.rank + " / " + rows.length : "—", "", eg ? eg.y + "" : ""]]),
      f: "change = " + fmt(c.b, 0) + " − " + fmt(c.a, 0) + " = " + sgn(c.d, 0) + " index points",
      as: t("مؤشر مركب بيوزن عدة خدمات، فمش ممكن تعرف منه أي خدمة بالتحديد وراء التغير. ده بيحتاج المؤشرات الفرعية.",
            "A composite index that weights several services, so it cannot tell which specific service drove a change. That needs the component indicators."),
      cn: t("مؤشر التغطية " + fmt(c.b, 0) + " من 100 في " + c.y1 + " مقابل " + fmt(c.a, 0) + " في " + c.y0 + "، أي " + sgn(c.d, 0) +
            " نقطة في " + c.n + " سنة. " + (eg ? "مصر في المرتبة " + eg.rank + " من " + rows.length + "." : ""),
            "The coverage index is " + fmt(c.b, 0) + " of 100 in " + c.y1 + " against " + fmt(c.a, 0) + " in " + c.y0 + ", a change of " + sgn(c.d, 0) +
            " points over " + c.n + " years. " + (eg ? "Egypt ranks " + eg.rank + " of " + rows.length + "." : ""))
    };
  }});

ana({ sec: "services", inds: [UHC, U5],
  t: ["تغطية الخدمات ووفيات الأطفال: ارتباط", "Service coverage and child mortality: a correlation"],
  s: ["ارتباط بين مؤشر التغطية ووفيات الأطفال في الست دول.", "The correlation between the coverage index and child mortality across the six."],
  ex: { what: ["بيحسب ارتباط بين مؤشر تغطية الخدمات ووفيات الأطفال في الدول الست.",
               "It computes the correlation between the service coverage index and child mortality in the six countries."],
        ana: ["زي ما تربط بين عدد العيادات في حي وعدد الحالات اللي بتوصل متأخر: الربط منطقي، لكنه مش دليل كافٍ لوحده.",
              "Like linking the number of clinics in a district with late arrivals at hospital: the link makes sense but is not proof on its own."],
        why: ["لو الارتباط قوي، يبقى توسيع التغطية مسار مباشر لتقليل وفيات الأطفال، ولو ضعيف يبقى الجودة هي المشكلة."],
        },
  run: function () {
    var pairs = [];
    CTC.forEach(function (c) {
      var a = latest(UHC, c), b = latest(U5, c);
      if (a && b) pairs.push([a.v, b.v]);
    });
    var r = pearson(pairs);
    if (r === null) return { html: note(t("عدد الدول غير كافٍ.", "Not enough countries.")) };
    return {
      html: figs([[t("عدد الدول", "Countries"), String(pairs.length), "", "—"],
                  [t("معامل الارتباط", "Correlation"), fmt(r, 3), "", t("بيرسون", "Pearson")],
                  [t("الاتجاه", "Direction"), r > 0 ? t("طردي", "positive") : t("عكسي", "negative"), "", ""],
                  [t("القوة", "Strength"), Math.abs(r) > 0.7 ? t("قوي", "strong") : Math.abs(r) > 0.4 ? t("متوسط", "moderate") : t("ضعيف", "weak"), "", "|r|"]]),
      f: "r = " + fmt(r, 3) + " over n = " + pairs.length,
      as: t("ست نقط فقط، والمؤشرين تقديرات نماذج، فمعامل الارتباط حساس لأي مراجعة في أي دولة.",
            "Only six points, and both indicators are model estimates, so the coefficient is sensitive to any revision in any country."),
      cn: t("الارتباط " + fmt(r, 3) + " بين تغطية الخدمات ووفيات الأطفال. " + (r < -0.4 ? "العلاقة العكسية متوقعة: تغطية أعلى مع وفيات أقل." : "العلاقة مش واضحة في الست دول، وده بيقول إن التغطية لوحدها مش كفاية لتفسير الفرق."),
            "The correlation is " + fmt(r, 3) + " between service coverage and child mortality. " + (r < -0.4 ? "The negative link is the expected direction: more coverage with fewer deaths." : "The link is not clear across the six, which says coverage alone does not explain the difference."))
    };
  }});

ana({ sec: "services", inds: [DTP3, ANC4, SAB],
  t: ["صورة الخدمات في ثلاثة مؤشرات", "The service picture in three indicators"],
  s: ["التحصين، رعاية الحمل، والولادة بإشراف طبي في مصر بآخر سنة لكل مؤشر.", "Immunisation, antenatal care and skilled birth attendance in Egypt, each at its latest year."],
  ex: { what: ["بيجمع ثلاثة مؤشرات خدمة في جدول واحد لمصر: تغطية التحصين، رعاية الحمل، والولادة بإشراف طبي.",
               "It puts three service indicators for Egypt in one table: immunisation coverage, antenatal care, and skilled birth attendance."],
        ana: ["زي ما تبص على ثلاث بوابات في نفس الطريق: التطعيم، المتابعة، والولادة. لو بوابة واحدة واقفة، الطريق كله بيتعطل.",
              "Like looking at three gates on the same road: vaccination, follow-up and delivery. If one gate is stuck, the whole road slows."],
        why: ["لأن الخدمة اللي بتوصل للأم في الحمل مش بالضرورة بتوصلها في الولادة، والفرق بينهم بيحدد نوع التدخل."],
        },
  run: function () {
    var a = latest(DTP3, "EGY"), b = latest(ANC4, "EGY"), c = latest(SAB, "EGY");
    if (!a || !b || !c) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var rows = [[t("التحصين DTP3", "Immunisation DTP3"), pct(a.v, 0), String(a.y), "IM_DTP3"],
                [t("رعاية الحمل 4+", "Antenatal care 4+"), pct(b.v, 1), String(b.y), "MNCH_ANC4"],
                [t("ولادة بإشراف طبي", "Skilled birth attendance"), pct(c.v, 1), String(c.y), "MNCH_SAB"]];
    var gap = b.v - c.v;
    return {
      html: tbl([t("المؤشر", "Indicator"), t("القيمة", "Value"), t("السنة", "Year"), t("الكود", "Code")], rows) +
        figs([[t("رعاية الحمل", "Antenatal care"), pct(b.v, 1), "", String(b.y)],
              [t("ولادة بإشراف", "Skilled birth"), pct(c.v, 1), "", String(c.y)],
              [t("الفرق", "Gap"), fmt(gap, 1), t("نقطة", "pp"), t("رعاية ناقص ولادة", "care minus birth")],
              [t("التحصين", "Immunisation"), pct(a.v, 0), "", String(a.y)]]),
      f: "gap = antenatal − skilled birth = " + fmt(b.v, 1) + " − " + fmt(c.v, 1) + " = " + fmt(gap, 1) + " points",
      as: t("المؤشرات من سنوات مختلفة (التحصين سنوي، والاثنين التانيين من مسوح)، فالجدول صورة مش مقارنة زمنية.",
            "The indicators come from different years (immunisation annually, the other two from surveys), so the table is a picture, not a time comparison."),
      cn: t("في مصر التحصين " + pct(a.v, 0) + " (" + a.y + ")، ورعاية الحمل " + pct(b.v, 1) + " (" + b.y + ")، والولادة بإشراف طبي " + pct(c.v, 1) +
            " (" + c.y + "). الفرق " + fmt(gap, 1) + " نقطة بين المتابعة والولادة معناه إن حوامل بيتابعوا ومع ذلك بيولدوا من غير كادر مدرب.",
            "In Egypt, immunisation is " + pct(a.v, 0) + " (" + a.y + "), antenatal care " + pct(b.v, 1) + " (" + b.y + "), and skilled birth attendance " + pct(c.v, 1) +
            " (" + c.y + "). The " + fmt(gap, 1) + "-point gap between follow-up and delivery means women are followed in pregnancy yet deliver without a trained attendant.")
    };
  }});

ana({ sec: "services", inds: [DTP3, MCV1, MCV2],
  t: ["ثلاثة لقاحات: هل الفجوة واحدة؟", "Three vaccines: is the gap the same?"],
  s: ["DTP3 والحصبة الأولى والثانية في نفس السنة، والفرق بينها.", "DTP3, first and second measles dose in the same year, and the differences."],
  ex: { what: ["بيقارن تغطية ثلاثة لقاحات في نفس السنة، ويشوف إذا كانت الفجوة واحدة ولا مختلفة من لقاح للقاح.",
               "It compares coverage of three vaccines in the same year and sees whether the gap is the same or differs by vaccine."],
        ana: ["زي ما تقارن ثلاث خدمات في نفس العيادة: لو الفجوة واحدة، المشكلة في الوصول. لو مختلفة، المشكلة في الخدمة نفسها.",
              "Like comparing three services at the same clinic: if the gap is the same, the problem is access; if it differs, the problem is the service itself."],
        why: ["الفرق بين اللقاحات بيقول إذا كان الضعف في نظام التوصيل ولا في نوع اللقاح وجدوله."],
        },
  run: function () {
    var a = latest(DTP3, "EGY"), b = latest(MCV1, "EGY"), c = latest(MCV2, "EGY");
    if (!a || !b || !c) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var year = Math.min(a.y, b.y, c.y);
    return {
      html: figs([[t("DTP3 " + a.y, "DTP3 " + a.y), pct(a.v, 0), "", "IM_DTP3"],
                  [t("حصبة 1 " + b.y, "Measles 1 " + b.y), pct(b.v, 0), "", "IM_MCV1"],
                  [t("حصبة 2 " + c.y, "Measles 2 " + c.y), pct(c.v, 0), "", "IM_MCV2"],
                  [t("أكبر فرق", "Widest gap"), fmt(Math.max(a.v, b.v, c.v) - Math.min(a.v, b.v, c.v), 0), t("نقطة", "pp"), t("بين اللقاحات", "between vaccines")]]),
      f: "range = max(" + fmt(a.v, 0) + ", " + fmt(b.v, 0) + ", " + fmt(c.v, 0) + ") − min = " + fmt(Math.max(a.v, b.v, c.v) - Math.min(a.v, b.v, c.v), 0),
      as: t("السن المستهدف بيختلف: DTP3 والحصبة الأولى عند 12–23 شهراً، والحصبة الثانية حسب الجدول الوطني.",
            "The target ages differ: DTP3 and the first measles dose at 12–23 months, the second measles dose per the national schedule."),
      cn: t("اللقاحات الثلاثة في نطاق " + fmt(Math.min(a.v, b.v, c.v), 0) + "–" + fmt(Math.max(a.v, b.v, c.v), 0) + "%. الفرق الصغير بينها معناه إن نظام التوصيل بيوصل لنفس الأطفال تقريباً، والفاقد الأكبر في الجرعة اللي بتيجي بعد سن أكبر.",
            "The three vaccines sit in a " + fmt(Math.min(a.v, b.v, c.v), 0) + "–" + fmt(Math.max(a.v, b.v, c.v), 0) + "% band. The small spread means the delivery system reaches roughly the same children, with the largest loss at the dose given at an older age.")
    };
  }});
