/* ============================================================================
   Section 1 (continued) — analyses 6–12
   ========================================================================== */
ana({ sec: "survival", inds: [SBR],
  t: ["الإملاص: وفيات قبل الولادة", "Stillbirths: deaths before birth"],
  s: ["من 2000 لآخر سنة، لكل 1000 ولادة.", "From 2000 to the latest year, per 1,000 births."],
  ex: { what: ["بيقرا عدد الأطفال اللي بيتولدوا ميتين بعد 28 أسبوع حمل لكل 1000 ولادة، ويحسب تغيره.",
               "It reads the number of babies born dead after 28 weeks of pregnancy per 1,000 births, and its change."],
        ana: ["زي ما تعدّ المحصول اللي ضاع قبل الحصاد: مش ظاهر في سوق ولا في إحصاء مواليد، لكنه خسارة كاملة.",
              "Like counting a harvest lost before it is brought in: it appears in no market and no birth record, but it is a total loss."],
        why: ["الإملاص مش بيتسجل لا كمولود ولا كوفاة، فالرقم ده هو الطريقة الوحيدة لمعرفة حجمه."],
        },
  run: function () {
    var c = chg(SBR, "EGY", 2000, 9999);
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var rows = rankAt(SBR, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), fmt(c.a, 1), t("لكل 1000", "per 1,000"), "CME_SBR · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), fmt(c.b, 1), t("لكل 1000", "per 1,000"), "CME_SBR · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 1), t("لكل 1000", "per 1,000"), pct(c.pct, 1)],
                  [t("الترتيب", "Rank"), eg ? eg.rank + " / " + rows.length : "—", "", t("الأقل أفضل", "lower is better")]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + "\nper year = " + fmt(c.d / c.n, 3),
      as: t("البيانات تبدأ من 2000 فقط، فمفيش مقارنة مع التسعينات. التعريف: ولادة ميتة بعد 28 أسبوع حمل.",
            "The data start in 2000 only, so there is no comparison with the 1990s. Definition: a baby born dead after 28 weeks of pregnancy."),
      cn: t("معدل الإملاص في مصر نزل من " + fmt(c.a, 1) + " (" + c.y0 + ") إلى " + fmt(c.b, 1) + " (" + c.y1 + ") لكل 1000 ولادة، أي " +
            pct(Math.abs(c.pct), 1) + ". الرقم ده مش داخل في وفيات الأطفال لأن الطفل مش مولود حي، وبيتحسب لوحده.",
            "The stillbirth rate in Egypt fell from " + fmt(c.a, 1) + " (" + c.y0 + ") to " + fmt(c.b, 1) + " (" + c.y1 + ") per 1,000 births, or " +
            pct(Math.abs(c.pct), 1) + ". It is not part of child mortality because the baby was not born alive, and is counted separately.")
    };
  }});

ana({ sec: "survival", inds: [MMR],
  t: ["وفيات الأمهات: اتجاه طويل فيه انقطاع", "Maternal mortality: a long trend with a break"],
  s: ["من 2000 لآخر سنة، مع قراءة خاصة لسنوات 2020–2023.", "From 2000 to the latest year, with a close look at 2020–2023."],
  ex: { what: ["بيقرا وفيات الأمهات لكل 100000 مولود حي من 2000 لآخر سنة، ويقارن مسار السنين الهادئة بسنوات 2020–2023.",
               "It reads maternal deaths per 100,000 live births from 2000 to the latest year and compares the quiet years with 2020–2023."],
        ana: ["زي ما ترسم حرارة مريض شهرين، وتلاقي أسبوع فيه ارتفاع حاد: لازم تشوف الأسبوع ده لوحده قبل ما تحكم على الاتجاه.",
              "Like charting a patient's temperature for two months and finding one week with a sharp spike: look at that week alone before judging the trend."],
        why: ["لأن قراءة 2023 لوحدها بتقول إن الرقم اتحسن جداً، وقراءة 2021 لوحدها بتقول إن الوضع اتدهور. الاتنين صح في سنتهم."],
        },
  run: function () {
    var c = chg(MMR, "EGY", 2000, 2019);
    var v19 = latest(MMR, "EGY", 2019), v21 = val(MMR, "EGY", 2021), v23 = latest(MMR, "EGY");
    if (!c.ok || !v19 || v21 === null || !v23) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), fmt(c.a, 1), t("لكل 100000", "per 100,000"), "MNCH_MMR · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), fmt(c.b, 1), t("لكل 100000", "per 100,000"), "MNCH_MMR · " + c.y1],
                  [t("في 2021", "In 2021"), fmt(v21, 1), t("لكل 100000", "per 100,000"), "MNCH_MMR · 2021"],
                  [t("في " + v23.y, "In " + v23.y), fmt(v23.v, 1), t("لكل 100000", "per 100,000"), "MNCH_MMR · " + v23.y]]),
      f: "2000→2019 change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + "\nper year = " + fmt(c.d / c.n, 3) +
         "\n2019→2021 = " + sgn(v21 - v19.v, 1) + "   2021→" + v23.y + " = " + sgn(v23.v - v21, 1),
      as: t("الرقم تقدير من فريق الأمم المتحدة (MMEIG)، والسلسلة فيها قفزة 2020–2021 ونزول حاد بعدها. دي حركة في التقدير نفسه، مش بالضرورة تغير في الواقع بنفس الحجم.",
            "The figure is an MMEIG estimate, and the series jumps in 2020–2021 and falls sharply after. That is movement in the estimate itself, not necessarily a change of the same size in reality."),
      cn: t("وفيات الأمهات نزلت من " + fmt(c.a, 1) + " في 2000 إلى " + fmt(c.b, 1) + " في 2019، ثم قفزت إلى " + fmt(v21, 1) +
            " في 2021 ورجعت إلى " + fmt(v23.v, 1) + " في " + v23.y + ". أي قراءة لسنة واحدة من السلسلة دي لازم تذكر السنة، لأن الرقم بيتحرك بسرعة غير معتادة.",
            "Maternal mortality fell from " + fmt(c.a, 1) + " in 2000 to " + fmt(c.b, 1) + " in 2019, then jumped to " + fmt(v21, 1) +
            " in 2021 and came back to " + fmt(v23.v, 1) + " in " + v23.y + ". Any reading of one year from this series must name the year, because the figure moves unusually fast.")
    };
  }});

ana({ sec: "survival", inds: [MMR],
  t: ["وفيات الأمهات: مكان مصر بين الست", "Maternal mortality: Egypt among the six"],
  s: ["الترتيب والفرق عن أقل دولة، بآخر سنة لكل دولة.", "Rank and gap to the lowest country, at each country's latest year."],
  ex: { what: ["بيرتب الدول الست بوفيات الأمهات عند آخر سنة، ويحسب الفرق بين مصر وأقل دولة.",
               "It ranks the six by maternal mortality at the latest year and computes the gap between Egypt and the lowest."],
        ana: ["زي ما تقارن خطر الطريق في ست مدن، وكل مدينة بآخر إحصاء عندها.",
              "Like comparing road risk in six cities, each with its latest count."],
        why: ["لأن مصر مش أعلى رقم في المنطقة دايماً، والفرق عن الجيران بيقول إذا كان فيه مجال حقيقي للتحسين."],
        },
  run: function () {
    var rows = rankAt(MMR, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!eg) return { html: note(t("لا توجد بيانات لمصر.", "No data for Egypt.")) };
    var low = rows[rows.length - 1], top = rows[0];
    return {
      html: figs([[t("ترتيب مصر", "Egypt's rank"), eg.rank + " / " + rows.length, "", eg.y + ""],
                  [t("قيمة مصر", "Egypt's value"), fmt(eg.v, 1), t("لكل 100000", "per 100,000"), "MNCH_MMR · " + eg.y],
                  [t("الأقل", "Lowest"), fmt(low.v, 1), "", cname(low.cty) + " · " + low.y],
                  [t("الأعلى", "Highest"), fmt(top.v, 1), "", cname(top.cty) + " · " + top.y]]),
      f: "rank = sorted high→low (1 = highest)\ngap to lowest = " + fmt(eg.v, 1) + " − " + fmt(low.v, 1) + " = " + fmt(eg.v - low.v, 1),
      as: t("سنوات الدول مختلفة، وكل رقم تقدير نموذجي مش عدّ لكل وفاة.",
            "The countries' years differ, and every figure is a model estimate rather than a count of each death."),
      cn: t("مصر في المرتبة " + eg.rank + " من " + rows.length + " بوفيات أمهات " + fmt(eg.v, 1) + " لكل 100000 (" + eg.y + "). أقل دولة " +
            cname(low.cty) + " بـ" + fmt(low.v, 1) + " (" + low.y + ")، والفرق " + fmt(eg.v - low.v, 1) + " لكل 100000.",
            "Egypt ranks " + eg.rank + " of " + rows.length + " on maternal mortality at " + fmt(eg.v, 1) + " per 100,000 (" + eg.y + "). The lowest is " +
            cname(low.cty) + " at " + fmt(low.v, 1) + " (" + low.y + "), a gap of " + fmt(eg.v - low.v, 1) + " per 100,000.")
    };
  }});

ana({ sec: "survival", inds: [SAB],
  t: ["الولادة بإشراف كادر صحي: من 2000 لآخر مسح", "Skilled birth attendance: 2000 to the latest survey"],
  s: ["المستوى، والتغير، وعدد سنوات المسح المتاحة.", "The level, the change, and how many survey years exist."],
  ex: { what: ["بيقرا نسبة الولادات اللي حضرها شخص مدرب في مصر من أول مسح لآخر مسح، ويحسب التغير.",
               "It reads the share of births attended by a trained person in Egypt from the first survey to the last, and computes the change."],
        ana: ["زي ما تسأل كل أم في الحي: مين كان معاكي وقت الولادة؟ لو الإجابة «قابلة أو دكتورة»، يبقى الرقم بيزيد.",
              "Like asking every mother in a neighbourhood who was with her at delivery: if the answer is a midwife or doctor, the number goes up."],
        why: ["وجود شخص مدرب هو أرخص تدخل بينقذ حياة الأم والطفل، وأي فجوة فيه بتظهر مباشرة في وفيات الأمهات والمواليد."],
        },
  run: function () {
    var c = chg(SAB, "EGY", 0, 9999);
    var cv = coverage(SAB, "EGY");
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), pct(c.a, 1), "", "MNCH_SAB · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), pct(c.b, 1), "", "MNCH_SAB · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 1), t("نقطة", "pp"), c.n + " " + t("سنة", "years")],
                  [t("سنوات المسح", "Survey years"), String(cv.n), "", t("بين " + cv.y0 + " و" + cv.y1, "between " + cv.y0 + " and " + cv.y1)]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + " percentage points",
      as: t("المؤشر من مسوح الأسر، فالتغير بين مسحين بيقيس فرق 6–8 سنين مش خطوة سنوية.",
            "The indicator comes from household surveys, so a change between two surveys measures a 6–8 year gap, not an annual step."),
      cn: t("الولادة بإشراف كادر صحي زادت من " + pct(c.a, 1) + " (" + c.y0 + ") إلى " + pct(c.b, 1) + " (" + c.y1 + ")، أي " +
            fmt(c.d, 1) + " نقطة. الفجوة المتبقية " + fmt(100 - c.b, 1) + " نقطة هي الولادات اللي لسه بتحصل من غير شخص مدرب.",
            "Skilled attendance at birth rose from " + pct(c.a, 1) + " (" + c.y0 + ") to " + pct(c.b, 1) + " (" + c.y1 + "), a rise of " +
            fmt(c.d, 1) + " points. The remaining gap of " + fmt(100 - c.b, 1) + " points is births still happening without a trained attendant.")
    };
  }});

ana({ sec: "survival", inds: [ANC4],
  t: ["رعاية الحمل: أربع زيارات أو أكثر", "Antenatal care: four or more visits"],
  s: ["من أول مسح لآخر مسح، مع الفجوة عن التغطية الكاملة.", "From the first survey to the last, with the gap to full coverage."],
  ex: { what: ["بيقرا نسبة الحوامل اللي عملن أربع زيارات حمل على الأقل، ويحسب التغير والفجوة عن 100%.",
               "It reads the share of pregnant women with at least four antenatal visits and computes the change and the gap to 100%."],
        ana: ["زي ما تتابع مواعيد متابعة حمل: أربع زيارات هي الحد اللي بيعتبره العالم كفاية لمتابعة آمنة.",
              "Like tracking pregnancy appointments: four visits is the threshold internationally considered enough for safe follow-up."],
        why: ["رعاية الحمل هي المكان اللي بتتعرف فيه مخاطر الأم والجنين قبل الولادة، وأي فجوة فيها بتظهر في الولادة نفسها."],
        },
  run: function () {
    var c = chg(ANC4, "EGY", 0, 9999);
    var rows = rankAt(ANC4, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), pct(c.a, 1), "", "MNCH_ANC4 · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), pct(c.b, 1), "", "MNCH_ANC4 · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 1), t("نقطة", "pp"), c.n + " " + t("سنة", "years")],
                  [t("الفجوة عن 100%", "Gap to 100%"), fmt(100 - c.b, 1), t("نقطة", "pp"), "—"]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + " percentage points\ngap = 100 − " + fmt(c.b, 1) + " = " + fmt(100 - c.b, 1),
      as: t("المؤشر من المسوح، والسؤال عن آخر حمل، فمش كل الحوامل في سنة المسح.",
            "The indicator comes from surveys and refers to the last pregnancy, so it is not every pregnant woman in the survey year."),
      cn: t("رعاية الحمل (4 زيارات أو أكثر) زادت من " + pct(c.a, 1) + " (" + c.y0 + ") إلى " + pct(c.b, 1) + " (" + c.y1 + ")، والفجوة المتبقية " +
            fmt(100 - c.b, 1) + " نقطة. الرقم أعلى من تغطية الولادة بإشراف طبي في نفس المسح، يعني فيه حوامل بيتابعوا ومع ذلك بيولدوا من غير كادر مدرب.",
            "Antenatal care (4+ visits) rose from " + pct(c.a, 1) + " (" + c.y0 + ") to " + pct(c.b, 1) + " (" + c.y1 + "), leaving a gap of " +
            fmt(100 - c.b, 1) + " points. The figure is higher than skilled attendance at birth in the same survey, meaning some women are followed up in pregnancy yet deliver without a trained attendant.")
    };
  }});

ana({ sec: "survival", inds: [CSEC],
  t: ["القيصرية في مصر: من 27.6% إلى 72.2%", "Caesarean births in Egypt: from 27.6% to 72.2%"],
  s: ["التغير الكلي، والزيادة في آخر مسحين، ومكان مصر بين الست.", "The total change, the rise in the last two surveys, and Egypt's place among the six."],
  ex: { what: ["بيقرا نسبة الولادات القيصرية في مصر من أول مسح لآخر مسح، ويحسب الزيادة والفرق عن باقي الدول.",
               "It reads the caesarean share in Egypt from the first survey to the last, and computes the rise and the gap to the other countries."],
        ana: ["زي ما تعدّ كام عملية من كل 100 ولادة: العملية تنقذ حياة لما تكون محتاجة، لكنها عملية كبيرة مش بديل أسهل للولادة الطبيعية.",
              "Like counting how many of every 100 births are surgical: the operation saves a life when needed, but it is major surgery, not an easier alternative to natural birth."],
        why: ["لأن النسبة العالية بتحمل الأم والطفل مخاطر إضافية، وبتستهلك موارد كانت ممكن تنقذ حالات تانية."],
        },
  run: function () {
    var c = chg(CSEC, "EGY", 0, 9999);
    var ys = years(CSEC, "EGY");
    var last = ys[ys.length - 1], prev = ys[ys.length - 2];
    var vLast = val(CSEC, "EGY", last), vPrev = val(CSEC, "EGY", prev);
    var rows = rankAt(CSEC, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), pct(c.a, 1), "", "MNCH_CSEC · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), pct(c.b, 1), "", "MNCH_CSEC · " + c.y1],
                  [t("الزيادة", "Rise"), sgn(c.d, 1), t("نقطة", "pp"), c.n + " " + t("سنة", "years")],
                  [t("آخر مسحين", "Last two surveys"), sgn(vLast - vPrev, 1), t("نقطة", "pp"), prev + "→" + last]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + " percentage points\nratio = " + fmt(c.b / c.a, 2) + "×",
      as: t("الرقم بيقيس الاستخدام مش الحاجة الطبية: مش ممكن نعرف من البيانات دي كام عملية كانت ضرورية فعلاً.",
            "The figure measures use, not medical need: the data cannot say how many operations were truly necessary."),
      cn: t("نسبة القيصرية في مصر " + pct(c.b, 1) + " في " + c.y1 + " مقابل " + pct(c.a, 1) + " في " + c.y0 + "، أي " + fmt(c.b / c.a, 2) +
            " مرة. أغلب الزيادة حصلت بعد " + prev + ": " + sgn(vLast - vPrev, 1) + " نقطة في " + (last - prev) + " سنة فقط.",
            "The caesarean share in Egypt is " + pct(c.b, 1) + " in " + c.y1 + " against " + pct(c.a, 1) + " in " + c.y0 + ", or " + fmt(c.b / c.a, 2) +
            " times. Most of the rise came after " + prev + ": " + sgn(vLast - vPrev, 1) + " points in only " + (last - prev) + " years.")
    };
  }});

ana({ sec: "survival", inds: [U5, "DM_BRTS"],
  t: ["كام طفل بيموت في السنة؟ تحويل المعدل إلى عدد", "How many children die each year? Turning a rate into a count"],
  s: ["معدل وفيات الأطفال × عدد المواليد = عدد الوفيات المقدّر في السنة.", "Under-five rate × births = the estimated number of deaths in a year."],
  ex: { what: ["بيحوّل معدل وفيات الأطفال (لكل 1000 مولود) لعدد أطفال ماتوا فعلاً، بضربه في عدد المواليد في نفس السنة.",
               "It turns the under-five rate (per 1,000 births) into an actual number of dead children by multiplying it by the births in the same year."],
        ana: ["زي ما تحول «5% من الطلبة رسبوا» لعدد: لو المدرسة 1000 طالب، يبقى 50 طالب رسبوا. النسبة لوحدها مش بتقول العدد.",
              "Like turning “5% of pupils failed” into a count: in a school of 1,000, that is 50 pupils. A percentage alone does not give the number."],
        why: ["لأن القرارات بتحتاج عدد مش نسبة: كام أسرة فقدت طفل، وكام خدمة لازم تتوسع."],
        },
  run: function () {
    var yearsBoth = years(U5, "EGY").filter(function (y) { return val("DM_BRTS", "EGY", y) !== null; });
    if (yearsBoth.length < 5) return { html: note(t("لا توجد سنوات مشتركة كافية.", "Not enough overlapping years.")) };
    var y0 = yearsBoth[0], y1 = yearsBoth[yearsBoth.length - 1];
    function deaths(y) { return val(U5, "EGY", y) / 1000 * val("DM_BRTS", "EGY", y); }  /* births in thousands → deaths in thousands */
    var d0 = deaths(y0), d1 = deaths(y1);
    return {
      html: figs([[t("في " + y0, "In " + y0), fmt(d0, 1), t("ألف طفل", "thousand children"), "CME_MRY0T4 × DM_BRTS"],
                  [t("في " + y1, "In " + y1), fmt(d1, 1), t("ألف طفل", "thousand children"), "CME_MRY0T4 × DM_BRTS"],
                  [t("الفرق", "Difference"), sgn(d1 - d0, 1), t("ألف", "thousand"), pct((d1 - d0) / d0 * 100, 1)],
                  [t("المواليد " + y1, "Births " + y1), fmt(val("DM_BRTS", "EGY", y1), 0), t("ألف مولود", "thousand births"), "DM_BRTS · " + y1]]),
      f: "deaths(y) = rate(y)/1000 × births(y)\n" + y0 + ": " + fmt(val(U5, "EGY", y0), 2) + "/1000 × " + fmt(val("DM_BRTS", "EGY", y0), 0) + "k = " + fmt(d0, 2) + "k\n" +
         y1 + ": " + fmt(val(U5, "EGY", y1), 2) + "/1000 × " + fmt(val("DM_BRTS", "EGY", y1), 0) + "k = " + fmt(d1, 2) + "k",
      as: t("الضرب ده بيفترض إن المعدل ينطبق على كل المواليد في نفس السنة. المواليد من توقعات الأمم المتحدة، والمعدل تقدير UN IGME، فالعدد تقدير مش حصر.",
            "The multiplication assumes the rate applies to all births in the same year. Births come from UN projections and the rate from UN IGME, so the count is an estimate, not a register."),
      cn: t("بتحويل المعدل لعدد: حوالي " + fmt(d1, 1) + " ألف طفل ماتوا قبل خمس سنين في " + y1 + "، مقابل " + fmt(d0, 1) + " ألف في " + y0 +
            ". العدد نزل " + fmt(Math.abs(d1 - d0), 1) + " ألف رغم إن عدد المواليد زاد، لأن المعدل نزل أسرع من زيادة المواليد.",
            "Turning the rate into a count: about " + fmt(d1, 1) + " thousand children died before five in " + y1 + ", against " + fmt(d0, 1) + " thousand in " + y0 +
            ". The count fell by " + fmt(Math.abs(d1 - d0), 1) + " thousand even though births rose, because the rate fell faster than births grew.")
    };
  }});
