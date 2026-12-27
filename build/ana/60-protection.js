/* ============================================================================
   Section 6 — Protection (analyses 46–50)
   ========================================================================== */
sec("protection", "الحماية", "Protection");
var REG = "PT_CHLD_Y0T4_REG", CM18 = "PT_F_20-24_MRD_U18", LBR = "PT_CHLD_5-17_LBR_ECON";

ana({ sec: "protection", inds: [REG],
  t: ["تسجيل المواليد: آخر رقم ومقارنته", "Birth registration: latest figure and comparison"],
  s: ["نسبة الأطفال المسجلين في مصر، ومكانها بين الدول اللي عندها رقم.", "The share of registered children in Egypt, and where it sits among countries with a figure."],
  ex: { what: ["بيقرا نسبة الأطفال دون الخامسة اللي اتسجلت ولادتهم رسمياً، ويقارن مصر بالدول المتاحة.",
               "It reads the share of children under five whose birth is officially registered, and compares Egypt with the countries that have a figure."],
        ana: ["زي شهادة ميلاد: من غيرها الطفل مش موجود في الأوراق، فمش بياخد تطعيم ولا مدرسة بسهولة.",
              "Like a birth certificate: without it the child is not in the records, so vaccination or school come hard."],
        why: ["التسجيل هو الباب القانوني للخدمات، وأي فجوة فيه بتتحول لحرمان صامت لسنين."],
        },
  run: function () {
    var rows = rankAt(REG, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!eg) return { html: note(t("لا توجد بيانات لمصر.", "No data for Egypt.")) };
    var top = rows[0], low = rows[rows.length - 1];
    return {
      html: figs([[t("مصر", "Egypt"), pct(eg.v, 1), "", eg.y + ""],
                  [t("الأعلى", "Highest"), pct(top.v, 1), "", cname(top.cty) + " · " + top.y],
                  [t("الأقل", "Lowest"), pct(low.v, 1), "", cname(low.cty) + " · " + low.y],
                  [t("عدد الدول", "Countries with data"), String(rows.length) + " / 6", "", "—"]]),
      f: "rank = sorted high→low; Egypt gap to highest = " + fmt(top.v - eg.v, 1) + " points",
      as: t("الرقم من مسح أسري واحد لكل دولة، وسنوات الدول مختلفة. المؤشر بيسأل عن وجود شهادة، مش عن دقتها.",
            "The figure comes from one household survey per country and the years differ. The indicator asks about having a certificate, not its accuracy."),
      cn: t("تسجيل المواليد في مصر " + pct(eg.v, 1) + " (" + eg.y + ")، وهي " + (eg.rank === 1 ? "الأعلى" : "المرتبة " + eg.rank) +
            " بين " + rows.length + " دول عندها رقم. الفجوة المتبقية " + fmt(100 - eg.v, 1) + " نقطة بتمثل أطفال بلا وثيقة.",
            "Birth registration in Egypt is " + pct(eg.v, 1) + " (" + eg.y + "), " + (eg.rank === 1 ? "the highest" : "rank " + eg.rank) +
            " of " + rows.length + " countries with a figure. The remaining " + fmt(100 - eg.v, 1) + " points are children without a document.")
    };
  }});

ana({ sec: "protection", inds: [CM18],
  t: ["زواج الأطفال قبل 18: آخر رقم والترتيب", "Marriage before 18: latest figure and rank"],
  s: ["نسبة النساء 20–24 اللي اتجوزوا قبل 18، ومكان مصر بين الست.", "The share of women 20–24 married before 18, and Egypt's place among the six."],
  ex: { what: ["بيقرا نسبة النساء الشابات اللي اتجوزوا قبل 18، ويقارن مصر بالدول اللي عندها رقم.",
               "It reads the share of young women married before 18 and compares Egypt with the countries that have a figure."],
        ana: ["زي ما تسأل واحدة عندها 22 سنة: اتجوزتي وعندك كام؟ الرقم بيعدّ اللي بدأوا حياة الكبار بدري.",
              "Like asking a 22-year-old when she married: the number counts those who started adult life early."],
        why: ["الزواج المبكر بيقطع التعليم وبيزيد مخاطر الحمل المبكر على الأم والطفل، والأثر بيفضل سنين."],
        },
  run: function () {
    var rows = rankAt(CM18, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!eg) return { html: note(t("لا توجد بيانات لمصر.", "No data for Egypt.")) };
    var low = rows[rows.length - 1], top = rows[0];
    return {
      html: figs([[t("مصر", "Egypt"), pct(eg.v, 1), "", eg.y + ""],
                  [t("ترتيب مصر", "Egypt's rank"), eg.rank + " / " + rows.length, "", t("الأعلى أولاً", "highest first")],
                  [t("الأقل", "Lowest"), pct(low.v, 1), "", cname(low.cty) + " · " + low.y],
                  [t("الأعلى", "Highest"), pct(top.v, 1), "", cname(top.cty) + " · " + top.y]]),
      f: "rank = sorted high→low (1 = highest share)\ngap to lowest = " + fmt(eg.v - low.v, 1),
      as: t("الرقم من مسح أسري واحد، وسنوات الدول مختلفة. المؤشر بيقيس من تزوجن قبل 18 بين من هنّ الآن 20–24، مش بين كل النساء.",
            "The figure comes from one household survey, and the years differ by country. It measures marriage before 18 among women now aged 20–24, not all women."),
      cn: t("زواج قبل 18 في مصر " + pct(eg.v, 1) + " (" + eg.y + ")، " + (eg.rank === 1 ? "وهي الأعلى بين الست" : "والمرتبة " + eg.rank + " من " + rows.length) +
            ". أقل دولة " + cname(low.cty) + " بـ" + pct(low.v, 1) + " (" + low.y + ")، والفرق " + fmt(eg.v - low.v, 1) + " نقطة.",
            "Marriage before 18 in Egypt is " + pct(eg.v, 1) + " (" + eg.y + "), " + (eg.rank === 1 ? "the highest of the six" : "rank " + eg.rank + " of " + rows.length) +
            ". The lowest is " + cname(low.cty) + " at " + pct(low.v, 1) + " (" + low.y + "), a gap of " + fmt(eg.v - low.v, 1) + " points.")
    };
  }});

ana({ sec: "protection", inds: [REG, CM18, LBR],
  t: ["صورة الحماية في ثلاثة مؤشرات", "The protection picture in three indicators"],
  s: ["التسجيل، الزواج المبكر، وعمالة الأطفال في مصر، كل مؤشر بسنته.", "Registration, early marriage and child labour in Egypt, each with its year."],
  ex: { what: ["بيجمع ثلاثة مؤشرات حماية في جدول واحد لمصر، مع سنة كل رقم وعدد الدول المتاحة للمقارنة.",
               "It puts three protection indicators for Egypt in one table, with each figure's year and the number of countries available for comparison."],
        ana: ["زي ما تبص على ثلاث أبواب لحماية الطفل: الورق، والأسرة، والعمل. أي باب مفتوح بيضعف التاني.",
              "Like looking at three doors of child protection: papers, family and work. Any open door weakens the others."],
        why: ["لأن المؤشرات الثلاثة بتتقاس في مسوح مختلفة وبتغطي أطفال مختلفين، فالجمع بينهم بيوضح الصورة الكاملة."],
        },
  run: function () {
    var a = latest(REG, "EGY"), b = latest(CM18, "EGY"), c = latest(LBR, "EGY");
    if (!a || !b || !c) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var rows = [[t("تسجيل المواليد", "Birth registration"), pct(a.v, 1), String(a.y), String(rankAt(REG, 9999).length)],
                [t("الزواج قبل 18", "Marriage before 18"), pct(b.v, 1), String(b.y), String(rankAt(CM18, 9999).length)],
                [t("عمالة الأطفال 5–17", "Child labour 5–17"), pct(c.v, 1), String(c.y), String(rankAt(LBR, 9999).length)]];
    return {
      html: tbl([t("المؤشر", "Indicator"), t("القيمة", "Value"), t("السنة", "Year"), t("دول متاحة", "Countries with data")], rows) +
        figs([[t("تسجيل المواليد", "Birth registration"), pct(a.v, 1), "", String(a.y)],
              [t("زواج قبل 18", "Marriage before 18"), pct(b.v, 1), "", String(b.y)],
              [t("عمالة أطفال", "Child labour"), pct(c.v, 1), "", String(c.y)],
              [t("فجوة التسجيل", "Registration gap"), fmt(100 - a.v, 1), t("نقطة", "pp"), "—"]]),
      f: "each indicator is reported at its own survey year; no combined index is computed",
      as: t("الثلاثة من مسوح وطنية في سنوات مختلفة، ومش كلها بتغطي نفس الأعمار. الجدول عرض مش مؤشر مركب.",
            "All three come from national surveys in different years and do not all cover the same ages. The table is a display, not a composite index."),
      cn: t("في مصر: تسجيل المواليد " + pct(a.v, 1) + " (" + a.y + ")، الزواج قبل 18 " + pct(b.v, 1) + " (" + b.y + ")، وعمالة الأطفال " +
            pct(c.v, 1) + " (" + c.y + "). الفجوة الأكبر في التسجيل (" + fmt(100 - a.v, 1) + " نقطة)، وهي الأساس لأن باقي الحقوق مبنية عليه.",
            "In Egypt: birth registration " + pct(a.v, 1) + " (" + a.y + "), marriage before 18 " + pct(b.v, 1) + " (" + b.y + "), and child labour " +
            pct(c.v, 1) + " (" + c.y + "). The largest gap is in registration (" + fmt(100 - a.v, 1) + " points), and it matters most because other rights rest on it.")
    };
  }});

ana({ sec: "protection", inds: [LBR],
  t: ["عمالة الأطفال: آخر رقم ومقارنته", "Child labour: latest figure and comparison"],
  s: ["نسبة الأطفال 5–17 في نشاط اقتصادي، والدول المتاحة.", "The share of children 5–17 in economic activity, and the countries available."],
  ex: { what: ["بيقرا نسبة الأطفال اللي بيعملوا نشاطاً اقتصادياً، ويقارن الدول اللي عندها رقم.",
               "It reads the share of children in economic activity and compares the countries that have a figure."],
        ana: ["زي ما تعدّ الأطفال اللي بيشتغلوا بدل المدرسة: الشغل بياخد وقت التعليم والراحة، ومش لعبة.",
              "Like counting children who work instead of going to school: work takes the time of school and rest, and is not play."],
        why: ["عمالة الأطفال بتربط الفقر بالتعليم: الطفل اللي بيشتغل النهارده بيقل دخله في الكبر."],
        },
  run: function () {
    var rows = rankAt(LBR, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!eg) return { html: note(t("لا توجد بيانات لمصر.", "No data for Egypt.")) };
    var low = rows[rows.length - 1];
    return {
      html: figs([[t("مصر", "Egypt"), pct(eg.v, 1), "", eg.y + ""],
                  [t("الترتيب", "Rank"), eg.rank + " / " + rows.length, "", t("الأعلى أولاً", "highest first")],
                  [t("الأقل", "Lowest"), pct(low.v, 1), "", cname(low.cty) + " · " + low.y],
                  [t("دول عندها رقم", "Countries with data"), String(rows.length) + " / 6", "", "—"]]),
      f: "rank = sorted high→low; gap to lowest = " + fmt(eg.v - low.v, 1),
      as: t("الرقم من مسح واحد لكل دولة، وسنواتها مختلفة، ودولتان من الست ليس لهما رقم في اللقطة.",
            "The figure comes from one survey per country with differing years, and two of the six have no figure in the snapshot."),
      cn: t("عمالة الأطفال في مصر " + pct(eg.v, 1) + " (" + eg.y + ")، " + (eg.rank === 1 ? "وهي الأعلى بين الدول المتاحة" : "والمرتبة " + eg.rank + " من " + rows.length) +
            ". المقارنة محدودة لأن " + (6 - rows.length) + " من الست دول ليس لها رقم.",
            "Child labour in Egypt is " + pct(eg.v, 1) + " (" + eg.y + "), " + (eg.rank === 1 ? "the highest among countries with data" : "rank " + eg.rank + " of " + rows.length) +
            ". The comparison is limited because " + (6 - rows.length) + " of the six have no figure.")
    };
  }});

ana({ sec: "protection", inds: [REG, CM18, LBR],
  t: ["اللي بيانات الحماية مش بتقوله", "What the protection data do not say"],
  s: ["تحليل للتغطية: كام سنة وكام دولة متاحة لكل مؤشر حماية.", "A coverage analysis: how many years and countries each protection indicator has."],
  ex: { what: ["بيعدّ السنوات والدول المتاحة لكل مؤشر حماية، ويحدد اللي البيانات مش قادرة تجاوبه.",
               "It counts the years and countries available for each protection indicator and identifies what the data cannot answer."],
        ana: ["زي ما تفتح تقرير وتلاقي نصف الصفحات فاضية: اللي مكتوب مفيد، لكن لازم تعرف إن فيه أسئلة مالهاش إجابة.",
              "Like opening a report and finding half the pages blank: what is written is useful, but you must know which questions have no answer."],
        why: ["عشان ما تبنيش قرار على رقم واحد من مسح قديم وتفتكره صورة كاملة عن حماية الأطفال."],
        },
  run: function () {
    var codes = [REG, CM18, LBR];
    var rows = codes.map(function (code) {
      var cv = coverage(code, "EGY");
      var countries = 0;
      CTC.forEach(function (c) { if (years(code, c).length) countries++; });
      return [esc(iname(code)) + '<div class="prov">' + nd(code) + "</div>", String(cv.n), cv.y0 === null ? "—" : cv.y0 + "–" + cv.y1, countries + " / 6"];
    });
    var total = 0; codes.forEach(function (c) { total += years(c, "EGY").length; });
    return {
      html: tbl([t("المؤشر", "Indicator"), t("سنوات لمصر", "Egypt years"), t("المدى", "Range"), t("دول متاحة", "Countries with data")], rows) +
        figs([[t("إجمالي القيم", "Total values"), String(total), "", t("لمصر في الثلاثة", "for Egypt in the three")],
              [t("أقصى مدى", "Longest range"), "8 " + t("سنة", "years"), "", "2016–2024"],
              [t("سنوات ناقصة", "Missing years"), "—", "", t("كل سنة بين المسوح", "every year between surveys")],
              [t("تفصيل داخلي", "Subnational"), t("غير متاح", "not available"), "", "—"]]),
      f: "values available for Egypt = " + total + " across " + codes.length + " indicators",
      as: t("الحماية بتتقاس بمسوح متباعدة، فمفيش سلاسل سنوية. أي «اتجاه» في مؤشر حماية مبني على نقطتين أو ثلاث، وده ضعيف إحصائياً.",
            "Protection is measured by spaced surveys, so there are no annual series. Any “trend” in a protection indicator rests on two or three points, which is statistically weak."),
      cn: t("مؤشرات الحماية في مصر عندها " + total + " قيمة فقط في اللقطة، موزعة على " + codes.length + " مؤشرات و8 سنين. ده معناه إن السؤال «هل الحماية بتتحسن؟» مش قابل للإجابة بثقة من البيانات دي، والسؤال اللي ينفع هو «إيه آخر رقم ومن أي سنة؟».",
            "The protection indicators hold only " + total + " values for Egypt in the snapshot, spread over " + codes.length + " indicators and 8 years. That means “is protection improving?” cannot be answered with confidence from this data; the answerable question is “what is the latest figure and from which year?”.")
    };
  }});
