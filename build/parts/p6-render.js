/* ============================================================================
   Part 7: CSV builders, rendering, events, boot and the self-test
   ========================================================================== */
function csvRows(which) {
  var rows = [];
  if (which === "overview") {
    var out = [["indicator_code", "indicator_ar", "indicator_en", "unit_en", "latest_year", "latest_value", "first_year", "years_with_value", "missing_years", "dimensions_used"]];
    CODES.forEach(function (c) {
      var L = latest(c, "EGY"), cv = coverage(c, "EGY");
      out.push([c, IND[c].ar, IND[c].en, IND[c].unit_en, L ? L.y : "", L ? L.v : "", cv.y0 === null ? "" : cv.y0, cv.n, cv.missing.length, IND[c].dims]);
    });
    return out;
  }
  if (which === "sources") {
    rows.push(["indicator_code", "indicator_ar", "indicator_en", "unit_ar", "unit_en", "data_type", "country", "year", "value"]);
    CODES.forEach(function (c) {
      CTC.forEach(function (k) {
        years(c, k).forEach(function (y) { rows.push([c, IND[c].ar, IND[c].en, IND[c].unit_ar, IND[c].unit_en, IND[c].kind, k, y, val(c, k, y)]); });
      });
    });
    return rows;
  }
  if (which === "series") {
    var from = state.from || IND[state.ind].y0;
    rows.push(["indicator_code", "indicator_en", "country", "year", "value"]);
    CTC.filter(function (c) { return state.sel[c]; }).forEach(function (k) {
      years(state.ind, k).forEach(function (y) { if (y >= from) rows.push([state.ind, IND[state.ind].en, k, y, val(state.ind, k, y)]); });
    });
    return rows;
  }
  if (which === "compare") {
    rows.push(["indicator_code", "indicator_en", "country", "latest_year", "latest_value", "years_available"]);
    rankAt(state.ind, 9999).forEach(function (r) { rows.push([state.ind, IND[state.ind].en, r.cty, r.y, r.v, coverage(state.ind, r.cty).n]); });
    return rows;
  }
  if (which === "sim") {
    var code = state.sim.ind, cty = state.sim.cty, L = latest(code, cty);
    var hr2 = histRate(code, cty);
    var rate = state.sim.rate === null || state.sim.rate === undefined ? (hr2 ? hr2.r : 0) : state.sim.rate;
    var pr = project(code, cty, state.sim.horizon, rate);
    rows.push(["indicator_code", "indicator_en", "country", "year", "measured", "projection", "rate_per_year"]);
    pr.pts.forEach(function (p) {
      rows.push([code, IND[code].en, cty, p[0], val(code, cty, p[0]) === null ? "" : val(code, cty, p[0]), p[0] === L.y ? "" : p[1], isAdditive(code) ? rate : rate * 100]);
    });
    return rows;
  }
  if (which === "quint") {
    rows.push(["indicator_code", "country", "year", "quintile", "value"]);
    Object.keys(QNT).forEach(function (c) {
      Object.keys(QNT[c]).forEach(function (k) {
        Object.keys(QNT[c][k]).forEach(function (y) {
          ["Q1", "Q2", "Q3", "Q4", "Q5"].forEach(function (q) {
            if (QNT[c][k][y][q] !== undefined) rows.push([c, k, y, q, QNT[c][k][y][q]]);
          });
        });
      });
    });
    return rows;
  }
  return rows;
}
function view() {
  switch (state.screen) {
    case "series": return viewSeries();
    case "compare": return viewCompare();
    case "simulate": return viewSimulate();
    case "analyses": return viewAnalyses();
    case "sources": return viewSources();
    default: return viewOverview();
  }
}
var ERRORS = [];
window.addEventListener("error", function (e) { ERRORS.push(String(e.message || e.error || "error")); });

function render() {
  renderHead();
  renderTabs();
  var v = el("view");
  v.innerHTML = view();
  renderFoot();
  if (state.screen === "analyses") {
    applyAnaFilter();
    var q = el("anaQ");
    if (q) q.addEventListener("input", function () { state.anaQ = q.value; applyAnaFilter(); });
    if (state.jump) {
      var card = el("a" + state.jump);
      if (card) setTimeout(function () { card.scrollIntoView({ block: "start" }); }, 30);
      state.jump = null;
    }
  }
  setHash();
}

/* ---------------- events ---------------- */
document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("[data-tab],[data-lang],[data-cty],[data-csv],[data-goto],[data-copy]") : null;
  if (!b) return;
  if (b.hasAttribute("data-tab")) { state.screen = b.getAttribute("data-tab"); render(); window.scrollTo(0, 0); return; }
  if (b.hasAttribute("data-lang")) { setLang(b.getAttribute("data-lang")); return; }
  if (b.hasAttribute("data-cty")) {
    var c = b.getAttribute("data-cty");
    if (c === "EGY") { state.sel.EGY = true; }
    else state.sel[c] = !state.sel[c];
    var any = CTC.some(function (k) { return k !== "EGY" && state.sel[k]; });
    if (!any) state.sel.EGY = true;
    render(); return;
  }
  if (b.hasAttribute("data-csv")) {
    var w = b.getAttribute("data-csv");
    csvDownload("unicef-" + w + "-" + new Date().toISOString().slice(0, 10) + ".csv", csvRows(w));
    return;
  }
  if (b.hasAttribute("data-goto")) {
    var n = b.getAttribute("data-goto");
    var card2 = el("a" + n);
    if (card2) card2.scrollIntoView({ block: "start" });
    return;
  }
  if (b.hasAttribute("data-copy")) {
    var nn = b.getAttribute("data-copy");
    var url = location.href.split("#")[0] + "#a" + nn;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast(t("تم نسخ الرابط", "Link copied")); }, function () { toast(url); });
    else toast(url);
    return;
  }
});
document.addEventListener("change", function (ev) {
  var x = ev.target;
  if (x.id === "indSel") { state.ind = x.value; state.from = undefined; render(); return; }
  if (x.id === "indSelC") { state.ind = x.value; render(); return; }
  if (x.id === "fromSel") { state.from = Number(x.value); render(); return; }
  if (x.id === "simInd") { state.sim.ind = x.value; state.sim.rate = null; state.sim.target = null; render(); return; }
  if (x.id === "simCty") { state.sim.cty = x.value; state.sim.rate = null; render(); return; }
  if (x.id === "simHz") { state.sim.horizon = Number(x.value); state.sim.target = null; render(); return; }
  if (x.id === "simRate") { state.sim.rate = isAdditive(state.sim.ind) ? Number(x.value) : Number(x.value) / 100; render(); return; }
  if (x.id === "simTarget") { state.sim.target = Number(x.value); render(); return; }
  if (x.hasAttribute("data-deflang")) { setDefLang(x.value); return; }
});
window.addEventListener("hashchange", function () { readHash(); render(); });

/* ---------------- boot ---------------- */
function boot() {
  var m = /[?&]lang=(ar|en)/.exec(location.search);
  if (m) { LANG = m[1]; lsSet("unicef.lang", LANG); }
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  if (dl) dl.addEventListener("change", function () { setDefLang(dl.value); });
  readHash();
  render();
  if (/[?&]selftest=1/.test(location.search)) selfTest();
  if (/[?&]check=1/.test(location.search)) checkDump();
}
/* machine-readable printout of every figure the screens display, for the
   independent verification script: same functions, same formatting */
function checkDump() {
  var out = [];
  CODES.forEach(function (c) {
    CTC.forEach(function (k) {
      var L = latest(c, k);
      if (L) out.push({ code: c, cty: k, year: L.y, value: L.v, text: fmt(L.v, IND[c].dec) });
    });
  });
  var u5 = latest(U5, "EGY"), br = latest("DM_BRTS", "EGY");
  if (u5 && br) {
    var dy = Math.min(u5.y, br.y);
    var dth = val(U5, "EGY", dy) / 1000 * val("DM_BRTS", "EGY", dy);
    out.push({ code: "DERIVED_U5_DEATHS", cty: "EGY", year: dy, value: dth, text: fmt(dth, 1) });
  }
  var q = qlatest(U5, "EGY");
  if (q) out.push({ code: "DERIVED_Q1_Q5", cty: "EGY", year: q.y, value: q.q.Q1 / q.q.Q5, text: fmt(q.q.Q1 / q.q.Q5, 2) });
  var kids = latest("DM_POP_U18", "EGY"), pop = latest("DM_POP_TOT", "EGY");
  if (kids && pop) out.push({ code: "DERIVED_CHILD_SHARE", cty: "EGY", year: kids.y, value: kids.v / pop.v * 100, text: fmt(kids.v / pop.v * 100, 1) });
  /* every analysis records its own figures when it runs, so run them all */
  ANA.forEach(function (a) { try { a.run(); } catch (e) { ERRORS.push("check " + a.n + ": " + (e && e.message)); } });
  CHK.forEach(function (r) { out.push({ code: r.id, cty: "", year: 0, value: r.value, text: r.text }); });
  var pre = document.createElement("pre");
  pre.id = "check";
  pre.textContent = "CHECK " + JSON.stringify(out);
  document.body.appendChild(pre);
  window.__CHECK__ = out;
}
function step(fn, rep) {
  try { fn(); } catch (e) { rep.errors.push(String(e && e.message || e)); }
  rep.steps++;
}
function selfTest() {
  var rep = { errors: [], steps: 0, langs: {} };
  var tabIds = TABS.map(function (x) { return x.id; });
  ["ar", "en"].forEach(function (lg) {
    LANG = lg; render();
    var r = { screens: {}, analyses: 0, details: 0, charts: 0, tables: 0, controls: 0 };
    tabIds.forEach(function (id) {
      state.screen = id; render();
      var v = el("view");
      var txt = v.textContent || "";
      r.screens[id] = { chars: txt.length, charts: v.querySelectorAll("svg.chart").length, tables: v.querySelectorAll("table").length, expl: v.querySelectorAll("details.explain").length };
      r.charts += v.querySelectorAll("svg.chart").length;
      r.tables += v.querySelectorAll("table").length;
      if (txt.length < 400) rep.errors.push("screen too short: " + id + "/" + lg);
      rep.steps++;
    });
    /* analyses: every card, every explanation, every index link, the search box */
    state.screen = "analyses"; render();
    ANA.forEach(function (a) {
      var card = el("a" + a.n);
      if (card && (card.textContent || "").length > 120) r.analyses++;
      else rep.errors.push("analysis " + a.n + " empty in " + lg);
      var d = card ? card.querySelectorAll("details.explain").length : 0;
      r.details += d;
      if (!d) rep.errors.push("analysis " + a.n + " has no explanation in " + lg);
    });
    document.querySelectorAll("details.explain").forEach(function (x) { x.open = true; rep.steps++; });
    document.querySelectorAll("[data-goto]").forEach(function (a) { a.click(); r.controls++; });
    var q = el("anaQ");
    if (q) { q.value = lg === "ar" ? "تقزم" : "stunting"; q.dispatchEvent(new Event("input", { bubbles: true })); r.controls++; q.value = ""; q.dispatchEvent(new Event("input", { bubbles: true })); }
    /* series: every indicator, every start year, every country chip */
    state.screen = "series"; state.ind = "CME_MRY0T4"; state.from = undefined; render();
    CODES.forEach(function (c) {
      var s = el("indSel");
      if (!s) return;
      s.value = c; s.dispatchEvent(new Event("change", { bubbles: true }));
      r.controls++;
      var v = el("view");
      if (!v.querySelector("svg.chart") && years(c, "EGY").length > 1) rep.errors.push("series chart missing: " + c + "/" + lg);
    });
    var fs = el("fromSel");
    if (fs) {
      Array.prototype.slice.call(fs.options).forEach(function (o) {
        fs.value = o.value; fs.dispatchEvent(new Event("change", { bubbles: true })); r.controls++;
      });
    }
    CTC.forEach(function (c) {
      var chip = document.querySelector('[data-cty="' + c + '"]');
      if (chip) { chip.click(); r.controls++; }
      var chip2 = document.querySelector('[data-cty="' + c + '"]');
      if (chip2) { chip2.click(); r.controls++; }
    });
    /* compare: every indicator */
    state.screen = "compare"; render();
    CODES.forEach(function (c) {
      var s = el("indSelC");
      if (!s) return;
      s.value = c; s.dispatchEvent(new Event("change", { bubbles: true }));
      r.controls++;
    });
    /* simulate: every indicator, every country, every horizon, rate and target */
    state.screen = "simulate"; state.sim.ind = "CME_MRY0T4"; state.sim.rate = null; state.sim.target = null; render();
    SIM_INDS.forEach(function (c) {
      var s = el("simInd");
      if (!s) return;
      s.value = c; s.dispatchEvent(new Event("change", { bubbles: true }));
      r.controls++;
      var v = el("view");
      if (!v.querySelector("svg.chart")) rep.errors.push("simulation chart missing: " + c + "/" + lg);
    });
    CTC.forEach(function (c) {
      var s = el("simCty");
      if (s) { s.value = c; s.dispatchEvent(new Event("change", { bubbles: true })); r.controls++; }
    });
    var hz = el("simHz");
    if (hz) Array.prototype.slice.call(hz.options).forEach(function (o) { hz.value = o.value; hz.dispatchEvent(new Event("change", { bubbles: true })); r.controls++; });
    var rr = el("simRate");
    if (rr) { rr.value = "0.05"; rr.dispatchEvent(new Event("change", { bubbles: true })); r.controls++; }
    var hb = el("simHist"); if (hb) { hb.click(); r.controls++; }
    var tg = el("simTarget");
    if (tg) { tg.value = "10"; tg.dispatchEvent(new Event("change", { bubbles: true })); r.controls++; }
    /* every CSV button on every screen */
    tabIds.forEach(function (id) {
      state.screen = id; render();
      document.querySelectorAll("[data-csv]").forEach(function (b) { try { b.click(); } catch (e) { rep.errors.push("csv " + id + ": " + e.message); } r.controls++; });
    });
    /* default language selector */
    var dl = document.querySelector("[data-deflang]");
    if (dl) { dl.value = lg; dl.dispatchEvent(new Event("change", { bubbles: true })); r.controls++; }
    rep.langs[lg] = r;
  });
  rep.errors = ERRORS.concat(rep.errors);
  rep.counts = { analyses: ANA.length, sections: SECS.length, indicators: CODES.length, countries: CTC.length, values: (function () { var n = 0; CODES.forEach(function (c) { CTC.forEach(function (k) { n += years(c, k).length; }); }); return n; })() };
  var pre = document.createElement("pre");
  pre.id = "selftest";
  pre.textContent = "SELFTEST " + JSON.stringify(rep);
  document.body.appendChild(pre);
  window.__SELFTEST__ = rep;
}
boot();
})();
