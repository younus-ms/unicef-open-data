/* ============================================================================
   Section 7 (continued) — analyses 56–59
   ========================================================================== */
ana({ sec: "forward", inds: [MMR],
  t: ["سنوات الوصول إلى نصف وفيات الأمهات", "Years to halve maternal mortality"],
  s: ["محسوب من المعدل التاريخي 2000–2019، قبل انقطاع 2020.", "Computed from the 2000–2019 rate, before the 2020 break."],
  ex: { what: ["بيحسب عدد السنين اللازمة لخفض وفيات الأمهات للنصف بمعدل النزول التاريخي قبل 2020.",
               "It computes the years needed to halve maternal mortality at the pre-2020 historical rate."],
        ana: ["زي ما تسأل: لو بتوفر 3% كل سنة، بعد كام سنة يبقى معاك نص اللي بدأت بيه؟ نفس الحساب بالعكس.",
              "Like asking: if you save 3% a year, after how many years do you have half of what you started with? The same arithmetic, reversed."],
        why: ["لأن الرقم بيحول نسبة سنوية صغيرة لتاريخ يفهمه أي حد، ويقارن السرعة بين المؤشرات."],
        },
  run: function () {
    var c = chg(MMR, "EGY", 2000, 2019);
    if (!c.ok || c.cagr === null || c.cagr >= 0) return { html: note(t("لا يوجد نزول في هذه الفترة.", "No decline in this period.")) };
    var n = Math.log(0.5) / Math.log(1 + c.cagr);
    var v23 = latest(MMR, "EGY");
    return {
      html: figs([[t("المعدل 2000–2019", "Rate 2000–2019"), fmt(c.cagr * 100, 2) + "%", "", t("في السنة", "per year")],
                  [t("سنوات للنصف", "Years to halve"), fmt(n, 1), t("سنة", "years"), t("من 2019", "from 2019")],
                  [t("نصف قيمة 2019", "Half of 2019"), fmt(c.b / 2, 1), t("لكل 100000", "per 100,000"), String(c.y1)],
                  [t("آخر رقم", "Latest"), fmt(v23 ? v23.v : null, 1), t("لكل 100000", "per 100,000"), v23 ? String(v23.y) : ""]]),
      f: "r = " + fmt(c.cagr, 5) + "\nyears = ln(0.5)/ln(1+r) = " + fmt(n, 2) + "\nhalf of " + fmt(c.b, 1) + " = " + fmt(c.b / 2, 1),
      as: t("المعدل محسوب من 2000 إلى 2019 فقط، لأن 2020–2021 فيها قفزة غير معتادة. لو حسبنا عليها كان الرقم اتغير جداً.",
            "The rate uses 2000–2019 only, because 2020–2021 carries an unusual jump. Including it would change the answer sharply."),
      cn: t("بمعدل النزول " + fmt(c.cagr * 100, 2) + "% في السنة، وفيات الأمهات تحتاج " + fmt(n, 1) + " سنة عشان تنزل من " +
            fmt(c.b, 1) + " إلى " + fmt(c.b / 2, 1) + " لكل 100000، يعني حوالي سنة " + Math.round(c.y1 + n) + ".",
            "At a decline of " + fmt(c.cagr * 100, 2) + "% a year, maternal mortality needs " + fmt(n, 1) + " years to fall from " +
            fmt(c.b, 1) + " to " + fmt(c.b / 2, 1) + " per 100,000, around " + Math.round(c.y1 + n) + ".")
    };
  }});

ana({ sec: "forward", inds: [U5],
  t: ["ثلاثة سيناريوهات لوفيات الأطفال في 2040", "Three scenarios for under-five mortality in 2040"],
  s: ["بدون تغير، بنصف المعدل التاريخي، وبالمعدل التاريخي كامل.", "No change, half the historical rate, and the full historical rate."],
  ex: { what: ["بيحسب ثلاثة مسارات لوفيات الأطفال لحد 2040: مفيش تحسن، تحسن بنصف السرعة التاريخية، وتحسن بالسرعة الكاملة.",
               "It computes three paths for under-five mortality to 2040: no improvement, half the historical speed, and the full historical speed."],
        ana: ["زي ما تحسب ميزانية البيت بثلاث افتراضات: الدخل زي ما هو، يزيد نص الزيادة، أو يزيد بالكامل. الأرقام بتوريك حجم الفرق.",
              "Like budgeting a household under three assumptions: income flat, half the expected rise, or the full rise. The numbers show the size of the difference."],
        why: ["لأن الفرق بين السيناريوهات بيقول كم طفل بيفرق قرار صغير في السرعة، وده اللي بيحرك السياسات."],
        },
  run: function () {
    var L = latest(U5, "EGY"), h = histRate(U5, "EGY");
    if (!L || !h) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var horizon = 2040, yrs = horizon - L.y;
    var flat = L.v, half = L.v * Math.pow(1 + h.r / 2, yrs), full = L.v * Math.pow(1 + h.r, yrs);
    return {
      html: figs([[t("بدون تحسن", "No improvement"), fmt(flat, 1), t("لكل 1000", "per 1,000"), "2040"],
                  [t("نصف المعدل", "Half the rate"), fmt(half, 1), t("لكل 1000", "per 1,000"), "2040"],
                  [t("المعدل كامل", "Full rate"), fmt(full, 1), t("لكل 1000", "per 1,000"), "2040"],
                  [t("فرق نصف/كامل", "Half vs full"), fmt(half - full, 1), t("لكل 1000", "per 1,000"), "2040"]]),
      f: "flat = " + fmt(L.v, 2) + "\nhalf = " + fmt(L.v, 2) + " × (1 + " + fmt(h.r / 2, 5) + ")^" + yrs + " = " + fmt(half, 1) +
         "\nfull = " + fmt(L.v, 2) + " × (1 + " + fmt(h.r, 5) + ")^" + yrs + " = " + fmt(full, 1),
      as: t("السيناريوهات حسابية بمعادلة واحدة، ومفيش فيها أي افتراض عن سياسات أو أزمات. الفرق بينها بيقيس أثر السرعة وحدها.",
            "The scenarios are arithmetic with one formula and assume nothing about policies or shocks. The difference measures the effect of speed alone."),
      cn: t("في 2040 وفيات الأطفال تبقى " + fmt(flat, 1) + " بدون تحسن، أو " + fmt(half, 1) + " بنصف المعدل، أو " + fmt(full, 1) +
            " بالمعدل الكامل. الفرق بين أضعف وأقوى سيناريو " + fmt(flat - full, 1) + " لكل 1000، وده حجم القرار.",
            "In 2040 under-five mortality would be " + fmt(flat, 1) + " with no improvement, " + fmt(half, 1) + " at half the rate, or " + fmt(full, 1) +
            " at the full rate. The spread between the weakest and strongest scenario is " + fmt(flat - full, 1) + " per 1,000, and that is the size of the decision.")
    };
  }});

ana({ sec: "forward", inds: [U5],
  t: ["سنين اللحاق بأفضل دولة", "Years to catch the best country"],
  s: ["بمعدل مصر التاريخي، كم سنة للوصول لرقم أقل دولة اليوم؟", "At Egypt's historical rate, how many years to reach today's lowest country?"],
  ex: { what: ["بيحسب عدد السنين اللي تحتاجها مصر للوصول لرقم أقل دولة في الست، لو استمر معدل نزولها التاريخي.",
               "It computes the years Egypt needs to reach the lowest country's figure if its historical decline continues."],
        ana: ["زي ما تقول: لو بتمشي بنفس السرعة، بعد كام سنة توصل لنقطة اللي سبقك؟",
              "Like asking: walking at the same speed, after how many years do you reach where the one ahead already stands?"],
        why: ["لأن الرقم بيحول الفجوة من «لكل 1000» لزمن، والزمن هو اللي بيهم في التخطيط."],
        },
  run: function () {
    var rows = rankAt(U5, 9999);
    var eg = null, low = rows[rows.length - 1];
    rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    var h = histRate(U5, "EGY");
    if (!eg || !h || h.r >= 0 || low.v <= 0) return { html: note(t("الحساب مش ممكن بالبيانات الحالية.", "The computation is not possible with this data.")) };
    var gap = eg.v - low.v;
    var n = gap <= 0 ? 0 : Math.log(low.v / eg.v) / Math.log(1 + h.r);
    return {
      html: figs([[t("مصر", "Egypt"), fmt(eg.v, 1), t("لكل 1000", "per 1,000"), String(eg.y)],
                  [t("أقل دولة", "Lowest country"), fmt(low.v, 1), t("لكل 1000", "per 1,000"), cname(low.cty) + " · " + low.y],
                  [t("الفجوة", "Gap"), fmt(gap, 1), t("لكل 1000", "per 1,000"), "—"],
                  [t("سنوات للحاق", "Years to catch up"), fmt(n, 1), t("سنة", "years"), t("بالمعدل التاريخي", "at the historical rate")]]),
      f: "years = ln(low / EGY) / ln(1 + r)\n= ln(" + fmt(low.v, 2) + " / " + fmt(eg.v, 2) + ") / ln(1 + " + fmt(h.r, 5) + ") = " + fmt(n, 2),
      as: t("بيفترض إن الدولة الأقل تفضل ثابتة، ومصر بتنزل بنفس المعدل. في الواقع الاتنين بيتحركوا، فده سيناريو مش تنبؤ.",
            "It assumes the lowest country stays flat and Egypt keeps its rate. In reality both move, so this is a scenario, not a forecast."),
      cn: t("لو استمرت مصر في النزول بنفس المعدل وفضلت " + cname(low.cty) + " عند رقمها، مصر تحتاج " + fmt(n, 1) +
            " سنة عشان توصل لرقمها الحالي. الفجوة " + fmt(gap, 1) + " لكل 1000 بتتحول لزمن طويل لأن المعدل السنوي صغير.",
            "If Egypt keeps its rate and " + cname(low.cty) + " stays at its figure, Egypt needs " + fmt(n, 1) +
            " years to reach that level. The gap of " + fmt(gap, 1) + " per 1,000 turns into a long time because the annual rate is small.")
    };
  }});

ana({ sec: "forward", inds: [U5, ST, DTP3, SAB],
  t: ["اللي البيانات دي مش بتقوله", "What this data does not say"],
  s: ["قائمة صريحة بالأسئلة اللي مالهاش إجابة من اللقطة.", "An explicit list of questions the snapshot cannot answer."],
  ex: { what: ["بيجمع الأسئلة اللي البيانات دي مش قادرة تجاوبها، ويشرح سبب كل واحدة.",
               "It collects the questions this data cannot answer and explains why for each."],
        ana: ["زي خريطة فيها مدن رئيسية ومفيش شوارع: تعرف المسافات الكبيرة، لكن مش تعرف توصل من بيت لبيت.",
              "Like a map with main cities but no streets: you know the big distances, not how to get from house to house."],
        why: ["لأن معرفة حدود البيانات جزء من استخدامها الصح، وأي تقرير من غير الحدود دي بيبقى مضلل."],
        },
  run: function () {
    var list = [
      t("<b>مفيش محافظات:</b> كل رقم على مستوى الدولة، فمش ممكن تعرف إذا كانت المشكلة مركزة في محافظة معينة.",
        "<b>No governorates:</b> every figure is national, so you cannot tell whether a problem is concentrated in one governorate."),
      t("<b>مفيش أسباب وفاة:</b> المستودع فيه معدلات، مش قائمة بأسباب الوفاة لكل طفل.",
        "<b>No causes of death:</b> the warehouse holds rates, not a cause list for each child death."),
      t("<b>مفيش جودة الخدمة:</b> التغطية بتقول الخدمة وصلت ولا لأ، مش إذا كانت كافية أو آمنة.",
        "<b>No service quality:</b> coverage says whether the service arrived, not whether it was adequate or safe."),
      t("<b>مفيش تكلفة:</b> مفيش بيانات عن تكلفة الخدمات ولا عن الإنفاق الأسري على الصحة في هذه اللقطة.",
        "<b>No costs:</b> there is no data on the cost of services or on household health spending in this snapshot."),
      t("<b>مسوح متباعدة:</b> مؤشرات الولادة والتغذية والحماية بتتقاس كل 3–7 سنين، فمفيش اتجاه سنوي موثوق.",
        "<b>Spaced surveys:</b> delivery, nutrition and protection indicators are measured every 3–7 years, so there is no reliable annual trend."),
      t("<b>تقديرات نماذج:</b> وفيات الأطفال والأمهات والتقزّم والأنيميا تقديرات، والفرق الصغير بين سنتين ممكن يكون ضجيج نموذج.",
        "<b>Model estimates:</b> child and maternal mortality, stunting and anaemia are estimates, and a small difference between two years can be model noise.")
    ];
    return {
      html: '<ul class="plain">' + list.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>",
      f: "questions not answerable from this snapshot: subnational, cause-specific, quality, cost, annual survey trends, model uncertainty",
      as: t("القائمة دي مش نقص في البرنامج، لكن حدود في المصدر نفسه. أي إجابة على الأسئلة دي محتاجة مصدر تاني.",
            "This list is not a gap in the app but a limit of the source itself. Answering these questions needs another source."),
      cn: t("البرنامج بيجاوب: كام؟ ومن أي سنة؟ وهل بيتحسن؟ ومين متأخر؟ ومش بيجاوب: فين؟ وليه؟ وبكام؟ وجودة الخدمة إيه؟ الإجابة على الأسئلة الأخيرة محتاجة بيانات محافظات وسجلات وفيات وتكلفة، ودي مش في المستودع.",
            "The app answers how many, from which year, whether it is improving, and who is behind. It cannot answer where, why, at what cost, or with what quality. Those need governorate data, death registers and cost data, which the warehouse does not hold.")
    };
  }});
