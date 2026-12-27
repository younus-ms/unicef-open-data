/* ============================================================================
   Section 2 — Inequality inside Egypt (analyses 13–20)
   ========================================================================== */
sec("inequality", "الفروق داخل مصر", "Inequality inside Egypt");

function qfigs(code, cty, label) {
  var L = qlatest(code, cty);
  if (!L) return null;
  var q = L.q;
  var ratio = q.Q5 > 0 ? q.Q1 / q.Q5 : null;
  return {
    html: figs([[t("أفقر خُمس (Q1)", "Poorest fifth (Q1)"), fmt(q.Q1, 1), t("%", "%"), label + " · " + L.y],
                [t("أغنى خُمس (Q5)", "Richest fifth (Q5)"), fmt(q.Q5, 1), t("%", "%"), label + " · " + L.y],
                [t("الفرق", "Gap"), fmt(q.Q1 - q.Q5, 1), t("نقطة", "pp"), t("الأفقر ناقص الأغنى", "poorest minus richest")],
                [t("النسبة", "Ratio"), ratio === null ? "—" : fmt(ratio, 2) + "×", "", t("الأفقر ÷ الأغنى", "poorest ÷ richest")]]),
    f: "gap = Q1 − Q5 = " + fmt(q.Q1, 1) + " − " + fmt(q.Q5, 1) + " = " + fmt(q.Q1 - q.Q5, 1) + "\nratio = Q1 / Q5 = " + fmt(ratio, 2),
    y: L.y, q: q, ratio: ratio
  };
}

ana({ sec: "inequality", inds: [U5],
  t: ["وفيات الأطفال بين أفقر وأغنى خُمس", "Child mortality in the poorest and the richest fifth"],
  s: ["معدل وفيات الأطفال دون الخامسة في كل خُمس من الثروة، بآخر سنة متاحة.", "Under-five mortality in each wealth fifth, at the latest available year."],
  ex: { what: ["بيقسم الأطفال لخمس مجموعات حسب ثروة الأسرة، ويقرا وفيات الأطفال في كل مجموعة.",
               "It splits children into five groups by household wealth and reads child mortality in each group."],
        ana: ["زي ما تقارن وفيات الأطفال في حي راقي وحي عشوائي: نفس المدينة، نفس المستشفيات العامة، لكن النتيجة مختلفة.",
              "Like comparing child deaths in an affluent district and an informal one: same city, same public hospitals, different outcome."],
        why: ["لأن المتوسط الوطني بيخفي الفرق: رقم واحد ممكن يبقى مقبول وهو بيغطي على خُمس بيموت فيه الأطفال بضعف الآخر."],
        },
  run: function () {
    var r = qfigs(U5, "EGY", "CME_MRY0T4");
    if (!r) return { html: note(t("لا توجد بيانات خُمسية لهذا المؤشر.", "No quintile data for this indicator.")) };
    return {
      html: r.html, f: r.f,
      as: t("تقسيم الأسر لخمس أثرياء/أفقر من مسوح الأسر، والتقدير بيستخدم نموذج وفيات موزع على الخمس. الخمس هنا ترتيب نسبي داخل مصر، مش خط فقر.",
            "The wealth fifths come from household surveys, and the estimate uses a mortality model distributed across fifths. The fifths are a relative ranking inside Egypt, not a poverty line."),
      cn: t("في " + r.y + "، وفيات الأطفال دون الخامسة في أفقر خُمس " + fmt(r.q.Q1, 1) + " لكل 1000، مقابل " + fmt(r.q.Q5, 1) +
            " في أغنى خُمس، أي " + fmt(r.ratio, 2) + " مرة. الفرق " + fmt(r.q.Q1 - r.q.Q5, 1) + " لكل 1000 معناه إن مكان الأسرة في التوزيع بيحدد فرصة الطفل في البقاء.",
            "In " + r.y + ", under-five mortality in the poorest fifth is " + fmt(r.q.Q1, 1) + " per 1,000 against " + fmt(r.q.Q5, 1) +
            " in the richest fifth, or " + fmt(r.ratio, 2) + " times. A gap of " + fmt(r.q.Q1 - r.q.Q5, 1) + " per 1,000 means a family's place in the distribution shapes a child's chance of survival.")
    };
  }});

ana({ sec: "inequality", inds: [U5],
  t: ["الفجوة بين الخُمسين: بتكبر ولا بتصغر؟", "The gap between the fifths: growing or shrinking?"],
  s: ["نسبة وفيات الأفقر إلى الأغنى في أول وآخر سنة متاحة.", "The poorest-to-richest mortality ratio at the first and last available year."],
  ex: { what: ["بيحسب نسبة وفيات أفقر خُمس إلى أغنى خُمس في أول سنة وآخر سنة، ويقارن النسبتين.",
               "It computes the ratio of poorest-fifth to richest-fifth mortality at the first and last year, and compares the two."],
        ana: ["زي ما تقيس المسافة بين أسرع وأبطأ طالب في الفصل: لو المسافة بتزيد، يبقى المتوسط اتحسن بس مش للكل.",
              "Like measuring the distance between the fastest and slowest pupil in a class: if it widens, the average improved but not for everyone."],
        why: ["لأن تحسن المتوسط مع اتساع الفجوة معناه إن الأطفال الأغنى استفادوا أكتر، والخدمات مش بتوصل بالتساوي."],
        },
  run: function () {
    var ys = qyears(U5, "EGY");
    if (ys.length < 2) return { html: note(t("لا توجد سنوات كافية.", "Not enough years.")) };
    var a = qval(U5, "EGY", ys[0]), b = qval(U5, "EGY", ys[ys.length - 1]);
    var r0 = a.Q1 / a.Q5, r1 = b.Q1 / b.Q5;
    return {
      html: figs([[t("النسبة في " + ys[0], "Ratio in " + ys[0]), fmt(r0, 2) + "×", "", fmt(a.Q1, 1) + " ÷ " + fmt(a.Q5, 1)],
                  [t("النسبة في " + ys[ys.length - 1], "Ratio in " + ys[ys.length - 1]), fmt(r1, 2) + "×", "", fmt(b.Q1, 1) + " ÷ " + fmt(b.Q5, 1)],
                  [t("التغير في النسبة", "Change in ratio"), sgn(r1 - r0, 2), "", t("مضاعفات", "multiples")],
                  [t("أفقر خُمس " + ys[ys.length - 1], "Poorest fifth " + ys[ys.length - 1]), fmt(b.Q1, 1), t("لكل 1000", "per 1,000"), "CME_MRY0T4"]]),
      f: "ratio(t) = Q1(t) / Q5(t)\n" + ys[0] + ": " + fmt(r0, 2) + "    " + ys[ys.length - 1] + ": " + fmt(r1, 2),
      as: t("النسبة ممكن تتحرك بسبب تحسن الأغنى أو تدهور الأفقر، مش بسبب تغير العدالة وحدها. لازم تقرا الخُمسين مع بعض.",
            "The ratio can move because the richest improved or the poorest worsened, not only because fairness changed. Read both fifths together."),
      cn: t("نسبة وفيات أفقر خُمس إلى أغنى خُمس " + (r1 < r0 ? "قلت" : "زادت") + " من " + fmt(r0, 2) + "× في " + ys[0] + " إلى " + fmt(r1, 2) +
            "× في " + ys[ys.length - 1] + ". " + (r1 < r0 ? "الفجوة النسبية بتصغر، لكن الفجوة المطلقة لسه " + fmt(b.Q1 - b.Q5, 1) + " لكل 1000."
            : "الفجوة النسبية بتكبر، يعني التحسن وصل للأغنى أسرع من الأفقر."),
            "The poorest-to-richest mortality ratio " + (r1 < r0 ? "fell" : "rose") + " from " + fmt(r0, 2) + "× in " + ys[0] + " to " + fmt(r1, 2) +
            "× in " + ys[ys.length - 1] + ". " + (r1 < r0 ? "The relative gap is narrowing, though the absolute gap is still " + fmt(b.Q1 - b.Q5, 1) + " per 1,000."
            : "The relative gap is widening, meaning improvement reached the richest faster than the poorest."))
    };
  }});

ana({ sec: "inequality", inds: ["NT_ANT_HAZ_NE2_MOD"],
  t: ["التقزّم بين أفقر وأغنى خُمس", "Stunting in the poorest and the richest fifth"],
  s: ["نسبة التقزّم في كل خُمس، من آخر مسح صحي متاح.", "The stunting share in each wealth fifth, from the latest available health survey."],
  ex: { what: ["بيقسم الأطفال لخمس مجموعات حسب ثروة الأسرة، ويقرا نسبة التقزّم في كل مجموعة من المسح.",
               "It splits children into five wealth groups and reads the stunting share in each from the survey."],
        ana: ["زي ما تقيس طول الأطفال في مدرستين، واحدة في حي غني وواحدة في حي فقير: الفرق بيقول إن التغذية مش مسألة وعي بس، لكن قدرة على الشراء.",
              "Like measuring children's height in two schools, one in a rich area and one in a poor one: the difference says nutrition is not only awareness but purchasing power."],
        why: ["لأن التقزّم بيفضل مع الطفل طول عمره، فالفجوة بين الخُمسين بتتحول لتفاوت في التعليم والدخل بعدين."],
        },
  run: function () {
    var r = qfigs("NT_ANT_HAZ_NE2_MOD", "EGY", "NT_ANT_HAZ_NE2");
    if (!r) return { html: note(t("لا توجد بيانات خُمسية لهذا المؤشر.", "No quintile data for this indicator.")) };
    return {
      html: r.html, f: r.f,
      as: t("التقزّم من مسح أسري (سنة المسح)، مش من التقدير النموذجي السنوي. الخمس ترتيب نسبي داخل مصر.",
            "Stunting here comes from a household survey (survey year), not the annual modelled estimate. The fifths are a relative ranking inside Egypt."),
      cn: t("في مسح " + r.y + "، التقزّم في أفقر خُمس " + fmt(r.q.Q1, 1) + "% مقابل " + fmt(r.q.Q5, 1) + "% في أغنى خُمس، أي فرق " +
            fmt(r.q.Q1 - r.q.Q5, 1) + " نقطة. " + (r.ratio && r.ratio > 1.2 ? "الفرق كبير بما يكفي إنه يتفسر بفقر الأسرة مش بسلوك الأم وحدها."
            : "الفرق موجود لكنه مش كبير، يعني التقزّم مش محصور في الفقراء وحدهم."),
            "In the " + r.y + " survey, stunting in the poorest fifth was " + fmt(r.q.Q1, 1) + "% against " + fmt(r.q.Q5, 1) + "% in the richest, a gap of " +
            fmt(r.q.Q1 - r.q.Q5, 1) + " points. " + (r.ratio && r.ratio > 1.2 ? "The gap is wide enough to point at household poverty, not only at a mother's behaviour."
            : "The gap exists but is not wide, meaning stunting is not confined to the poor."))
    };
  }});

ana({ sec: "inequality", inds: [ANC4],
  t: ["رعاية الحمل بين أفقر وأغنى خُمس", "Antenatal care in the poorest and the richest fifth"],
  s: ["نسبة الحوامل اللي حصلن على 4 زيارات في كل خُمس، بآخر مسح.", "The share with 4+ visits in each wealth fifth, at the latest survey."],
  ex: { what: ["بيقرا نسبة الحوامل اللي عملن أربع زيارات حمل في كل خُمس من الثروة.",
               "It reads the share of women with four antenatal visits in each wealth fifth."],
        ana: ["زي ما تسأل في نفس المستشفى: مين اللي بيجي في المواعيد كلها ومين بييجي متأخر؟ الإجابة غالباً مرتبطة بالوقت والفلوس والمواصلات.",
              "Like asking at the same hospital who keeps every appointment and who arrives late: the answer usually tracks time, money and transport."],
        why: ["لأن رعاية الحمل هي أرخص فرصة لإنقاذ الأم والطفل، وأي فجوة فيها بتتحول لوفيات في الولادة."],
        },
  run: function () {
    var r = qfigs(ANC4, "EGY", "MNCH_ANC4");
    if (!r) return { html: note(t("لا توجد بيانات خُمسية لهذا المؤشر.", "No quintile data for this indicator.")) };
    return {
      html: r.html, f: r.f,
      as: t("من مسح أسري في سنة محددة، ومش كل سنة. الخُمس ترتيب نسبي للثروة داخل مصر.",
            "From a household survey in one year, not every year. The fifths are a relative wealth ranking inside Egypt."),
      cn: t("في مسح " + r.y + "، " + pct(r.q.Q1, 1) + " من حوامل أفقر خُمس عملن 4 زيارات، مقابل " + pct(r.q.Q5, 1) + " في أغنى خُمس، أي فجوة " +
            fmt(r.q.Q1 - r.q.Q5, 1) + " نقطة. الفجوة " + (r.q.Q1 - r.q.Q5 > 15 ? "كبيرة وبتقول إن الوصول للخدمة مش متساوي." : "متوسطة، يعني الخدمة وصلت لنسبة كبيرة من الفقراء كذلك."),
            "In the " + r.y + " survey, " + pct(r.q.Q1, 1) + " of women in the poorest fifth had 4+ visits against " + pct(r.q.Q5, 1) + " in the richest, a gap of " +
            fmt(r.q.Q1 - r.q.Q5, 1) + " points. The gap is " + (r.q.Q1 - r.q.Q5 > 15 ? "large, saying access to the service is unequal." : "moderate, meaning the service reaches a large share of the poor as well."))
    };
  }});

ana({ sec: "inequality", inds: [CSEC],
  t: ["القيصرية بين أفقر وأغنى خُمس", "Caesarean birth in the poorest and the richest fifth"],
  s: ["النسبة في كل خُمس، والتغير في أفقر خُمس من أول مسح لآخره.", "The share in each fifth, and the change in the poorest fifth from the first survey to the last."],
  ex: { what: ["بيقارن نسبة القيصرية في أفقر وأغنى خُمس، ويشوف أفقر خُمس زادت عنده إزاي مع الوقت.",
               "It compares the caesarean share in the poorest and richest fifths, and how the poorest fifth changed over time."],
        ana: ["زي ما تلاحظ إن العملية اللي كانت للحالات الحرجة بس بقت شائعة في كل الطبقات: ده تغير في ممارسة طبية، مش في حاجة المرضى.",
              "Like noticing an operation once reserved for emergencies becoming common in every social class: that is a change in medical practice, not in patients' needs."],
        why: ["لأن القيصرية لما تنتشر في الفقراء كذلك، يبقى السبب مش قدرة على الدفع، لكن عُرف طبي أو ضغط على المستشفيات."],
        },
  run: function () {
    var r = qfigs(CSEC, "EGY", "MNCH_CSEC");
    if (!r) return { html: note(t("لا توجد بيانات خُمسية لهذا المؤشر.", "No quintile data for this indicator.")) };
    var ys = qyears(CSEC, "EGY");
    var first = ys.length ? qval(CSEC, "EGY", ys[0]) : null;
    var gainQ1 = first ? r.q.Q1 - first.Q1 : null;
    return {
      html: r.html + figs([[t("أفقر خُمس في " + ys[0], "Poorest fifth in " + ys[0]), pct(first ? first.Q1 : null, 1), "", "MNCH_CSEC · " + ys[0]],
                           [t("أفقر خُمس في " + r.y, "Poorest fifth in " + r.y), pct(r.q.Q1, 1), "", "MNCH_CSEC · " + r.y],
                           [t("الزيادة في الأفقر", "Rise in the poorest"), gainQ1 === null ? "—" : sgn(gainQ1, 1), t("نقطة", "pp"), ys[0] + "→" + r.y],
                           [t("الفجوة الحالية", "Current gap"), fmt(r.q.Q5 - r.q.Q1, 1), t("نقطة", "pp"), t("الأغنى ناقص الأفقر", "richest minus poorest")]]),
      f: "gap = Q5 − Q1 = " + fmt(r.q.Q5, 1) + " − " + fmt(r.q.Q1, 1) + " = " + fmt(r.q.Q5 - r.q.Q1, 1) + "\nrise in Q1 = " + fmt(gainQ1, 1) + " points since " + ys[0],
      as: t("القياس بيقول الاستخدام مش الحاجة. العملية ممكن تكون ضرورية أو لا في كل خُمس، والبيانات مش بتميز.",
            "This measures use, not need. An operation may or may not have been necessary in each fifth, and the data do not distinguish."),
      cn: t("القيصرية في أفقر خُمس " + pct(r.q.Q1, 1) + " وفي أغنى خُمس " + pct(r.q.Q5, 1) + " (" + r.y + "). الفجوة " + fmt(r.q.Q5 - r.q.Q1, 1) +
            " نقطة فقط، وأفقر خُمس زاد " + fmt(gainQ1, 1) + " نقطة من " + ys[0] + ". ده يعني إن ارتفاع القيصرية ظاهرة عامة في مصر مش خدمة للأغنياء.",
            "Caesarean birth is " + pct(r.q.Q1, 1) + " in the poorest fifth and " + pct(r.q.Q5, 1) + " in the richest (" + r.y + "). The gap is only " + fmt(r.q.Q5 - r.q.Q1, 1) +
            " points, and the poorest fifth rose " + fmt(gainQ1, 1) + " points since " + ys[0] + ". The rise in caesareans is a country-wide pattern, not a service for the rich.")
    };
  }});

ana({ sec: "inequality", inds: ["PT_F_20-24_MRD_U18"],
  t: ["زواج الأطفال بين أفقر وأغنى خُمس", "Child marriage in the poorest and the richest fifth"],
  s: ["نسبة من تزوجن قبل 18 في كل خُمس، بآخر مسح.", "The share married before 18 in each fifth, at the latest survey."],
  ex: { what: ["بيقسم النساء 20–24 لخمس مجموعات حسب ثروة الأسرة، ويقرا نسبة اللي اتجوزوا قبل 18 في كل مجموعة.",
               "It splits women aged 20–24 into five wealth groups and reads the share married before 18 in each."],
        ana: ["زي ما تسأل في قرية: مين اللي بناتها بتتجوز بدري؟ الإجابة غالباً مرتبطة بالفقر والتعليم، مش بالعُرف وحده.",
              "Like asking in a village whose daughters marry early: the answer usually tracks poverty and schooling, not custom alone."],
        why: ["لأن الزواج المبكر بيقطع تعليم البنت وبيزيد مخاطر الحمل عليها، فمعرفة الخُمس اللي فيه المشكلة بيوجه التدخل."],
        },
  run: function () {
    var r = qfigs("PT_F_20-24_MRD_U18", "EGY", "PT_F_20-24_MRD_U18");
    if (!r) return { html: note(t("لا توجد بيانات خُمسية لهذا المؤشر.", "No quintile data for this indicator.")) };
    return {
      html: r.html, f: r.f,
      as: t("من مسح أسري واحد (سنة واحدة في اللقطة)، فالرقم لحظة مش اتجاه. الخُمس ترتيب نسبي للثروة.",
            "From one household survey (one year in the snapshot), so the figure is a moment, not a trend. The fifths are a relative wealth ranking."),
      cn: t("في مسح " + r.y + "، " + pct(r.q.Q1, 1) + " من نساء أفقر خُمس اتجوزوا قبل 18، مقابل " + pct(r.q.Q5, 1) + " في أغنى خُمس. الفرق " +
            fmt(r.q.Q1 - r.q.Q5, 1) + " نقطة، " + (r.ratio > 1.5 ? "وده فرق كبير بيميل لصالح الفقراء في المخاطرة." : "وده فرق متوسط."),
            "In the " + r.y + " survey, " + pct(r.q.Q1, 1) + " of women in the poorest fifth married before 18, against " + pct(r.q.Q5, 1) + " in the richest. The gap is " +
            fmt(r.q.Q1 - r.q.Q5, 1) + " points, " + (r.ratio > 1.5 ? "a wide gap that puts the risk on the poor." : "a moderate gap."))
    };
  }});

function resfigs(code, label) {
  var L = rlatest(code, "EGY");
  if (!L) return null;
  return {
    html: figs([[t("المدينة (U)", "Urban (U)"), fmt(L.r.U, 1), t("%", "%"), label + " · " + L.y],
                [t("الريف (R)", "Rural (R)"), fmt(L.r.R, 1), t("%", "%"), label + " · " + L.y],
                [t("الفرق", "Gap"), fmt(L.r.U - L.r.R, 1), t("نقطة", "pp"), t("المدينة ناقص الريف", "urban minus rural")],
                [t("النسبة", "Ratio"), L.r.R ? fmt(L.r.U / L.r.R, 2) + "×" : "—", "", t("المدينة ÷ الريف", "urban ÷ rural")]]),
    f: "gap = U − R = " + fmt(L.r.U, 1) + " − " + fmt(L.r.R, 1) + " = " + fmt(L.r.U - L.r.R, 1),
    y: L.y, u: L.r.U, rr: L.r.R
  };
}

ana({ sec: "inequality", inds: ["NT_ANT_HAZ_NE2_MOD"],
  t: ["التقزّم في المدينة والريف", "Stunting in the city and the countryside"],
  s: ["نسبة التقزّم في الحضر والريف، من آخر مسح متاح.", "The stunting share in urban and rural areas, from the latest available survey."],
  ex: { what: ["بيقارن نسبة التقزّم بين أطفال المدن وأطفال الريف في آخر مسح.",
               "It compares the stunting share between children in cities and in the countryside in the latest survey."],
        ana: ["زي ما تقارن طول الأطفال في مدرسة في وسط البلد ومدرسة في قرية بعيدة: نفس البلد، لكن الخدمة والغذاء مختلفين.",
              "Like comparing children's height in a city-centre school and a remote village school: same country, different services and food."],
        why: ["لأن الفرق بين المدينة والريف بيقول إن توزيع الخدمات والغذاء مشكلة جغرافية، مش مشكلة أسرية فقط."],
        },
  run: function () {
    var r = resfigs("NT_ANT_HAZ_NE2_MOD", "NT_ANT_HAZ_NE2");
    if (!r) return { html: note(t("لا توجد بيانات حضر/ريف لهذا المؤشر.", "No urban/rural data for this indicator.")) };
    return {
      html: r.html, f: r.f,
      as: t("من مسح أسري في سنة واحدة، والتقسيم حضري/ريفي حسب تعريف المسح نفسه.",
            "From one household survey, with the urban/rural split as the survey itself defines it."),
      cn: t("في مسح " + r.y + "، التقزّم " + pct(r.u, 1) + " في المدن و" + pct(r.rr, 1) + " في الريف، أي فرق " + fmt(r.u - r.rr, 1) +
            " نقطة. " + (r.u > r.rr ? "الريف أعلى، وده بيربط المشكلة بالوصول للغذاء والخدمات مش بالوعي وحده." : "المدن أعلى، وده غير متوقع وبيحتاج مراجعة تعريف الحضر في المسح."),
            "In the " + r.y + " survey, stunting was " + pct(r.u, 1) + " in cities and " + pct(r.rr, 1) + " in the countryside, a gap of " + fmt(r.u - r.rr, 1) +
            " points. " + (r.u > r.rr ? "Rural is higher, tying the problem to access to food and services rather than awareness alone." : "Urban is higher, which is unexpected and calls for checking the survey's urban definition."))
    };
  }});

ana({ sec: "inequality", inds: [ANC4],
  t: ["رعاية الحمل في المدينة والريف", "Antenatal care in the city and the countryside"],
  s: ["نسبة الحوامل اللي عملن 4 زيارات في الحضر والريف.", "The share with 4+ antenatal visits in urban and rural areas."],
  ex: { what: ["بيقارن تغطية رعاية الحمل بين الحضر والريف في آخر مسح.",
               "It compares antenatal care coverage between urban and rural areas in the latest survey."],
        ana: ["زي ما تقارن مواعيد المتابعة في عيادة قريبة وعيادة على بعد ساعتين: نفس الخدمة، لكن الوصول مختلف.",
              "Like comparing follow-up appointments at a nearby clinic and one two hours away: same service, different access."],
        why: ["لأن الفرق الجغرافي بيقول إن الحل مش رسائل توعية بس، لكن عيادات ومواصلات."],
        },
  run: function () {
    var r = resfigs(ANC4, "MNCH_ANC4");
    if (!r) return { html: note(t("لا توجد بيانات حضر/ريف لهذا المؤشر.", "No urban/rural data for this indicator.")) };
    return {
      html: r.html, f: r.f,
      as: t("من مسح أسري واحد، والتقسيم حسب تعريف المسح للحضر والريف.",
            "From one household survey, split as the survey defines urban and rural."),
      cn: t("في مسح " + r.y + "، رعاية الحمل 4+ زيارات " + pct(r.u, 1) + " في الحضر و" + pct(r.rr, 1) + " في الريف، بفرق " + fmt(r.u - r.rr, 1) +
            " نقطة. الفرق صغير نسبياً، يعني الخدمة وصلت للريف كذلك، والفجوة الأكبر بقت في الجودة مش في الوصول.",
            "In the " + r.y + " survey, 4+ antenatal visits were " + pct(r.u, 1) + " in urban and " + pct(r.rr, 1) + " in rural areas, a gap of " + fmt(r.u - r.rr, 1) +
            " points. The gap is relatively small, meaning the service reaches rural areas too, and the larger gap is now in quality rather than access.")
    };
  }});
