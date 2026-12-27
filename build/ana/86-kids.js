/* ============================================================================
   Section 14 — Children in absolute numbers (101–104)
   ========================================================================== */
sec("kids", "الأطفال في أرقام مطلقة", "Children in absolute numbers");

ana({ sec: "kids", inds: [U5, "DM_BRTS"],
  t: ["كام طفل بيموت في اليوم؟", "How many children die a day?"],
  s: ["المعدل محوّل إلى عدد يومي على مواليد السنة.", "The rate converted into a daily count on that year's births."],
  ex: { what: ["بيحوّل وفيات الأطفال لكل 1000 مولود إلى عدد حالات في السنة ثم إلى عدد في اليوم.",
               "It converts under-five deaths per 1,000 births into a yearly count and then into a daily count."],
        ana: ["زي ما تحول «حادثة كل 1000 رحلة» إلى عدد حوادث في اليوم على نفس الطريق.",
              "Like converting “one accident per 1,000 trips” into the number of accidents a day on the same road."],
        why: ["لأن الرقم اليومي بيخلي المعدل المجرد قابل للتصور، وبيسمح بمقارنته بعدد المستشفيات والأسرّة."] },
  run: function () {
    var u = latest(U5, "EGY"), b = latest("DM_BRTS", "EGY");
    if (!u || !b) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var y = Math.min(u.y, b.y), uv = val(U5, "EGY", y), bv = val("DM_BRTS", "EGY", y);
    if (uv === null || bv === null) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
    var deaths = uv / 1000 * bv * 1000;
    return {
      html: figs([[t("المعدل " + y, "Rate " + y), fmt(uv, 1), t("لكل 1000", "per 1,000"), "CME_MRY0T4 · " + y],
                  [t("المواليد " + y, "Births " + y), fmt(bv, 1), t("ألف", "thousand"), "DM_BRTS · " + y],
                  [t("في السنة", "A year"), chkf("A101.year", deaths, 0), t("طفل", "children"), t("حساب", "computed")],
                  [t("في اليوم", "A day"), chkf("A101.day", deaths / 365, 0), t("طفل", "children"), t("متوسط", "average")]]),
      f: "deaths = " + fmt(uv, 1) + " ÷ 1,000 × " + fmt(bv * 1000, 0) + " = " + fmt(deaths, 0) +
         "\nper day = " + fmt(deaths, 0) + " ÷ 365 = " + fmt(deaths / 365, 0),
      as: t("الحساب بيفترض إن المعدل مطبق على كل مواليد السنة، وإن توزيع الوفيات على أيام السنة متساوٍ تقريباً.",
            "The calculation assumes the rate applies to all births in the year and that deaths are spread roughly evenly across days."),
      cn: t("بمعدل " + fmt(uv, 1) + " لكل 1000 مولود و" + fmt(bv, 1) + " ألف مولود في " + y + "، عدد وفيات الأطفال دون الخامسة حوالي " + fmt(deaths, 0) +
            " في السنة، أي " + fmt(deaths / 365, 0) + " طفل في اليوم في المتوسط.",
            "At " + fmt(uv, 1) + " per 1,000 births and " + fmt(bv, 1) + " thousand births in " + y + ", under-five deaths come to about " + fmt(deaths, 0) +
            " a year, or " + fmt(deaths / 365, 0) + " children a day on average.")
    };
  }});

ana({ sec: "kids", inds: [U5, "DM_BRTS"],
  t: ["لو معدل 1990 كان لسه شغال: كام طفل كان هيموت في السنة؟", "If the 1990 rate still applied: how many children would die a year?"],
  s: ["حساب عكسي على مواليد آخر سنة.", "A counterfactual on the latest year's births."],
  ex: { what: ["بيطبق معدل وفيات الأطفال سنة 1990 على مواليد آخر سنة، ويقارن الناتج بالعدد الفعلي.",
               "It applies the 1990 under-five mortality rate to the latest year's births and compares the result with the actual count."],
        ana: ["زي ما تحسب فاتورة الكهرباء بسعر 1990 على استهلاك النهاردة: الفرق هو اللي اتحسن.",
              "Like pricing today's electricity use at 1990 tariffs: the difference is what improved."],
        why: ["لأن العدد المطلق للوفيات المتجنبة هو أقوى تعبير عن المكسب، وأصعب رقم في التهرب منه."] },
  run: function () {
    var r0 = val(U5, "EGY", 1990), L = latest(U5, "EGY"), b = latest("DM_BRTS", "EGY");
    if (r0 === null || !L || !b) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var y = Math.min(L.y, b.y), lv = val(U5, "EGY", y), births = val("DM_BRTS", "EGY", y) * 1000;
    if (lv === null) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
    var then = r0 / 1000 * births, now = lv / 1000 * births;
    return {
      html: figs([[t("معدل 1990", "1990 rate"), fmt(r0, 1), t("لكل 1000", "per 1,000"), "CME_MRY0T4 · 1990"],
                  [t("معدل " + y, "Rate " + y), fmt(lv, 1), t("لكل 1000", "per 1,000"), "CME_MRY0T4 · " + y],
                  [t("لو 1990 شغال", "If 1990 applied"), chkf("A102.then", then, 0), t("طفل", "children"), t("على مواليد " + y, "on " + y + " births")],
                  [t("الفرق", "Difference"), chkf("A102.diff", then - now, 0), t("طفل أقل الآن", "fewer children now"), t("في السنة", "a year")]]),
      f: "then = " + fmt(r0, 1) + " ÷ 1,000 × " + fmt(births, 0) + " = " + fmt(then, 0) +
         "\nnow = " + fmt(lv, 1) + " ÷ 1,000 × " + fmt(births, 0) + " = " + fmt(now, 0) +
         "\ndifference = " + fmt(then - now, 0),
      as: t("الحساب بيثبت مواليد سنة واحدة ويغيّر المعدل فقط؛ هو حساب فرضي لا تقدير لأثر سياسة معينة.",
            "The calculation holds one year's births fixed and changes only the rate; it is a hypothetical arithmetic, not an estimate of any policy's effect."),
      cn: t("لو معدل وفيات الأطفال سنة 1990 (" + fmt(r0, 1) + ") لسه مطبق على مواليد " + y + "، كان عدد الوفيات هيبقى حوالي " + fmt(then, 0) +
            " بدل " + fmt(now, 0) + "، أي " + fmt(then - now, 0) + " طفل أقل يموت في السنة. ده مكسب مقاس بعدد أطفال، مش بنسبة.",
            "If the 1990 under-five mortality rate (" + fmt(r0, 1) + ") still applied to " + y + " births, deaths would be about " + fmt(then, 0) +
            " instead of " + fmt(now, 0) + ", that is " + fmt(then - now, 0) + " fewer children dying each year. That is a gain counted in children, not a ratio.")
    };
  }});

ana({ sec: "kids", inds: [U5, "DM_BRTS"],
  t: ["مجموع الوفيات المتجنبة من 1990 لآخر سنة", "The total deaths averted from 1990 to the latest year"],
  s: ["فرق المعدل عن 1990 × مواليد كل سنة، مجموعاً.", "The gap to the 1990 rate × each year's births, summed."],
  ex: { what: ["بيحسب كل سنة الفرق بين معدل 1990 والمعدل الفعلي، يضربه في مواليد السنة، ويجمع السنين.",
               "For every year it computes the gap between the 1990 rate and the actual rate, multiplies by that year's births, and sums across years."],
        ana: ["زي ما تجمع فلوس موّفرها كل شهر مقارنة بمصروفك القديم: المحصلة هي اللي تهم.",
              "Like adding up what you saved each month against your old spending: the total is what matters."],
        why: ["لأن التراكم بيقول حجم المكسب على مدى جيل كامل، مش على سنة واحدة."] },
  run: function () {
    var r0 = val(U5, "EGY", 1990), u = obj(U5, "EGY"), b = obj("DM_BRTS", "EGY");
    if (r0 === null || !u || !b) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var total = 0, n = 0, y0 = null, y1 = null;
    Object.keys(u).map(Number).sort(function (a, b2) { return a - b2; }).forEach(function (y) {
      if (y <= 1990 || u[y] === undefined || b[y] === undefined) return;
      if (u[y] < r0) { total += (r0 - u[y]) / 1000 * b[y] * 1000; n++; if (y0 === null) y0 = y; y1 = y; }
    });
    return {
      html: figs([[t("السنوات المحسوبة", "Years counted"), String(n), t("سنة", "years"), y0 + "–" + y1],
                  [t("متوسط في السنة", "Average a year"), chkf("A103.avg", total / n, 0), t("طفل", "children"), t("متوسط", "average")],
                  [t("المجموع", "Total"), chkf("A103.total", total / 1e6, 2), t("مليون طفل", "million children"), t("تراكمي", "cumulative")],
                  [t("عن معدل 1990", "Against the 1990 rate"), "1990", "", t("أساس المقارنة", "comparison base")]]),
      f: "total = Σ (" + fmt(r0, 1) + " − v(y)) ÷ 1,000 × births(y) = " + fmt(total, 0) + " over " + n + " years",
      as: t("المقارنة بمعدل 1990 ثابت، فالمجموع بيتأثر بنمو المواليد؛ لو المواليد زادت، نفس فرق المعدل بيدي عدداً أكبر.",
            "The comparison holds the 1990 rate fixed, so the total is affected by births growth: more births give a larger count for the same rate gap."),
      cn: t("بمقارنة كل سنة بمعدل 1990، مجموع الوفيات المتجنبة من " + y0 + " إلى " + y1 + " حوالي " + fmt(total / 1e6, 2) +
            " مليون طفل، بمتوسط " + fmt(total / n, 0) + " في السنة. الرقم تراكمي ومبني على معدل أساس ثابت، فهو مقياس مكسب لا تقدير لعدد أطفال بعينهم.",
            "Comparing each year with the 1990 rate, the deaths averted between " + y0 + " and " + y1 + " total about " + fmt(total / 1e6, 2) +
            " million children, averaging " + fmt(total / n, 0) + " a year. The figure is cumulative and rests on a fixed baseline rate, so it measures a gain rather than identifying individual children.")
    };
  }});

ana({ sec: "kids", inds: ["DM_BRTS", "DM_POP_TOT"],
  t: ["المواليد لكل 1000 من السكان: من 33.5 إلى 21", "Births per 1,000 people: from 33.5 to 21"],
  s: ["المعدل في أول وآخر سنة، والتغير الكلي.", "The rate in the first and last year, and the total change."],
  ex: { what: ["بيقسم المواليد على إجمالي السكان في أول وآخر سنة، ويضرب في 1000، ويقارن الرقمين.",
               "It divides births by the total population in the first and last year, multiplies by 1,000, and compares the two results."],
        ana: ["زي ما تقارن عدد المواليد في حي بعدد سكانه: الحي ممكن يكبر والمواليد تنزل نسبياً.",
              "Like comparing births in a neighbourhood with its population: the neighbourhood can grow while births fall proportionally."],
        why: ["لأن المعدل النسبي بيفصل بين زيادة العدد وبين تغير السلوك السكاني."] },
  run: function () {
    var b = obj("DM_BRTS", "EGY"), p = obj("DM_POP_TOT", "EGY");
    if (!b || !p) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var ys = Object.keys(b).map(Number).filter(function (y) { return p[y] !== undefined; }).sort(function (a, c) { return a - c; });
    var y0 = ys[0], y1 = ys[ys.length - 1];
    /* births are in thousands and population in millions, so births ÷ population
       already gives births per 1,000 people */
    var r0 = b[y0] / p[y0], r1 = b[y1] / p[y1];
    return {
      html: figs([[t(y0 + "", y0 + ""), chkf("A104.r0", r0, 1), t("لكل 1000", "per 1,000"), "DM_BRTS ÷ DM_POP_TOT"],
                  [t(y1 + "", y1 + ""), chkf("A104.r1", r1, 1), t("لكل 1000", "per 1,000"), "DM_BRTS ÷ DM_POP_TOT"],
                  [t("التغير", "Change"), chkf("A104.diff", r1 - r0, 1), t("لكل 1000", "per 1,000"), pct((r1 - r0) / r0 * 100, 1)],
                  [t("المواليد " + y1, "Births " + y1), fmt(b[y1], 1), t("ألف", "thousand"), "DM_BRTS · " + y1]]),
      f: "rate = births(thousand) ÷ population(million) = births per 1,000 people" +
         "\n" + y0 + ": " + fmt(b[y0], 1) + " ÷ " + fmt(p[y0], 1) + " = " + fmt(r0, 1) +
         "\n" + y1 + ": " + fmt(b[y1], 1) + " ÷ " + fmt(p[y1], 1) + " = " + fmt(r1, 1),
      as: t("المواليد بالآلاف والسكان بالملايين، فالقسمة المباشرة بتدي مواليد لكل 1000 من السكان؛ والمعدل ده معدل خام لا معياري بالعمر.",
            "Births are in thousands and population in millions, so dividing one by the other gives births per 1,000 people; this is a crude rate, not age-standardised."),
      cn: t("المواليد لكل 1000 من السكان نزلوا من " + fmt(r0, 1) + " في " + y0 + " إلى " + fmt(r1, 1) + " في " + y1 + " (" + pct((r1 - r0) / r0 * 100, 1) +
            "). عدد المواليد نفسه زاد، لكنه زاد أبطأ من السكان، فالمعدل النسبي نزل.",
            "Births per 1,000 people fell from " + fmt(r0, 1) + " in " + y0 + " to " + fmt(r1, 1) + " in " + y1 + " (" + pct((r1 - r0) / r0 * 100, 1) +
            "). The number of births itself rose, but slower than the population, so the relative rate fell.")
    };
  }});
