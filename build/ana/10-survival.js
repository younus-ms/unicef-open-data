/* ============================================================================
   Section 1 — Survival: children and mothers (analyses 1–12)
   ========================================================================== */
sec("survival", "البقاء: الأطفال والأمهات", "Survival: children and mothers");
var U5 = "CME_MRY0T4", NEO = "CME_MRM0", SBR = "CME_SBR", MMR = "MNCH_MMR",
    SAB = "MNCH_SAB", ANC4 = "MNCH_ANC4", CSEC = "MNCH_CSEC";

ana({ sec: "survival", inds: [U5],
  t: ["وفيات الأطفال دون الخامسة في مصر: من 1990 إلى 2024", "Under-five mortality in Egypt: 1990 to 2024"],
  s: ["المستوى في الطرفين، والتغير الكلي، والمعدل السنوي.", "The level at both ends, the total change, and the annual rate."],
  ex: { what: ["بيقرا عدد وفيات الأطفال دون الخامسة لكل 1000 مولود حي في مصر من 1990 لآخر سنة، ويحسب الفرق والمعدل السنوي.",
               "It reads under-five deaths per 1,000 live births in Egypt from 1990 to the latest year, and computes the difference and the annual rate."],
        ana: ["زي ما تتابع وزن طفل على ميزان: الرقم في آخر زيارة مش المهم لوحده، المهم الفرق عن أول زيارة والسرعة.",
              "Like following a child's weight on a scale: the last reading alone is not the point; the difference from the first and the speed are."],
        why: ["لأن الانخفاض البطيء معناه أطفال بيموتوا كان ممكن إنقاذهم لو النزول كان أسرع.",
              "Because a slow decline means children died who could have been saved had the fall been faster."]
        },
  run: function () {
    var c = chg(U5, "EGY", 1990, 9999);
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), fmt(c.a, 1), t("لكل 1000", "per 1,000"), "CME_MRY0T4 · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), fmt(c.b, 1), t("لكل 1000", "per 1,000"), "CME_MRY0T4 · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 1), t("لكل 1000", "per 1,000"), c.n + " " + t("سنة", "years")],
                  [t("في السنة", "Per year"), sgn(c.d / c.n, 2), t("لكل 1000", "per 1,000"), t("متوسط", "average")]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + " per 1,000\nper year = " + fmt(c.d / c.n, 3) + "\nrelative = " + sgn(c.pct, 1) + "%",
      as: t("الرقم تقدير من فريق الأمم المتحدة المشترك (UN IGME) مبني على تسجيل الوفيات والمسوح، ومش عدّ مباشر لكل حالة.",
            "The figure is a UN IGME estimate built from vital registration and surveys, not a direct count of every case."),
      cn: t("وفيات الأطفال دون الخامسة في مصر نزلت من " + fmt(c.a, 1) + " لكل 1000 مولود حي في " + c.y0 + " إلى " + fmt(c.b, 1) +
            " في " + c.y1 + "، أي انخفاض " + fmt(Math.abs(c.d), 1) + " لكل 1000 (" + pct(Math.abs(c.pct), 1) + ") في " + c.n + " سنة، بمعدل " +
            fmt(Math.abs(c.d / c.n), 2) + " لكل 1000 كل سنة.",
            "Under-five mortality in Egypt fell from " + fmt(c.a, 1) + " per 1,000 live births in " + c.y0 + " to " + fmt(c.b, 1) +
            " in " + c.y1 + ", a fall of " + fmt(Math.abs(c.d), 1) + " per 1,000 (" + pct(Math.abs(c.pct), 1) + ") over " + c.n + " years, at " +
            fmt(Math.abs(c.d / c.n), 2) + " per 1,000 per year.")
    };
  }});

ana({ sec: "survival", inds: [U5],
  t: ["كم سنة تحتاج وفيات الأطفال عشان تنزل للنصف؟", "How many years does under-five mortality need to halve?"],
  s: ["محسوب من المعدل السنوي التاريخي نفسه، مش من هدف خارجي.", "Computed from the historical annual rate itself, not from an outside target."],
  ex: { what: ["بيحسب عدد السنين اللي تحتاجها وفيات الأطفال عشان تنزل للنص لو استمر نفس معدل النزول السنوي.",
               "It computes the years under-five mortality needs to halve if the same annual rate of decline continues."],
        ana: ["زي ما تسأل: لو بتوفر 5% من دخلك كل سنة، بعد كام سنة يبقى معاك ضعف اللي بدأت بيه؟ نفس الحساب.",
              "Like asking: if you save 5% of your income a year, after how many years will you have twice what you started with? Same arithmetic."],
        why: ["لأن «النص في كام سنة» بيحول النسبة البطيئة لتاريخ يفهمه أي حد، ويقارن السرعة بين الدول."],
        },
  run: function () {
    var c = chg(U5, "EGY", 1990, 9999);
    var n = halveYears(U5, "EGY", 1990);
    if (!c.ok || n === null) return { html: note(t("المؤشر مش نازل في هذه الفترة، فمفيش وقت للنصف.", "The indicator is not falling in this period, so there is no halving time.")) };
    return {
      html: figs([[t("المعدل السنوي", "Annual rate"), fmt(c.cagr * 100, 2) + "%", "", t("نزول", "decline")],
                  [t("سنوات للنصف", "Years to halve"), fmt(n, 1), t("سنة", "years"), t("بهذا المعدل", "at this rate")],
                  [t("النصف يقع في سنة", "Half is reached in"), String(Math.round(c.y1 + n)), "", t("لو استمر نفس المعدل", "if the rate holds")],
                  [t("القيمة الحالية", "Current value"), fmt(c.b, 1), t("لكل 1000", "per 1,000"), "CME_MRY0T4 · " + c.y1]]),
      f: "r = (v(" + c.y1 + ")/v(" + c.y0 + "))^(1/" + c.n + ") − 1 = " + fmt(c.cagr * 100, 3) + "%\nyears to halve = ln(0.5) / ln(1 + r) = " + fmt(n, 2),
      as: t("الحساب بيفترض إن نفس المعدل النسبي يفضل ثابت. في الواقع المعدل بيتغير مع تحسن الخدمات أو الأزمات، فده تقدير حسابي مش تنبؤ.",
            "The computation assumes the same relative rate stays constant. In reality the rate changes with services or crises, so this is arithmetic, not a forecast."),
      cn: t("بمعدل النزول التاريخي " + fmt(c.cagr * 100, 2) + "% في السنة، وفيات الأطفال في مصر تحتاج " + fmt(n, 1) + " سنة عشان تنزل للنص، يعني سنة " +
            Math.round(c.y1 + n) + " تقريباً. لو عايز أسرع من كده، لازم تدخل يقلل الوفيات بمعدل أكبر من المعدل اللي اشتغل في السنين اللي فاتت.",
            "At the historical decline of " + fmt(c.cagr * 100, 2) + "% a year, under-five mortality in Egypt needs " + fmt(n, 1) + " years to halve, around " +
            Math.round(c.y1 + n) + ". Anything faster needs an intervention that cuts deaths faster than the rate that operated in past years.")
    };
  }});

ana({ sec: "survival", inds: [U5],
  t: ["وفيات الأطفال: مكان مصر بين الست دول", "Under-five mortality: Egypt among the six"],
  s: ["الترتيب، والفرق عن الأقل والأعلى، وسنة كل رقم.", "Rank, gap to the lowest and the highest, and each number's year."],
  ex: { what: ["بيرتب الدول الست بوفيات الأطفال عند آخر سنة لكل دولة، ويحسب الفرق بين مصر وأقل دولة.",
               "It ranks the six countries by under-five mortality at each country's latest year, and computes the gap between Egypt and the lowest."],
        ana: ["زي ما تصطف ست مدارس بنسبة الرسوب فيها، وكل مدرسة بآخر سنة عندها.",
              "Like lining up six schools by their failure rate, each with its own latest year."],
        why: ["الفرق عن الأقل بيقول كم طفل إضافي بيموت في مصر مقابل دولة في نفس المنطقة وصلت لرقم أحسن."],
        },
  run: function () {
    var rows = rankAt(U5, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!eg) return { html: note(t("لا توجد بيانات لمصر.", "No data for Egypt.")) };
    var top = rows[0], low = rows[rows.length - 1];
    return {
      html: figs([[t("ترتيب مصر", "Egypt's rank"), eg.rank + " / " + rows.length, "", eg.y + ""],
                  [t("قيمة مصر", "Egypt's value"), fmt(eg.v, 1), t("لكل 1000", "per 1,000"), "CME_MRY0T4 · " + eg.y],
                  [t("الأقل", "Lowest"), fmt(low.v, 1), "", cname(low.cty) + " · " + low.y],
                  [t("الفرق عن الأقل", "Gap to lowest"), sgn(eg.v - low.v, 1), t("لكل 1000", "per 1,000"), "—"]]),
      f: "rank = sorted high→low (1 = highest mortality)\ngap = EGY − lowest",
      as: t("كل دولة بآخر سنة عندها، والسنوات مختلفة بين الدول، فالمقارنة بين تقديرات في سنوات مختلفة.",
            "Each country is at its own latest year and the years differ, so this compares estimates from different years."),
      cn: t("مصر في المرتبة " + eg.rank + " من " + rows.length + " بوفيات الأطفال " + fmt(eg.v, 1) + " لكل 1000 (" + eg.y + "). أقل دولة " +
            cname(low.cty) + " بـ" + fmt(low.v, 1) + " (" + low.y + ")، أي فرق " + fmt(eg.v - low.v, 1) + " لكل 1000؛ وأعلى دولة " +
            cname(top.cty) + " بـ" + fmt(top.v, 1) + " (" + top.y + ").",
            "Egypt ranks " + eg.rank + " of " + rows.length + " on under-five mortality at " + fmt(eg.v, 1) + " per 1,000 (" + eg.y + "). The lowest is " +
            cname(low.cty) + " at " + fmt(low.v, 1) + " (" + low.y + "), a gap of " + fmt(eg.v - low.v, 1) + " per 1,000; the highest is " +
            cname(top.cty) + " at " + fmt(top.v, 1) + " (" + top.y + ").")
    };
  }});

ana({ sec: "survival", inds: [NEO],
  t: ["وفيات حديثي الولادة: الاتجاه الكامل", "Neonatal mortality: the full trend"],
  s: ["من 1990 لآخر سنة، مع مقارنة سرعة النزول بوفيات الأطفال الأكبر.", "From 1990 to the latest year, comparing its speed with older-child mortality."],
  ex: { what: ["بيقرا وفيات أول 28 يوم من العمر لكل 1000 مولود حي، من 1990 لآخر سنة، ويحسب سرعة النزول.",
               "It reads deaths in the first 28 days per 1,000 live births from 1990 to the latest year and computes the speed of decline."],
        ana: ["زي ما تلاحظ إن أخطر أسبوع في حياة الطفل هو الأول: تحسن الرعاية في المستشفى بيظهر هنا قبل أي مكان تاني.",
              "Like noticing the first week is the most dangerous in a child's life: better hospital care shows here before anywhere else."],
        why: ["لو وفيات حديثي الولادة بتنزل أبطأ من وفيات الأطفال الأكبر، يبقى المكسب المستقبلي محتاج رعاية ولادة مش حملات تحصين."],
        },
  run: function () {
    var c = chg(NEO, "EGY", 1990, 9999);
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), fmt(c.a, 1), t("لكل 1000", "per 1,000"), "CME_MRM0 · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), fmt(c.b, 1), t("لكل 1000", "per 1,000"), "CME_MRM0 · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 1), t("لكل 1000", "per 1,000"), pct(c.pct, 1)],
                  [t("في السنة", "Per year"), sgn(c.d / c.n, 2), t("لكل 1000", "per 1,000"), t("متوسط", "average")]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + "\nper year = " + fmt(c.d / c.n, 3),
      as: t("تقدير UN IGME، وفيه نسبة من وفيات حديثي الولادة بتحصل في أول 24 ساعة، وهي مرتبطة بجودة الولادة نفسها.",
            "A UN IGME estimate; a share of neonatal deaths happen in the first 24 hours and depend on the quality of the delivery itself."),
      cn: t("وفيات حديثي الولادة نزلت من " + fmt(c.a, 1) + " (" + c.y0 + ") إلى " + fmt(c.b, 1) + " (" + c.y1 + ")، أي " +
            pct(Math.abs(c.pct), 1) + " نزول. الرقم لسه بيمثل حوالي " + fmt(c.b, 0) + " طفل من كل 1000 مولود حي بيموتوا في أول شهر.",
            "Neonatal mortality fell from " + fmt(c.a, 1) + " (" + c.y0 + ") to " + fmt(c.b, 1) + " (" + c.y1 + "), a fall of " +
            pct(Math.abs(c.pct), 1) + ". The figure still means about " + fmt(c.b, 0) + " of every 1,000 live births dying in the first month.")
    };
  }});

ana({ sec: "survival", inds: [NEO, U5],
  t: ["نصيب حديثي الولادة من وفيات الأطفال", "The newborn share of child deaths"],
  s: ["نسبة وفيات حديثي الولادة إلى وفيات الأطفال دون الخامسة، في أول وآخر سنة.", "Neonatal deaths as a share of under-five deaths, first and latest year."],
  ex: { what: ["بيقسم وفيات حديثي الولادة على وفيات الأطفال دون الخامسة، ويشوف النسبة بتكبر ولا بتصغر مع الوقت.",
               "It divides neonatal deaths by under-five deaths and sees whether the share grows or shrinks over time."],
        ana: ["زي ما تقول: من كل 10 أطفال بيموتوا قبل خمس سنين، كام واحد مات في أول شهر؟",
              "Like asking: of every 10 children who die before five, how many died in the first month?"],
        why: ["النسبة الكبيرة معناها إن المكسب القادم مش في التحصين والتغذية بس، لكن في غرفة الولادة وأول أسبوع."],
        },
  run: function () {
    var a1 = latest(NEO, "EGY", 1990), b1 = latest(U5, "EGY", 1990);
    var a2 = latest(NEO, "EGY"), b2 = latest(U5, "EGY");
    if (!a1 || !b1 || !a2 || !b2) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var s1 = a1.v / b1.v * 100, s2 = a2.v / b2.v * 100;
    return {
      html: figs([[t("النسبة في " + a1.y, "Share in " + a1.y), pct(s1, 1), "", fmt(a1.v, 1) + " ÷ " + fmt(b1.v, 1)],
                  [t("النسبة في " + a2.y, "Share in " + a2.y), pct(s2, 1), "", fmt(a2.v, 1) + " ÷ " + fmt(b2.v, 1)],
                  [t("التغير", "Change"), sgn(s2 - s1, 1), t("نقطة", "pp"), a2.y - a1.y + " " + t("سنة", "years")],
                  [t("حديثي الولادة", "Neonatal"), fmt(a2.v, 1), t("لكل 1000", "per 1,000"), "CME_MRM0 · " + a2.y]]),
      f: "share = neonatal rate / under-five rate × 100\n" + fmt(a1.v, 1) + "/" + fmt(b1.v, 1) + " = " + fmt(s1, 1) + "%\n" + fmt(a2.v, 1) + "/" + fmt(b2.v, 1) + " = " + fmt(s2, 1) + "%",
      as: t("النسبة محسوبة من مؤشرين لكل منهما تقديره المستقل، فالنسبة تقريبية ومش مستخرجة من سجل وفيات واحد.",
            "The share is computed from two separately estimated indicators, so it is approximate and not drawn from a single death register."),
      cn: t("من كل 100 طفل ماتوا قبل خمس سنين في مصر، " + fmt(s1, 1) + " كانوا في أول شهر سنة " + a1.y + "، و" + fmt(s2, 1) + " سنة " + a2.y +
            ". نصيب حديثي الولادة " + (s2 > s1 ? "زاد" : "قل") + " " + fmt(Math.abs(s2 - s1), 1) + " نقطة، يعني التحسن في السنوات الأكبر كان أسرع من التحسن في أول شهر.",
            "Of every 100 children who died before five in Egypt, " + fmt(s1, 1) + " died in the first month in " + a1.y + ", and " + fmt(s2, 1) + " in " + a2.y +
            ". The newborn share " + (s2 > s1 ? "rose" : "fell") + " by " + fmt(Math.abs(s2 - s1), 1) + " points, meaning gains among older children came faster than gains in the first month.")
    };
  }});
