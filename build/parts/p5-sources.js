/* ============================================================================
   Part 6: the numbered analyses — infrastructure and the sources screen
   ========================================================================== */
var SECS = [], ANA = [];
function sec(id, ar, en) { SECS.push({ id: id, ar: ar, en: en }); }
function ana(o) { o.n = ANA.length + 1; ANA.push(o); return o; }
function secName(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return t(SECS[i].ar, SECS[i].en); return ""; }

/*__ANALYSES__*/

function anaBody(a) {
  var r = a.run();
  var h = r.html || "";
  if (r.f) h += formula(r.f);
  if (r.as) h += cap("<b>" + t("الافتراض", "Assumption") + ":</b> " + r.as);
  if (r.cn) h += concl(r.cn);
  return h;
}
function anaExplain(a) {
  var e = a.ex;
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" +
      (e.where ? t(e.where[0], e.where[1]) : provInline(a.inds)) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function provInline(inds) {
  if (!inds || !inds.length) return "";
  return inds.map(function (c) {
    var L = latest(c, "EGY");
    return nd(c) + " (" + esc(iname(c)) + (L ? ", " + t("آخر سنة ", "latest ") + L.y : "") + ")";
  }).join(" · ") + " · " + esc(t(META.publisher_ar, META.publisher_en));
}
function anaCard(a) {
  var lbl = t("نسخ رابط التحليل ", "Copy link to analysis ");
  return '<section class="ana" id="a' + a.n + '" data-n="' + a.n + '" data-sec="' + a.sec + '">' +
    '<div class="ana-h"><span class="ana-n" aria-hidden="true">' + a.n + "</span>" +
    '<div><h4 class="ana-t">' + esc(t(a.t[0], a.t[1])) + "</h4>" +
    '<div class="ana-s">' + esc(t(a.s[0], a.s[1])) + "</div></div>" +
    '<button type="button" class="ana-link" data-copy="' + a.n + '" title="' + esc(lbl + a.n) + '" aria-label="' + esc(lbl + a.n) + '">' +
    t("رابط", "Link") + "</button></div>" +
    '<div class="ana-b">' + anaBody(a) + "</div>" + anaExplain(a) + "</section>";
}
function normQ(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/\s+/g, " ").trim();
}
function viewAnalyses() {
  var h = "<h2>" + t("التحليلات المرقّمة", "Numbered analyses") + "</h2>" +
    '<p class="lede">' + t("كل تحليل بيحسب أرقامه من اللقطة المخزّنة، وبيعرض المعادلة والافتراض والخلاصة. مفيش استنتاج عن الأسباب.",
      "Each analysis computes its figures from the stored snapshot and shows the formula, the assumption and the conclusion. None of them infers causes.") + "</p>" + ex("screen:analyses");
  h += '<div class="card"><div class="controls"><div class="ctl-row"><div class="fld" style="flex:1 1 320px">' +
    '<label for="anaQ">' + t("ابحث في التحليلات", "Search the analyses") + '</label>' +
    '<input id="anaQ" type="search" value="' + esc(state.anaQ) + '" placeholder="' +
    esc(t("مثال: تقزّم، وفيات، تحصين، 12", "e.g. stunting, mortality, immunisation, 12")) + '" style="width:100%"></div></div>' +
    '<div class="ctl-notes">' + ex("ctl:export") + "</div></div>";
  h += '<div class="toc">';
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="toc-s"><div class="toc-h">' + esc(t(s.ar, s.en)) + " · " + list.length + "</div><div class=\"toc-l\">" +
      list.map(function (a) { return '<a href="#a' + a.n + '" data-goto="' + a.n + '"><span class="toc-n">' + a.n + "</span>" + esc(t(a.t[0], a.t[1])) + "</a>"; }).join("") +
      "</div></div>";
  });
  h += "</div></div>";
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="sec-h"><h3>' + esc(t(s.ar, s.en)) + "</h3><span><bdi>" + list[0].n + "–" + list[list.length - 1].n + "</bdi></span></div>";
    list.forEach(function (a) {
      a._q = normQ([a.n, a.t[0], a.t[1], a.s[0], a.s[1], (a.inds || []).join(" ")].join(" "));
      h += anaCard(a);
    });
  });
  return h;
}
function applyAnaFilter() {
  var q = normQ(state.anaQ);
  ANA.forEach(function (a) {
    var card = el("a" + a.n); if (!card) return;
    var show = !q || (a._q && a._q.indexOf(q) >= 0);
    card.style.display = show ? "" : "none";
  });
  document.querySelectorAll(".sec-h").forEach(function (sh) {
    var nx = sh.nextElementSibling, any = false;
    while (nx && nx.classList && nx.classList.contains("ana")) {
      if (nx.style.display !== "none") any = true;
      nx = nx.nextElementSibling;
    }
    sh.style.display = any ? "" : "none";
  });
}

/* ---------------- sources & method ---------------- */
function viewSources() {
  var vals = 0, inds = CODES.length;
  CODES.forEach(function (c) { CTC.forEach(function (k) { vals += years(c, k).length; }); });
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>" +
    '<p class="lede">' + t("مين نشر البيانات، بأي ترخيص، إزاي اتسحبت، وإيه اللي هي مش بتقوله.", "Who published the data, under which licence, how it was downloaded, and what it does not say.") + "</p>" +
    ex("screen:sources");
  h += '<div class="card"><h3>' + t("المصدر", "The source") + "</h3>" +
    '<ul class="assump">' +
    '<li><span class="k">' + t("الناشر", "Publisher") + '</span><span class="val">' + esc(t(META.publisher_ar, META.publisher_en)) + "</span></li>" +
    '<li><span class="k">' + t("صفحة البيانات المفتوحة", "Open data page") + '</span><span class="val"><a href="' + esc(META.portal) + '" target="_blank" rel="noopener">' + esc(META.portal) + "</a></span></li>" +
    '<li><span class="k">' + t("مستودع البيانات", "Data Warehouse") + '</span><span class="val"><a href="' + esc(META.warehouse) + '" target="_blank" rel="noopener">' + esc(META.warehouse) + "</a></span></li>" +
    '<li><span class="k">' + t("الواجهة البرمجية (SDMX)", "API (SDMX)") + '</span><span class="val">' + esc(META.api) + "</span></li>" +
    '<li><span class="k">' + t("دليل الواجهة", "API documentation") + '</span><span class="val"><a href="' + esc(META.api_doc) + '" target="_blank" rel="noopener">' + esc(META.api_doc) + "</a></span></li>" +
    '<li><span class="k">' + t("تاريخ سحب اللقطة", "Snapshot downloaded") + '</span><span class="val">' + esc(META.retrieved_utc) + "</span></li>" +
    '<li><span class="k">' + t("حجم اللقطة", "Snapshot size") + '</span><span class="val">' + inds + " " + t("مؤشراً · ", "indicators · ") + CTC.length + " " + t("دولة · ", "countries · ") + vals + " " + t("قيمة", "values") + "</span></li>" +
    '<li><span class="k">' + t("مجموعات البيانات المستخدمة", "Dataflows used") + '</span><span class="val">' + esc(META.flows.join(", ")) + "</span></li>" +
    "</ul>" + ex("method:source") + "</div>";

  h += '<div class="card"><h3>' + t("الترخيص بالحرف", "The licence, exactly") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("<b>البيانات نفسها:</b> CC BY 3.0 IGO — «مجموعة البيانات التي أنت على وشك تنزيلها مرخّصة بموجب ترخيص المشاع الإبداعي نَسب المُصنَّف 3.0 IGO». يعني: الاستخدام مسموح، تجاري وغير تجاري، بشرط نسبة العمل إلى يونيسف.",
               "<b>The datasets:</b> CC BY 3.0 IGO — “The dataset you are about to download is licensed under a Creative Commons Attribution 3.0 IGO license.” That means use is allowed, commercial and non-commercial, with attribution to UNICEF.") + "</li>" +
    "<li>" + t("<b>محتوى موقع يونيسف (نصوص وصور):</b> CC BY-NC 3.0 IGO — غير تجاري. البرنامج هنا بيستخدم أرقام البيانات فقط، ومش بينقل نصوص الموقع ولا صوره.",
               "<b>UNICEF site content (text and images):</b> CC BY-NC 3.0 IGO — non-commercial. This app uses the dataset numbers only; it does not reproduce the site's text or images.") + "</li>" +
    "<li>" + t("<b>نسبة العمل:</b> عند إعادة الاستخدام اكتب: «المصدر: يونيسف، مستودع بيانات يونيسف، عبر SDMX، لقطة " + META.retrieved_utc.slice(0, 10) + "».",
               "<b>Attribution:</b> when reusing, write: “Source: UNICEF Data Warehouse, via SDMX, snapshot " + META.retrieved_utc.slice(0, 10) + "”.") + "</li>" +
    "</ul>" +
    note(t("لو هتستخدم الأرقام في منتج تجاري، الترخيص بيسمح بذلك بشرط الإسناد. راجع صفحة البيانات المفتوحة قبل النشر للتأكد من أي تحديث في الترخيص.",
           "If you use the numbers in a commercial product, the licence allows it with attribution. Check the open-data page before publishing in case the licence has been updated.")) + "</div>";

  var list = CODES.map(function (c) {
    var i = IND[c], cv = coverage(c, "EGY");
    return '<div class="ind-row"><div><b>' + esc(i.en) + '</b><div class="prov">' + nd(c) + " · " + esc(i.unit_en) +
      '</div><div class="prov">' + esc(i.ar) + " · " + esc(i.unit_ar) + "</div></div>" +
      '<div class="prov">' + t("السنوات", "Years") + ": " + i.y0 + "–" + i.y1 + "<br>" +
      t("قيم لمصر", "Egypt values") + ": " + cv.n + "<br>" +
      t("سنوات ناقصة", "Missing years") + ": " + (cv.missing.length ? (cv.missing.length > 10 ? cv.missing.slice(0, 10).join(", ") + " …" : cv.missing.join(", ")) : t("لا يوجد", "none")) +
      (i.missing && i.missing.length ? "<br>" + t("غير متاح في", "not available in") + ": " + esc(i.missing.join(", ")) : "") + "</div>" +
      '<div class="prov">' + t("الأبعاد المختارة", "Dimensions used") + ": " + esc(i.dims) +
      "<br>" + t("نوع البيانات", "Data type") + ": " + esc(t(i.kind === "survey" ? "مسح" : i.kind === "model" ? "تقدير نموذجي" : "بيانات إدارية", i.kind === "survey" ? "survey" : i.kind === "model" ? "modelled estimate" : "administrative")) +
      "<br>" + t("المصدر الفرعي", "Upstream source") + ": " + esc(i.source) +
      (i.note_ar || i.note_en ? "<br>" + esc(t(i.note_ar, i.note_en)) : "") + "</div></div>";
  }).join("");
  h += '<div class="card"><h3>' + t("المؤشرات المستخدمة كما تسميها يونيسف", "The indicators, as UNICEF names them") + "</h3>" +
    '<div class="ind-list">' + list + "</div>" +
    cap(t("الأسماء الرسمية منقولة كما هي من يونيسف، والأسماء العربية ترجمة هذا البرنامج. «الأبعاد المختارة» هي الفلتر اللي اتطلب من الواجهة البرمجية بالحرف: كل مؤشر عنده فئات عمرية أو ثروة أو إقامة متعددة، والبرنامج بيقول أي فئة بيستخدمها (المجموع دايماً).",
          "Official names are copied from UNICEF as they are; the Arabic names are this app's translation. “Dimensions used” is the filter sent to the API literally: every indicator carries several age, wealth or residence bands, and the app states which band it uses (always the total).")) + "</div>";

  h += '<div class="card"><h3>' + t("إزاي اتسحبت البيانات", "How the data were downloaded") + "</h3>" +
    "<p>" + t("كل مجموعة بيانات اتطلبت مرة واحدة من واجهة SDMX بفلتر على الدول الست من سنة 1990، وبعدها اتخزن في الملف نفسه. مفيش أي طلب شبكة وقت التشغيل.",
      "Each dataflow was requested once from the SDMX API with a filter on the six countries from 1990, then stored inside the file. There is no network request at run time.") + "</p>" +
    formula("GET " + META.api + "dataflow/UNICEF/{FLOW}/1.0/EGY+SAU+MAR+JOR+TUR+ZAF\n    ?startPeriod=1990&format=csv\n\nexample:\nGET " + META.api + "dataflow/UNICEF/CME/1.0/EGY+SAU+MAR+JOR+TUR+ZAF\n    ?startPeriod=1990&format=csv") +
    cap(t("الشكل الأول هو المستخدم لكل مجموعة؛ التاني مثال جاهز للنسخ. الملفات الخام اللي اتسحبت محفوظة في مجلد data/raw ومعاها بصمة SHA-256 لكل ملف.",
          "The first form was used for every dataflow; the second is a ready-to-copy example. The raw files that were downloaded are kept in data/raw with a SHA-256 fingerprint for each.")) +
    tbl([t("المجموعة", "Dataflow"), t("الحجم (بايت)", "Bytes"), "SHA-256"],
        META.raw.map(function (r) { return [esc(r.flow), fmt(r.bytes, 0), '<code>' + esc(r.sha256.slice(0, 16)) + "…</code>"]; })) + "</div>";

  h += '<div class="card"><h3>' + t("حدود لازم تعرفها", "Limits you should know") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("<b>تقديرات مش عدّ:</b> وفيات الأطفال والأمهات، والتقزّم وزيادة الوزن، والأنيميا، ومؤشر التغطية — كلها تقديرات نماذج لتعويض نقص التسجيل، فهي أفضل تقدير متاح ومش عدّ دقيق.",
               "<b>Estimates, not counts:</b> child and maternal mortality, stunting and overweight, anaemia, and the coverage index are all model estimates that compensate for incomplete registration. They are the best available estimate, not an exact count.") + "</li>" +
    "<li>" + t("<b>مسوح مش سلاسل:</b> الولادة بإشراف طبي، رعاية الحمل، القيصرية، الهزال، الرضاعة الحصرية، تسجيل المواليد، الزواج المبكر، وعمالة الأطفال بتتقاس في سنوات المسح فقط، والفجوات بينها بتبقى 3–7 سنين.",
               "<b>Surveys, not series:</b> skilled birth attendance, antenatal care, caesarean section, wasting, exclusive breastfeeding, birth registration, child marriage and child labour are measured in survey years only, with 3–7 year gaps.") + "</li>" +
    "<li>" + t("<b>سنوات مختلفة:</b> آخر سنة متاحة مش واحدة لكل مؤشر: 2025 للتحصين، 2024 لوفيات الأطفال والتقزّم والمياه، 2023 لوفيات الأمهات، 2021 لآخر مسح صحي مصري في اللقطة. أي مقارنة بتذكر سنة كل رقم.",
               "<b>Different years:</b> the latest year differs by indicator: 2025 for immunisation, 2024 for child mortality, stunting and water, 2023 for maternal mortality, 2021 for the latest Egyptian health survey in the snapshot. Every comparison names each number's year.") + "</li>" +
    "<li>" + t("<b>سكان من الأمم المتحدة:</b> أرقام السكان والمواليد ومتوسط العمر من التوقعات السكانية للأمم المتحدة (WPP 2024) اللي يونيسف بتنشرها في مستودعها، مش من مسح يونيسف.",
               "<b>Population from the UN:</b> population, births and life expectancy come from the UN World Population Prospects 2024 as carried in UNICEF's warehouse, not from a UNICEF survey.") + "</li>" +
    "<li>" + t("<b>مفيش سبب:</b> البرنامج بيوصف وبيحسب، ومابيقولش إن حاجة سببت حاجة. ارتباط رقمين مش دليل إن واحد سبب التاني.",
               "<b>No causes:</b> the app describes and computes; it does not say one thing caused another. Two numbers moving together is not evidence of cause.") + "</li>" +
    "<li>" + t("<b>مفيش تفصيل داخلي:</b> كل الأرقام على مستوى الدولة. مفيش محافظات ولا مدن، فمش ممكن تحكم على منطقة معينة من هنا.",
               "<b>No subnational detail:</b> every number is national. There are no governorates or cities, so no specific area can be judged from here.") + "</li>" +
    "</ul>" + ex("method:limits") + "</div>";

  h += '<div class="card"><h3>' + t("تحقق بنفسك", "Check it yourself") + "</h3>" +
    "<p>" + t("أي رقم في البرنامج تقدر تتأكد منه في دقيقة: افتح رابط الواجهة البرمجية لمجموعة البيانات، دوّر على الدولة والمؤشر والسنة، وقارن. جدول التغطية في صفحة النظرة العامة بيقول أي سنين موجودة.",
      "Any number in the app can be checked in a minute: open the API link for the dataflow, find the country, indicator and year, and compare. The coverage table on the overview screen says which years exist.") + "</p>" +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sources">' + t("تنزيل كل البيانات CSV", "Download all data as CSV") + "</button></div></div>";
  return h;
}
