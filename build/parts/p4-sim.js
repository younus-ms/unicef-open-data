/* ============================================================================
   Part 5: simulation (arithmetic projections, labelled as such)
   ========================================================================== */
var SIM_INDS = CODES.filter(function (c) { return years(c, "EGY").length >= 4; });
var ADDITIVE = { DM_POP_U18: 1, DM_POP_TOT: 1, DM_BRTS: 1, DM_LIFE_EXP: 1 };
function isAdditive(code) { return !!ADDITIVE[code]; }
function isPct(code) { return /^(MNCH_SAB|MNCH_ANC4|MNCH_CSEC|NT_|IM_|WS_|PT_)/.test(code); }
function histRate(code, cty) {
  var c = chg(code, cty, 0, 9999);
  if (!c.ok) return null;
  if (isAdditive(code)) return { mode: "add", r: c.d / c.n, c: c };
  return { mode: "mul", r: c.cagr, c: c };
}
function project(code, cty, horizon, rate) {
  var L = latest(code, cty);
  if (!L) return null;
  var base = L.v, t0 = L.y, out = [];
  for (var y = t0; y <= horizon; y++) {
    var v;
    if (isAdditive(code)) v = base + rate * (y - t0);
    else v = base * Math.pow(1 + rate, y - t0);
    if (v < 0) v = 0;
    if (isPct(code) && v > 100) v = 100;
    out.push([y, Math.round(v * 1000) / 1000]);
  }
  return { base: base, t0: t0, pts: out };
}
function rateLabel(code) {
  if (isAdditive(code)) return code === "DM_LIFE_EXP" ? t("سنة لكل سنة", "years per year") : t("وحدة لكل سنة", "units per year");
  return t("% في السنة", "% per year");
}
function viewSimulate() {
  var code = state.sim.ind, cty = state.sim.cty, horizon = state.sim.horizon;
  var i = IND[code], L = latest(code, cty);
  var hr = histRate(code, cty);
  if (hr && state.sim.rate === null) state.sim.rate = hr.r;
  var rate = state.sim.rate === null || state.sim.rate === undefined ? (hr ? hr.r : 0) : state.sim.rate;
  var rShown = isAdditive(code) ? rate : rate * 100;
  var pr = project(code, cty, horizon, rate);
  var h = "<h2>" + t("محاكاة", "Simulation") + "</h2>" +
    '<p class="lede">' + t("مش تنبؤ. ده حساب: آخر رقم مقاس، ومعدل تغيير تختاره أنت، والنتيجة معادلة ظاهرة — مش رقم منشور من يونيسف.",
      "Not a forecast. It is arithmetic: the latest measured value, a rate of change you choose, and the result is a visible formula — not a number UNICEF published.") + "</p>" + ex("screen:simulate");
  if (!L) return h + note(t("لا توجد بيانات لهذا المؤشر في هذه الدولة.", "No data for this indicator in this country."));

  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("إعدادات المحاكاة", "Simulation settings") + "</div>" +
    '<div class="ctl-row">' +
    '<div class="fld"><label for="simInd">' + t("المؤشر", "Indicator") + '</label><select id="simInd">' +
    SIM_INDS.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label for="simCty">' + t("الدولة", "Country") + '</label><select id="simCty">' +
    CTC.map(function (c) { return '<option value="' + c + '"' + (c === cty ? " selected" : "") + ">" + esc(cname(c)) + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label for="simRate">' + t("المعدل السنوي", "Annual rate") + " (" + rateLabel(code) + ')</label><input id="simRate" type="number" step="0.01" value="' + rShown.toFixed(2) + '" style="width:120px"></div>' +
    '<div class="fld"><label for="simHz">' + t("لسنة", "Until") + '</label><select id="simHz">' +
    [2030, 2035, 2040, 2045, 2050].filter(function (y) { return y > L.y; }).map(function (y) { return '<option value="' + y + '"' + (y === horizon ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>" +
    (hr ? '<div class="fld"><label>&nbsp;</label><button type="button" class="chip" id="simHist">' + t("استخدم المعدل التاريخي (" + (isAdditive(code) ? hr.r : hr.r * 100).toFixed(2) + ")", "Use the historical rate (" + (isAdditive(code) ? hr.r : hr.r * 100).toFixed(2) + ")") + "</button></div>" : "") +
    "</div>" +
    '<div class="ctl-notes">' + ex("ctl:indicator") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(i.en) + " · " + esc(iunit(code)) + " · " +
    esc(t("أساس الإسقاط: ", "projection base: ")) + nd(String(L.y)) + "</span></div>";

  var hist = [];
  for (var y = i.y0; y <= L.y; y++) hist.push([y, val(code, cty, y)]);
  var proj = pr.pts.filter(function (p) { return p[0] >= L.y; });
  var lines = [
    { label: t("مقاس", "Measured") + " · " + cname(cty), color: COLORS[0], pts: hist },
    { label: t("إسقاط", "Projection") + " · " + cname(cty), color: COLORS[2], pts: proj, dash: true }
  ];
  h += legend(lines) + svgLine(lines, { y0: i.y0, y1: horizon, dec: i.dec, aria: t("إسقاط", "Projection") }) +
    cap(t("الخط المتصل بيانات منشورة؛ المتقطع حساب من المعدل اللي في الخانة. سنة الأساس " + L.y + " هي آخر رقم مقاس.",
          "The solid line is published data; the dashed line is arithmetic from the rate in the box. The base year " + L.y + " is the last measured value.")) +
    ex("chart:sim") + "</div>";

  var end = pr.pts[pr.pts.length - 1];
  var formulaTxt = isAdditive(code)
    ? "value(t) = value(" + L.y + ") + g × (t − " + L.y + ")\nvalue(" + L.y + ") = " + fmt(L.v, i.dec) + "   g = " + rate.toFixed(3) + "\nvalue(" + horizon + ") = " + fmt(end[1], i.dec)
    : "value(t) = value(" + L.y + ") × (1 + r)^(t − " + L.y + ")\nvalue(" + L.y + ") = " + fmt(L.v, i.dec) + "   r = " + rShown.toFixed(2) + "% per year\nvalue(" + horizon + ") = " + fmt(end[1], i.dec);
  h += '<div class="card"><h3>' + t("المعادلة والافتراضات", "The formula and the assumptions") + "</h3>" +
    formula(formulaTxt) +
    '<ul class="assump">' +
    '<li><span class="k">' + t("نقطة البداية", "Starting point") + '</span><span class="val">' + fmt(L.v, i.dec) + " " + esc(iunit(code)) + " · " + esc(t("مؤشر ", "indicator ") + code) + " · " + L.y + "</span></li>" +
    '<li><span class="k">' + t("المعدل المستخدم", "Rate used") + '</span><span class="val">' + rShown.toFixed(2) + " " + esc(rateLabel(code)) + "</span></li>" +
    '<li><span class="k">' + t("الأفق", "Horizon") + '</span><span class="val">' + horizon + " (" + (horizon - L.y) + " " + t("سنة", "years") + ")</span></li>" +
    '<li><span class="k">' + t("القيمة عند الأفق", "Value at the horizon") + '</span><span class="val">' + fmt(end[1], i.dec) + " " + esc(iunit(code)) + "</span></li>" +
    '<li><span class="k">' + t("الفرق عن الأساس", "Change from the base") + '</span><span class="val">' + sgn(end[1] - L.v, i.dec) + "</span></li>" +
    "</ul>" +
    note(t("<b>افتراضات صريحة:</b> المعدل ثابت طول المدة، ومفيش أوبئة أو حروب أو أزمات اقتصادية، ومفيش تغيير في تعريف المؤشر أو طريقة تقديره. أي واحد من دول يتغير، الرقم يتغير. ده مش إسقاط من يونيسف ومش تنبؤ إحصائي.",
           "<b>Explicit assumptions:</b> the rate stays constant for the whole period; there are no epidemics, wars or economic shocks; and the indicator's definition and estimation method do not change. If any of those change, the number changes. This is not a UNICEF projection and not a statistical forecast."), "proj") +
    ex("method:formula") + "</div>";

  var trows = pr.pts.filter(function (p) { return (p[0] - L.y) % 5 === 0 || p[0] === L.y || p[0] === horizon; }).map(function (p) {
    var measured = val(code, cty, p[0]);
    return [String(p[0]), measured === null ? { html: "—", cls: "miss" } : { html: fmt(measured, i.dec), cls: "num" },
      p[0] === L.y ? { html: "—", cls: "miss" } : { html: fmt(p[1], i.dec), cls: "num" },
      p[0] === L.y ? "—" : sgn(p[1] - L.v, i.dec)];
  });
  h += '<div class="card"><h3>' + t("القيم سنة بخمس سنين", "Values every five years") + "</h3>" +
    tbl([t("السنة", "Year"), t("مقاس", "Measured"), t("إسقاط", "Projection"), t("الفرق عن الأساس", "Change from base")], trows) +
    cap(t("عمود «مقاس» فيه رقم منشور فقط. عمود «إسقاط» حساب البرنامج، ومكتوب «—» عند سنة الأساس لأنها مش إسقاط.",
          "The “measured” column holds published numbers only. The “projection” column is the app's arithmetic, and shows a dash at the base year because that year is not a projection.")) +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sim">' + t("تنزيل الإسقاط CSV", "Download projection CSV") + "</button></div></div>";

  var target = state.sim.target;
  if (target === null || target === undefined) {
    target = isAdditive(code) ? Math.round((L.v + (horizon - L.y) * (hr ? hr.r : 0)) * 10) / 10
                              : Math.round(L.v * Math.pow(1 + (hr ? hr.r : -0.01), horizon - L.y) * 10) / 10;
    if (isPct(code) && target > 100) target = 100;
    if (target < 0) target = 0;
  }
  var need = isAdditive(code)
    ? (target - L.v) / (horizon - L.y)
    : (L.v > 0 && target > 0 ? Math.pow(target / L.v, 1 / (horizon - L.y)) - 1 : null);
  h += '<div class="card"><h3>' + t("بالعكس: إيه المعدل المطلوب للوصول لهدف؟", "In reverse: what rate reaches a target?") + "</h3>" +
    '<div class="controls"><div class="ctl-row"><div class="fld"><label for="simTarget">' +
    t("الهدف سنة " + horizon, "Target in " + horizon) + " (" + esc(iunit(code)) + ')</label><input id="simTarget" type="number" step="0.1" value="' + target + '" style="width:130px"></div></div></div>' +
    (need === null ? note(t("الهدف لازم يكون أكبر من صفر لهذا المؤشر.", "The target must be above zero for this indicator.")) :
      figs([[t("الهدف", "Target"), fmt(target, i.dec), iunit(code), horizon + ""],
            [t("المعدل المطلوب", "Required rate"), (isAdditive(code) ? need : need * 100).toFixed(2), rateLabel(code), t("محسوب", "computed")],
            [t("المعدل الحالي في الخانة", "Rate in the box"), rShown.toFixed(2), rateLabel(code), t("اختيارك", "your choice")]]) +
      concl(t("لو الهدف " + fmt(target, i.dec) + " " + iunit(code) + " سنة " + horizon + "، فالمعدل المطلوب " + (isAdditive(code) ? need : need * 100).toFixed(2) + " " + rateLabel(code) +
        "، مقابل " + rShown.toFixed(2) + " في الخانة. الرقم محسوب من نفس المعادلة بالعكس، ومش معناه إن المعدل ده ممكن أو مستدام — ده حساب رياضي فقط.",
        "If the target is " + fmt(target, i.dec) + " " + iunit(code) + " in " + horizon + ", the required rate is " + (isAdditive(code) ? need : need * 100).toFixed(2) + " " + rateLabel(code) +
        ", against " + rShown.toFixed(2) + " in the box. The number comes from the same formula run backwards; it does not mean that rate is achievable or sustainable — it is arithmetic only.")));
  return h;
}
