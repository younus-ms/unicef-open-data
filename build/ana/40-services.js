/* ============================================================================
   Section 4 — Prevention and services (analyses 31–39, part 1)
   ========================================================================== */
sec("services", "التحصين والخدمات", "Immunisation and services");
var DTP3 = "IM_DTP3", MCV1 = "IM_MCV1", MCV2 = "IM_MCV2", UHC = "MNCH_UHC_RMNCH";

ana({ sec: "services", inds: [DTP3],
  t: ["تغطية DTP3 في مصر: من 1990 إلى 2025", "DTP3 coverage in Egypt: 1990 to 2025"],
  s: ["المستوى، والتغير، والفجوة عن 100%.", "The level, the change, and the gap to 100%."],
  ex: { what: ["بيقرا نسبة الرضّع اللي خدوا الجرعة الثالثة من لقاح الدفتيريا والتيتانوس والسعال الديكي، من 1990 لآخر سنة.",
               "It reads the share of infants who received the third dose of diphtheria-tetanus-pertussis vaccine, from 1990 to the latest year."],
        ana: ["زي ما تعدّ كام طفل كمّل كورس التطعيم لآخره: الجرعة الأولى سهلة، والتالتة هي اللي بتقول إن النظام شغال فعلاً.",
              "Like counting how many children finished the vaccine course: the first dose is easy, the third shows the system actually works."],
        why: ["DTP3 مؤشر على قوة نظام التحصين كله، لأنه بيحتاج ثلاث زيارات في أوقات مختلفة توصل لنفس الطفل."],
        },
  run: function () {
    var c = chg(DTP3, "EGY", 1990, 9999);
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var low = null;
    years(DTP3, "EGY").forEach(function (y) { var v = val(DTP3, "EGY", y); if (low === null || v < low.v) low = { y: y, v: v }; });
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), pct(c.a, 0), "", "IM_DTP3 · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), pct(c.b, 0), "", "IM_DTP3 · " + c.y1],
                  [t("أقل سنة", "Lowest year"), pct(low.v, 0), "", String(low.y)],
                  [t("الفجوة عن 100%", "Gap to 100%"), fmt(100 - c.b, 0), t("نقطة", "pp"), "—"]]),
      f: "change = " + fmt(c.b, 0) + " − " + fmt(c.a, 0) + " = " + sgn(c.d, 0) + " percentage points\ngap = 100 − " + fmt(c.b, 0) + " = " + fmt(100 - c.b, 0),
      as: t("الرقم تقدير WHO/UNICEF (WUENIC) من تقارير الدول والمسوح، وممكن يختلف عن سجلات وزارة الصحة المحلية.",
            "The figure is the WHO/UNICEF estimate (WUENIC) from country reports and surveys, and can differ from local ministry records."),
      cn: t("تغطية DTP3 " + pct(c.b, 0) + " في " + c.y1 + " مقابل " + pct(c.a, 0) + " في " + c.y0 + ". أقل سنة كانت " + low.y + " بـ" + pct(low.v, 0) +
            "، والفجوة الحالية " + fmt(100 - c.b, 0) + " نقطة. الفجوة الصغيرة رقمياً بتمثل أطفال حقيقيين في أسر مش واصلها الخدمة.",
            "DTP3 coverage is " + pct(c.b, 0) + " in " + c.y1 + " against " + pct(c.a, 0) + " in " + c.y0 + ". The lowest year was " + low.y + " at " + pct(low.v, 0) +
            ", and the current gap is " + fmt(100 - c.b, 0) + " points. A numerically small gap still means real children in households the service does not reach.")
    };
  }});

ana({ sec: "services", inds: [MCV1],
  t: ["تغطية الحصبة (الجرعة الأولى)", "Measles coverage (first dose)"],
  s: ["المستوى والتغير، وأقل سنة في السلسلة.", "The level and change, and the weakest year in the series."],
  ex: { what: ["بيقرا نسبة الرضّع اللي خدوا الجرعة الأولى من لقاح الحصبة، ويحدد أضعف سنة.",
               "It reads the share of infants who received the first measles dose and identifies the weakest year."],
        ana: ["زي ما تعدّ كام طفل محمي من مرض سريع الانتشار: الحصبة أول حاجة بتظهر لما التغطية تقل.",
              "Like counting how many children are protected from a fast-spreading disease: measles is the first thing to appear when coverage falls."],
        why: ["الحصبة من أسرع الأمراض انتشاراً، وفجوة صغيرة في التغطية بتتحول لتفشٍ في المدارس والحضانات."],
        },
  run: function () {
    var c = chg(MCV1, "EGY", 1990, 9999);
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var low = null;
    years(MCV1, "EGY").forEach(function (y) { var v = val(MCV1, "EGY", y); if (low === null || v < low.v) low = { y: y, v: v }; });
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), pct(c.a, 0), "", "IM_MCV1 · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), pct(c.b, 0), "", "IM_MCV1 · " + c.y1],
                  [t("أقل سنة", "Lowest year"), pct(low.v, 0), "", String(low.y)],
                  [t("التغير", "Change"), sgn(c.d, 0), t("نقطة", "pp"), c.n + " " + t("سنة", "years")]]),
      f: "change = " + fmt(c.b, 0) + " − " + fmt(c.a, 0) + " = " + sgn(c.d, 0) + " percentage points",
      as: t("تقدير WHO/UNICEF، والجرعة الأولى هي المدخل؛ الجرعة الثانية هي اللي بتقفل المناعة.",
            "A WHO/UNICEF estimate; the first dose is the entry point, and the second closes the immunity gap."),
      cn: t("تغطية الحصبة الأولى " + pct(c.b, 0) + " في " + c.y1 + "، وأضعف سنة " + low.y + " بـ" + pct(low.v, 0) +
            ". الرقم قريب من الكمال، لكن كل نقطة ناقصة بتقابلها أطفال غير محميين في تجمعات سكنية كثيفة.",
            "First-dose measles coverage is " + pct(c.b, 0) + " in " + c.y1 + ", with the weakest year " + low.y + " at " + pct(low.v, 0) +
            ". That is close to universal, but every missing point corresponds to unprotected children in dense neighbourhoods.")
    };
  }});

ana({ sec: "services", inds: [MCV1, MCV2],
  t: ["الفاقد بين جرعتي الحصبة", "The drop-off between measles doses"],
  s: ["الفرق بين الجرعة الأولى والثانية في آخر سنة متاحة.", "The gap between the first and second dose in the latest available year."],
  ex: { what: ["بيحسب الفرق بين تغطية الجرعة الأولى والثانية من لقاح الحصبة، ويقراه كفاقد في المتابعة.",
               "It computes the difference between first and second measles dose coverage and reads it as a follow-up loss."],
        ana: ["زي ما تتابع كورس دوا من جرعتين: اللي خد الأولى ومجاش للتانية مش محمي بالكامل، والعداد بيقيس كام واحد.",
              "Like following a two-dose course: whoever took the first and missed the second is not fully protected, and the count measures how many."],
        why: ["الفاقد بيكشف ضعف المتابعة، مش ضعف الإقبال الأولي: نفس الأسر وصلت مرة وفاتتها التانية."],
        },
  run: function () {
    var a = latest(MCV1, "EGY"), b = latest(MCV2, "EGY");
    if (!a || !b) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var drop = a.v - b.v;
    var rows = rankAt(MCV2, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    return {
      html: figs([[t("الجرعة الأولى " + a.y, "First dose " + a.y), pct(a.v, 0), "", "IM_MCV1"],
                  [t("الجرعة الثانية " + b.y, "Second dose " + b.y), pct(b.v, 0), "", "IM_MCV2"],
                  [t("الفاقد", "Drop-off"), fmt(drop, 0), t("نقطة", "pp"), t("الأولى ناقص الثانية", "first minus second")],
                  [t("الترتيب في الثانية", "Rank on second dose"), eg ? eg.rank + " / " + rows.length : "—", "", eg ? eg.y + "" : ""]]),
      f: "drop-off = MCV1 − MCV2 = " + fmt(a.v, 0) + " − " + fmt(b.v, 0) + " = " + fmt(drop, 0) + " percentage points",
      as: t("السن المستهدف للجرعة الثانية بيختلف من دولة لدولة، فالمقارنة بين الدول على الثانية أقل دقة من الأولى.",
            "The target age for the second dose differs by country, so cross-country comparison on the second dose is less precise than on the first."),
      cn: t("الفاقد بين جرعتي الحصبة " + fmt(drop, 0) + " نقطة في مصر (" + a.y + " و" + b.y + "). لو كل اللي خدوا الأولى خدوا التانية، كانت التغطية " +
            pct(a.v, 0) + " في الاتنين؛ الفرق ده أطفال محتاجين زيارة تانية.",
            "The drop-off between measles doses in Egypt is " + fmt(drop, 0) + " points (" + a.y + " and " + b.y + "). Had everyone who took the first taken the second, coverage would be " +
            pct(a.v, 0) + " for both; the gap is children who need a second visit.")
    };
  }});

ana({ sec: "services", inds: [DTP3],
  t: ["DTP3: مكان مصر بين الست", "DTP3: Egypt among the six"],
  s: ["الترتيب والفرق عن الأعلى والأقل.", "Rank and gap to the highest and the lowest."],
  ex: { what: ["بيرتب الدول الست بتغطية DTP3 عند آخر سنة، ويحسب الفرق.",
               "It ranks the six by DTP3 coverage at the latest year and computes the gaps."],
        ana: ["زي ما ترتب ست عيادات بنسبة الأطفال اللي كمّلوا التطعيم: الترتيب بيقول مين نظامه بيوصل للكل.",
              "Like ranking six clinics by the share of children who finished vaccination: the ranking says whose system reaches everyone."],
        why: ["المقارنة بتقول إذا كانت الفجوة المتبقية في مصر مشكلة محلية ولا نمط إقليمي."],
        },
  run: function () {
    var rows = rankAt(DTP3, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!eg) return { html: note(t("لا توجد بيانات لمصر.", "No data for Egypt.")) };
    var top = rows[0], low = rows[rows.length - 1];
    return {
      html: figs([[t("ترتيب مصر", "Egypt's rank"), eg.rank + " / " + rows.length, "", eg.y + ""],
                  [t("قيمة مصر", "Egypt's value"), pct(eg.v, 0), "", "IM_DTP3 · " + eg.y],
                  [t("الأعلى", "Highest"), pct(top.v, 0), "", cname(top.cty) + " · " + top.y],
                  [t("الأقل", "Lowest"), pct(low.v, 0), "", cname(low.cty) + " · " + low.y]]),
      f: "rank = sorted high→low\ngap to highest = " + fmt(top.v - eg.v, 0) + " points",
      as: t("كل دولة بآخر سنة عندها، والتغطية فوق 100% ممكنة في البيانات لأنها تقدير بيقارن الجرعات بالمواليد المقدّرين.",
            "Each country at its own latest year; coverage above 100% can appear because the estimate compares doses with estimated births."),
      cn: t("مصر في المرتبة " + eg.rank + " من " + rows.length + " بتغطية " + pct(eg.v, 0) + " (" + eg.y + "). الأعلى " + cname(top.cty) + " بـ" + pct(top.v, 0) +
            "، والفرق " + fmt(top.v - eg.v, 0) + " نقطة.",
            "Egypt ranks " + eg.rank + " of " + rows.length + " at " + pct(eg.v, 0) + " coverage (" + eg.y + "). The highest is " + cname(top.cty) + " at " + pct(top.v, 0) +
            ", a gap of " + fmt(top.v - eg.v, 0) + " points.")
    };
  }});

ana({ sec: "services", inds: [DTP3, U5],
  t: ["التحصين ووفيات الأطفال: ارتباط بين الست", "Immunisation and child mortality: a six-country correlation"],
  s: ["ارتباط بين تغطية DTP3 ووفيات الأطفال دون الخامسة.", "The correlation between DTP3 coverage and under-five mortality."],
  ex: { what: ["بيحسب ارتباط بين تغطية DTP3 ووفيات الأطفال في الدول الست.",
               "It computes the correlation between DTP3 coverage and child mortality across the six countries."],
        ana: ["زي ما تلاحظ إن المدارس اللي فيها تطعيم كامل فيها غياب أقل: الربط منطقي، لكنه مش تجربة مضبوطة.",
              "Like noticing schools with full vaccination have less absence: the link makes sense, but it is not a controlled trial."],
        why: ["الارتباط بيدعم أولوية التحصين، لكنه مش دليل كافٍ لوحده على حجم الأثر."],
        },
  run: function () {
    var pairs = [];
    CTC.forEach(function (c) {
      var a = latest(DTP3, c), b = latest(U5, c);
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
      as: t("ست نقط فقط، والدول الست متشابهة في التغطية (كلها فوق 85%)، فالمدى الصغير بيقلل قوة الاختبار.",
            "Only six points, and the six countries are similar in coverage (all above 85%), so the narrow range weakens the test."),
      cn: t("الارتباط بين تغطية DTP3 ووفيات الأطفال " + fmt(r, 3) + "، وهو " + (Math.abs(r) > 0.7 ? "قوي" : Math.abs(r) > 0.4 ? "متوسط" : "ضعيف") +
            ". لأن كل الدول الست تغطيتها عالية، الفرق بينها في وفيات الأطفال بيرجع لأسباب تانية غير التحصين.",
            "The correlation between DTP3 coverage and child mortality is " + fmt(r, 3) + ", which is " + (Math.abs(r) > 0.7 ? "strong" : Math.abs(r) > 0.4 ? "moderate" : "weak") +
            ". Because all six countries have high coverage, the differences in child mortality come from causes other than immunisation.")
    };
  }});
