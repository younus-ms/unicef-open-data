/* ============================================================================
   Part 4: shell, and the overview / series / comparison screens
   ========================================================================== */
var TABS = [
 { id: "overview", ar: "نظرة عامة", en: "Overview" },
 { id: "series", ar: "السلاسل الزمنية", en: "Series" },
 { id: "compare", ar: "مقارنة الدول", en: "Country comparison" },
 { id: "simulate", ar: "محاكاة", en: "Simulation" },
 { id: "analyses", ar: "التحليلات", en: "Analyses" },
 { id: "sources", ar: "المصادر والمنهج", en: "Sources & method" }
];
var state = {
  screen: "overview",
  ind: "CME_MRY0T4",
  sel: { EGY: true, SAU: true, MAR: true, JOR: true, TUR: true, ZAF: true },
  sim: { ind: "CME_MRY0T4", cty: "EGY", horizon: 2040, rate: null, target: null },
  anaQ: ""
};
function setHash() {
  var h = "#" + state.screen;
  if (state.screen === "series" || state.screen === "compare") h += "/" + state.ind;
  try { history.replaceState(null, "", h); } catch (e) {}
}
function readHash() {
  var h = (location.hash || "").replace(/^#/, "");
  if (!h) return;
  var parts = h.split("/");
  var s = parts[0];
  if (s === "a" && parts[1]) { state.screen = "analyses"; state.jump = Number(parts[1]); return; }
  for (var i = 0; i < TABS.length; i++) if (TABS[i].id === s) state.screen = s;
  if (parts[1] && IND[parts[1]]) state.ind = parts[1];
}
function renderTabs() {
  var box = el("tabs"); if (!box) return;
  box.innerHTML = TABS.map(function (x) {
    return '<button type="button" role="tab" id="tab-' + x.id + '" data-tab="' + x.id + '" aria-selected="' +
      (state.screen === x.id ? "true" : "false") + '">' + esc(t(x.ar, x.en)) + "</button>";
  }).join("");
}
function renderHead() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.title = t("أطفال مصر والعالم — بيانات يونيسف", "Egypt's children and the world — UNICEF data");
  var ti = el("appTitle"); if (ti) ti.textContent = t("أطفال مصر والعالم", "Egypt's children and the world");
  var sub = el("appSub");
  if (sub) sub.textContent = t("يونيسف · مستودع البيانات · لقطة " + META.retrieved_utc.slice(0, 10),
                              "UNICEF · Data Warehouse · snapshot " + META.retrieved_utc.slice(0, 10));
  var lbl = el("lblDefault"); if (lbl) lbl.textContent = t("اللغة الافتراضية", "Default language");
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === LANG ? "true" : "false");
  });
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
}
function setLang(l) {
  LANG = l === "en" ? "en" : "ar";
  lsSet("unicef.lang", LANG);
  render();
}
function setDefLang(l) {
  DEFLANG = l === "en" ? "en" : "ar";
  lsSet("unicef.deflang", DEFLANG);
  setLang(DEFLANG);
}
function renderFoot() {
  var f = el("foot"); if (!f) return;
  f.innerHTML = '<div class="foot-in">' + t(
    "المصدر: يونيسف — مستودع البيانات، عبر واجهة SDMX. ترخيص البيانات: CC BY 3.0 IGO، ومحتوى الموقع CC BY-NC 3.0 IGO. اللقطة: " + META.retrieved_utc.slice(0, 10) +
    ". البرنامج يعمل بالكامل بدون إنترنت من بيانات مخزّنة داخله، وكل رقم فيه يحمل اسم مؤشره وسنته.",
    "Source: UNICEF Data Warehouse, through its SDMX API. Data licence: CC BY 3.0 IGO; site content: CC BY-NC 3.0 IGO. Snapshot: " + META.retrieved_utc.slice(0, 10) +
    ". The app runs fully offline from data stored inside it, and every figure names its indicator and year.") + "</div>";
}

/* ---------------- overview ---------------- */
var KPI = ["CME_MRY0T4", "CME_MRM0", "MNCH_MMR", "NT_ANT_HAZ_NE2_MOD",
           "IM_DTP3", "MNCH_ANC4", "WS_PPL_S-ALB", "DM_POP_U18"];

function kpiCard(code) {
  var L = latest(code, "EGY");
  if (!L) return '<div class="card kpi"><div class="n">' + esc(iname(code)) + "</div><div class=\"v\">—</div></div>";
  var i = IND[code];
  return '<div class="card kpi">' +
    '<div class="n">' + esc(iname(code)) + "</div>" +
    '<div class="v">' + fmt(L.v, i.dec) + '<span class="u">' + esc(iunit(code)) + "</span></div>" +
    prov(code, L.y, t("مصر", "Egypt")) +
    indEx(code) + "</div>";
}
function overviewFacts() {
  var U5 = "CME_MRY0T4";
  var e = latest(U5, "EGY"), rows = rankAt(U5, 9999);
  var best = rows[0];
  var g = chg(U5, "EGY", 1990, 9999);
  var gains = CTC.map(function (c) { var x = chg(U5, c, 1990, 9999); return { c: c, d: x.ok ? x.d : null, x: x }; })
    .filter(function (r) { return r.d !== null; }).sort(function (a, b) { return a.d - b.d; });
  var st = latest("NT_ANT_HAZ_NE2_MOD", "EGY");
  var stRank = rankOf("NT_ANT_HAZ_NE2_MOD", "EGY", 9999, "asc");
  var dtp = latest("IM_DTP3", "EGY");
  var kids = latest("DM_POP_U18", "EGY"), pop = latest("DM_POP_TOT", "EGY");
  var items = [];
  if (e && best) items.push(t(
    "وفيات الأطفال دون الخامسة في مصر " + fmt(e.v, 1) + " لكل 1000 مولود حي (" + e.y + ")، مقابل " +
      fmt(best.v, 1) + " في " + cname(best.cty) + " (" + best.y + ") وهي الأقل بين الست دول؛ الفرق " + fmt(e.v - best.v, 1) + " لكل 1000.",
    "Under-five mortality in Egypt is " + fmt(e.v, 1) + " per 1,000 live births (" + e.y + "), against " +
      fmt(best.v, 1) + " in " + cname(best.cty) + " (" + best.y + "), the lowest of the six; the gap is " + fmt(e.v - best.v, 1) + " per 1,000."));
  if (g.ok && gains.length) items.push(t(
    "من " + g.y0 + " لـ" + g.y1 + " نزل الرقم في مصر " + fmt(Math.abs(g.d), 1) + " لكل 1000، أي " +
      pct(Math.abs(g.pct), 0) + "؛ أكبر انخفاض كان في " + cname(gains[0].c) + " (" + fmt(Math.abs(gains[0].d), 1) + ") وأقل انخفاض في " + cname(gains[gains.length - 1].c) + " (" + fmt(Math.abs(gains[gains.length - 1].d), 1) + ").",
    "Between " + g.y0 + " and " + g.y1 + " Egypt's figure fell by " + fmt(Math.abs(g.d), 1) + " per 1,000, or " +
      pct(Math.abs(g.pct), 0) + "; the largest fall was in " + cname(gains[0].c) + " (" + fmt(Math.abs(gains[0].d), 1) + ") and the smallest in " + cname(gains[gains.length - 1].c) + " (" + fmt(Math.abs(gains[gains.length - 1].d), 1) + ")."));
  if (st) items.push(t(
    "التقزّم عند الأطفال دون الخامسة في مصر " + pct(st.v) + " (" + st.y + ")" +
      (stRank ? "، وهي المرتبة " + stRank.rank + " من " + rows.length + " بالترتيب من الأقل للأعلى" : "") + ".",
    "Stunting among children under five in Egypt is " + pct(st.v) + " (" + st.y + ")" +
      (stRank ? ", ranking " + stRank.rank + " of " + rows.length + " from lowest to highest" : "") + "."));
  if (dtp) items.push(t(
    "تغطية الجرعة الثالثة من لقاح DTP " + pct(dtp.v, 0) + " (" + dtp.y + "). الرقم قريب من الكمال، والفجوة المتبقية هي الأسر اللي مابتوصلهاش الخدمة.",
    "DTP3 coverage is " + pct(dtp.v, 0) + " (" + dtp.y + "). That is close to universal, and the remaining gap is the households the service does not reach."));
  if (kids && pop) items.push(t(
    "عدد من هم دون 18 سنة في مصر " + fmt(kids.v, 1) + " مليون (" + kids.y + ")، أي " + pct(kids.v / pop.v * 100, 1) + " من سكان " + fmt(pop.v, 1) + " مليون.",
    "There are " + fmt(kids.v, 1) + " million people under 18 in Egypt (" + kids.y + "), which is " + pct(kids.v / pop.v * 100, 1) + " of a population of " + fmt(pop.v, 1) + " million."));
  return items;
}
function viewOverview() {
  var h = "<h2>" + t("أطفال مصر في أرقام", "Egypt's children in numbers") + "</h2>" +
    '<p class="lede">' + t(
      "آخر رقم نشرته يونيسف لكل مؤشر، مع اسم المؤشر وسنته تحت كل رقم. اضغط «شرح مبسط» تحت أي رقم لو عايز تعرف هو بيقيس إيه.",
      "The latest number UNICEF published for each indicator, with the indicator name and year under every figure. Open “Plain explanation” under any figure to see what it measures.") + "</p>" +
    ex("screen:overview");
  h += '<div class="grid g4">' + KPI.map(kpiCard).join("") + "</div>";

  var items = overviewFacts();
  if (items.length) {
    h += '<div class="card"><h3>' + t("خمس جمل محسوبة من الأرقام فوق", "Five sentences computed from the numbers above") + "</h3><ul class=\"plain\">" +
      items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      cap(t("كل جملة محسوبة من اللقطة المخزّنة؛ مفيش استنتاج عن الأسباب، ومفيش مقارنة بين مؤشرين مختلفين في جملة واحدة.",
            "Each sentence is computed from the stored snapshot; none of them infers a cause, and none compares two different indicators in one sentence.")) + "</div>";
  }

  var y0 = 1990, y1 = IND.CME_MRY0T4.y1;
  var pts = [];
  for (var y = y0; y <= y1; y++) pts.push([y, val("CME_MRY0T4", "EGY", y)]);
  h += '<div class="card"><h3>' + t("وفيات الأطفال دون الخامسة في مصر", "Under-five mortality in Egypt") + "</h3>" +
    svgLine([{ label: t("مصر", "Egypt"), color: COLORS[0], pts: pts }], { y0: y0, y1: y1, dec: 1, aria: t("وفيات الأطفال دون الخامسة", "Under-five mortality") }) +
    cap(t("مؤشر <code>CME_MRY0T4</code>، مصر، " + y0 + "–" + y1 + "، لكل 1000 مولود حي. النقط هي السنوات المنشورة فقط.",
          "Indicator <code>CME_MRY0T4</code>, Egypt, " + y0 + "–" + y1 + ", per 1,000 live births. Dots are published years only.")) +
    ex("chart:overview-u5") + "</div>";

  var rows = CODES.map(function (code) {
    var c = coverage(code, "EGY");
    return [esc(iname(code)) + '<div class="prov">' + nd(code) + "</div>", c.y0 === null ? "—" : String(c.y0),
      c.y1 === null ? "—" : String(c.y1), String(c.n), c.missing.length ? '<span class="badge missing">' + c.missing.length + "</span>" : '<span class="badge">0</span>',
      c.missing.length ? (c.missing.length > 12 ? c.missing.slice(0, 12).join(", ") + " …" : c.missing.join(", ")) : t("لا يوجد", "none")];
  });
  h += '<div class="card"><h3>' + t("تغطية البيانات لمصر", "Data coverage for Egypt") + "</h3>" +
    tbl([t("المؤشر", "Indicator"), t("أول سنة", "First year"), t("آخر سنة", "Last year"), t("سنوات فيها رقم", "Years with a number"),
         t("سنوات ناقصة", "Missing years"), t("السنوات الناقصة", "The missing years")], rows) +
    cap(t("محسوب من اللقطة المخزّنة. «سنوات ناقصة» هي السنوات بين أول وآخر سنة منشورة وليس فيها رقم. مؤشرات المسوح ناقصة بطبيعتها لأنها تُقاس في سنوات المسح فقط.",
          "Computed from the stored snapshot. “Missing years” are years between the first and last published year that carry no number. Survey indicators are sparse by design because they are measured in survey years only.")) +
    ex("table:coverage") +
    '<div class="ctl-notes">' + ex("ctl:export") + '<button type="button" class="dl" data-csv="overview">' +
    t("تنزيل جدول التغطية CSV", "Download coverage CSV") + "</button></div></div>";
  return h;
}

/* ---------------- series ---------------- */
function viewSeries() {
  var code = state.ind, i = IND[code];
  var R = { y0: i.y0, y1: i.y1 };
  var startOpts = [R.y0].concat([2000, 2005, 2010, 2015, 2020].filter(function (y) { return y > R.y0 && y < R.y1; }));
  var from = state.from !== undefined && state.from >= R.y0 ? state.from : R.y0;
  var sel = CTC.filter(function (c) { return state.sel[c]; });
  var lines = sel.map(function (c) {
    var pts = [];
    for (var y = from; y <= R.y1; y++) pts.push([y, val(code, c, y)]);
    return { label: cname(c), color: ctyColor(c), pts: pts };
  });
  var h = "<h2>" + t("السلاسل الزمنية", "Time series") + "</h2>" +
    '<p class="lede">' + t("اختر مؤشراً ودولاً، وشوف كل سنة برقمها. الفراغات بتفضل فراغات.",
      "Pick an indicator and countries, and see every year with its number. Gaps stay gaps.") + "</p>" + ex("screen:series");
  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("اختيارات هذا الرسم", "This chart's settings") + "</div>" +
    '<div class="ctl-row"><div class="fld"><label for="indSel">' + t("المؤشر", "Indicator") + '</label><select id="indSel">' +
    CODES.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + " (" + esc(iunit(c)) + ")</option>"; }).join("") +
    "</select></div>" +
    '<div class="fld"><label for="fromSel">' + t("من سنة", "From year") + '</label><select id="fromSel">' +
    startOpts.map(function (y) { return '<option value="' + y + '"' + (y === from ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label>' + t("الدول", "Countries") + '</label><div class="chips" id="ctyChips">' +
    CTC.map(function (c) { return '<button type="button" class="chip" data-cty="' + c + '" aria-pressed="' + (state.sel[c] ? "true" : "false") + '">' + esc(cname(c)) + "</button>"; }).join("") +
    "</div></div></div>" +
    '<div class="ctl-notes">' + ex("ctl:indicator") + ex("ctl:countries") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(iname(code)) + " · " + esc(iunit(code)) + " · " + esc(t("نوع البيانات: ", "data type: ") + t(i.kind === "survey" ? "مسح" : i.kind === "model" ? "تقدير نموذجي" : "بيانات إدارية", i.kind === "survey" ? "survey" : i.kind === "model" ? "modelled estimate" : "administrative")) + "</span></div>" +
    legend(lines) + svgLine(lines, { y0: from, y1: R.y1, dec: i.dec, aria: iname(code) }) +
    cap(t("مؤشر <code>" + code + "</code>، " + from + "–" + R.y1 + "، يونيسف. النقط هي السنوات المنشورة فقط؛ الخط بيقف عند السنة الناقصة ويكمل بعدها.",
          "Indicator <code>" + code + "</code>, " + from + "–" + R.y1 + ", UNICEF. Dots are published years only; the line stops at a missing year and resumes after it.")) +
    ex("chart:series") + "</div>";

  var head = [t("السنة", "Year")].concat(sel.map(function (c) { return esc(cname(c)); }));
  var rows = [];
  for (var y = from; y <= R.y1; y++) {
    var r = [String(y)];
    sel.forEach(function (c) {
      var v = val(code, c, y);
      r.push(v === null ? { html: "—", cls: "miss" } : { html: fmt(v, i.dec), cls: "num" });
    });
    rows.push(r);
  }
  h += '<div class="card"><h3>' + t("نفس الأرقام في جدول", "The same numbers in a table") + "</h3>" + tbl(head, rows) + ex("table:series");
  var missNotes = sel.map(function (c) {
    var cv = coverage(code, c);
    if (!cv.missing.length) return null;
    return "<li><b>" + esc(cname(c)) + "</b>: " + cv.missing.length + " " + t("سنة ناقصة بين " + cv.y0 + " و" + cv.y1 + " — ", "missing years between " + cv.y0 + " and " + cv.y1 + " — ") + cv.missing.join(", ") + "</li>";
  }).filter(Boolean);
  if (missNotes.length) h += note(t("سنوات بلا رقم منشور (لم تُملأ ولم تُقدَّر هنا):", "Years with no published number (not filled, not estimated here):") + '<ul class="plain">' + missNotes.join("") + "</ul>");
  h += '<div class="ctl-notes"><button type="button" class="dl" data-csv="series">' + t("تنزيل هذه السلسلة CSV", "Download this series CSV") + "</button></div></div>";
  return h;
}

/* ---------------- compare ---------------- */
function viewCompare() {
  var code = state.ind, i = IND[code];
  var rows = rankAt(code, 9999);
  var top = rows[0], bot = rows[rows.length - 1];
  var h = "<h2>" + t("مقارنة الدول", "Country comparison") + "</h2>" +
    '<p class="lede">' + t("نفس المؤشر في الست دول، كل دولة بآخر سنة عندها. سنة كل رقم مكتوبة جنبه.",
      "The same indicator for the six countries, each at its own latest year. Every number carries its year.") + "</p>" + ex("screen:compare");
  h += '<div class="card"><div class="controls"><div class="ctl-h"><span class="ctl-i">▦</span>' +
    t("اختيار المؤشر", "Indicator choice") + '</div><div class="ctl-row"><div class="fld"><label for="indSelC">' +
    t("المؤشر", "Indicator") + '</label><select id="indSelC">' +
    CODES.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") +
    "</select></div></div><div class=\"ctl-notes\">" + ex("ctl:indicator") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(iname(code)) + " · " + esc(iunit(code)) +
    (i.missing && i.missing.length ? " · " + esc(t("ناقص في: ", "not available in: ") + i.missing.map(cname).join(", ")) : "") + "</span></div>" +
    (rows.length ? svgBars(rows.map(function (r) { return { label: cname(r.cty), v: r.v, year: r.y, color: ctyColor(r.cty) }; }), { dec: i.dec, aria: iname(code) }) : note(t("لا توجد بيانات لهذا المؤشر.", "No data for this indicator."))) +
    cap(t("آخر سنة متاحة لكل دولة على حدة، مؤشر <code>" + code + "</code>. الأعمدة مش كلها من نفس السنة، والمحور الرأسي بيبدأ من صفر.",
          "Each country's own latest available year, indicator <code>" + code + "</code>. The bars are not all from the same year, and the axis starts at zero.")) +
    ex("chart:compare") + "</div>";

  var trows = rows.map(function (r) {
    return ["<b>" + esc(cname(r.cty)) + "</b>", fmt(r.v, i.dec) + ' <span class="prov">' + esc(iunit(code)) + "</span>", String(r.y),
      String(coverage(code, r.cty).n), fmt(r.v - bot.v, i.dec), fmt(top.v - r.v, i.dec)];
  });
  h += '<div class="card"><h3>' + t("الأرقام والفرق", "The numbers and the gaps") + "</h3>" +
    tbl([t("الدولة", "Country"), t("القيمة", "Value"), t("السنة", "Year"), t("سنوات متاحة", "Years available"),
         t("الفرق عن الأقل", "Gap to lowest"), t("الفرق عن الأعلى", "Gap to highest")], trows) +
    cap(t("الفرق محسوب من القيم المعروضة في نفس الجدول، مش من سنة واحدة موحدة. المؤشرات اللي رقمها أعلى أفضل (زي التحصين) واللي رقمها أعلى أسوأ (زي وفيات الأطفال) الاتنين معروضين بنفس الشكل، والاتجاه مكتوب في شرح المؤشر.",
          "Gaps are computed from the values shown in this table, not from one common year. Indicators where higher is better (immunisation) and where higher is worse (child mortality) are shown the same way; the direction is stated in the indicator's explanation.")) +
    ex("table:compare") + '<div class="ctl-notes"><button type="button" class="dl" data-csv="compare">' +
    t("تنزيل المقارنة CSV", "Download comparison CSV") + "</button></div></div>";
  return h;
}
