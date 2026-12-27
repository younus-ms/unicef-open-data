/* ============================================================================
   Section 3 (continued) — analyses 26–30
   ========================================================================== */
ana({ sec: "nutrition", inds: [EBF],
  t: ["الرضاعة الطبيعية الحصرية: المستوى والتغير", "Exclusive breastfeeding: level and change"],
  s: ["من أول مسح لآخر مسح، والفجوة عن التغطية الكاملة.", "From the first survey to the last, and the gap to full coverage."],
  ex: { what: ["بيقرا نسبة الرضّع من عمر 0 لـ5 أشهر اللي بيتغذوا على لبن الأم فقط، من المسوح.",
               "It reads the share of infants aged 0–5 months fed only breast milk, from the surveys."],
        ana: ["زي ما تسأل الأم: الطفل بيشرب إيه؟ لو لبن الأم بس، يبقى رضاعة حصرية. أي مية أو سائل تاني بتلغي الوصف.",
              "Like asking the mother what the baby drinks: if only breast milk, it is exclusive. Any water or other liquid cancels the label."],
        why: ["الرضاعة الحصرية بتحمي من الإسهال والالتهابات في أخطر شهور عمر الطفل، ومجانية ومتاحة للكل."],
        },
  run: function () {
    var c = chg(EBF, "EGY", 0, 9999);
    var ys = years(EBF, "EGY");
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var peak = null;
    ys.forEach(function (y) { var v = val(EBF, "EGY", y); if (peak === null || v > peak.v) peak = { y: y, v: v }; });
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), pct(c.a, 1), "", "NT_BF_EXBF · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), pct(c.b, 1), "", "NT_BF_EXBF · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 1), t("نقطة", "pp"), c.n + " " + t("سنة", "years")],
                  [t("أعلى مسح", "Highest survey"), pct(peak.v, 1), "", String(peak.y)]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + " percentage points\ngap to 100 = " + fmt(100 - c.b, 1),
      as: t("المؤشر من المسوح بس، ومبني على تذكّر 24 ساعة، فممكن يتأثر بطريقة السؤال.",
            "The indicator comes from surveys only and rests on 24-hour recall, so it can be affected by how the question is asked."),
      cn: t("الرضاعة الحصرية " + pct(c.b, 1) + " في " + c.y1 + " مقابل " + pct(c.a, 1) + " في " + c.y0 + "، وأعلى قراءة " + pct(peak.v, 1) +
            " كانت في " + peak.y + ". الفجوة عن 100% لسه " + fmt(100 - c.b, 1) + " نقطة، ومعناها إن أغلب الرضّع بياخدوا سوايل أو أطعمة تانية قبل 6 شهور.",
            "Exclusive breastfeeding is " + pct(c.b, 1) + " in " + c.y1 + " against " + pct(c.a, 1) + " in " + c.y0 + ", with the highest reading " + pct(peak.v, 1) +
            " in " + peak.y + ". The gap to 100% is still " + fmt(100 - c.b, 1) + " points, meaning most infants receive liquids or other foods before six months.")
    };
  }});

ana({ sec: "nutrition", inds: [ANE],
  t: ["أنيميا النساء: الاتجاه والترتيب", "Anaemia in women: trend and rank"],
  s: ["من 2000 لآخر سنة، ومكان مصر بين الست.", "From 2000 to the latest year, and Egypt's place among the six."],
  ex: { what: ["بيقرا نسبة النساء في سن الإنجاب المصابات بأنيميا، من 2000 لآخر سنة، ويرتب الدول.",
               "It reads the share of women of reproductive age with anaemia from 2000 to the latest year, and ranks the countries."],
        ana: ["زي ما تقيس نسبة الحديد في دم مجموعة من الأمهات: الرقم بيقول كام واحدة بتوصل للولادة وهي مرهقة.",
              "Like measuring iron in the blood of a group of mothers: the number says how many reach delivery already depleted."],
        why: ["أنيميا الأم بترفع خطر الولادة المبكرة والوزن المنخفض، وبتقلل قدرتها على الرعاية في أول سنة."],
        },
  run: function () {
    var c = chg(ANE, "EGY", 2000, 9999);
    var rows = rankAt(ANE, 9999, "asc");
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), pct(c.a, 1), "", "NT_ANE_WOM_15_49_MOD · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), pct(c.b, 1), "", "NT_ANE_WOM_15_49_MOD · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 1), t("نقطة", "pp"), c.n + " " + t("سنة", "years")],
                  [t("الترتيب", "Rank"), eg ? eg.rank + " / " + rows.length : "—", "", t("الأقل أولاً", "lowest first")]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + " percentage points\nper year = " + fmt(c.d / c.n, 3),
      as: t("تقدير منظمة الصحة العالمية (GHO)، مبني على نموذج من مسوح ومصادر مختلفة، ومش قياس هيموجلوبين لكل امرأة.",
            "A WHO Global Health Observatory estimate built from a model over surveys and other sources, not a haemoglobin test for every woman."),
      cn: t("أنيميا النساء " + pct(c.b, 1) + " في " + c.y1 + " مقابل " + pct(c.a, 1) + " في " + c.y0 + "، أي " + sgn(c.d, 1) +
            " نقطة. " + (eg ? "ده يحط مصر في المرتبة " + eg.rank + " من " + rows.length + " بين الست." : ""),
            "Anaemia in women is " + pct(c.b, 1) + " in " + c.y1 + " against " + pct(c.a, 1) + " in " + c.y0 + ", a change of " + sgn(c.d, 1) +
            " points. " + (eg ? "That places Egypt " + eg.rank + " of " + rows.length + " among the six." : ""))
    };
  }});

ana({ sec: "nutrition", inds: [ST, U5],
  t: ["التقزّم ووفيات الأطفال: ارتباط بين الست دول", "Stunting and child mortality: a six-country correlation"],
  s: ["معامل ارتباط بين نسبة التقزّم ووفيات الأطفال دون الخامسة.", "A correlation coefficient between the stunting share and under-five mortality."],
  ex: { what: ["بيحسب معامل ارتباط (بيرسون) بين نسبة التقزّم ووفيات الأطفال في الدول الست، ويقول قوته واتجاهه.",
               "It computes a Pearson correlation between the stunting share and child mortality across the six countries, and reports its strength and direction."],
        ana: ["زي ما تلاحظ إن المدارس اللي فيها أطفال أقصر هي نفسها اللي فيها غياب أكتر: الربط موجود، لكنه مش دليل إن الطول سبب الغياب.",
              "Like noticing that schools with shorter children also have more absence: the link is there, but it does not prove height causes absence."],
        why: ["الارتباط بيساعد في تحديد المؤشرات اللي بتمشي مع بعض، لكنه مش بديل عن سبب حقيقي أو تجربة."],
        },
  run: function () {
    var pairs = [];
    CTC.forEach(function (c) {
      var a = latest(ST, c), b = latest(U5, c);
      if (a && b) pairs.push([a.v, b.v]);
    });
    var r = pearson(pairs);
    if (r === null) return { html: note(t("عدد الدول غير كافٍ لحساب الارتباط.", "Not enough countries for a correlation.")) };
    return {
      html: figs([[t("عدد الدول", "Countries"), String(pairs.length), "", "—"],
                  [t("معامل الارتباط", "Correlation"), fmt(r, 3), "", t("بيرسون", "Pearson")],
                  [t("الاتجاه", "Direction"), r > 0 ? t("طردي", "positive") : t("عكسي", "negative"), "", t("زيادة مع زيادة", "rises together")],
                  [t("القوة", "Strength"), Math.abs(r) > 0.7 ? t("قوي", "strong") : Math.abs(r) > 0.4 ? t("متوسط", "moderate") : t("ضعيف", "weak"), "", "|r|"]]),
      f: "r = Σ(x−x̄)(y−ȳ) / √(Σ(x−x̄)² Σ(y−ȳ)²) = " + fmt(r, 3) + "   over n = " + pairs.length,
      as: t("عدد النقط 6 فقط، فمعامل الارتباط بيتحرك بسهولة بسبب دولة واحدة. الارتباط لا يعني السببية.",
            "There are only 6 points, so one country can move the coefficient. Correlation is not causation."),
      cn: t("الارتباط بين التقزّم ووفيات الأطفال " + fmt(r, 3) + " على " + pairs.length + " دول، وهو ارتباط " +
            (Math.abs(r) > 0.7 ? "قوي" : Math.abs(r) > 0.4 ? "متوسط" : "ضعيف") + " و" + (r > 0 ? "طردي" : "عكسي") +
            ". الرقم بيقول إن المؤشرين بيمشوا مع بعض، ومش بيقول إن التقزّم هو السبب — الاثنين ممكن يكونوا نتيجة فقر واحد.",
            "The correlation between stunting and child mortality is " + fmt(r, 3) + " across " + pairs.length + " countries, which is " +
            (Math.abs(r) > 0.7 ? "strong" : Math.abs(r) > 0.4 ? "moderate" : "weak") + " and " + (r > 0 ? "positive" : "negative") +
            ". It says the two move together; it does not say stunting is the cause — both could follow from the same poverty.")
    };
  }});

ana({ sec: "nutrition", inds: [ANE, ST],
  t: ["أنيميا الأمهات والتقزّم: ارتباط بين الست", "Maternal anaemia and stunting: a six-country correlation"],
  s: ["ارتباط بين نسبة أنيميا النساء ونسبة التقزّم في نفس الدول.", "The correlation between anaemia in women and stunting in the same countries."],
  ex: { what: ["بيحسب ارتباط بين أنيميا النساء والتقزّم عند الأطفال في الدول الست.",
               "It computes the correlation between anaemia in women and stunting in children across the six countries."],
        ana: ["زي ما تربط بين صحة الأم وتغذية الطفل في نفس البيت: الاتنين بيتشاركوا نفس الظروف، فبيمشوا مع بعض.",
              "Like linking a mother's health and a child's nutrition in the same household: they share the same conditions, so they move together."],
        why: ["لو الارتباط قوي، يبقى برنامج الأم والطفل لازم يمشي في نفس الوقت، مش برنامجين منفصلين."],
        },
  run: function () {
    var pairs = [];
    CTC.forEach(function (c) {
      var a = latest(ANE, c), b = latest(ST, c);
      if (a && b) pairs.push([a.v, b.v]);
    });
    var r = pearson(pairs);
    if (r === null) return { html: note(t("عدد الدول غير كافٍ لحساب الارتباط.", "Not enough countries for a correlation.")) };
    return {
      html: figs([[t("عدد الدول", "Countries"), String(pairs.length), "", "—"],
                  [t("معامل الارتباط", "Correlation"), fmt(r, 3), "", t("بيرسون", "Pearson")],
                  [t("الاتجاه", "Direction"), r > 0 ? t("طردي", "positive") : t("عكسي", "negative"), "", ""],
                  [t("القوة", "Strength"), Math.abs(r) > 0.7 ? t("قوي", "strong") : Math.abs(r) > 0.4 ? t("متوسط", "moderate") : t("ضعيف", "weak"), "", "|r|"]]),
      f: "r = " + fmt(r, 3) + " over n = " + pairs.length + " country pairs",
      as: t("الارتباط محسوب على مستوى الدولة، وده «ارتباط بيئي»: مش معناه إن كل امرأة عندها أنيميا طفلها هيكون متقزّم.",
            "The correlation is at country level, an ecological correlation: it does not mean any woman with anaemia has a stunted child."),
      cn: t("الارتباط " + fmt(r, 3) + " بين أنيميا النساء والتقزّم في " + pairs.length + " دول، وهو " +
            (Math.abs(r) > 0.7 ? "قوي" : Math.abs(r) > 0.4 ? "متوسط" : "ضعيف") + ". القراءة العملية: صحة الأم وتغذية الطفل بيتحركوا مع بعض على مستوى البلد، فالفصل بين البرنامجين مش مبرر بالبيانات.",
            "The correlation is " + fmt(r, 3) + " between anaemia in women and stunting across " + pairs.length + " countries, which is " +
            (Math.abs(r) > 0.7 ? "strong" : Math.abs(r) > 0.4 ? "moderate" : "weak") + ". The practical reading: mothers' health and children's nutrition move together at country level, so separating the two programmes is not supported by the data.")
    };
  }});
