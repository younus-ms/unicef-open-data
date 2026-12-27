/* ============================================================================
   Part 3: what each indicator measures, in plain words (1 of 2)
   ========================================================================== */
var INDEX = {};
INDEX.CME_MRY0T4 = {
  what: ["بيعدّ الأطفال اللي بيموتوا قبل ما يكملوا خمس سنين، من كل 1000 طفل بيتولدوا أحياء.",
         "Counts the children who die before their fifth birthday, out of every 1,000 born alive."],
  ana: ["زي ما تقول: من كل 1000 طفل اتولدوا في سنة، كام واحد مشفش عيد ميلاده الخامس. الرقم أقل معناه أطفال أكتر بيكملوا.",
        "Like saying: of every 1,000 children born in a year, how many never saw their fifth birthday. A lower number means more children survive."],
  where: ["تقدير من فريق الأمم المتحدة المشترك لوفيات الأطفال (UN IGME)، مبني على تسجيل الوفيات والمسوح معاً. مش عدّ مباشر.",
          "A UN Inter-agency Group for Child Mortality Estimation (UN IGME) estimate, built from vital registration and surveys together. Not a direct count."],
  why: ["ده أقوى مؤشر واحد على حالة الطفولة، لأنه بيجمع نتيجة الصحة والتغذية والمياه والتحصين والفقر في رقم واحد.",
        "This is the strongest single indicator of how children are doing, because it sums up health, nutrition, water, immunisation and poverty in one number."]
};
INDEX.CME_MRM0 = {
  what: ["بيعدّ وفيات الأطفال في أول 28 يوم من العمر، من كل 1000 مولود حي.",
         "Counts deaths in the first 28 days of life, per 1,000 live births."],
  ana: ["زي ما تتابع أول شهر في حياة طفل: الأسبوع الأول تحديداً هو أخطر فترة في حياته كلها.",
        "Like watching a baby's first month: the first week in particular is the most dangerous period of a person's whole life."],
  where: ["تقدير UN IGME من نفس منظومة وفيات الأطفال، ومتاح لكل سنة من 1990.",
          "A UN IGME estimate from the same child-mortality system, available for every year since 1990."],
  why: ["وفيات حديثي الولادة بتعتمد على جودة الولادة والرعاية في أول أيام، فبتقول حاجة مختلفة عن وفيات الأطفال الأكبر.",
        "Neonatal deaths depend on the quality of delivery and care in the first days, so they say something different from deaths of older children."]
};
INDEX.CME_SBR = {
  what: ["بيعدّ الأطفال اللي بيتولدوا ميتين بعد 28 أسبوع حمل، من كل 1000 ولادة.",
         "Counts babies born dead after 28 weeks of pregnancy, per 1,000 births."],
  ana: ["زي ما تعدّ المحاصيل اللي بتضيع قبل الحصاد: مش مولود عاش، لكنه كان طفل كامل في بطن أمه.",
        "Like counting crops lost before harvest: not a child who lived, but a fully formed baby in the womb."],
  where: ["تقدير UN IGME، والبيانات متاحة من 2000 فقط، فأي كلام عن السبعينات غير مدعوم هنا.",
          "A UN IGME estimate; data are available only from 2000, so any claim about the 1970s is not supported here."],
  why: ["الإملاص مشكلة مسكوت عنها لأن الطفل مش بيتسجل كمولود ولا كوفاة، والرقم بيقول حجمها الحقيقي.",
        "Stillbirth is an under-counted loss because the baby is registered neither as a birth nor as a death; this number shows its real size."]
};
INDEX.MNCH_MMR = {
  what: ["بيعدّ وفيات الأمهات أثناء الحمل أو الولادة أو في أول 42 يوم بعدها، من كل 100000 مولود حي.",
         "Counts mothers who die during pregnancy, childbirth or within 42 days after, per 100,000 live births."],
  ana: ["زي ما تحسب نسبة حوادث الطريق لكل 100 ألف عربية بتسافر: مش عدد الحوادث، لكن خطر الطريق نفسه.",
        "Like computing road crashes per 100,000 cars on the road: not the number of crashes, but the risk of the road itself."],
  where: ["تقدير فريق الأمم المتحدة لتقدير وفيات الأمهات (MMEIG) من 2000، والناشر الأصلي منظمة الصحة العالمية عبر مستودع يونيسف.",
          "A UN Maternal Mortality Estimation Inter-agency Group (MMEIG) estimate from 2000, published by WHO and carried by the UNICEF warehouse."],
  why: ["كل وفاة أم بتخلف أطفال بدون رعاية، فالرقم مؤشر على نظام الولادة كله مش على الأمهات بس.",
        "Every mother's death leaves children without care, so this measures the whole delivery system, not only mothers."]
};
INDEX.MNCH_SAB = {
  what: ["نسبة الولادات اللي حضرها طبيب أو ممرضة أو قابلة مدربة، من كل الولادات.",
         "The share of births attended by a doctor, nurse or trained midwife, out of all births."],
  ana: ["زي ما تسأل: مين كان موجود في الغرفة وقت الولادة، شخص مدرب ولا لأ؟",
        "Like asking: who was in the room at the delivery, a trained person or not?"],
  where: ["من المسوح الصحية الوطنية (DHS وMICS وغيرها)، فالأرقام موجودة في سنوات المسح فقط مش كل سنة.",
          "From national health surveys (DHS, MICS and others), so numbers exist only in survey years, not every year."],
  why: ["وجود شخص مدرب وقت الولادة هو أرخص وأسرع تدخل بينقذ حياة الأم والطفل معاً.",
        "A trained attendant at birth is the cheapest, fastest intervention that saves both mother and baby."]
};
INDEX.MNCH_ANC4 = {
  what: ["نسبة الحوامل اللي حصلن على أربع زيارات رعاية حمل على الأقل خلال آخر حمل.",
         "The share of pregnant women who had at least four antenatal care visits during their last pregnancy."],
  ana: ["زي ما تروح للدكتور أربع مرات على الأقل في الحمل: كل زيارة بتلقط مشكلة قبل ما تكبر.",
        "Like seeing a doctor at least four times in a pregnancy: each visit catches a problem before it grows."],
  where: ["من المسوح الوطنية، وسنواتها هي سنوات المسح فقط.",
          "From national surveys; the years are survey years only."],
  why: ["رعاية الحمل هي البوابة اللي منها بتتعرف مخاطر الأم وتتعطى المكملات والفحوصات قبل الولادة.",
        "Antenatal care is the gateway where the mother's risks are found and supplements and tests are given before delivery."]
};
INDEX.MNCH_CSEC = {
  what: ["نسبة الولادات اللي بتتم بعملية قيصرية من كل الولادات.",
         "The share of births delivered by caesarean section out of all births."],
  ana: ["زي ما تعدّ كام طفل اتولد بعملية من كل 100: العملية تنقذ حياة لما تكون محتاجة، وبتزيد الخطر لما تكون بلا داعي.",
        "Like counting how many of every 100 births were surgical: the operation saves a life when needed and adds risk when it is not."],
  where: ["من المسوح الوطنية. الرقم بيقيس الاستخدام مش الحاجة الطبية، فمش ممكن نحكم منه لو العملية كانت ضرورية ولا لأ.",
          "From national surveys. It measures use, not medical need, so it cannot tell whether each operation was necessary."],
  why: ["النسبة العالية جداً معناها موارد بتتصرف ومخاطر بتتعرض لها أمهات ومواليد من غير سبب طبي واضح.",
        "A very high rate means resources spent and risks taken by mothers and babies without a clear medical reason."]
};
INDEX.MNCH_UHC_RMNCH = {
  what: ["مؤشر مركب من 0 لـ100 بيقيس تغطية الخدمات الأساسية للأمومة والمواليد والأطفال.",
         "A composite index from 0 to 100 measuring coverage of essential maternal, newborn and child health services."],
  ana: ["زي ما تعمل درجة من كذا مادة في المدرسة: مش بتقيس مادة واحدة، لكن مجموع المواد مع بعض.",
        "Like a grade averaged across school subjects: it does not measure one subject but the sum of them together."],
  where: ["من منظمة الصحة العالمية عبر مستودع يونيسف، من 2000 لآخر سنة.",
          "From WHO, carried by the UNICEF warehouse, from 2000 to the latest year."],
  why: ["بيقول بسرعة: نظام الخدمات بيغطي كام من الحزمة الأساسية، بدل ما تبص على مؤشر واحد وحد.",
        "It answers quickly: how much of the basic package does the system cover, instead of looking at one indicator alone."]
};
INDEX.NT_ANT_HAZ_NE2_MOD = {
  what: ["نسبة الأطفال دون الخامسة اللي طولهم أقل من المعتاد لعمرهم بشكل كبير (التقزّم).",
         "The share of children under five whose height is far below what is expected for their age (stunting)."],
  ana: ["زي ما تقيس طول طفل جنب حيطة فيها علامات لكل عمر: لو أقصر من علامته بكتير، يبقى فيه مشكلة تغذية مزمنة.",
        "Like measuring a child against a wall marked by age: far below the mark means a chronic nutrition problem."],
  where: ["تقدير نموذجي مشترك من يونيسف ومنظمة الصحة العالمية والبنك الدولي (JME)، من 2000، لكل سنة.",
          "A joint modelled estimate from UNICEF, WHO and the World Bank (JME), from 2000, for every year."],
  why: ["التقزّم بيأثر على نمو المخ والتحصيل الدراسي والإنتاج في الكبر، فهو مش مشكلة شكل بس.",
        "Stunting affects brain development, schooling and adult productivity, so it is not only a question of appearance."]
};
INDEX.NT_ANT_WHZ_NE2 = {
  what: ["نسبة الأطفال دون الخامسة اللي وزنهم أقل من المعتاد لطولهم (الهزال).",
         "The share of children under five whose weight is too low for their height (wasting)."],
  ana: ["زي ما تشوف طفل نحيف جداً بالنسبة لطوله: ده نقص تغذية حاد، مش تراكم سنين.",
        "Like seeing a child who is very thin for their height: that is acute malnutrition, not years of accumulation."],
  where: ["من المسوح الوطنية، فالأرقام في سنوات المسح فقط، وممكن تختلف من مسح لمسح.",
          "From national surveys, so numbers exist in survey years only and can differ from survey to survey."],
  why: ["الهزال خطر قصير الأجل على الحياة، وبيتغير بسرعة، عكس التقزّم اللي بيتراكم.",
        "Wasting is a short-term threat to life and changes quickly, unlike stunting which accumulates."]
};
INDEX.NT_ANT_WHZ_PO2_MOD = {
  what: ["نسبة الأطفال دون الخامسة اللي وزنهم أعلى من المعتاد لطولهم (زيادة الوزن).",
         "The share of children under five whose weight is too high for their height (overweight)."],
  ana: ["زي ما تلاحظ طفل وزنه أكبر من اللي طوله يستحمله: مش كبر، ده حمل زيادة على الجسم.",
        "Like noticing a child heavier than their height can carry: not growth, but extra load on the body."],
  where: ["تقدير نموذجي مشترك (JME) من 2000 لكل سنة.",
          "A joint modelled estimate (JME), from 2000 for every year."],
  why: ["زيادة الوزن في الطفولة بتزيد احتمال السكري والضغط في الكبر، وبتظهر في نفس البلد اللي فيه تقزّم.",
        "Childhood overweight raises the risk of diabetes and high blood pressure later, and appears in the same country that has stunting."]
};
INDEX.NT_BF_EXBF = {
  what: ["نسبة الرضّع من عمر 0 لـ5 أشهر اللي بيتغذوا على لبن الأم فقط، من غير مية ولا أي سائل أو طعام تاني.",
         "The share of infants aged 0–5 months fed only breast milk, with no water or any other liquid or food."],
  ana: ["زي ما تسأل: الطفل ده بيشرب إيه؟ لو لبن الأم بس، يبقى رضاعة حصرية. أي حاجة تانية بتلغي الوصف.",
        "Like asking: what does this baby drink? If only breast milk, it is exclusive. Anything else cancels the label."],
  where: ["من المسوح الوطنية (24 ساعة سابقة للمقابلة)، فالأرقام في سنوات المسح فقط.",
          "From national surveys (recall of the previous 24 hours), so numbers exist in survey years only."],
  why: ["الرضاعة الحصرية بتحمي من الإسهال والالتهابات في أخطر شهور عمر الطفل، ومجانية.",
        "Exclusive breastfeeding protects against diarrhoea and infection in the most dangerous months of life, and costs nothing."]
};
INDEX.NT_ANE_WOM_15_49_MOD = {
  what: ["نسبة النساء في سن 15–49 اللي عندهم أنيميا (نقص الهيموجلوبين).",
         "The share of women aged 15–49 with anaemia (low haemoglobin)."],
  ana: ["زي ما تقيس نسبة الحديد في دم مجموعة من الأمهات: الرقم بيقول كام واحدة بتوصل للولادة وهي مرهقة.",
        "Like measuring iron in the blood of a group of mothers: the number says how many reach delivery already depleted."],
  where: ["تقدير منظمة الصحة العالمية (GHO) عبر مستودع يونيسف، من 2000 لكل سنة.",
          "A WHO Global Health Observatory estimate carried by the UNICEF warehouse, from 2000 for every year."],
  why: ["أنيميا الأم بترفع خطر الولادة المبكرة والوزن المنخفض، وبتقلل قدرة الأم على الرعاية.",
        "Maternal anaemia raises the risk of preterm birth and low birth weight, and reduces a mother's capacity to care."]
};
INDEX.IM_DTP3 = {
  what: ["نسبة الرضّع اللي خدوا الجرعة الثالثة من لقاح الدفتيريا والتيتانوس والسعال الديكي.",
         "The share of infants who received the third dose of diphtheria, tetanus and pertussis vaccine."],
  ana: ["زي ما تعدّ كام طفل كمّل كورس التطعيم لآخره: الجرعة الأولى سهلة، والتالتة هي اللي بتقول إن النظام شغال.",
        "Like counting how many children finished the vaccine course: the first dose is easy, the third shows the system works."],
  where: ["تقدير WHO/UNICEF (WUENIC) من تقارير الدول والمسوح، من 1990 لآخر سنة.",
          "The WHO/UNICEF estimate (WUENIC) from country reports and surveys, from 1990 to the latest year."],
  why: ["DTP3 مؤشر على قوة نظام التحصين كله: لو الطفل خد التالتة، يبقى النظام وصله تلات مرات.",
        "DTP3 indicates the strength of the whole immunisation system: if a child got the third dose, the system reached them three times."]
};
INDEX.IM_MCV1 = {
  what: ["نسبة الرضّع اللي خدوا الجرعة الأولى من لقاح الحصبة.",
         "The share of infants who received the first dose of measles-containing vaccine."],
  ana: ["زي ما تعدّ كام طفل محمي من مرض سريع الانتشار: الحصبة أول حاجة بتظهر لما التغطية تقل.",
        "Like counting how many children are protected from a fast-spreading disease: measles is the first thing to appear when coverage falls."],
  where: ["تقدير WHO/UNICEF (WUENIC)، من 1990 لآخر سنة.",
          "The WHO/UNICEF estimate (WUENIC), from 1990 to the latest year."],
  why: ["الحصبة من أسرع الأمراض انتشاراً، وتغطيتها بتحمي الطفل واللي حواليه اللي مش قادرين يتطعموا.",
        "Measles spreads faster than almost anything, and its coverage protects the child and those around them who cannot be vaccinated."]
};
INDEX.IM_MCV2 = {
  what: ["نسبة الأطفال اللي خدوا الجرعة الثانية من لقاح الحصبة حسب جدول كل دولة.",
         "The share of children who received the second measles dose as scheduled nationally."],
  ana: ["زي الجرعة التانية من دوا: الأولى بتفتح الباب، والتانية بتقفل.",
        "Like the second dose of a medicine: the first opens the door, the second closes it."],
  where: ["تقدير WHO/UNICEF (WUENIC)، من 2000، والسن المستهدف بيختلف من دولة لدولة.",
          "The WHO/UNICEF estimate (WUENIC), from 2000; the target age differs by country."],
  why: ["الجرعة التانية هي اللي بتقفل فجوة المناعة، والفاقد بين الجرعتين بيكشف ضعف المتابعة.",
        "The second dose closes the immunity gap, and the drop-off between doses exposes weak follow-up."]
};
