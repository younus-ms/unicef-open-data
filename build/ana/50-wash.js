/* ============================================================================
   Section 5 — Water and sanitation (analyses 40–45)
   ========================================================================== */
sec("wash", "المياه والصرف الصحي", "Water and sanitation");
var WALB = "WS_PPL_W-ALB", SALB = "WS_PPL_S-ALB", SSM = "WS_PPL_S-SM";

ana({ sec: "wash", inds: [WALB],
  t: ["مياه الشرب الأساسية: المستوى والترتيب", "Basic drinking water: level and rank"],
  s: ["من 2000 لآخر سنة، ومكان مصر بين الست.", "From 2000 to the latest year, and Egypt's place among the six."],
  ex: { what: ["بيقرا نسبة السكان اللي بيستخدموا مصدر مياه محسّن على بعد 30 دقيقة أو أقل، من 2000 لآخر سنة.",
               "It reads the share of the population using an improved water source within 30 minutes, from 2000 to the latest year."],
        ana: ["زي ما تسأل: فيه حنفية قريبة ونضيفة، ولا الست بتمشي ساعتين كل يوم؟",
              "Like asking: is there a clean tap nearby, or does a woman walk two hours a day?"],
        why: ["المياه القريبة والنضيفة بتقلل الإسهال، وبتفرّج وقت البنات للتعليم بدل الطريق."],
        },
  run: function () {
    var c = chg(WALB, "EGY", 2000, 9999);
    var rows = rankAt(WALB, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), pct(c.a, 1), "", "WS_PPL_W-ALB · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), pct(c.b, 1), "", "WS_PPL_W-ALB · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 1), t("نقطة", "pp"), c.n + " " + t("سنة", "years")],
                  [t("الترتيب", "Rank"), eg ? eg.rank + " / " + rows.length : "—", "", eg ? eg.y + "" : ""]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + " percentage points",
      as: t("تقدير JMP المشترك بين منظمة الصحة العالمية ويونيسف، ومبني على مسوح وبيانات إدارية.",
            "A JMP estimate by WHO and UNICEF, built from surveys and administrative data."),
      cn: t("مياه الشرب الأساسية " + pct(c.b, 1) + " في " + c.y1 + " مقابل " + pct(c.a, 1) + " في " + c.y0 + "، بزيادة " + fmt(Math.abs(c.d), 1) +
            " نقطة. الفجوة المتبقية " + fmt(100 - c.b, 1) + " نقطة، " + (eg && eg.rank === 1 ? "ومصر الأعلى بين الست." : "ومصر في المرتبة " + (eg ? eg.rank : "—") + " بين الست."),
            "Basic drinking water is " + pct(c.b, 1) + " in " + c.y1 + " against " + pct(c.a, 1) + " in " + c.y0 + ", a rise of " + fmt(Math.abs(c.d), 1) +
            " points. The remaining gap is " + fmt(100 - c.b, 1) + " points, " + (eg && eg.rank === 1 ? "and Egypt is the highest of the six." : "and Egypt ranks " + (eg ? eg.rank : "—") + " of the six."))
    };
  }});

ana({ sec: "wash", inds: [SALB],
  t: ["الصرف الصحي الأساسي: المستوى والاتجاه", "Basic sanitation: level and trend"],
  s: ["من 2000 لآخر سنة، مع مكان مصر بين الست.", "From 2000 to the latest year, with Egypt's place among the six."],
  ex: { what: ["بيقرا نسبة السكان اللي بيستخدموا مرحاضاً محسّناً غير مشترك، من 2000 لآخر سنة.",
               "It reads the share of the population using an improved toilet that is not shared, from 2000 to the latest year."],
        ana: ["زي ما تسأل: فيه حمام في البيت، ولا حمام واحد بين خمس أسر؟",
              "Like asking: is there a toilet in the house, or one shared by five families?"],
        why: ["الصرف الصحي أقوى حماية ضد الإسهال، وهو من أكبر أسباب وفيات الأطفال بعد فترة الولادة."],
        },
  run: function () {
    var c = chg(SALB, "EGY", 2000, 9999);
    var rows = rankAt(SALB, 9999);
    var eg = null; rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("في " + c.y0, "In " + c.y0), pct(c.a, 1), "", "WS_PPL_S-ALB · " + c.y0],
                  [t("في " + c.y1, "In " + c.y1), pct(c.b, 1), "", "WS_PPL_S-ALB · " + c.y1],
                  [t("التغير", "Change"), sgn(c.d, 1), t("نقطة", "pp"), c.n + " " + t("سنة", "years")],
                  [t("الترتيب", "Rank"), eg ? eg.rank + " / " + rows.length : "—", "", eg ? eg.y + "" : ""]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + sgn(c.d, 1) + " percentage points",
      as: t("تقدير JMP، ومؤشر «أساسي» يعني مرحاضاً محسّناً غير مشترك، ومش بيقول حاجة عن معالجة المخلفات.",
            "A JMP estimate; “basic” means an improved toilet that is not shared, and says nothing about waste treatment."),
      cn: t("الصرف الصحي الأساسي " + pct(c.b, 1) + " في " + c.y1 + " مقابل " + pct(c.a, 1) + " في " + c.y0 + "، والفرق " + fmt(Math.abs(c.d), 1) +
            " نقطة. " + (eg ? "الترتيب " + eg.rank + " من " + rows.length + "." : ""),
            "Basic sanitation is " + pct(c.b, 1) + " in " + c.y1 + " against " + pct(c.a, 1) + " in " + c.y0 + ", a change of " + fmt(Math.abs(c.d), 1) +
            " points. " + (eg ? "Rank " + eg.rank + " of " + rows.length + "." : ""))
    };
  }});

ana({ sec: "wash", inds: [SSM, SALB],
  t: ["الصرف الآمن: الفجوة عن الأساسي", "Safely managed sanitation: the gap below basic"],
  s: ["نسبة الصرف الآمن مقابل الأساسي، والفرق بينهما.", "The safely managed share against the basic share, and the difference."],
  ex: { what: ["بيقارن نسبة اللي عندهم مرحاض أساسي بنسبة اللي مخلفاتهم بتتعالج بأمان، ويحسب الفرق.",
               "It compares the share with a basic toilet to the share whose waste is treated safely, and computes the difference."],
        ana: ["زي ما تفرّق بين بيت فيه حمام وبيت مخلفات الحمام بتترمي في مكان آمن: الأول شكل، والتاني صحة.",
              "Like the difference between a house with a toilet and one whose waste ends up somewhere safe: the first is appearance, the second is health."],
        why: ["مرحاض من غير معالجة بينقل التلوث للمية الجوفية وللجيران، فالفجوة دي بتقيس الحماية الحقيقية."],
        },
  run: function () {
    var a = latest(SALB, "EGY"), b = latest(SSM, "EGY");
    if (!a || !b) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var gap = a.v - b.v;
    var c = chg(SSM, "EGY", 2000, 9999);
    return {
      html: figs([[t("أساسي " + a.y, "Basic " + a.y), pct(a.v, 1), "", "WS_PPL_S-ALB"],
                  [t("آمن " + b.y, "Safely managed " + b.y), pct(b.v, 1), "", "WS_PPL_S-SM"],
                  [t("الفجوة", "Gap"), fmt(gap, 1), t("نقطة", "pp"), t("أساسي ناقص آمن", "basic minus safe")],
                  [t("تغير الآمن", "Safe change"), c.ok ? sgn(c.d, 1) : "—", t("نقطة", "pp"), c.ok ? c.y0 + "→" + c.y1 : ""]]),
      f: "gap = basic − safely managed = " + fmt(a.v, 1) + " − " + fmt(b.v, 1) + " = " + fmt(gap, 1) + " points",
      as: t("«آمن» يعني مرحاضاً محسّناً غير مشترك ومخلفاته بتُعالج في الموقع أو خارجه. التقدير من JMP.",
            "“Safely managed” means an improved unshared toilet whose waste is treated on or off site. The estimate is from JMP."),
      cn: t("في مصر " + pct(a.v, 1) + " عندهم صرف أساسي (" + a.y + ") لكن " + pct(b.v, 1) + " فقط صرف آمن، أي فجوة " + fmt(gap, 1) +
            " نقطة. الفجوة دي هي مخلفات بتتجمع من غير معالجة كافية، وبتتحول لمشكلة مية وتربة.",
            "In Egypt " + pct(a.v, 1) + " have basic sanitation (" + a.y + ") but only " + pct(b.v, 1) + " have safely managed sanitation, a gap of " + fmt(gap, 1) +
            " points. That gap is waste collected without adequate treatment, turning into a water and soil problem.")
    };
  }});

ana({ sec: "wash", inds: [WALB, SALB],
  t: ["مياه أم صرف: مين متأخر؟", "Water or sanitation: which one lags?"],
  s: ["مقارنة نسبة المياه الأساسية بنسبة الصرف الأساسي في مصر.", "Comparing the basic water share with the basic sanitation share in Egypt."],
  ex: { what: ["بيقارن تغطية المياه بتغطية الصرف في نفس السنة، ويحدد الخدمة المتأخرة.",
               "It compares water coverage with sanitation coverage in the same year and identifies the lagging service."],
        ana: ["زي ما تلاحظ بيت فيه حنفية ونور ومفيش حمام: الخدمة اللي ناقصة هي اللي بتحدد الصحة.",
              "Like noticing a house with a tap and electricity but no toilet: the missing service is the one that decides health."],
        why: ["الاستثمار في المياه لوحده مش كفاية لو الصرف متأخر، لأن التلوث بيحصل عند التخلص من المخلفات."],
        },
  run: function () {
    var a = latest(WALB, "EGY"), b = latest(SALB, "EGY");
    if (!a || !b) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: figs([[t("مياه أساسية " + a.y, "Basic water " + a.y), pct(a.v, 1), "", "WS_PPL_W-ALB"],
                  [t("صرف أساسي " + b.y, "Basic sanitation " + b.y), pct(b.v, 1), "", "WS_PPL_S-ALB"],
                  [t("الفرق", "Difference"), sgn(b.v - a.v, 1), t("نقطة", "pp"), t("صرف ناقص مياه", "sanitation minus water")],
                  [t("الفجوة عن 100%", "Gap to 100%"), fmt(100 - Math.min(a.v, b.v), 1), t("نقطة", "pp"), t("في الأضعف", "on the weaker")]]),
      f: "difference = sanitation − water = " + fmt(b.v, 1) + " − " + fmt(a.v, 1) + " = " + sgn(b.v - a.v, 1),
      as: t("الرقمين من نفس المصدر (JMP) لكن ممكن يكونوا من سنتين مختلفتين، وده مذكور في الجدول.",
            "Both figures come from the same source (JMP) but can be from different years, as the table states."),
      cn: t("المياه الأساسية " + pct(a.v, 1) + " والصرف الأساسي " + pct(b.v, 1) + "، بفرق " + fmt(Math.abs(b.v - a.v), 1) + " نقطة. " +
            (b.v < a.v ? "الصرف هو الخدمة المتأخرة، وده اللي بيفسر استمرار أمراض الإسهال." : "المياه هي الخدمة المتأخرة، وده بحدد أولوية الاستثمار."),
            "Basic water is " + pct(a.v, 1) + " and basic sanitation " + pct(b.v, 1) + ", a difference of " + fmt(Math.abs(b.v - a.v), 1) + " points. " +
            (b.v < a.v ? "Sanitation is the lagging service, which explains continuing diarrhoeal disease." : "Water is the lagging service, which sets the investment priority."))
    };
  }});

ana({ sec: "wash", inds: [SALB, ST],
  t: ["الصرف الصحي والتقزّم: ارتباط بين الست", "Sanitation and stunting: a six-country correlation"],
  s: ["ارتباط بين تغطية الصرف الأساسي ونسبة التقزّم.", "The correlation between basic sanitation coverage and the stunting share."],
  ex: { what: ["بيحسب ارتباط بين تغطية الصرف الأساسي ونسبة التقزّم في الدول الست.",
               "It computes the correlation between basic sanitation coverage and stunting across the six countries."],
        ana: ["زي ما تربط بين وجود حمام في البيت وطول الأطفال: الاثنين بيتأثروا بنفس الظروف، والربط بينهم مش دليل سبب لوحده.",
              "Like linking a household toilet with children's height: both follow the same conditions, and the link alone is not proof of cause."],
        why: ["لو الارتباط قوي، يبقى الاستثمار في الصرف مسار مباشر لتقليل التقزّم، مش رفاهية."],
        },
  run: function () {
    var pairs = [];
    CTC.forEach(function (c) {
      var a = latest(SALB, c), b = latest(ST, c);
      if (a && b) pairs.push([a.v, b.v]);
    });
    var r = pearson(pairs);
    if (r === null) return { html: note(t("عدد الدول غير كافٍ.", "Not enough countries.")) };
    return {
      html: figs([[t("عدد الدول", "Countries"), String(pairs.length), "", "—"],
                  [t("معامل الارتباط", "Correlation"), fmt(r, 3), "", t("بيرسون", "Pearson")],
                  [t("الاتجاه", "Direction"), r > 0 ? t("طردي", "positive") : t("عكسي", "negative"), "", ""],
                  [t("القوة", "Strength"), Math.abs(r) > 0.7 ? t("قوي", "strong") : Math.abs(r) > 0.4 ? t("متوسط", "moderate") : t("ضعيف", "weak"), "", "|r|"]]),
      f: "r = " + fmt(r, 3) + " over n = " + pairs.length,
      as: t("الارتباط على مستوى الدولة (بيئي)، ومش معناه إن كل بيت بلا حمام فيه طفل متقزّم.",
            "A country-level (ecological) correlation; it does not mean every household without a toilet has a stunted child."),
      cn: t("الارتباط " + fmt(r, 3) + " بين تغطية الصرف والتقزّم، وهو " + (Math.abs(r) > 0.7 ? "قوي" : Math.abs(r) > 0.4 ? "متوسط" : "ضعيف") +
            ". " + (r < 0 ? "الاتجاه العكسي متوقع: تغطية صرف أعلى مع تقزّم أقل." : "الاتجاه غير متوقع، وده بيحتاج مراجعة بيانات الدول."),
            "The correlation is " + fmt(r, 3) + " between sanitation coverage and stunting, which is " + (Math.abs(r) > 0.7 ? "strong" : Math.abs(r) > 0.4 ? "moderate" : "weak") +
            ". " + (r < 0 ? "The negative direction is the expected one: more sanitation with less stunting." : "The direction is unexpected and calls for checking the country data."))
    };
  }});

ana({ sec: "wash", inds: [SALB, U5],
  t: ["الصرف الصحي ووفيات الأطفال", "Sanitation and child mortality"],
  s: ["ارتباط بين تغطية الصرف الأساسي ووفيات الأطفال دون الخامسة.", "The correlation between basic sanitation coverage and under-five mortality."],
  ex: { what: ["بيحسب ارتباط بين تغطية الصرف ووفيات الأطفال في الدول الست.",
               "It computes the correlation between sanitation coverage and child mortality across the six."],
        ana: ["زي ما تربط بين وجود صرف صحي في حي وعدد حالات الإسهال في مستشفى: الربط منطقي، لكنه بيتأثر بعوامل تانية كتير.",
              "Like linking a neighbourhood's sanitation with diarrhoea cases at the hospital: the link is plausible but many other factors act too."],
        why: ["المقارنة بتقول إذا كان الصرف عامل مهم في فرق الوفيات بين الدول ولا الفرق بيرجع لخدمات صحية تانية."],
        },
  run: function () {
    var pairs = [];
    CTC.forEach(function (c) {
      var a = latest(SALB, c), b = latest(U5, c);
      if (a && b) pairs.push([a.v, b.v]);
    });
    var r = pearson(pairs);
    if (r === null) return { html: note(t("عدد الدول غير كافٍ.", "Not enough countries.")) };
    return {
      html: figs([[t("عدد الدول", "Countries"), String(pairs.length), "", "—"],
                  [t("معامل الارتباط", "Correlation"), fmt(r, 3), "", t("بيرسون", "Pearson")],
                  [t("الاتجاه", "Direction"), r > 0 ? t("طردي", "positive") : t("عكسي", "negative"), "", ""],
                  [t("القوة", "Strength"), Math.abs(r) > 0.7 ? t("قوي", "strong") : Math.abs(r) > 0.4 ? t("متوسط", "moderate") : t("ضعيف", "weak"), "", "|r|"]]),
      f: "r = " + fmt(r, 3) + " over n = " + pairs.length,
      as: t("ست نقط فقط، ووفيات الأطفال بتتأثر بالصحة والتغذية والتعليم كمان، فالصرف مش العامل الوحيد.",
            "Only six points, and child mortality also depends on health, nutrition and education, so sanitation is not the only factor."),
      cn: t("الارتباط " + fmt(r, 3) + " بين الصرف ووفيات الأطفال، وهو " + (Math.abs(r) > 0.7 ? "قوي" : Math.abs(r) > 0.4 ? "متوسط" : "ضعيف") +
            ". " + (r < -0.4 ? "العلاقة العكسية بتدعم فكرة إن تحسين الصرف بيساهم في خفض وفيات الأطفال." : "العلاقة مش واضحة، ومعناها إن الست دول مختلفة في عوامل تانية أهم."),
            "The correlation is " + fmt(r, 3) + " between sanitation and child mortality, which is " + (Math.abs(r) > 0.7 ? "strong" : Math.abs(r) > 0.4 ? "moderate" : "weak") +
            ". " + (r < -0.4 ? "The negative link supports the idea that better sanitation contributes to fewer child deaths." : "The link is not clear, meaning other factors differ more across the six."))
    };
  }});
