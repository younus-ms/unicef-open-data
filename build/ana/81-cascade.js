/* ============================================================================
   Section 9 — Gaps along the service cascade (analyses 67–74)
   ========================================================================== */
sec("cascade", "الفجوات بين الخدمات", "Gaps along the service cascade");

ana({ sec: "cascade", inds: [ANC4, SAB],
  t: ["رعاية الحمل مقابل رعاية الولادة: فجوة 7 نقاط", "Antenatal care against delivery care: a seven-point gap"],
  s: ["الفجوة في أول وآخر مسح، وهل اتقفلت ولا لأ.", "The gap in the first and last survey, and whether it closed."],
  ex: { what: ["بيقارن نسبة الحوامل اللي عملوا 4 زيارات رعاية حمل بنسبة الولادات اللي حضرها كادر صحي، في أول وآخر سنة.",
               "It compares the share of pregnant women with four antenatal visits against the share of births attended by skilled staff, at the first and last year."],
        ana: ["زي ما تقارن عدد اللي بيوصلوا العيادة بعدد اللي بيكملوا العلاج: الفرق بينهم هو اللي بيضيع.",
              "Like comparing how many reach the clinic with how many finish treatment: the difference is where people are lost."],
        why: ["لأن كل نقطة فجوة معناها حوامل بيوصلوا للرعاية الحمل ومش بيوصلوا لولادة آمنة، وده اللي بيتحول لوفيات أمهات ومواليد."] },
  run: function () {
    var a0 = val(ANC4, "EGY", 2000), s0 = val(SAB, "EGY", 2000);
    var a1 = latest(ANC4, "EGY"), s1 = latest(SAB, "EGY");
    if (a0 === null || s0 === null || !a1 || !s1) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var g0 = s0 - a0, g1 = s1.v - a1.v;
    return {
      html: figs([[t("رعاية حمل " + a1.y, "ANC4 " + a1.y), fmt(a1.v, 1), "%", "MNCH_ANC4 · " + a1.y],
                  [t("ولادة بإشراف " + s1.y, "Skilled birth " + s1.y), fmt(s1.v, 1), "%", "MNCH_SAB · " + s1.y],
                  [t("الفجوة " + s1.y, "Gap " + s1.y), chkf("A67.gap", g1, 1), t("نقطة مئوية", "percentage points"), t("ولادة − حمل", "birth − antenatal")],
                  [t("الفجوة 2000", "Gap 2000"), fmt(g0, 1), t("نقطة مئوية", "percentage points"), t("كانت أوسع", "it used to be wider")]]),
      f: "gap(" + s1.y + ") = " + fmt(s1.v, 1) + " − " + fmt(a1.v, 1) + " = " + fmt(g1, 1) + " pp" +
         "\ngap(2000) = " + fmt(s0, 1) + " − " + fmt(a0, 1) + " = " + fmt(g0, 1) + " pp" +
         "\nclosure = " + fmt(g0, 1) + " − " + fmt(g1, 1) + " = " + fmt(g0 - g1, 1) + " pp",
      as: t("المؤشران من مسوح مختلفة وقد لا تكون نفس سنة المسح أو نفس العينة، والمقارنة بينهما مقارنة مستوى لا مقارنة أفراد.",
            "The two indicators come from surveys that may differ in year and sample, so this compares levels, not the same women."),
      cn: t("في " + s1.y + "، " + fmt(a1.v, 1) + "% من الحوامل عملوا 4 زيارات رعاية حمل و" + fmt(s1.v, 1) + "% ولدوا بإشراف كادر صحي، فالفجوة " + fmt(g1, 1) +
            " نقطة. في 2000 كانت الفجوة " + fmt(g0, 1) + " نقطة، يعني اتقفلت " + fmt(g0 - g1, 1) + " نقطة. الفجوة لسه موجودة، لكن بقت أصغر بكتير: رعاية الحمل لحقت الولادة تقريباً.",
            "In " + s1.y + ", " + fmt(a1.v, 1) + "% of pregnant women had four antenatal visits and " + fmt(s1.v, 1) + "% gave birth with skilled attendance, a gap of " + fmt(g1, 1) +
            " points. In 2000 the gap was " + fmt(g0, 1) + " points, so " + fmt(g0 - g1, 1) + " points closed. The gap persists but is much smaller: antenatal care has nearly caught up with delivery care.")
    };
  }});

ana({ sec: "cascade", inds: [SAB, CSEC],
  t: ["من كل 100 ولادة بإشراف طبي، كام عملية قيصرية؟", "Of every 100 attended births, how many are caesareans?"],
  s: ["نسبة القيصرية من الولادات المُشرَف عليها، لا من كل الولادات.", "The caesarean share of attended births, not of all births."],
  ex: { what: ["بيقسم نسبة القيصرية على نسبة الولادات اللي حضرها كادر صحي، ويطلع نسبة القيصرية بين الولادات المُشرَف عليها.",
               "It divides the caesarean share by the skilled-attendance share to get the caesarean rate among attended births."],
        ana: ["زي ما تسأل: من كل اللي دخلوا المستشفى، كام واحد اتعمل له العملية؟ مش من كل سكان البلد.",
              "Like asking: of everyone who came to the hospital, how many had the operation? Not of the whole population."],
        why: ["لأن القيصرية بتحصل في ولادات مُشرَف عليها بالأساس، فالنسبة بينهم هي اللي بتوصف الممارسة الطبية نفسها."] },
  run: function () {
    var c = latest(CSEC, "EGY"), s = latest(SAB, "EGY");
    if (!c || !s) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var share = c.v / s.v * 100;
    return {
      html: figs([[t("قيصرية " + c.y, "Caesarean " + c.y), fmt(c.v, 1), "%", "MNCH_CSEC · " + c.y],
                  [t("ولادة بإشراف " + s.y, "Skilled birth " + s.y), fmt(s.v, 1), "%", "MNCH_SAB · " + s.y],
                  [t("قيصرية من المُشرَف عليها", "Caesarean of attended"), chkf("A68.share", share, 1), "%", t("قسمة النسبتين", "ratio of the two shares")],
                  [t("الفرق عن النصف", "Distance from half"), chkf("A68.over", share - 50, 1), t("نقطة", "points"), t("فوق النصف", "above half")]]),
      f: "share = " + fmt(c.v, 1) + " ÷ " + fmt(s.v, 1) + " × 100 = " + fmt(share, 1) + "%" +
         "\nnote: the two indicators come from the same survey year only if " + c.y + " = " + s.y,
      as: t("السنتان مش واحدة في كل الحالات؛ القسمة بتفترض إن نسبة القيصرية محسوبة على كل الولادات ونسبة الإشراف على كل الولادات كذلك، وده تعريف يونيسف للمؤشرين.",
            "The two years are not always the same; the division assumes both shares are of all births, which is how UNICEF defines the two indicators."),
      cn: t("في " + c.y + "، " + fmt(share, 1) + "% من الولادات اللي حضرها كادر صحي كانت قيصرية (" + fmt(c.v, 1) + " ÷ " + fmt(s.v, 1) + "). يعني القيصرية بقت هي الأصل مش الاستثناء: أكتر من " +
            fmt(share - 50, 1) + " نقطة فوق النصف.",
            "In " + c.y + ", " + fmt(share, 1) + "% of births attended by skilled staff were caesareans (" + fmt(c.v, 1) + " ÷ " + fmt(s.v, 1) + "). Caesarean is now the default rather than the exception: more than " +
            fmt(share - 50, 1) + " points above half.")
    };
  }});

ana({ sec: "cascade", inds: [CSEC, "DM_BRTS"],
  t: ["القيصرية مقابل المدى اللي بتوصي به منظمة الصحة العالمية", "Caesareans against the range WHO recommends"],
  s: ["المقارنة بحد 10–15%، وعدد العمليات الزائدة عن الحد الأعلى.", "The comparison with the 10–15% band, and the number of operations above the upper bound."],
  ex: { what: ["بيقارن نسبة القيصرية بالمدى 10–15% اللي بتوصي به منظمة الصحة العالمية، ويحسب عدد العمليات الزائدة عن الحد الأعلى في سنة.",
               "It compares the caesarean share with the 10–15% band WHO recommends, and computes how many operations exceed the upper bound in a year."],
        ana: ["زي ما تقارن عدد العمليات في مستشفى بالمعدل اللي بتوصي بيه الجمعية الجراحية: الفرق مش رأي، هو رقم.",
              "Like comparing a hospital's operation count with the rate the surgical society recommends: the difference is a number, not an opinion."],
        why: ["لأن القيصرية بدون داعي طبي بتحمل الأم مخاطر أعلى، وبتستهلك موارد كانت تكفي ولادات تحتاج تدخل فعلاً."] },
  run: function () {
    var c = latest(CSEC, "EGY");
    if (!c) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var b = latest("DM_BRTS", "EGY");
    var mult = c.v / 15, excess = c.v - 15;
    var births = b ? b.v * 1000 : null;
    var ops = births === null ? null : excess / 100 * births;
    return {
      html: figs([[t("قيصرية " + c.y, "Caesarean " + c.y), fmt(c.v, 1), "%", "MNCH_CSEC · " + c.y],
                  [t("الحد الأعلى الموصى به", "WHO upper bound"), "15.0", "%", t("مدى 10–15%", "10–15% band")],
                  [t("الزيادة عن الحد", "Excess over the bound"), chkf("A69.excess", excess, 1), t("نقطة مئوية", "percentage points"), t("ضعف الحد " + fmt(mult, 1) + "×", fmt(mult, 1) + "× the bound")],
                  [t("عمليات زائدة في السنة", "Extra operations a year"), ops === null ? "—" : chkf("A69.ops", ops / 1000, 0), ops === null ? "" : t("ألف عملية", "thousand operations"), t("على مواليد " + (b ? b.y : "—"), "on " + (b ? b.y : "—") + " births")]]),
      f: "multiple = " + fmt(c.v, 1) + " ÷ 15 = " + fmt(mult, 2) + "×" +
         "\nexcess = " + fmt(c.v, 1) + " − 15 = " + fmt(excess, 1) + " pp" +
         (ops === null ? "" : "\noperations = " + fmt(excess, 1) + "% × " + fmt(births, 0) + " = " + fmt(ops, 0)),
      as: t("المدى 10–15% توصية لمنظمة الصحة العالمية لعدد القيصريات في السكان، والعدد المحسوب هنا حساب حسابي على مواليد سنة واحدة، مش تقدير لعمليات كان ممكن تستغنى.",
            "The 10–15% band is WHO's population recommendation; the count here is arithmetic on one year's births, not an estimate of operations that could have been avoided."),
      cn: t("نسبة القيصرية " + fmt(c.v, 1) + "% في " + c.y + "، أي " + fmt(mult, 2) + " ضعف الحد الأعلى للمدى اللي بتوصي به منظمة الصحة العالمية (15%). الزيادة " + fmt(excess, 1) +
            " نقطة مئوية، وعلى مواليد " + (b ? b.y : "—") + " يعني حوالي " + (ops === null ? "—" : fmt(ops / 1000, 0)) + " ألف عملية فوق الحد في سنة واحدة.",
            "The caesarean share is " + fmt(c.v, 1) + "% in " + c.y + ", which is " + fmt(mult, 2) + " times the upper bound of the WHO range (15%). The excess is " + fmt(excess, 1) +
            " percentage points, which on " + (b ? b.y : "—") + " births is about " + (ops === null ? "—" : fmt(ops / 1000, 0)) + " thousand operations above the bound in a single year.")
    };
  }});

ana({ sec: "cascade", inds: [WALB, SSM],
  t: ["مياه أساسية 97% وصرف آمن 57%: فجوة 40 نقطة", "Basic water at 97% and safe sanitation at 57%: a 40-point gap"],
  s: ["المياه الأساسية مقابل الصرف المُدار بأمان في نفس السنة.", "Basic water against safely managed sanitation in the same year."],
  ex: { what: ["بيقارن نسبة الوصول للمياه الأساسية بنسبة الوصول للصرف المُدار بأمان في آخر سنة متاحة للاثنين.",
               "It compares access to basic water with access to safely managed sanitation in the latest year available for both."],
        ana: ["زي ما تقارن وجود صنبور في البيت بوجود صرف صحي آمن: الأول سهل، الثاني هو اللي بيحمي من المرض.",
              "Like comparing a tap in the house with safe sewage: the first is easy, the second is what protects against disease."],
        why: ["لأن الفجوة دي بتقول إن مشكلة مصر مش في توصيل المياه، هي في المستوى اللي بعد التوصيل."] },
  run: function () {
    var w = latest(WALB, "EGY"), m = latest(SSM, "EGY");
    if (!w || !m) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var y = Math.min(w.y, m.y);
    var wv = val(WALB, "EGY", y), mv = val(SSM, "EGY", y);
    if (wv === null || mv === null) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
    return {
      html: figs([[t("مياه أساسية " + y, "Basic water " + y), fmt(wv, 1), "%", "WS_PPL_W-ALB · " + y],
                  [t("صرف آمن " + y, "Safe sanitation " + y), fmt(mv, 1), "%", "WS_PPL_S-SM · " + y],
                  [t("الفجوة", "Gap"), chkf("A70.gap", wv - mv, 1), t("نقطة مئوية", "percentage points"), t("مياه − صرف آمن", "water − safe sanitation")],
                  [t("بدون صرف آمن", "Without safe sanitation"), chkf("A70.miss", 100 - mv, 1), "%", t("من السكان", "of the population")]]),
      f: "gap = " + fmt(wv, 1) + " − " + fmt(mv, 1) + " = " + fmt(wv - mv, 1) + " pp" +
         "\nwithout safe sanitation = 100 − " + fmt(mv, 1) + " = " + fmt(100 - mv, 1) + "%",
      as: t("المؤشران من سلسلتين مختلفتين في التعريف: المياه «أساسية على الأقل» والصرف «مُدار بأمان»، فالمقارنة بينهما مقارنة مستويين لا نفس الخدمة.",
            "The two indicators use different definitions: water is “at least basic” and sanitation is “safely managed”, so this compares two levels, not the same service."),
      cn: t("في " + y + "، " + fmt(wv, 1) + "% من السكان عندهم مياه أساسية على الأقل، و" + fmt(mv, 1) + "% عندهم صرف مُدار بأمان، فالفجوة " + fmt(wv - mv, 1) +
            " نقطة. يعني مشكلة المياه شبه محلولة على مستوى التوصيل، بينما " + fmt(100 - mv, 1) + "% لسه بدون صرف آمن.",
            "In " + y + ", " + fmt(wv, 1) + "% of the population had at least basic water and " + fmt(mv, 1) + "% had safely managed sanitation, a gap of " + fmt(wv - mv, 1) +
            " points. Water is close to solved at the level of connection, while " + fmt(100 - mv, 1) + "% still lack safe sanitation.")
    };
  }});

ana({ sec: "cascade", inds: [SALB, SSM],
  t: ["الصرف الأساسي مش صرف آمن: 40 نقطة بين الاثنين", "Basic sanitation is not safe sanitation: 40 points between them"],
  s: ["الفجوة في أول وآخر سنة، وهل اتقفلت.", "The gap at the first and last year, and whether it closed."],
  ex: { what: ["بيقارن نسبة الصرف الأساسي بنسبة الصرف المُدار بأمان في أول وآخر سنة، ويحسب الفجوة واتجاهها.",
               "It compares basic sanitation with safely managed sanitation at the first and last year, and computes the gap and its direction."],
        ana: ["زي ما تفرّق بين مرحاض موجود ومرحاض موصول بشبكة بتعالج المخلفات: الأول خدمة، الثاني حماية.",
              "Like the difference between a toilet that exists and one connected to a network that treats waste: the first is a service, the second is protection."],
        why: ["لأن الفجوة دي هي المساحة اللي فيها أكبر مكسب صحي متاح، وبتفضل مخفية لو بصّيت على «الصرف الأساسي» بس."] },
  run: function () {
    var b0 = val(SALB, "EGY", 2000), m0 = val(SSM, "EGY", 2000);
    var b1 = latest(SALB, "EGY"), m1 = latest(SSM, "EGY");
    if (b0 === null || m0 === null || !b1 || !m1) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("أساسي 2000", "Basic 2000"), fmt(b0, 1), "%", "WS_PPL_S-ALB · 2000"],
                  [t("آمن 2000", "Safe 2000"), fmt(m0, 1), "%", "WS_PPL_S-SM · 2000"],
                  [t("أساسي " + b1.y, "Basic " + b1.y), fmt(b1.v, 1), "%", "WS_PPL_S-ALB · " + b1.y],
                  [t("الفجوة " + m1.y, "Gap " + m1.y), chkf("A71.gap", b1.v - m1.v, 1), t("نقطة مئوية", "percentage points"), t("أساسي − آمن", "basic − safe")]]),
      f: "gap(2000) = " + fmt(b0, 1) + " − " + fmt(m0, 1) + " = " + fmt(b0 - m0, 1) + " pp" +
         "\ngap(" + m1.y + ") = " + fmt(b1.v, 1) + " − " + fmt(m1.v, 1) + " = " + fmt(b1.v - m1.v, 1) + " pp" +
         "\nclosure = " + fmt((b0 - m0) - (b1.v - m1.v), 1) + " pp",
      as: t("الفرق بين التعريفين هو المعالجة الآمنة للمخلفات في الموقع أو خارجها، وليس وجود المرحاض.",
            "The difference between the two definitions is safe treatment of waste on site or off site, not whether a toilet exists."),
      cn: t("الصرف الأساسي " + fmt(b1.v, 1) + "% والصرف الآمن " + fmt(m1.v, 1) + "% في " + m1.y + "، بفجوة " + fmt(b1.v - m1.v, 1) + " نقطة. الفجوة كانت " +
            fmt(b0 - m0, 1) + " نقطة في 2000، يعني اتقفلت " + fmt((b0 - m0) - (b1.v - m1.v), 1) + " نقطة في " + (m1.y - 2000) +
            " سنة. التحسن الحقيقي حصل في المعالجة، لكن لسه فيه " + fmt(b1.v - m1.v, 1) + " نقطة من السكان عندهم مرحاض ومش عندهم صرف آمن.",
            "Basic sanitation is " + fmt(b1.v, 1) + "% and safely managed is " + fmt(m1.v, 1) + "% in " + m1.y + ", a gap of " + fmt(b1.v - m1.v, 1) + " points. The gap was " +
            fmt(b0 - m0, 1) + " points in 2000, so " + fmt((b0 - m0) - (b1.v - m1.v), 1) + " points closed in " + (m1.y - 2000) +
            " years. The real progress is in treatment, yet " + fmt(b1.v - m1.v, 1) + " points of the population still have a toilet without safe sanitation.")
    };
  }});

ana({ sec: "cascade", inds: [DTP3, MCV1, MCV2],
  t: ["ثلاث جرعات، ثلاث نسب: الفرق بينها كام طفل؟", "Three doses, three shares: how many children sit between them?"],
  s: ["أقصى فرق بين اللقاحات محوّل إلى عدد أطفال على مواليد سنة.", "The widest gap between vaccines converted into children on one year's births."],
  ex: { what: ["بيقارن تغطية DTP3 والحصبة الأولى والثانية في آخر سنة، ويحوّل أقصى فرق إلى عدد أطفال على مواليد نفس السنة.",
               "It compares DTP3, measles first dose and measles second dose coverage in the latest year, and converts the widest gap into a number of children on that year's births."],
        ana: ["زي ما تلاحظ إن 98% دخلوا المدرسة و96% كملوا السنة: الفرق 2% بس، لكن على مليون طفل بتبقى عشرين ألف.",
              "Like noticing 98% enrolled and 96% finished the year: a two-point gap, but on a million children it is twenty thousand."],
        why: ["لأن النسبة الصغيرة على مستوى البلد بتبقى عدد كبير من الأطفال غير المحصنين، وده اللي بيحدد احتمال تفشي المرض."] },
  run: function () {
    var a = latest(DTP3, "EGY"), b = latest(MCV1, "EGY"), c = latest(MCV2, "EGY"), br = latest("DM_BRTS", "EGY");
    if (!a || !b || !c) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var y = Math.min(a.y, b.y, c.y, br ? br.y : 9999);
    var av = val(DTP3, "EGY", y), bv = val(MCV1, "EGY", y), cv = val(MCV2, "EGY", y);
    if (av === null || bv === null || cv === null) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
    var mx = Math.max(av, bv, cv), mn = Math.min(av, bv, cv), gap = mx - mn;
    var birthsAtY = br ? val("DM_BRTS", "EGY", y) : null;
    var kids = birthsAtY === null ? null : gap / 100 * birthsAtY * 1000;
    return {
      html: figs([[t("DTP3 " + y, "DTP3 " + y), fmt(av, 0), "%", "IM_DTP3 · " + y],
                  [t("حصبة 1 · " + y, "Measles 1 · " + y), fmt(bv, 0), "%", "IM_MCV1 · " + y],
                  [t("حصبة 2 · " + y, "Measles 2 · " + y), fmt(cv, 0), "%", "IM_MCV2 · " + y],
                  [t("أطفال بين الأعلى والأدنى", "Children between top and bottom"), kids === null ? "—" : chkf("A72.kids", kids / 1000, 1), kids === null ? "" : t("ألف طفل", "thousand children"), t("على مواليد " + y, "on " + y + " births")]]),
      f: "gap = " + fmt(mx, 0) + " − " + fmt(mn, 0) + " = " + fmt(gap, 0) + " pp" +
         (kids === null ? "" : "\nchildren = " + fmt(gap, 0) + "% × " + fmt(birthsAtY * 1000, 0) + " = " + fmt(kids, 0)),
      as: t("الحساب بيفترض إن كل الأطفال في السنة معرضين لنفس الجرعات، وإن الفرق بين النسب هو أطفال ناقصين جرعة، وده تقريب إداري.",
            "The calculation assumes every child in the year faces the same doses and that the gap between shares is children missing a dose, which is an administrative approximation."),
      cn: t("الفرق بين أعلى وأدنى تغطية " + fmt(gap, 0) + " نقطة في " + y + ". على مواليد " + (br ? br.y : "—") + "، النقطتين دول معناهم حوالي " +
            (kids === null ? "—" : fmt(kids / 1000, 1)) + " ألف طفل بين لقاح ولقاح. النسبة الصغيرة على مستوى البلد بتبقى عدد كبير على مستوى الأطفال.",
            "The gap between the highest and lowest coverage is " + fmt(gap, 0) + " points in " + y + ". On " + (br ? br.y : "—") + " births that gap is about " +
            (kids === null ? "—" : fmt(kids / 1000, 1)) + " thousand children between one vaccine and another. A small share nationally is a large number of children.")
    };
  }});

ana({ sec: "cascade", inds: [REG, "DM_BRTS"],
  t: ["تسجيل المواليد 99.1%: مين الطفل اللي مش مسجّل؟", "Birth registration at 99.1%: which child is unregistered?"],
  s: ["الـ0.9% محوّلة إلى عدد أطفال في السنة.", "The 0.9% converted into a number of children in a year."],
  ex: { what: ["بيحوّل نسبة المواليد غير المسجلين إلى عدد أطفال على مواليد سنة كاملة.",
               "It converts the share of unregistered births into a number of children on a full year of births."],
        ana: ["زي ما تقول «99% نجحوا» وتنسى إن 1% في مدرسة من ألف طالب معناه عشرة طلبة رسبوا.",
              "Like saying “99% passed” and forgetting that 1% of a thousand students is ten who failed."],
        why: ["لأن الطفل غير المسجّل مش موجود في أي سجل، فمش بيظهر في أي خدمة، والعدد المطلق هو اللي يحدد حجم المشكلة."] },
  run: function () {
    var r = latest(REG, "EGY"), br = latest("DM_BRTS", "EGY");
    if (!r) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var miss = 100 - r.v;
    var kids = br ? miss / 100 * br.v * 1000 : null;
    return {
      html: figs([[t("مسجّل " + r.y, "Registered " + r.y), fmt(r.v, 1), "%", "PT_CHLD_Y0T4_REG · " + r.y],
                  [t("غير مسجّل", "Unregistered"), chkf("A73.miss", miss, 1), "%", t("من المواليد", "of births")],
                  [t("عدد الأطفال", "Children"), kids === null ? "—" : chkf("A73.kids", kids / 1000, 1), kids === null ? "" : t("ألف طفل في السنة", "thousand children a year"), t("على مواليد " + (br ? br.y : "—"), "on " + (br ? br.y : "—") + " births")],
                  [t("الرقم المطلق", "Absolute count"), kids === null ? "—" : fmt(kids, 0), t("طفل", "children"), t("سنوياً", "per year")]]),
      f: "unregistered = 100 − " + fmt(r.v, 1) + " = " + fmt(miss, 1) + "%" +
         (kids === null ? "" : "\nchildren = " + fmt(miss, 1) + "% × " + fmt(br.v * 1000, 0) + " = " + fmt(kids, 0)),
      as: t("النسبة من مسح، وعدد المواليد من تقدير سكاني لسنة مختلفة، فالحاصل تقريب وليس عدّاً.",
            "The share comes from a survey and the births from a population estimate for a different year, so the product is an approximation, not a count."),
      cn: t("99% مسجّلين يعني " + fmt(miss, 1) + "% مش مسجّلين. على مواليد " + (br ? br.y : "—") + "، العدد ده حوالي " + (kids === null ? "—" : fmt(kids, 0)) +
            " طفل في السنة مش موجودين في السجل المدني. النسبة تبدو صغيرة، والعدد المطلق هو حجم المشكلة.",
            "99% registered means " + fmt(miss, 1) + "% are not. On " + (br ? br.y : "—") + " births that is about " + (kids === null ? "—" : fmt(kids, 0)) +
            " children a year who are not in the civil register. The share looks small; the absolute number is the size of the problem.")
    };
  }});

ana({ sec: "cascade", inds: [UHC, DTP3],
  t: ["مؤشر الخدمات الشامل 76 مقابل تحصين 98: الفرق بيقول إيه؟", "The service index at 76 against immunisation at 98: what does the gap say?"],
  s: ["مؤشر مركّب مقابل برنامج واحد، في نفس السنة.", "A composite index against a single programme, in the same year."],
  ex: { what: ["بيقارن مؤشر تغطية خدمات الأم والطفل (مركّب) بتغطية DTP3 (برنامج واحد) في أقرب سنة مشتركة.",
               "It compares the composite reproductive, maternal, newborn and child health coverage index with DTP3 coverage (one programme) in the nearest common year."],
        ana: ["زي ما تقارن متوسط درجات طالب بدرجته في مادة واحدة: المتوسط بيقول الصورة، والمادة بتقول نقطة قوة.",
              "Like comparing a student's average with one subject's mark: the average shows the picture, the subject shows one strength."],
        why: ["لأن الفجوة بتقول إن التحصين وحده مش كفاية لوصف الخدمات، وفيه خدمات تانية بتشد المؤشر لتحت."] },
  run: function () {
    var u = latest(UHC, "EGY"), d = latest(DTP3, "EGY");
    if (!u || !d) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var y = Math.min(u.y, d.y);
    var uv = val(UHC, "EGY", y), dv = val(DTP3, "EGY", y);
    if (uv === null || dv === null) return { html: note(t("لا توجد سنة مشتركة.", "No common year.")) };
    return {
      html: figs([[t("مؤشر الخدمات " + y, "Service index " + y), fmt(uv, 0), "%", "MNCH_UHC_RMNCH · " + y],
                  [t("تحصين DTP3 " + y, "DTP3 " + y), fmt(dv, 0), "%", "IM_DTP3 · " + y],
                  [t("الفجوة", "Gap"), chkf("A74.gap", dv - uv, 0), t("نقطة مئوية", "percentage points"), t("تحصين − مؤشر", "immunisation − index")],
                  [t("نسبة الفجوة من المؤشر", "Gap as share of index"), chkf("A74.rel", (dv - uv) / uv * 100, 1), "%", t("حساب نسبي", "relative")]]),
      f: "gap = " + fmt(dv, 0) + " − " + fmt(uv, 0) + " = " + fmt(dv - uv, 0) + " pp" +
         "\nrelative = " + fmt(dv - uv, 0) + " ÷ " + fmt(uv, 0) + " × 100 = " + fmt((dv - uv) / uv * 100, 1) + "%",
      as: t("المؤشر المركّب بيغطي أربع خدمات (تنظيم الأسرة، رعاية الحمل، الولادة، التحصين)، فمش متوقع إنه يساوي أي برنامج منفرد.",
            "The composite index covers four services (family planning, antenatal care, delivery care, immunisation), so it is not expected to equal any single programme."),
      cn: t("مؤشر الخدمات " + fmt(uv, 0) + " والتحصين " + fmt(dv, 0) + " في " + y + "، بفجوة " + fmt(dv - uv, 0) + " نقطة. الفجوة مش تناقض: التحصين برنامج واحد بيوصل لمعظم الناس، والمؤشر المركّب بيعد كل الخدمات الأربع، فأي خدمة متأخرة بتشد الرقم لتحت.",
            "The service index is " + fmt(uv, 0) + " and immunisation is " + fmt(dv, 0) + " in " + y + ", a gap of " + fmt(dv - uv, 0) + " points. The gap is not a contradiction: immunisation is one programme reaching most people, while the composite index counts all four services, so any lagging service pulls the number down.")
    };
  }});
