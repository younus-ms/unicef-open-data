/* ============================================================================
   Section 10 — Egypt against the other five (analyses 75–82)
   ========================================================================== */
sec("six", "مصر بين الست دول", "Egypt among the six countries");

function sixLatest(code) {
  var rows = [];
  CTC.forEach(function (c) { var L = latest(code, c); if (L && L.v !== null) rows.push({ cty: c, y: L.y, v: L.v }); });
  return rows;
}

ana({ sec: "six", inds: [U5],
  t: ["وفيات الأطفال: مصر مقابل وسيط الست دول", "Under-five mortality: Egypt against the six-country median"],
  s: ["الوسيط مش المتوسط، والفرق عنه بالنقطة والنسبة.", "The median rather than the mean, and the gap in points and in percent."],
  ex: { what: ["بيحسب وسيط وفيات الأطفال بين الست دول في آخر سنة لكل دولة، ويقارنه برقم مصر.",
               "It computes the median under-five mortality across the six countries at each country's latest year, and compares it with Egypt's figure."],
        ana: ["زي ما تقارن درجتك بوسيط الفصل مش بمتوسطه، لأن واحد جايب صفر بيشد المتوسط لتحت.",
              "Like comparing your mark with the class median rather than the mean, because one zero drags the mean down."],
        why: ["لأن الوسيط بيقول مكان مصر الحقيقي بين جيرانها، والفرق عنه بيقول كام طفل إضافي بيموت."] },
  run: function () {
    var rows = sixLatest(U5);
    var vals = rows.map(function (r) { return r.v; }).sort(function (a, b) { return a - b; });
    var med = median(vals), eg = null;
    rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!eg) return { html: note(t("لا توجد بيانات لمصر.", "No data for Egypt.")) };
    return {
      html: figs([[t("مصر", "Egypt"), fmt(eg.v, 1), t("لكل 1000", "per 1,000"), "CME_MRY0T4 · " + eg.y],
                  [t("وسيط الست", "Six-country median"), chkf("A75.med", med, 1), t("لكل 1000", "per 1,000"), t("من " + rows.length + " دولة", "of " + rows.length + " countries")],
                  [t("الفرق عن الوسيط", "Gap to the median"), chkf("A75.gap", eg.v - med, 1), t("لكل 1000", "per 1,000"), pct((eg.v - med) / med * 100, 1)],
                  [t("مصر أعلى من الوسيط بـ", "Egypt above the median by"), chkf("A75.rel", (eg.v / med - 1) * 100, 1), "%", t("نسبة", "relative")]]),
      f: "median = middle of {" + vals.map(function (v) { return fmt(v, 1); }).join(", ") + "} = " + fmt(med, 1) +
         "\ngap = " + fmt(eg.v, 1) + " − " + fmt(med, 1) + " = " + sgn(eg.v - med, 1) +
         "\nrelative = " + fmt(eg.v, 1) + " ÷ " + fmt(med, 1) + " − 1 = " + fmt((eg.v / med - 1) * 100, 1) + "%",
      as: t("الوسيط محسوب على ست دول فقط، فهو رقم وصفي مش معيار إقليمي، وكل دولة بآخر سنة عندها.",
            "The median is over six countries only, so it describes this group rather than the region, and each country sits at its own latest year."),
      cn: t("وفيات الأطفال في مصر " + fmt(eg.v, 1) + " لكل 1000، ووسيط الست " + fmt(med, 1) + "، يعني مصر أعلى من الوسيط بـ" + fmt(eg.v - med, 1) +
            " لكل 1000 (" + pct((eg.v / med - 1) * 100, 1) + "). مش أسوأ رقم في المجموعة، لكنها فوق النص.",
            "Under-five mortality in Egypt is " + fmt(eg.v, 1) + " per 1,000 and the six-country median is " + fmt(med, 1) + ", so Egypt sits " + fmt(eg.v - med, 1) +
            " per 1,000 above the median (" + pct((eg.v / med - 1) * 100, 1) + "). It is not the worst figure in the group, but it is above the middle.")
    };
  }});

ana({ sec: "six", inds: [U5],
  t: ["أعلى وفيات الأطفال في الست أعلى من أقلها بكام مرة؟", "How many times higher is the worst child mortality than the best?"],
  s: ["نسبة الأعلى للأقل، والفرق المطلق.", "The best-to-worst ratio, and the absolute gap."],
  ex: { what: ["بيقسم أعلى وفيات أطفال بين الست على أقلهم، ويحسب الفرق المطلق بينهم.",
               "It divides the highest under-five mortality among the six by the lowest, and computes the absolute gap."],
        ana: ["زي ما تقول إن أسوأ فصل ضعف أحسن فصل: النسبة بتوصف حجم التفاوت في جملة واحدة.",
              "Like saying the worst class is twice the best class: the ratio describes the size of the spread in one sentence."],
        why: ["لأن النسبة بتحدد قد إيه نفس المنطقة فيها نتائج مختلفة جداً بنفس الموارد والتحديات."] },
  run: function () {
    var rows = rankAt(U5, 9999);
    if (rows.length < 2) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var hi = rows[0], lo = rows[rows.length - 1], r = hi.v / lo.v;
    return {
      html: figs([[t("الأعلى", "Highest"), fmt(hi.v, 1), t("لكل 1000", "per 1,000"), cname(hi.cty) + " · " + hi.y],
                  [t("الأقل", "Lowest"), fmt(lo.v, 1), t("لكل 1000", "per 1,000"), cname(lo.cty) + " · " + lo.y],
                  [t("النسبة", "Ratio"), chkf("A76.ratio", r, 2) + "×", "", t("الأعلى ÷ الأقل", "highest ÷ lowest")],
                  [t("الفرق المطلق", "Absolute gap"), chkf("A76.gap", hi.v - lo.v, 1), t("لكل 1000", "per 1,000"), t("بين الطرفين", "between the two ends")]]),
      f: "ratio = " + fmt(hi.v, 1) + " ÷ " + fmt(lo.v, 1) + " = " + fmt(r, 2) + "×" +
         "\ngap = " + fmt(hi.v, 1) + " − " + fmt(lo.v, 1) + " = " + fmt(hi.v - lo.v, 1) + " per 1,000",
      as: t("الدول في سنوات مختلفة، والفروق بينها بتعكس الدخل والخدمات والتقديرات نفسها، مش سبب واحد.",
            "The countries sit in different years, and the differences reflect income, services and the estimates themselves, not a single cause."),
      cn: t("أعلى وفيات أطفال في الست " + cname(hi.cty) + " بـ" + fmt(hi.v, 1) + " لكل 1000 (" + hi.y + ")، وأقلها " + cname(lo.cty) + " بـ" + fmt(lo.v, 1) +
            " (" + lo.y + ")، أي " + fmt(r, 2) + " ضعف، بفرق " + fmt(hi.v - lo.v, 1) + " لكل 1000. نفس المجموعة الإقليمية فيها نتائج تختلف بالضعف تقريباً.",
            "The highest under-five mortality among the six is " + cname(hi.cty) + " at " + fmt(hi.v, 1) + " per 1,000 (" + hi.y + ") and the lowest is " + cname(lo.cty) + " at " + fmt(lo.v, 1) +
            " (" + lo.y + "), a " + fmt(r, 2) + "-fold difference and a gap of " + fmt(hi.v - lo.v, 1) + " per 1,000. The same regional group contains results that differ almost twofold.")
    };
  }});

ana({ sec: "six", inds: ["DM_BRTS"],
  t: ["نصيب مصر من مواليد الست: 40%", "Egypt's share of the six countries' births: 40%"],
  s: ["حصة مصر من المواليد، ومجموع الست.", "Egypt's share of births, and the six-country total."],
  ex: { what: ["بيجمع مواليد الست في آخر سنة لكل دولة، ويحسب نصيب مصر منهم.",
               "It sums the six countries' births at each country's latest year, and computes Egypt's share."],
        ana: ["زي ما تحسب نصيب محافظة من سكان الجمهورية: الرقم بيقول فين يتركز الحمل الحقيقي على الخدمات.",
              "Like computing one governorate's share of the national population: the number shows where the real service load sits."],
        why: ["لأن نصيب المواليد هو اللي بيحدد وزن مصر في أي حساب إقليمي للوفيات والأطفال."] },
  run: function () {
    var rows = sixLatest("DM_BRTS"), sum = 0, eg = null;
    rows.forEach(function (r) { sum += r.v; if (r.cty === "EGY") eg = r; });
    if (!eg) return { html: note(t("لا توجد بيانات لمصر.", "No data for Egypt.")) };
    var share = eg.v / sum * 100;
    return {
      html: figs([[t("مواليد مصر " + eg.y, "Egypt's births " + eg.y), fmt(eg.v, 1), t("ألف مولود", "thousand births"), "DM_BRTS · " + eg.y],
                  [t("مجموع الست", "Six-country total"), chkf("A77.sum", sum, 1), t("ألف مولود", "thousand births"), t("آخر سنة لكل دولة", "each country's latest year")],
                  [t("نصيب مصر", "Egypt's share"), chkf("A77.share", share, 1), "%", t("من مواليد الست", "of the six countries' births")],
                  [t("نصيب الخمس الباقية", "The other five"), fmt(100 - share, 1), "%", t("الباقي", "the remainder")]]),
      f: "total = " + rows.map(function (r) { return fmt(r.v, 1); }).join(" + ") + " = " + fmt(sum, 1) +
         "\nshare = " + fmt(eg.v, 1) + " ÷ " + fmt(sum, 1) + " × 100 = " + fmt(share, 1) + "%",
      as: t("السنوات مختلفة بين الدول، والجمع بيفترض إن الفرق بين سنة وأخرى مش كبير بما يغير النصيب.",
            "The years differ between countries, and the sum assumes the year differences are not large enough to change the share."),
      cn: t("مواليد مصر " + fmt(eg.v, 1) + " ألف من إجمالي " + fmt(sum, 1) + " ألف في الست، أي " + fmt(share, 1) +
            "%. نصيب مصر من المواليد أكبر من نصيب أي دولة أخرى بفارق كبير، وده معناها إن أي متوسط إقليمي غير مرجح بالسكان بيتأثر بمصر.",
            "Egypt's " + fmt(eg.v, 1) + " thousand births out of " + fmt(sum, 1) + " thousand across the six is " + fmt(share, 1) +
            "%. Egypt's share of births is larger than any other country's by a wide margin, which means any unweighted regional average is heavily influenced by Egypt.")
    };
  }});

ana({ sec: "six", inds: ["DM_POP_U18"],
  t: ["نصيب مصر من أطفال الست تحت 18", "Egypt's share of the six countries' under-18 population"],
  s: ["مقارنة نصيب الأطفال بنصيب المواليد.", "A comparison of the children's share with the births share."],
  ex: { what: ["بيجمع أعداد الأطفال تحت 18 في الست، ويحسب نصيب مصر، ويقارنه بنصيبها من المواليد.",
               "It sums the under-18 counts across the six, computes Egypt's share, and compares it with its share of births."],
        ana: ["زي ما تقارن نصيبك من الطلبة بنصيبك من المواليد في نفس المدرسة: الاتنين بيرسموا الحمل على الخدمات.",
              "Like comparing your share of students with your share of new arrivals in the same school: both map the load on services."],
        why: ["لأن نصيب الأطفال هو الحمل الحالي على المدارس والصحة، ونصيب المواليد هو الحمل القادم."] },
  run: function () {
    var rows = sixLatest("DM_POP_U18"), sum = 0, eg = null;
    rows.forEach(function (r) { sum += r.v; if (r.cty === "EGY") eg = r; });
    if (!eg) return { html: note(t("لا توجد بيانات لمصر.", "No data for Egypt.")) };
    var share = eg.v / sum * 100;
    return {
      html: figs([[t("أطفال مصر " + eg.y, "Egypt's children " + eg.y), fmt(eg.v, 1), t("مليون", "million"), "DM_POP_U18 · " + eg.y],
                  [t("أطفال الست", "Six-country children"), chkf("A78.sum", sum, 1), t("مليون", "million"), t("آخر سنة لكل دولة", "each country's latest year")],
                  [t("نصيب مصر", "Egypt's share"), chkf("A78.share", share, 1), "%", t("من أطفال الست", "of the six countries' children")],
                  [t("لكل طفل من الخمس", "Per child in the other five"), fmt((sum - eg.v) / eg.v, 2), t("طفل", "children"), t("لكل طفل مصري", "per Egyptian child")]]),
      f: "total = " + fmt(sum, 1) + " million" +
         "\nshare = " + fmt(eg.v, 1) + " ÷ " + fmt(sum, 1) + " × 100 = " + fmt(share, 1) + "%" +
         "\nratio = (" + fmt(sum, 1) + " − " + fmt(eg.v, 1) + ") ÷ " + fmt(eg.v, 1) + " = " + fmt((sum - eg.v) / eg.v, 2),
      as: t("الأرقام تقديرات سكانية، والتجميع على دول بسنوات مختلفة يعطي صورة تقريبية لا تعداداً.",
            "The figures are population estimates, and summing countries at different years gives an approximate picture, not a census."),
      cn: t("أطفال مصر تحت 18 حوالي " + fmt(eg.v, 1) + " مليون من " + fmt(sum, 1) + " مليون في الست، أي " + fmt(share, 1) +
            "%. مقابل كل طفل مصري فيه " + fmt((sum - eg.v) / eg.v, 2) + " طفل في الخمس الباقية، فمصر لوحدها تقريباً قد الخمسة مجتمعين في عدد الأطفال.",
            "Egypt's under-18 population is about " + fmt(eg.v, 1) + " million out of " + fmt(sum, 1) + " million across the six, or " + fmt(share, 1) +
            "%. For every Egyptian child there are " + fmt((sum - eg.v) / eg.v, 2) + " children in the other five, so Egypt alone holds nearly as many children as the other five combined.")
    };
  }});

ana({ sec: "six", inds: [CSEC],
  t: ["القيصرية: مصر أعلى من كل الخمس، وبفارق كبير", "Caesareans: Egypt is above all five, by a wide margin"],
  s: ["الترتيب، والفرق عن التالي، والنسبة له.", "The rank, the gap to the next country, and the ratio to it."],
  ex: { what: ["بيرتب الدول الست بنسبة القيصرية عند آخر سنة لكل دولة، ويقارن مصر بالتالي في الترتيب.",
               "It ranks the six by caesarean share at each country's latest year, and compares Egypt with the next country down."],
        ana: ["زي ما تلاحظ إن واحد في الفصل جايب درجة أعلى من التاني بفارق مادة كاملة، مش بدرجة.",
              "Like noticing one student scored a whole subject above the next, not one mark."],
        why: ["لأن الفارق الكبير مش اختلاف تفضيل بسيط، هو ممارسة طبية مختلفة تحتاج تفسير."] },
  run: function () {
    var rows = rankAt(CSEC, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!eg || rows.length < 2) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var next = rows[eg.rank] || null;
    return {
      html: figs([[t("ترتيب مصر", "Egypt's rank"), eg.rank + " / " + rows.length, "", "MNCH_CSEC · " + eg.y],
                  [t("مصر", "Egypt"), fmt(eg.v, 1), "%", eg.y + ""],
                  [t("التالي في الترتيب", "Next highest"), next ? fmt(next.v, 1) + "%" : "—", "", next ? cname(next.cty) + " · " + next.y : "—"],
                  [t("الفرق عن التالي", "Gap to next"), next ? chkf("A79.gap", eg.v - next.v, 1) : "—", next ? t("نقطة مئوية", "percentage points") : "", next ? fmt(eg.v / next.v, 2) + "×" : "—"]]),
      f: "rank = 1 of " + rows.length + " at " + fmt(eg.v, 1) + "%" +
         (next ? "\ngap = " + fmt(eg.v, 1) + " − " + fmt(next.v, 1) + " = " + fmt(eg.v - next.v, 1) + " pp" +
                 "\nratio = " + fmt(eg.v, 1) + " ÷ " + fmt(next.v, 1) + " = " + fmt(eg.v / next.v, 2) + "×" : ""),
      as: t("سنوات المسوح مختلفة بين الدول (من 2016 إلى 2023)، والقيصرية بتُقاس من المسوح لا من سجلات المستشفيات.",
            "Survey years differ between countries (2016 to 2023), and caesarean share is measured from surveys, not hospital records."),
      cn: t("مصر الأولى في الست بنسبة قيصرية " + fmt(eg.v, 1) + "% (" + eg.y + ")" + (next ? "، والتالية " + cname(next.cty) + " بـ" + fmt(next.v, 1) + "% (" + next.y +
            ")، أي فرق " + fmt(eg.v - next.v, 1) + " نقطة والنسبة " + fmt(eg.v / next.v, 2) + " ضعف" : "") +
            ". الفارق ده مش تفضيل فردي، هو نمط ممارسة على مستوى البلد.",
            "Egypt ranks first of the six with a caesarean share of " + fmt(eg.v, 1) + "% (" + eg.y + ")" + (next ? ", and the next is " + cname(next.cty) + " at " + fmt(next.v, 1) + "% (" + next.y +
            "), a gap of " + fmt(eg.v - next.v, 1) + " points and " + fmt(eg.v / next.v, 2) + " times the level" : "") +
            ". A gap that size is a national practice pattern, not individual preference.")
    };
  }});

ana({ sec: "six", inds: [ST],
  t: ["التقزّم: تغيّر مصر مقابل تغيّر الخمس", "Stunting: Egypt's change against the other five"],
  s: ["نسبة التغير من 2000 لآخر سنة في كل دولة، وموقع مصر من الوسيط.", "The 2000-to-latest change in each country, and Egypt's position against the median."],
  ex: { what: ["بيحسب نسبة تغير التقزّم من 2000 لآخر سنة في كل دولة من الست، ويقارن تغير مصر بوسيط تغير الخمس.",
               "It computes each of the six countries' stunting change from 2000 to the latest year, and compares Egypt's change with the median change of the other five."],
        ana: ["زي ما تقارن نزول وزنك بنزول وزن مجموعة في نفس البرنامج: النسبة بتخلي المقارنة عادلة مهما كانت نقطة البداية.",
              "Like comparing your weight loss with a group in the same programme: percentages keep the comparison fair whatever the starting point."],
        why: ["لأن المقارنة بالنسبة بتفصل بين دولة بدأت عالية ودولة بدأت منخفضة، والمكسب الحقيقي هو في النسبة."] },
  run: function () {
    var rows = [];
    CTC.forEach(function (c) {
      var ch = chg(ST, c, 2000, 9999);
      if (ch.ok) rows.push({ cty: c, pct: (ch.b - ch.a) / Math.abs(ch.a) * 100, a: ch.a, b: ch.b, y1: ch.y1 });
    });
    var eg = null, others = [];
    rows.forEach(function (r) { if (r.cty === "EGY") eg = r; else others.push(r.pct); });
    if (!eg || !others.length) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var med = median(others);
    return {
      html: figs([[t("مصر: من " + fmt(eg.a, 1) + "%", "Egypt: from " + fmt(eg.a, 1) + "%"), "→ " + fmt(eg.b, 1) + "%", "", "NT_ANT_HAZ_NE2_MOD · " + eg.y1],
                  [t("تغيّر مصر", "Egypt's change"), chkf("A80.eg", eg.pct, 1), "%", t("من 2000", "since 2000")],
                  [t("وسيط تغيّر الخمس", "Median change, other five"), chkf("A80.med", med, 1), "%", t("الخمس دول", "the five others")],
                  [t("الفرق عن الوسيط", "Gap to the median"), chkf("A80.diff", eg.pct - med, 1), t("نقطة مئوية", "percentage points"), t("أفضل لو سالب", "negative is better")]]),
      f: "Egypt = (" + fmt(eg.b, 1) + " − " + fmt(eg.a, 1) + ") ÷ " + fmt(eg.a, 1) + " × 100 = " + fmt(eg.pct, 1) + "%" +
         "\nothers = {" + others.map(function (v) { return fmt(v, 1); }).join(", ") + "} → median " + fmt(med, 1) + "%",
      as: t("النسبة بتُحسب من أول سنة متاحة بعد 2000 في كل دولة، والسنوات النهائية مختلفة، والتقزّم نفسه سلسلة نموذجية في بعض الدول.",
            "The change is measured from each country's first year after 2000, the end years differ, and stunting is a modelled series in some countries."),
      cn: t("التقزّم في مصر نزل " + fmt(Math.abs(eg.pct), 1) + "% من 2000، ووسيط تغيّر الخمس " + fmt(Math.abs(med), 1) + "%. الفرق " + fmt(eg.pct - med, 1) +
            " نقطة مئوية في صالح مصر. يعني مصر مش بس نزلت، هي نزلت أسرع من نص مجموعة المقارنة.",
            "Stunting in Egypt fell " + fmt(Math.abs(eg.pct), 1) + "% since 2000, and the median change of the other five is " + fmt(Math.abs(med), 1) + "%. The difference is " + fmt(eg.pct - med, 1) +
            " percentage points in Egypt's favour. Egypt did not only fall; it fell faster than half of the comparison group.")
    };
  }});

ana({ sec: "six", inds: [MMR],
  t: ["وفيات الأمهات: مصر 2.3 ضعف الأقل و14% من الأعلى", "Maternal mortality: Egypt is 2.3 times the best and 14% of the worst"],
  s: ["النسبة للأقل وللأعلى، وموقع مصر بينهما.", "The ratio to the best and the worst, and where Egypt sits between them."],
  ex: { what: ["بيحسب نسبة وفيات الأمهات في مصر إلى أقل دولة وأعلى دولة في الست.",
               "It computes Egypt's maternal mortality ratio to the lowest and highest country among the six."],
        ana: ["زي ما تحدد مكانك في طابور بمسافتين: واحدة لللي قدامك وواحدة لللي وراك.",
              "Like fixing your place in a queue with two distances: one to the person ahead and one to the person behind."],
        why: ["لأن النسبة للطرفين بتقول إن الفجوة الحقيقية مش في مكان واحد، وإن فيه دول في نفس المنطقة بعيدة جداً عن بعضها."] },
  run: function () {
    var rows = rankAt(MMR, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!eg || rows.length < 2) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var hi = rows[0], lo = rows[rows.length - 1];
    return {
      html: figs([[t("مصر", "Egypt"), fmt(eg.v, 1), t("لكل 100 ألف", "per 100,000"), "MNCH_MMR · " + eg.y],
                  [t("الأقل", "Lowest"), fmt(lo.v, 1), t("لكل 100 ألف", "per 100,000"), cname(lo.cty) + " · " + lo.y],
                  [t("مصر ÷ الأقل", "Egypt ÷ lowest"), chkf("A81.vsLow", eg.v / lo.v, 2) + "×", "", t("النسبة", "ratio")],
                  [t("مصر ÷ الأعلى", "Egypt ÷ highest"), chkf("A81.vsHigh", eg.v / hi.v * 100, 1), "%", cname(hi.cty) + " · " + hi.y]]),
      f: "vs lowest = " + fmt(eg.v, 1) + " ÷ " + fmt(lo.v, 1) + " = " + fmt(eg.v / lo.v, 2) + "×" +
         "\nvs highest = " + fmt(eg.v, 1) + " ÷ " + fmt(hi.v, 1) + " × 100 = " + fmt(eg.v / hi.v * 100, 1) + "%",
      as: t("تقديرات MMEIG للنسبة، والسنوات متقاربة (2023) لكن جودة التسجيل تختلف بين الدول.",
            "The ratios are MMEIG estimates; the years are close (2023) but registration quality differs between countries."),
      cn: t("وفيات الأمهات في مصر " + fmt(eg.v, 1) + " لكل 100 ألف، أي " + fmt(eg.v / lo.v, 2) + " ضعف أقل دولة (" + cname(lo.cty) + " " + fmt(lo.v, 1) +
            ") و" + fmt(eg.v / hi.v * 100, 1) + "% من أعلى دولة (" + cname(hi.cty) + " " + fmt(hi.v, 1) + "). مصر في النص الأدنى من المجموعة، لكن الفجوة عن الأفضل لسه مضاعفة.",
            "Maternal mortality in Egypt is " + fmt(eg.v, 1) + " per 100,000, which is " + fmt(eg.v / lo.v, 2) + " times the lowest country (" + cname(lo.cty) + " at " + fmt(lo.v, 1) +
            ") and " + fmt(eg.v / hi.v * 100, 1) + "% of the highest (" + cname(hi.cty) + " at " + fmt(hi.v, 1) + "). Egypt sits in the lower half of the group, but the gap to the best is still a multiple.")
    };
  }});

ana({ sec: "six", inds: [WALB, U5],
  t: ["المياه ووفيات الأطفال بين الست: ارتباط سلبي قوي", "Water and child mortality across the six: a strong negative association"],
  s: ["معامل ارتباط بيرسون على ست نقاط، وحدوده.", "A Pearson coefficient on six points, and its limits."],
  ex: { what: ["بيحسب معامل ارتباط بين تغطية المياه الأساسية ووفيات الأطفال دون الخامسة في الست، عند آخر سنة لكل دولة.",
               "It computes the correlation between basic water coverage and under-five mortality across the six, at each country's latest year."],
        ana: ["زي ما تلاحظ إن الفصول اللي فيها مياه شرب أحسن فيها غياب أقل: العلاقة واضحة، لكن مش دليل إن المياه هي السبب.",
              "Like noticing classes with better drinking water have fewer absences: the pattern is clear, but it is not proof that water is the cause."],
        why: ["لأن ست نقاط كافية لتوليد فرضية، ومش كافية لإثبات سبب؛ الفرق مهم قبل أي قرار."] },
  run: function () {
    var pairs = [];
    CTC.forEach(function (c) {
      var w = latest(WALB, c), u = latest(U5, c);
      if (w && u) pairs.push([w.v, u.v]);
    });
    var r = pearson(pairs);
    if (r === null) return { html: note(t("لا توجد نقاط كافية.", "Not enough points.")) };
    return {
      html: figs([[t("عدد الدول", "Countries"), String(pairs.length), "", t("نقاط الارتباط", "data points")],
                  [t("معامل الارتباط", "Correlation"), chkf("A82.r", r, 2), "", t("بيرسون", "Pearson")],
                  [t("نسبة التباين المفسَّر", "Variance explained"), chkf("A82.r2", r * r * 100, 1), "%", t("مربع المعامل", "squared coefficient")],
                  [t("الدلالة", "Significance"), t("لا تُحسب", "not computed"), "", t("عينة صغيرة", "small sample")]]),
      f: "r = Σ(x−x̄)(y−ȳ) ÷ √(Σ(x−x̄)² · Σ(y−ȳ)²) = " + fmt(r, 3) +
         "\nr² = " + fmt(r * r, 3),
      as: t("ست نقاط فقط، والارتباط يتأثر بأي نقطة شاذة، وده ارتباط بين مستويات لا بين تغيّرات، ولا يجوز قراءته كسبب.",
            "Only six points, the coefficient is sensitive to any outlier, it links levels rather than changes, and it cannot be read as a cause."),
      cn: t("الارتباط بين تغطية المياه ووفيات الأطفال " + fmt(r, 2) + " على " + pairs.length + " دول، أي أن الدول اللي مياهها أعلى وفيات أطفالها أقل في المتوسط. مربع المعامل " +
            fmt(r * r * 100, 1) + "% يعني إن العلاقة الخطية بتفسر جزءاً من التباين فقط، والباقي لعوامل تانية. ده ارتباط مش سببية.",
            "The correlation between water coverage and under-five mortality is " + fmt(r, 2) + " across " + pairs.length + " countries: countries with higher water coverage tend to have lower child mortality. The squared coefficient of " +
            fmt(r * r * 100, 1) + "% means the linear relation explains only part of the variation; the rest belongs to other factors. This is an association, not causation.")
    };
  }});
