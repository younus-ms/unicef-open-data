/* ============================================================================
   Section 3 — Nutrition (analyses 21–30, part 1)
   ========================================================================== */
sec("nutrition", "التغذية والنمو", "Nutrition and growth");
var ST = "NT_ANT_HAZ_NE2_MOD", WA = "NT_ANT_WHZ_NE2", OW = "NT_ANT_WHZ_PO2_MOD",
    EBF = "NT_BF_EXBF", ANE = "NT_ANE_WOM_15_49_MOD";

ana({ sec: "nutrition", inds: [ST],
  t: ["التقزّم في مصر: من 2000 إلى 2024", "Stunting in Egypt: 2000 to 2024"],
  s: ["المستوى والتغير السنوي، من التقدير النموذجي السنوي.", "The level and the annual change, from the annual modelled estimate."],
  ex: { what: ["بيقرا نسبة الأطفال دون الخامسة اللي طولهم أقل من المعتاد لعمرهم، من 2000 لآخر سنة.",
               "It reads the share of children under five whose height is below what is expected for their age, from 2000 to the latest year."],
        ana: ["زي ما تقيس طول طفل جنب حيطة عليها علامات لكل عمر: لو أقصر من علامته بكتير، يبقى فيه نقص تغذية مزمن مش مشكلة أسبوع.",
              "Like measuring a child against a wall marked by age: far below the mark means chronic undernutrition, not a bad week."],
        why: ["لأن التقزّم بيفضل مع الطفل، وبيأثر على المخ والتحصيل والدخل في الكبر، مش على الطول بس."],
        },
  run: function () {
    var c = chg(ST, "EGY", 2000, 9999);
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), pct(c.a, 1), "", "NT_ANT_HAZ_NE2_MOD · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), pct(c.b, 1), "", "NT_ANT_HAZ_NE2_MOD · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 1), t("نقطة", "pp"), c.n + " " + t("سنة", "years")],
                  [t("في السنة", "Per year"), sgn(c.d / c.n, 3), t("نقطة", "pp"), t("متوسط", "average")]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + " percentage points\nper year = " + fmt(c.d / c.n, 3),
      as: t("الرقم تقدير نموذجي مشترك (JME) مش مسح، وبيتحسب لكل سنة من نموذج، فالتغير السنوي الصغير مش دقيق زي الفرق بين مسحين.",
            "The figure is a joint modelled estimate (JME), not a survey, computed for every year from a model, so small annual changes are less precise than the difference between two surveys."),
      cn: t("التقزّم نزل من " + pct(c.a, 1) + " (" + c.y0 + ") إلى " + pct(c.b, 1) + " (" + c.y1 + ")، أي " + fmt(Math.abs(c.d), 1) +
            " نقطة في " + c.n + " سنة. الرقم لسه معناه إن حوالي " + fmt(c.b, 0) + " من كل 100 طفل دون الخامسة طولهم أقل من المتوقع.",
            "Stunting fell from " + pct(c.a, 1) + " (" + c.y0 + ") to " + pct(c.b, 1) + " (" + c.y1 + "), a fall of " + fmt(Math.abs(c.d), 1) +
            " points over " + c.n + " years. The figure still means about " + fmt(c.b, 0) + " of every 100 children under five are shorter than expected.")
    };
  }});

ana({ sec: "nutrition", inds: [ST],
  t: ["التقزّم: مكان مصر بين الست", "Stunting: Egypt among the six"],
  s: ["الترتيب من الأقل للأعلى، والفرق عن الأقل.", "Ranking from lowest to highest, and the gap to the lowest."],
  ex: { what: ["بيرتب الدول الست بنسبة التقزّم عند آخر سنة، ويحسب فرق مصر عن أقل دولة.",
               "It ranks the six countries by stunting at the latest year and computes Egypt's gap to the lowest."],
        ana: ["زي ما ترتب ست مدارس بنسبة قصر الأطفال فيها: الترتيب بيقول مين محتاج تدخل تغذية أسرع.",
              "Like ranking six schools by how many children are short: the ranking says who needs nutrition action sooner."],
        why: ["المقارنة بتقول إذا كانت نسبة مصر عادية للمنطقة ولا أعلى، وده بيحدد حجم الجهد المطلوب."],
        },
  run: function () {
    var rows = rankAt(ST, 9999, "asc");
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!eg) return { html: note(t("لا توجد بيانات لمصر.", "No data for Egypt.")) };
    var low = rows[0], high = rows[rows.length - 1];
    return {
      html: figs([[t("ترتيب مصر", "Egypt's rank"), eg.rank + " / " + rows.length, "", eg.y + ""],
                  [t("نسبة مصر", "Egypt's share"), pct(eg.v, 1), "", "NT_ANT_HAZ_NE2_MOD · " + eg.y],
                  [t("الأقل", "Lowest"), pct(low.v, 1), "", cname(low.cty) + " · " + low.y],
                  [t("الفرق عن الأقل", "Gap to lowest"), sgn(eg.v - low.v, 1), t("نقطة", "pp"), "—"]]),
      f: "rank = sorted low→high (1 = lowest stunting)\ngap = EGY − lowest = " + fmt(eg.v - low.v, 1),
      as: t("كل دولة بآخر سنة عندها، والسنوات مختلفة. الأرقام تقديرات نموذجية مش مسوح في نفس السنة.",
            "Each country is at its own latest year and the years differ. The figures are model estimates, not surveys in the same year."),
      cn: t("مصر في المرتبة " + eg.rank + " من " + rows.length + " بالتقزّم " + pct(eg.v, 1) + " (" + eg.y + "). الأقل " + cname(low.cty) + " بـ" + pct(low.v, 1) +
            " (" + low.y + ")، والأعلى " + cname(high.cty) + " بـ" + pct(high.v, 1) + " (" + high.y + ").",
            "Egypt ranks " + eg.rank + " of " + rows.length + " on stunting at " + pct(eg.v, 1) + " (" + eg.y + "). The lowest is " + cname(low.cty) + " at " + pct(low.v, 1) +
            " (" + low.y + "), the highest " + cname(high.cty) + " at " + pct(high.v, 1) + " (" + high.y + ").")
    };
  }});

ana({ sec: "nutrition", inds: [WA],
  t: ["الهزال: آخر مسح واتجاهه", "Wasting: the latest survey and its direction"],
  s: ["من أول مسح لآخر مسح، مع عدد سنوات المسح المتاحة.", "From the first survey to the last, with the number of survey years available."],
  ex: { what: ["بيقرا نسبة الأطفال اللي وزنهم أقل من المعتاد لطولهم في كل مسح، ويحسب التغير بين أول وآخر مسح.",
               "It reads the share of children whose weight is too low for their height in each survey, and the change between the first and last."],
        ana: ["زي ما تلاحظ طفل نحيف جداً بالنسبة لطوله: ده نقص تغذية حاد ممكن يحصل في أسابيع، عكس التقزّم اللي بيتراكم سنين.",
              "Like noticing a child very thin for their height: that is acute malnutrition that can develop in weeks, unlike stunting which builds over years."],
        why: ["الهزال بيهدد الحياة بسرعة، وبيتغير مع الأزمات والأسعار، فهو مؤشر إنذار مبكر مش مؤشر طويل الأجل."],
        },
  run: function () {
    var c = chg(WA, "EGY", 0, 9999);
    var cv = coverage(WA, "EGY");
    var ys = years(WA, "EGY");
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var peak = null;
    ys.forEach(function (y) { var v = val(WA, "EGY", y); if (peak === null || v > peak.v) peak = { y: y, v: v }; });
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), pct(c.a, 1), "", "NT_ANT_WHZ_NE2 · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), pct(c.b, 1), "", "NT_ANT_WHZ_NE2 · " + c.y1],
                  [t("أعلى مسح", "Highest survey"), pct(peak.v, 1), "", String(peak.y)],
                  [t("سنوات مسح", "Survey years"), String(ys.length), "", t("بين " + cv.y0 + " و" + cv.y1, "between " + cv.y0 + " and " + cv.y1)]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + " percentage points\nsurveys = " + ys.length,
      as: t("الهزال بيتقاس في موسم المسح، فممكن يتأثر بالموسم والسنة. الأرقام من مسوح مختلفة الأدوات، فالمقارنة بينها تقريبية.",
            "Wasting is measured in the survey season and can be affected by season and year. The numbers come from surveys with different instruments, so comparisons are approximate."),
      cn: t("الهزال " + pct(c.b, 1) + " في آخر مسح (" + c.y1 + ") مقابل " + pct(c.a, 1) + " في " + c.y0 + "، وأعلى رقم كان " + pct(peak.v, 1) +
            " في " + peak.y + ". التقلب بين المسوح نفسه بيقول إن الرقم بيتحرك مع الظروف، مش بيمشي في خط واحد.",
            "Wasting was " + pct(c.b, 1) + " in the latest survey (" + c.y1 + ") against " + pct(c.a, 1) + " in " + c.y0 + ", and the highest reading was " + pct(peak.v, 1) +
            " in " + peak.y + ". The swing between surveys itself says the figure moves with conditions rather than following one line.")
    };
  }});

ana({ sec: "nutrition", inds: [OW],
  t: ["زيادة الوزن عند الأطفال: الاتجاه", "Child overweight: the trend"],
  s: ["من 2000 لآخر سنة، ومكان مصر بين الست.", "From 2000 to the latest year, and Egypt's place among the six."],
  ex: { what: ["بيقرا نسبة الأطفال دون الخامسة اللي وزنهم أعلى من المعتاد لطولهم، من 2000 لآخر سنة.",
               "It reads the share of children under five whose weight is too high for their height, from 2000 to the latest year."],
        ana: ["زي ما تلاحظ طفل وزنه أكبر من اللي طوله يستحمله: الجسم بيحمل زيادة، والنتيجة بتبان في الكبر.",
              "Like noticing a child heavier than their height can carry: the body carries extra load and the result shows up in adulthood."],
        why: ["زيادة الوزن في الطفولة بتزيد احتمال السكري والضغط، وبتظهر في نفس البلد اللي فيه تقزّم، وده اسمه العبء المزدوج."],
        },
  run: function () {
    var c = chg(OW, "EGY", 2000, 9999);
    var rows = rankAt(OW, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), pct(c.a, 1), "", "NT_ANT_WHZ_PO2_MOD · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), pct(c.b, 1), "", "NT_ANT_WHZ_PO2_MOD · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 1), t("نقطة", "pp"), c.n + " " + t("سنة", "years")],
                  [t("الترتيب", "Rank"), eg ? eg.rank + " / " + rows.length : "—", "", t("الأعلى أولاً", "highest first")]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + " percentage points\nper year = " + fmt(c.d / c.n, 3),
      as: t("تقدير نموذجي (JME) زي التقزّم، وبيتحسب من نفس المسوح لكن بنموذج مختلف.",
            "A modelled estimate (JME) like stunting, computed from the same surveys with a different model."),
      cn: t("زيادة الوزن عند الأطفال " + pct(c.b, 1) + " في " + c.y1 + " مقابل " + pct(c.a, 1) + " في " + c.y0 + "، أي " + sgn(c.d, 1) +
            " نقطة. " + (eg ? "ده يحط مصر في المرتبة " + eg.rank + " من " + rows.length + " بين الست." : ""),
            "Child overweight is " + pct(c.b, 1) + " in " + c.y1 + " against " + pct(c.a, 1) + " in " + c.y0 + ", a change of " + sgn(c.d, 1) +
            " points. " + (eg ? "That places Egypt " + eg.rank + " of " + rows.length + " among the six." : ""))
    };
  }});

ana({ sec: "nutrition", inds: [ST, OW],
  t: ["العبء المزدوج: تقزّم وزيادة وزن في نفس الوقت", "The double burden: stunting and overweight together"],
  s: ["نسبة الأطفال في كل حالة، ومجموعهما، في آخر سنة.", "The share of children in each condition, and their sum, in the latest year."],
  ex: { what: ["بيجمع نسبة التقزّم ونسبة زيادة الوزن في نفس السنة، ويقرا الاتنين مع بعض.",
               "It puts the stunting share and the overweight share of the same year together and reads them side by side."],
        ana: ["زي ما تلاقي في نفس الحي أطفال نحاف وأطفال زايدين: المشكلة مش «نقص طعام» أو «زيادة طعام»، لكن نظام غذائي غير متوازن للاتنين.",
              "Like finding both thin and overweight children in the same neighbourhood: the problem is not too little food or too much, but an unbalanced diet for both."],
        why: ["لأن التدخل اللي بيحل مشكلة واحدة ممكن يزيد التانية: برامج السعرات الرخيصة بتزيد زيادة الوزن، والتركيز على الوزن بس بيخفي التقزّم."],
        },
  run: function () {
    var a = latest(ST, "EGY"), b = latest(OW, "EGY");
    if (!a || !b) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var sum = a.v + b.v;
    return {
      html: figs([[t("التقزّم " + a.y, "Stunting " + a.y), pct(a.v, 1), "", "NT_ANT_HAZ_NE2_MOD"],
                  [t("زيادة الوزن " + b.y, "Overweight " + b.y), pct(b.v, 1), "", "NT_ANT_WHZ_PO2_MOD"],
                  [t("المجموع", "Sum"), pct(sum, 1), "", t("تقريب لتداخل الحالات", "approximate, overlaps possible")],
                  [t("الفرق بينهما", "Difference"), sgn(b.v - a.v, 1), t("نقطة", "pp"), "—"]]),
      f: "sum = " + fmt(a.v, 1) + " + " + fmt(b.v, 1) + " = " + fmt(sum, 1) + "%",
      as: t("المجموع تقريبي: طفل واحد ممكن يكون مقاس في الحالتين في مسوح مختلفة، والرقمين من سنتين مختلفتين في بعض الأحيان.",
            "The sum is approximate: a child could be measured in both conditions across surveys, and the two figures sometimes come from different years."),
      cn: t("في مصر التقزّم " + pct(a.v, 1) + " (" + a.y + ") وزيادة الوزن " + pct(b.v, 1) + " (" + b.y + ") في نفس الوقت. الاتنين مشكلة تغذية واحدة: نظام غذائي غير متوازن، ومفيش حل بيستهدف واحد بس.",
            "In Egypt, stunting is " + pct(a.v, 1) + " (" + a.y + ") while overweight is " + pct(b.v, 1) + " (" + b.y + "). Both are one nutrition problem: an unbalanced diet, and no solution that targets only one of them.")
    };
  }});
