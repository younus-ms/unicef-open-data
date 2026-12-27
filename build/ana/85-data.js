/* ============================================================================
   Section 13 — What the data itself does and does not support (97–100)
   ========================================================================== */
sec("data", "حدود البيانات نفسها", "Limits of the data itself");

ana({ sec: "data", inds: [ST],
  t: ["التقزّم: النموذج مقابل متوسط الخُمسيات في نفس السنة", "Stunting: the model against the quintile average in the same year"],
  s: ["مقارنة قيمة النموذج بمتوسط الخُمسيات المقاسة في آخر سنة مسح.", "The model value against the average of the measured quintiles in the latest survey year."],
  ex: { what: ["بيقارن قيمة سلسلة التقزّم النموذجية في سنة المسح بمتوسط الخُمسيات الخمسة المقاسة في نفس السنة.",
               "It compares the modelled stunting series in a survey year with the average of the five measured wealth quintiles in that year."],
        ana: ["زي ما تقارن تقدير المعلم بدرجة الطالب الفعلية: لو الاتنين مختلفين، لازم تعرف مين اللي هتحاسب عليه.",
              "Like comparing a teacher's estimate with the student's actual mark: if they differ, you need to know which one you are acting on."],
        why: ["لأن السلسلة السنوية بتستخدم في الإسقاطات، ولازم تعرف إنها نموذج مش قياس."] },
  run: function () {
    var q = qlatest(ST, "EGY");
    if (!q) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var vals = ["Q1", "Q2", "Q3", "Q4", "Q5"].map(function (k) { return q.q[k]; }).filter(function (v) { return v !== undefined && v !== null; });
    var mean = vals.reduce(function (a, b) { return a + b; }, 0) / vals.length;
    var model = val(ST, "EGY", q.y);
    if (model === null) return { html: note(t("لا توجد قيمة نموذج لنفس السنة.", "No model value for that year.")) };
    return {
      html: figs([[t("متوسط الخُمسيات " + q.y, "Quintile mean " + q.y), chkf("A97.mean", mean, 1), "%", t("مسح", "survey")],
                  [t("قيمة النموذج " + q.y, "Model value " + q.y), chkf("A97.model", model, 1), "%", "NT_ANT_HAZ_NE2_MOD · " + q.y],
                  [t("الفرق", "Difference"), chkf("A97.diff", model - mean, 1), t("نقطة مئوية", "percentage points"), t("نموذج − مسح", "model − survey")],
                  [t("نسبة الفرق", "Difference as share"), chkf("A97.rel", (model - mean) / mean * 100, 1), "%", t("من المسح", "of the survey value")]]),
      f: "survey mean = (" + vals.map(function (v) { return fmt(v, 1); }).join(" + ") + ") ÷ " + vals.length + " = " + fmt(mean, 1) + "%" +
         "\nmodel = " + fmt(model, 1) + "%" +
         "\ndifference = " + sgn(model - mean, 1) + " pp",
      as: t("متوسط الخُمسيات مش تقديراً وطنياً مرجحاً بالسكان، فهو تقريب؛ والمقارنة توضح الفرق بين نموذج وقياس لا دقة أي منهما.",
            "The quintile average is not a population-weighted national estimate, so it is an approximation; the comparison shows the distance between a model and a measurement, not which one is accurate."),
      cn: t("في " + q.y + " متوسط الخُمسيات " + fmt(mean, 1) + "% وقيمة النموذج " + fmt(model, 1) + "%، بفرق " + sgn(model - mean, 1) +
            " نقطة. الفرق ده مش خطأ بالضرورة: النموذج بيستخدم كل المسوح ويوفّق بينها، بينما المتوسط هنا مش مرجح بالسكان. المهم إن الرقمين مش نفس الشيء.",
            "In " + q.y + " the quintile mean is " + fmt(mean, 1) + "% and the model value is " + fmt(model, 1) + "%, a difference of " + sgn(model - mean, 1) +
            " points. That difference is not necessarily an error: the model uses all surveys and reconciles them, while this average is not population-weighted. What matters is that the two numbers are not the same thing.")
    };
  }});

ana({ sec: "data", inds: [REG, CM18, LBR],
  t: ["ثلاثة مؤشرات بيقولوا رقم واحد ومفيش اتجاه", "Three indicators give one number and no trend"],
  s: ["عدد السنوات المتاحة في كل مؤشر حماية.", "How many years each protection indicator has."],
  ex: { what: ["بيعد سنوات البيانات المتاحة للمؤشرات الثلاثة اللي بتقيس الحماية، ويبين إن كل واحد منها رقم واحد بلا سلسلة.",
               "It counts the available years for the three protection indicators, showing that each is a single number without a series."],
        ana: ["زي ما يكون عندك صورة واحدة لطفل وتقول منها إنه بيكبر: صورة مش اتجاه.",
              "Like having one photo of a child and concluding they are growing: a photo is not a trend."],
        why: ["لأن أي مقارنة زمنية أو إسقاط للمؤشرات دي غير ممكن، وأي رقم بيتقال عنها هو مستوى لا مسار."] },
  run: function () {
    var rows = [[t("تسجيل المواليد", "Birth registration"), REG], [t("زواج قبل 18", "Marriage before 18"), CM18], [t("عمالة الأطفال", "Child labour"), LBR]];
    var items = rows.map(function (r) {
      var ys = years(r[1], "EGY");
      return { name: r[0], n: ys.length, y: ys.length ? ys[0] : null, v: ys.length ? val(r[1], "EGY", ys[0]) : null };
    });
    var total = items.reduce(function (a, b) { return a + b.n; }, 0);
    return {
      html: figs(items.map(function (it) {
        return [it.name, it.v === null ? "—" : fmt(it.v, 1) + "%", "", it.y === null ? "—" : t("سنة واحدة: " + it.y, "one year: " + it.y)];
      }).concat([[t("مجموع الملاحظات", "Total observations"), chkf("A98.total", total, 0), t("سنة", "years"), t("للثلاثة معاً", "for all three")]])),
      f: "observations = " + items.map(function (it) { return it.n; }).join(" + ") + " = " + total +
         "\nyears needed for a trend ≥ 3 per indicator",
      as: t("المؤشرات الثلاثة من مسوح متفرقة (MICS/DHS)، وغياب السلسلة خاصية في مصدر البيانات لا في البلد.",
            "The three indicators come from occasional surveys (MICS/DHS), and the missing series is a property of the source, not of the country."),
      cn: t("المؤشرات الثلاثة فيها " + total + " ملاحظة في المجموع، وكل واحد رقم سنة واحدة. يعني أي جملة عن «اتجاه» الحماية في مصر مش مدعومة بالبيانات المتاحة هنا، والصح إننا نتكلم عن مستوى سنة معينة.",
            "The three indicators hold " + total + " observations in total, one year each. Any statement about a protection “trend” in Egypt is therefore unsupported by the data here; the honest statement is a level in a given year.")
    };
  }});

ana({ sec: "data", inds: [SAB, ANC4, CSEC],
  t: ["المسوح بتتباعد: متوسط الفجوة بين سنة وسنة", "Surveys are spaced: the average gap between them"],
  s: ["عدد الملاحظات ومتوسط الفجوة في مؤشرات المسوح.", "The number of observations and the average gap in the survey indicators."],
  ex: { what: ["بيحسب عدد الملاحظات ومتوسط الفجوة بالسنين لمؤشرات المسوح الرئيسية، ويقارنها بالمؤشرات السنوية.",
               "It computes the number of observations and the average gap in years for the main survey indicators, and compares them with the annual ones."],
        ana: ["زي ما تقيس وزنك مرة كل أربع سنين وتقول إنك بتتابع: المتابعة الحقيقية محتاجة قياسات أقرب.",
              "Like weighing yourself once every four years and calling it monitoring: real monitoring needs closer readings."],
        why: ["لأن الفجوة بين المسوح هي اللي بتحدد دقة أي «اتجاه» مرسوم لمؤشرات الخدمات."] },
  run: function () {
    var list = [SAB, ANC4, CSEC, ST, "NT_BF_EXBF"];
    var rows = list.map(function (c) {
      var ys = years(c, "EGY");
      var gaps = [];
      for (var i = 1; i < ys.length; i++) gaps.push(ys[i] - ys[i - 1]);
      var mean = gaps.length ? gaps.reduce(function (a, b) { return a + b; }, 0) / gaps.length : null;
      return { c: c, n: ys.length, mean: mean, y0: ys[0], y1: ys[ys.length - 1] };
    });
    var allGaps = [];
    rows.forEach(function (r) { if (r.mean !== null) allGaps.push(r.mean); });
    var avg = allGaps.reduce(function (a, b) { return a + b; }, 0) / allGaps.length;
    return {
      html: figs(rows.map(function (r) {
        return [esc(iname(r.c)), String(r.n), t("ملاحظة", "obs"), r.y0 + "–" + r.y1 + " · " + t("كل ", "every ") + (r.mean === null ? "—" : fmt(r.mean, 1)) + t(" سنة", " years")];
      }).concat([[t("متوسط الفجوة", "Average gap"), chkf("A99.avg", avg, 1), t("سنة", "years"), t("خمسة مؤشرات", "five indicators")]])),
      f: "gap = year(i) − year(i−1)\naverage over " + rows.length + " indicators = " + fmt(avg, 2) + " years",
      as: t("الفجوة محسوبة على السنوات المنشورة فعلاً، والمسوح بينها سنوات غير منشورة قد تكون مسوحاً لم تُنشر بعد أو لم تُنفذ.",
            "The gap is computed on published years only; unpublished survey years in between may be surveys not yet released or not fielded."),
      cn: t("مؤشرات المسوح بتتباعد بمتوسط " + fmt(avg, 1) + " سنة بين الملاحظة والتالية. يعني «اتجاه» على 20 سنة مبني على 5 أو 6 نقاط، وأي تغير في سنة واحدة بيحرك الخط كله.",
            "Survey indicators are spaced " + fmt(avg, 1) + " years apart on average. A “trend” over 20 years therefore rests on five or six points, and a change in a single year moves the whole line.")
    };
  }});

ana({ sec: "data", inds: [MMR],
  t: ["هبوط 59% في سنتين: تغير حقيقي ولا أثر تقدير؟", "A 59% fall in two years: real change or an estimation effect?"],
  s: ["مقارنة سرعة 2021→2023 بالسرعة التاريخية 2000–2019.", "The 2021→2023 pace against the 2000–2019 historical pace."],
  ex: { what: ["بيقارن نسبة النزول بين 2021 و2023 بالمعدل السنوي في الفترة الهادية 2000–2019.",
               "It compares the fall between 2021 and 2023 with the annual rate in the calmer 2000–2019 period."],
        ana: ["زي ما تشوف وزن حد نزل 10 كيلو في أسبوعين بعد ما كان بينزل كيلو في الشهر: الرقم ممكن، لكنه بيستدعي سؤال.",
              "Like seeing someone lose ten kilos in two weeks after losing one a month: possible, but it demands a question."],
        why: ["لأن السرعة دي لو اتقرأت كتغير حقيقي هتبني عليها قرار، ولو أثر تقدير يبقى القرار مبني على وهم."] },
  run: function () {
    var a = val(MMR, "EGY", 2000), b = val(MMR, "EGY", 2019), c = val(MMR, "EGY", 2021), d = val(MMR, "EGY", 2023);
    if (a === null || b === null || c === null || d === null) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var calm = Math.pow(b / a, 1 / 19) - 1, fast = Math.pow(d / c, 1 / 2) - 1;
    return {
      html: figs([[t("2000→2019 سنوياً", "2000→2019 a year"), chkf("A100.calm", calm * 100, 2), "%", t("فترة هادية", "calm period")],
                  [t("2021→2023 سنوياً", "2021→2023 a year"), chkf("A100.fast", fast * 100, 2), "%", t("فترة الهبوط", "the drop")],
                  [t("النسبة بينهم", "Ratio"), chkf("A100.ratio", Math.abs(fast / calm), 1) + "×", "", t("السرعة", "speed")],
                  [t("الفرق في سنتين", "Two-year change"), fmt((d / c - 1) * 100, 1) + "%", "", t("من " + c + " إلى " + d, c + " to " + d)]]),
      f: "calm = (" + fmt(b, 1) + " ÷ " + fmt(a, 1) + ")^(1÷19) − 1 = " + fmt(calm * 100, 2) + "% per year" +
         "\nfast = (" + fmt(d, 1) + " ÷ " + fmt(c, 1) + ")^(1÷2) − 1 = " + fmt(fast * 100, 2) + "% per year" +
         "\nratio = " + fmt(Math.abs(fast / calm), 1) + "×",
      as: t("معدلات MMEIG نماذج بتتحدث مع كل إصدار، فالتغير الكبير بين سنتين متقاربتين ممكن يعكس مراجعة في النموذج أو في بيانات التسجيل، مش تغيراً في الوفيات.",
            "MMEIG rates are models updated with each release, so a large change between two close years can reflect a revision in the model or in the registration data rather than a change in deaths."),
      cn: t("بين 2000 و2019 كانت النسبة بتنزل " + fmt(Math.abs(calm) * 100, 2) + "% في السنة. بين 2021 و2023 نزلت " + fmt(Math.abs(fast) * 100, 2) +
            "% في السنة، أي " + fmt(Math.abs(fast / calm), 1) + " ضعف السرعة التاريخية. سرعة زي دي مش مستحيلة، لكنها أقرب لأثر مراجعة تقدير من تحول في الوفيات، ولازم تتقرأ كده لحد ما يظهر تفسير في مصدر البيانات.",
            "Between 2000 and 2019 the ratio fell " + fmt(Math.abs(calm) * 100, 2) + "% a year. Between 2021 and 2023 it fell " + fmt(Math.abs(fast) * 100, 2) +
            "% a year, " + fmt(Math.abs(fast / calm), 1) + " times the historical speed. A speed like that is not impossible, but it looks more like an estimation revision than a shift in deaths, and should be read that way until the source explains it.")
    };
  }});
