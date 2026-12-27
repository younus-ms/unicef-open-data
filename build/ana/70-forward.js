/* ============================================================================
   Section 7 — Children in the population, and forward (analyses 51–59, part 1)
   ========================================================================== */
sec("forward", "الأطفال في السكان، وإلى الأمام", "Children in the population, and forward");
var U18 = "DM_POP_U18", POP = "DM_POP_TOT", BRTS = "DM_BRTS", LE = "DM_LIFE_EXP";

ana({ sec: "forward", inds: [U18],
  t: ["عدد الأطفال تحت 18 في مصر", "The number of children under 18 in Egypt"],
  s: ["من 1990 لآخر سنة، والتغير بالمليون.", "From 1990 to the latest year, and the change in millions."],
  ex: { what: ["بيقرا عدد السكان تحت 18 سنة بالمليون، من 1990 لآخر سنة، ويحسب التغير.",
               "It reads the population under 18 in millions, from 1990 to the latest year, and computes the change."],
        ana: ["زي ما تعدّ كام طفل في الحي: الرقم ده هو حجم الشغل المطلوب في مدارس وحضانات وخدمات.",
              "Like counting how many children live in a neighbourhood: that number is the size of the work needed in schools and clinics."],
        why: ["عدد الأطفال بيحدد الطلب على المدارس والتحصين والخدمات لسنين جاية، وأي تغير فيه بيظهر بعد سنين في سوق العمل."],
        },
  run: function () {
    var c = chg(U18, "EGY", 1990, 9999);
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), fmt(c.a, 1), t("مليون", "million"), "DM_POP_U18 · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), fmt(c.b, 1), t("مليون", "million"), "DM_POP_U18 · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 1), t("مليون", "million"), pct(c.pct, 1)],
                  [t("في السنة", "Per year"), sgn(c.d / c.n, 2), t("مليون", "million"), t("متوسط", "average")]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + " million\nper year = " + fmt(c.d / c.n, 3) + " million",
      as: t("من التوقعات السكانية للأمم المتحدة (WPP 2024)، والقيمة الأصلية بالآلاف وحُوّلت لملايين. تقدير مش حصر.",
            "From the UN World Population Prospects 2024; the source value is in thousands and is converted to millions. An estimate, not a register."),
      cn: t("عدد من هم دون 18 سنة زاد من " + fmt(c.a, 1) + " مليون (" + c.y0 + ") إلى " + fmt(c.b, 1) + " مليون (" + c.y1 + ")، أي " +
            sgn(c.d, 1) + " مليون. الرقم ده هو حجم الطلب على المدارس والخدمات، وأي تقليص في الإنفاق بيقابله أعداد أكبر.",
            "The number of people under 18 rose from " + fmt(c.a, 1) + " million (" + c.y0 + ") to " + fmt(c.b, 1) + " million (" + c.y1 + "), or " +
            sgn(c.d, 1) + " million. That number is the size of demand on schools and services, and any spending cut meets a larger cohort.")
    };
  }});

ana({ sec: "forward", inds: [U18, POP],
  t: ["نصيب الأطفال من السكان", "Children's share of the population"],
  s: ["عدد الأطفال تحت 18 مقسوماً على إجمالي السكان، في أول وآخر سنة.", "The under-18 population divided by the total population, at the first and last year."],
  ex: { what: ["بيقسم عدد الأطفال على إجمالي السكان، ويقارن النسبة في أول وآخر سنة.",
               "It divides the number of children by the total population and compares the share at the first and last year."],
        ana: ["زي ما تقول: من كل 100 واحد في البلد، كام طفل؟ النسبة بتقول حجم العبء على الخدمات مقارنة بعدد الكبار اللي بيدفعوا.",
              "Like asking: of every 100 people in the country, how many are children? The share says the load on services relative to the adults paying for them."],
        why: ["النسبة هي اللي بتحدد إذا كان البلد في مرحلة «انفجار سكاني» ولا في مرحلة «نافذة ديموغرافية»."],
        },
  run: function () {
    var a1 = latest(U18, "EGY", 1990), p1 = latest(POP, "EGY", 1990);
    var a2 = latest(U18, "EGY"), p2 = latest(POP, "EGY");
    if (!a1 || !p1 || !a2 || !p2) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var s1 = a1.v / p1.v * 100, s2 = a2.v / p2.v * 100;
    return {
      html: figs([[t("النسبة في " + a1.y, "Share in " + a1.y), pct(s1, 1), "", fmt(a1.v, 1) + " / " + fmt(p1.v, 1)],
                  [t("النسبة في " + a2.y, "Share in " + a2.y), pct(s2, 1), "", fmt(a2.v, 1) + " / " + fmt(p2.v, 1)],
                  [t("التغير", "Change"), sgn(s2 - s1, 1), t("نقطة", "pp"), a2.y - a1.y + " " + t("سنة", "years")],
                  [t("عدد الأطفال " + a2.y, "Children " + a2.y), fmt(a2.v, 1), t("مليون", "million"), "DM_POP_U18"]]),
      f: "share = under-18 / total × 100\n" + fmt(a1.v, 1) + "/" + fmt(p1.v, 1) + " = " + fmt(s1, 1) + "%\n" + fmt(a2.v, 1) + "/" + fmt(p2.v, 1) + " = " + fmt(s2, 1) + "%",
      as: t("البسط والمقام من نفس التوقعات السكانية، فالنسبة متسقة داخلياً. القيم الأصلية بالآلاف وحُوّلت لملايين قبل القسمة.",
            "Numerator and denominator come from the same population projection, so the share is internally consistent. Both were converted from thousands to millions before dividing."),
      cn: t("نصيب الأطفال من السكان نزل من " + pct(s1, 1) + " في " + a1.y + " إلى " + pct(s2, 1) + " في " + a2.y + "، مع إن العدد نفسه زاد. ده معناه إن السكان كبارهم زادوا أسرع من الأطفال، والعبء النسبي على الخدمات بيقل شوية.",
            "Children's share of the population fell from " + pct(s1, 1) + " in " + a1.y + " to " + pct(s2, 1) + " in " + a2.y + ", even though the count itself rose. That means adults grew faster than children and the relative load on services is easing slightly.")
    };
  }});

ana({ sec: "forward", inds: [BRTS],
  t: ["المواليد سنوياً: الاتجاه", "Births per year: the trend"],
  s: ["من 1990 لآخر سنة، والتغير بالألف.", "From 1990 to the latest year, and the change in thousands."],
  ex: { what: ["بيقرا عدد المواليد الأحياء كل سنة بالألف، ويحسب التغير.",
               "It reads the number of live births each year in thousands and computes the change."],
        ana: ["زي ما تعدّ كام طفل اتولد في البلد السنة دي: الرقم ده هو حجم الطلب على التطعيم والرعاية من أول يوم.",
              "Like counting how many babies were born this year: that is the demand for vaccination and care from day one."],
        why: ["المواليد هو المقام في كل معدل «لكل 1000 مولود»، فمعرفته بتخليك تحول المعدلات لأعداد."],
        },
  run: function () {
    var c = chg(BRTS, "EGY", 1990, 9999);
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), fmt(c.a, 0), t("ألف", "thousand"), "DM_BRTS · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), fmt(c.b, 0), t("ألف", "thousand"), "DM_BRTS · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 0), t("ألف", "thousand"), pct(c.pct, 1)],
                  [t("في السنة", "Per year"), sgn(c.d / c.n, 1), t("ألف", "thousand"), t("متوسط", "average")]]),
      f: "change = " + fmt(c.b, 0) + " − " + fmt(c.a, 0) + " = " + sgn(c.d, 0) + " thousand births\nper year = " + fmt(c.d / c.n, 1) + " thousand",
      as: t("من توقعات الأمم المتحدة (WPP 2024) بالآلاف، ومش سجل مواليد رسمي.",
            "From the UN World Population Prospects 2024 in thousands, not an official birth register."),
      cn: t("المواليد زادوا من " + fmt(c.a, 0) + " ألف (" + c.y0 + ") إلى " + fmt(c.b, 0) + " ألف (" + c.y1 + "). الزيادة دي معناها إن أي تحسن في المعدل لازم يبقى أكبر عشان العدد الكلي للوفيات ينزل.",
            "Births rose from " + fmt(c.a, 0) + " thousand (" + c.y0 + ") to " + fmt(c.b, 0) + " thousand (" + c.y1 + "). That means any improvement in the rate has to be larger for the total number of deaths to fall.")
    };
  }});

ana({ sec: "forward", inds: [LE],
  t: ["متوسط العمر المتوقع: الاتجاه والترتيب", "Life expectancy: trend and rank"],
  s: ["من 1990 لآخر سنة، ومكان مصر بين الست.", "From 1990 to the latest year, and Egypt's place among the six."],
  ex: { what: ["بيقرا متوسط العمر المتوقع عند الميلاد، ويحسب التغير والترتيب بين الدول الست.",
               "It reads life expectancy at birth and computes the change and the rank among the six."],
        ana: ["زي ما تحسب متوسط عمر الناس في قرية لو مفيش حاجة اتغيرت: مش عمر حد بعينه، لكن متوسط البلد.",
              "Like computing the average lifespan in a village if nothing changed: not any one person's age, but the country's average."],
        why: ["المؤشر بيجمع كل الوفيات في رقم واحد، وبيبان فيه أثر الأزمات بسرعة."],
        },
  run: function () {
    var c = chg(LE, "EGY", 1990, 9999);
    var rows = rankAt(LE, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), fmt(c.a, 1), t("سنة", "years"), "DM_LIFE_EXP · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), fmt(c.b, 1), t("سنة", "years"), "DM_LIFE_EXP · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 1), t("سنة", "years"), c.n + " " + t("سنة", "years")],
                  [t("الترتيب", "Rank"), eg ? eg.rank + " / " + rows.length : "—", "", eg ? eg.y + "" : ""]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + " years",
      as: t("من توقعات الأمم المتحدة (WPP 2024) عبر مستودع يونيسف، ومتوسط افتراضي مش عمر متوقع لشخص معين.",
            "From the UN World Population Prospects 2024 carried by the UNICEF warehouse; a hypothetical average, not one person's expected age."),
      cn: t("متوسط العمر المتوقع في مصر زاد من " + fmt(c.a, 1) + " إلى " + fmt(c.b, 1) + " سنة، أي " + sgn(c.d, 1) +
            " سنة. " + (eg ? "الترتيب " + eg.rank + " من " + rows.length + "." : ""),
            "Life expectancy in Egypt rose from " + fmt(c.a, 1) + " to " + fmt(c.b, 1) + " years, or " + sgn(c.d, 1) +
            " years. " + (eg ? "Rank " + eg.rank + " of " + rows.length + "." : ""))
    };
  }});

ana({ sec: "forward", inds: [U5],
  t: ["إسقاط وفيات الأطفال إلى 2040", "Projecting under-five mortality to 2040"],
  s: ["آخر رقم مقاس + المعدل التاريخي = إسقاط بمعادلة ظاهرة.", "The latest measured value plus the historical rate gives a projection with a visible formula."],
  ex: { what: ["بياخد آخر رقم مقاس لوفيات الأطفال، ويطبّق عليه معدل النزول التاريخي لحد 2040.",
               "It takes the latest measured under-five mortality and applies the historical rate of decline to 2040."],
        ana: ["زي ما تمد خط بالقلم على ورق رسم: الامتداد منك، مش من الجهاز اللي رسم النقط.",
              "Like extending a line with a pencil on graph paper: the extension is yours, not the instrument's that drew the dots."],
        why: ["لأن السؤال «لو استمر نفس المعدل، هنكون فين؟» سؤال تخطيط مفيد، بشرط إنه يبقى معلم كإسقاط."],
        },
  run: function () {
    var L = latest(U5, "EGY"), h = histRate(U5, "EGY");
    if (!L || !h) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var horizon = 2040, yrs = horizon - L.y;
    var v = L.v * Math.pow(1 + h.r, yrs);
    return {
      html: figs([[t("آخر رقم مقاس", "Latest measured"), fmt(L.v, 1), t("لكل 1000", "per 1,000"), String(L.y)],
                  [t("المعدل التاريخي", "Historical rate"), fmt(h.r * 100, 2) + "%", "", t("في السنة", "per year")],
                  [t("إسقاط 2040", "Projection 2040"), fmt(v, 1), t("لكل 1000", "per 1,000"), t("محسوب", "computed")],
                  [t("الفرق عن الأساس", "Change from base"), sgn(v - L.v, 1), t("لكل 1000", "per 1,000"), yrs + " " + t("سنة", "years")]]),
      f: "value(2040) = value(" + L.y + ") × (1 + r)^(2040 − " + L.y + ")\n= " + fmt(L.v, 2) + " × (1 + " + fmt(h.r, 5) + ")^" + yrs + " = " + fmt(v, 1),
      as: t("المعدل ثابت 34 سنة، ومفيش أوبئة أو حروب أو تغير في طريقة التقدير. أي واحد من دول يحصل، الرقم يتغير. ده مش إسقاط من يونيسف.",
            "The rate stays constant for 34 years, with no epidemics, wars or change in estimation method. Any of those would change the number. This is not a UNICEF projection."),
      cn: t("لو استمر معدل النزول التاريخي " + fmt(h.r * 100, 2) + "% في السنة، وفيات الأطفال في مصر تبقى " + fmt(v, 1) +
            " لكل 1000 سنة 2040، مقابل " + fmt(L.v, 1) + " في " + L.y + ". الرقم حساب من المعادلة، ومش منشور من يونيسف.",
            "If the historical decline of " + fmt(h.r * 100, 2) + "% a year continues, under-five mortality in Egypt would be " + fmt(v, 1) +
            " per 1,000 in 2040 against " + fmt(L.v, 1) + " in " + L.y + ". The figure is arithmetic from the formula, not a UNICEF publication.")
    };
  }});
